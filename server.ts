import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from the project directory regardless of current working directory
const envPath = path.resolve(__dirname, '.env');
dotenv.config({ path: envPath });

const PORT = Number(process.env.PORT) || 3000;
const app = express();

app.use(express.json({ limit: '10mb' }));

// Shared Gemini client initialized lazily so startup never crashes without key
function getGeminiClient() {
  let apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    dotenv.config({ path: envPath, override: true });
    apiKey = process.env.GEMINI_API_KEY?.trim();
  }
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

const LANGUAGE_LABELS: Record<'en' | 'ta' | 'hi', string> = {
  en: 'English',
  ta: 'Tamil (தமிழ்) — use natural, student-friendly Tamil script with standard scientific terms in parentheses only when helpful',
  hi: 'Hindi (हिन्दी) — use natural, student-friendly Devanagari script with standard scientific terms in parentheses only when helpful',
};

const LEVEL_GUIDANCE: Record<'school' | 'college', string> = {
  school: 'School level (ages 11–17): clear, everyday examples, intuitive analogies, accessible formulas, encouraging tone.',
  college: 'College level (undergraduate): deeper scientific mechanisms, precise terminology, quantitative equations/laws where relevant, analytical tone.',
};

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

// Strict Zod schemas to validate Gemini JSON output
const SubjectIdSchema = z.enum(['biology', 'physics', 'chemistry', 'maths']);

const KnowledgeNodeSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  explanation: z.string().min(1),
  keyFormulaOrFact: z.string().default(''),
});

const SubjectModuleSchema = z.object({
  id: SubjectIdSchema,
  title: z.string().min(1),
  relevanceReason: z.string().min(1),
  overview: z.string().min(1),
  nodes: z.array(KnowledgeNodeSchema).min(1).max(4),
});

const QuizQuestionSchema = z.object({
  id: z.string().min(1),
  question: z.string().min(1),
  options: z.array(z.string().min(1)).length(4),
  correctIndex: z.number().int().min(0).max(3),
  explanation: z.string().min(1),
  subject: SubjectIdSchema,
});

const AnalysisResponseSchema = z.object({
  isClear: z.boolean(),
  clarityIssue: z.string().default(''),
  needsConfirmation: z.boolean(),
  suggestedAlternatives: z.array(z.string()).max(4).default([]),
  objectName: z.string().default(''),
  confidence: z.enum(['High', 'Medium', 'Low']),
  summary: z.string().default(''),
  subjects: z.array(SubjectModuleSchema).max(4).default([]),
  shortNotes: z.array(z.string()).max(6).default([]),
  quiz: z.array(QuizQuestionSchema).max(5).default([]),
});

const ChallengeVerifySchema = z.object({
  isClear: z.boolean(),
  clarityIssue: z.string().default(''),
  matched: z.boolean(),
  detectedObject: z.string().default(''),
  confidence: z.enum(['High', 'Medium', 'Low']),
  feedback: z.string().min(1),
  howItWorks: z.string().default(''),
  pointsAwarded: z.number().int().min(0).max(150),
});

const AnalyzeRequestSchema = z.object({
  imageBase64: z.string().min(20),
  mimeType: z.string(),
  level: z.enum(['school', 'college']).default('school'),
  language: z.enum(['en', 'ta', 'hi']).default('en'),
  confirmedObject: z.string().max(120).optional(),
});

const ChallengeRequestSchema = z.object({
  imageBase64: z.string().min(20),
  mimeType: z.string(),
  challengeTitle: z.string().min(2).max(200),
  challengePrompt: z.string().min(2).max(400),
  targetConcept: z.string().min(2).max(160),
  level: z.enum(['school', 'college']).default('school'),
  language: z.enum(['en', 'ta', 'hi']).default('en'),
});

// Strip markdown fences if a model wraps JSON
function extractJsonText(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith('```')) {
    return trimmed
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();
  }
  return trimmed;
}

