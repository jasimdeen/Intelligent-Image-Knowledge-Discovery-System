import { z } from 'zod';
import type { AnalysisResult, ChallengeVerifyResult, Language, Level, SubjectId } from '../types';

const SubjectIdSchema = z.enum([
  'tamil',
  'english',
  'maths',
  'science',
  'physics',
  'chemistry',
  'biology',
  'history',
  'geography',
  'economics',
  'computer_science',
]);

const AnalysisClientSchema = z.object({
  isClear: z.boolean(),
  clarityIssue: z.string().default(''),
  needsConfirmation: z.boolean(),
  suggestedAlternatives: z.array(z.string()).default([]),
  objectName: z.string().default(''),
  confidence: z.enum(['High', 'Medium', 'Low']),
  summary: z.string().default(''),
  subjects: z
    .array(
      z.object({
        id: SubjectIdSchema,
        title: z.string(),
        relevanceReason: z.string(),
        overview: z.string(),
        nodes: z.array(
          z.object({
            id: z.string(),
            label: z.string(),
            explanation: z.string(),
            keyFormulaOrFact: z.string().default(''),
          })
        ),
      })
    )
    .default([]),
  shortNotes: z.array(z.string()).default([]),
  quiz: z
    .array(
      z.object({
        id: z.string(),
        question: z.string(),
        options: z.array(z.string()).length(4),
        correctIndex: z.number().int().min(0).max(3),
        explanation: z.string(),
        subject: SubjectIdSchema,
      })
    )
    .default([]),
});

const ChallengeClientSchema = z.object({
  isClear: z.boolean(),
  clarityIssue: z.string().default(''),
  matched: z.boolean(),
  detectedObject: z.string().default(''),
  confidence: z.enum(['High', 'Medium', 'Low']),
  feedback: z.string(),
  howItWorks: z.string().default(''),
  pointsAwarded: z.number().int().min(0).max(150),
});

export class ApiError extends Error {
  code: string;
  constructor(message: string, code: string) {
    super(message);
    this.code = code;
  }
}

async function postJsonWithTimeout<T>(url: string, body: unknown, timeoutMs = 90000): Promise<T> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    throw new ApiError('You appear to be offline. Check your internet connection and try again.', 'OFFLINE');
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    let payload: unknown = null;
    try {
      payload = await res.json();
    } catch {
      throw new ApiError('The server returned an unreadable response. Please retry.', 'BAD_RESPONSE');
    }

    if (!res.ok) {
      const errObj = payload as { error?: string; code?: string };
      throw new ApiError(
        errObj?.error || 'Could not complete the request. Please try again.',
        errObj?.code || `HTTP_${res.status}`
      );
    }

    return payload as T;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new ApiError('The request timed out. Please try again with a smaller or clearer image.', 'TIMEOUT');
    }
    throw new ApiError('Network error while connecting to the server. Please check your connection.', 'NETWORK');
  } finally {
    window.clearTimeout(timer);
  }
}

const FUNCTIONS_BASE_URL = (
  (import.meta as { env?: Record<string, string | undefined> }).env?.VITE_SUPABASE_FUNCTIONS_URL ||
  ''
).replace(/\/$/, '');

const ANALYZE_URL = FUNCTIONS_BASE_URL ? `${FUNCTIONS_BASE_URL}/analyze` : '/api/analyze';
const CHALLENGE_VERIFY_URL = FUNCTIONS_BASE_URL
  ? `${FUNCTIONS_BASE_URL}/challenge-verify`
  : '/api/challenge/verify';
const TRANSLATE_URL = FUNCTIONS_BASE_URL
  ? `${FUNCTIONS_BASE_URL}/translate-result`
  : '/api/translate';

export async function translateAnalysisResult(params: {
  targetLanguage: Language;
  result: AnalysisResult;
}): Promise<AnalysisResult> {
  const raw = await postJsonWithTimeout<unknown>(TRANSLATE_URL, params, 90000);
  const parsed = AnalysisClientSchema.safeParse(raw);
  if (!parsed.success) {
    throw new ApiError('Could not validate the translated content.', 'VALIDATION_ERROR');
  }
  return parsed.data;
}

async function postWithRetry<T>(url: string, body: unknown, timeoutMs = 90000): Promise<T> {
  try {
    return await postJsonWithTimeout<T>(url, body, timeoutMs);
  } catch (err) {
    if (err instanceof ApiError && (err.code === 'TIMEOUT' || err.code === 'NETWORK')) {
      return await postJsonWithTimeout<T>(url, body, timeoutMs);
    }
    throw err;
  }
}

export async function analyzeImage(params: {
  imageBase64: string;
  mimeType: string;
  level: Level;
  language: Language;
  confirmedObject?: string;
  selectedSubjects?: SubjectId[];
}): Promise<AnalysisResult> {
  const raw = await postWithRetry<unknown>(ANALYZE_URL, params, 90000);
  const parsed = AnalysisClientSchema.safeParse(raw);
  if (!parsed.success) {
    throw new ApiError('The AI response format could not be validated. Please scan again.', 'VALIDATION_ERROR');
  }
  return parsed.data;
}

export async function verifyChallengeImage(params: {
  imageBase64: string;
  mimeType: string;
  challengeTitle: string;
  challengePrompt: string;
  targetConcept: string;
  level: Level;
  language: Language;
}): Promise<ChallengeVerifyResult> {
  const raw = await postWithRetry<unknown>(CHALLENGE_VERIFY_URL, params, 90000);
  const parsed = ChallengeClientSchema.safeParse(raw);
  if (!parsed.success) {
    throw new ApiError('The verification format could not be validated. Please retry.', 'VALIDATION_ERROR');
  }
  return parsed.data;
}