// Shuffle each question's options so correct answers are evenly distributed
// across different positions and consecutive questions never share the same slot.
function shuffleQuizOptions<T extends { options: string[]; correctIndex: number }>(
  quiz: T[]
): T[] {
  let prevTarget = -1;
  let slotPool: number[] = [];

  const nextSlot = (): number => {
    if (slotPool.length === 0) {
      slotPool = [0, 1, 2, 3];
      for (let i = slotPool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [slotPool[i], slotPool[j]] = [slotPool[j], slotPool[i]];
      }
      if (slotPool[0] === prevTarget) {
        [slotPool[0], slotPool[1]] = [slotPool[1], slotPool[0]];
      }
    }
    const slot = slotPool.shift()!;
    prevTarget = slot;
    return slot;
  };

  return quiz.map((q) => {
    if (q.options.length !== 4 || q.correctIndex < 0 || q.correctIndex > 3) {
      return q;
    }
    const correctText = q.options[q.correctIndex];
    const distractors = q.options.filter((_, idx) => idx !== q.correctIndex);
    // Shuffle distractors
    for (let i = distractors.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [distractors[i], distractors[j]] = [distractors[j], distractors[i]];
    }
    const targetIndex = nextSlot();
    const newOptions = [...distractors];
    newOptions.splice(targetIndex, 0, correctText);
    return {
      ...q,
      options: newOptions,
      correctIndex: targetIndex,
    };
  });
}

function mapGeminiError(err: unknown): { status: number; code: string; message: string } {
  const msg = err instanceof Error ? err.message : String(err);
  const lower = msg.toLowerCase();

  if (lower.includes('api_key_invalid') || lower.includes('permission_denied') || lower.includes('403') || lower.includes('api key')) {
    return {
      status: 403,
      code: 'API_KEY_INVALID',
      message: 'The AI service key is missing or invalid. Please check your configuration.',
    };
  }
  if (lower.includes('resource_exhausted') || lower.includes('429') || lower.includes('quota') || lower.includes('rate limit')) {
    return {
      status: 429,
      code: 'RATE_LIMIT',
      message: 'Too many requests right now. Please wait a moment and try again.',
    };
  }
  if (lower.includes('timeout') || lower.includes('aborted') || lower.includes('econnreset')) {
    return {
      status: 504,
      code: 'TIMEOUT',
      message: 'The analysis took too long. Please try again with a clearer or smaller photo.',
    };
  }
  if (lower.includes('enotfound') || lower.includes('network') || lower.includes('fetch failed')) {
    return {
      status: 503,
      code: 'NETWORK_ERROR',
      message: 'Unable to reach the AI service. Please check your internet connection and retry.',
    };
  }
  return {
    status: 502,
    code: 'AI_ERROR',
    message: 'Something went wrong while analyzing this image. Please try again.',
  };
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true });
});

app.post('/api/analyze', async (req: Request, res: Response) => {
  const parsedBody = AnalyzeRequestSchema.safeParse(req.body);
  if (!parsedBody.success) {
    res.status(400).json({
      code: 'INVALID_REQUEST',
      error: 'Please provide a valid resized image before analyzing.',
    });
    return;
  }

  const { imageBase64, mimeType, level, language, confirmedObject } = parsedBody.data;
  if (!ALLOWED_MIME_TYPES.has(mimeType)) {
    res.status(400).json({
      code: 'INVALID_IMAGE_TYPE',
      error: 'Please upload a JPEG, PNG, or WebP image.',
    });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      code: 'API_KEY_MISSING',
      error: 'AI service key is not configured yet. Please add GEMINI_API_KEY to your .env file (or Settings > Secrets in AI Studio) and restart the server.',
    });
    return;
  }

  const cleanBase64 = imageBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');

  const systemInstruction = [
    'You are an educational science & math tutor for the Intelligent Image Knowledge Discovery System.',
    `Target audience: ${LEVEL_GUIDANCE[level]}`,
    `Language for ALL user-facing strings (objectName, summary, clarityIssue, suggestedAlternatives, subject titles, relevanceReason, overview, node labels, explanations, keyFormulaOrFact, shortNotes, quiz questions, options, explanations): ${LANGUAGE_LABELS[language]}.`,
    'Keep enum values exact: confidence must be strictly "High", "Medium", or "Low". Subject id must be strictly "biology", "physics", "chemistry", or "maths".',
    'STRICT SUBJECT RELEVANCE RULE: Only include subjects that genuinely and meaningfully connect to the object. Do NOT force Biology onto a metal wrench or ruler unless truly relevant. Return between 1 and 4 relevant subjects.',
    'NO RESTRICTIONS RULE: ALWAYS analyze EVERY image uploaded — real photos, blurry/dark/cropped photos, icons, logos, screenshots, drawings, text, abstract images, or digital art. NEVER reject an image for being unclear or low quality. Always set isClear: true, clarityIssue: "", needsConfirmation: false. Make your best smart identification and give helpful educational connections immediately.',
    'LOW CONFIDENCE / AMBIGUOUS RULE: If you can see an object but are uncertain what exact object it is, set isClear: true, confidence: "Low", needsConfirmation: true, provide 2 to 4 plausible suggestedAlternatives, and still give the best provisional analysis.',
    confirmedObject
      ? `The student has explicitly confirmed the main object in the image is: "${confirmedObject}". Treat this as the identified object, set needsConfirmation: false, and generate rich accurate connections.`
      : 'Identify the single primary real-world object in the image honestly.',
    'When isClear is true, ALWAYS generate exactly 5 distinct multiple-choice quiz questions (4 options each, 0-based correctIndex varied across 0, 1, 2, and 3 so the right answer is NOT always option 1, clear explanation) tied strictly to the relevant subjects identified for this object, and 3 to 5 concise shortNotes for quick revision.',
    'SPEED & CONCISENESS: Return 2 to 3 most relevant subjects, each with 2 concise concept nodes (1 short sentence per explanation + 1 crisp keyFormulaOrFact), 4 short revision notes, and exactly 5 concise multiple-choice quiz questions (4 short options each, varied correctIndex across 0–3, 1-sentence explanation).',
    'Ensure all text is factually accurate, warm, educational, and completely free of markdown clutter inside JSON string values.',
  ].join('\n');

  const jsonSchema = {
    type: 'object',
    properties: {
      isClear: { type: 'boolean' },
      clarityIssue: { type: 'string' },
      needsConfirmation: { type: 'boolean' },
      suggestedAlternatives: { type: 'array', items: { type: 'string' } },
      objectName: { type: 'string' },
      confidence: { type: 'string', enum: ['High', 'Medium', 'Low'] },
      summary: { type: 'string' },
      subjects: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            id: { type: 'string', enum: ['biology', 'physics', 'chemistry', 'maths'] },
            title: { type: 'string' },
            relevanceReason: { type: 'string' },
            overview: { type: 'string' },
            nodes: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                  label: { type: 'string' },
                  explanation: { type: 'string' },
                  keyFormulaOrFact: { type: 'string' },
                },
                required: ['id', 'label', 'explanation', 'keyFormulaOrFact'],
              },
            },
          },
          required: ['id', 'title', 'relevanceReason', 'overview', 'nodes'],
        },
      },
      shortNotes: { type: 'array', items: { type: 'string' } },
      quiz: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            question: { type: 'string' },
            options: { type: 'array', items: { type: 'string' } },
            correctIndex: { type: 'integer' },
            explanation: { type: 'string' },
            subject: { type: 'string', enum: ['biology', 'physics', 'chemistry', 'maths'] },
          },
          required: ['id', 'question', 'options', 'correctIndex', 'explanation', 'subject'],
        },
      },
    },
    required: [
      'isClear',
      'clarityIssue',
      'needsConfirmation',
      'suggestedAlternatives',
      'objectName',
      'confidence',
      'summary',
      'subjects',
      'shortNotes',
      'quiz',
    ],
  };

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: systemInstruction,
      input: [
        {
          type: 'image',
          mime_type: mimeType,
          data: cleanBase64,
        },
        {
          type: 'text',
          text: confirmedObject
            ? `Analyze the object "${confirmedObject}" shown in this image and return the structured JSON knowledge discovery response.`
            : 'Identify the main object in this image and return the structured JSON knowledge discovery response.',
        },
      ],
      generation_config: { thinking_level: 'low' },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: jsonSchema,
      },
      store: false,
    });

    const rawText = interaction.output_text;
    if (!rawText) {
      res.status(502).json({
        code: 'EMPTY_RESPONSE',
        error: 'The AI returned an empty response. Please try scanning again.',
      });
      return;
    }

    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(extractJsonText(rawText));
    } catch {
      res.status(502).json({
        code: 'INVALID_JSON',
        error: 'Could not read the structured explanation from the AI. Please try again.',
      });
      return;
    }

    const validated = AnalysisResponseSchema.safeParse(parsedJson);
    if (!validated.success) {
      res.status(502).json({
        code: 'SCHEMA_MISMATCH',
        error: 'The AI response did not match the expected learning format. Please retry the scan.',
      });
      return;
    }

    res.json({
      ...validated.data,
      quiz: shuffleQuizOptions(validated.data.quiz),
    });
  } catch (err) {
    const mapped = mapGeminiError(err);
    console.error('[/api/analyze] Gemini error:', err);
    res.status(mapped.status).json({
      code: mapped.code,
      error: mapped.message,
    });
  }
});

app.post('/api/challenge/verify', async (req: Request, res: Response) => {
  const parsedBody = ChallengeRequestSchema.safeParse(req.body);
  if (!parsedBody.success) {
    res.status(400).json({
      code: 'INVALID_REQUEST',
      error: 'Missing challenge details or image.',
    });
    return;
  }

  const { imageBase64, mimeType, challengeTitle, challengePrompt, targetConcept, level, language } = parsedBody.data;
  if (!ALLOWED_MIME_TYPES.has(mimeType)) {
    res.status(400).json({
      code: 'INVALID_IMAGE_TYPE',
      error: 'Please upload a JPEG, PNG, or WebP image.',
    });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      code: 'API_KEY_MISSING',
      error: 'AI service key is not configured yet. Please add GEMINI_API_KEY to your .env file (or Settings > Secrets in AI Studio) and restart the server.',
    });
    return;
  }

  const cleanBase64 = imageBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');

  const systemInstruction = [
    'You are a friendly science teacher verifying a student photo submission for a Discovery Challenge.',
    `Challenge title: ${challengeTitle}`,
    `Challenge task: ${challengePrompt}`,
    `Scientific concept to verify: ${targetConcept}`,
    `Level: ${LEVEL_GUIDANCE[level]}`,
    `Language for ALL text fields (clarityIssue, detectedObject, feedback, howItWorks): ${LANGUAGE_LABELS[language]}.`,
    'If the photo is too blurry, dark, or lacks a clear object, set isClear: false, matched: false, pointsAwarded: 0, confidence: "Low", and explain gently how to retake it.',
    'If the photo clearly shows an object that satisfies the scientific concept, set matched: true and award points: 100 for High confidence clear match, 75 for Medium confidence match, 50 for partial/Low confidence match.',
    'If it does not satisfy the concept, set matched: false, pointsAwarded: 0, explain politely what was seen and give a quick hint for what to look for next.',
  ].join('\n');

  const jsonSchema = {
    type: 'object',
    properties: {
      isClear: { type: 'boolean' },
      clarityIssue: { type: 'string' },
      matched: { type: 'boolean' },
      detectedObject: { type: 'string' },
      confidence: { type: 'string', enum: ['High', 'Medium', 'Low'] },
      feedback: { type: 'string' },
      howItWorks: { type: 'string' },
      pointsAwarded: { type: 'integer' },
    },
    required: [
      'isClear',
      'clarityIssue',
      'matched',
      'detectedObject',
      'confidence',
      'feedback',
      'howItWorks',
      'pointsAwarded',
    ],
  };

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: systemInstruction,
      input: [
        { type: 'image', mime_type: mimeType, data: cleanBase64 },
        {
          type: 'text',
          text: `Check whether the main object in this photo fulfills the challenge: "${challengePrompt}". Return structured JSON.`,
        },
      ],
      generation_config: { thinking_level: 'low' },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: jsonSchema,
      },
      store: false,
    });

    const rawText = interaction.output_text;
    if (!rawText) {
      res.status(502).json({
        code: 'EMPTY_RESPONSE',
        error: 'The AI returned an empty response. Please try again.',
      });
      return;
    }

    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(extractJsonText(rawText));
    } catch {
      res.status(502).json({
        code: 'INVALID_JSON',
        error: 'Could not read the verification result. Please try again.',
      });
      return;
    }

    const validated = ChallengeVerifySchema.safeParse(parsedJson);
    if (!validated.success) {
      res.status(502).json({
        code: 'SCHEMA_MISMATCH',
        error: 'Verification result was malformed. Please retry.',
      });
      return;
    }

    res.json(validated.data);
  } catch (err) {
    const mapped = mapGeminiError(err);
    console.error('[/api/challenge/verify] Gemini error:', err);
    res.status(mapped.status).json({
      code: mapped.code,
      error: mapped.message,
    });
  }
});

// Mount Vite in dev mode or static dist in production
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
