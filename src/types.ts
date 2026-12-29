export type Screen =
  | 'splash'
  | 'login'
  | 'dashboard'
  | 'scan'
  | 'result'
  | 'challenge'
  | 'history'
  | 'progress'
  | 'settings';

export type SubjectId =
  | 'tamil'
  | 'english'
  | 'maths'
  | 'science'
  | 'physics'
  | 'chemistry'
  | 'biology'
  | 'history'
  | 'geography'
  | 'economics'
  | 'computer_science';
export type Level = 'school' | 'college';
export type Language = 'en' | 'ta' | 'hi';
export type Theme = 'light' | 'dark';
export type Confidence = 'High' | 'Medium' | 'Low';

export interface KnowledgeNode {
  id: string;
  label: string;
  explanation: string;
  keyFormulaOrFact: string;
}

export interface SubjectModule {
  id: SubjectId;
  title: string;
  relevanceReason: string;
  overview: string;
  nodes: KnowledgeNode[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  subject: SubjectId;
}

export interface AnalysisResult {
  isClear: boolean;
  clarityIssue: string;
  needsConfirmation: boolean;
  suggestedAlternatives: string[];
  objectName: string;
  confidence: Confidence;
  summary: string;
  subjects: SubjectModule[];
  shortNotes: string[];
  quiz: QuizQuestion[];
}

export interface ScanRecord {
  id: string;
  timestamp: number;
  thumbnail: string;
  level: Level;
  language: Language;
  result: AnalysisResult;
  saved: boolean;
  quizScore?: number;
  quizTotal?: number;
}

export interface ChallengeVerifyResult {
  isClear: boolean;
  clarityIssue: string;
  matched: boolean;
  detectedObject: string;
  confidence: Confidence;
  feedback: string;
  howItWorks: string;
  pointsAwarded: number;
}

export interface ChallengeCompletion {
  challengeId: string;
  timestamp: number;
  detectedObject: string;
  pointsAwarded: number;
  thumbnail: string;
  feedback: string;
}

export interface UserProfile {
  name: string;
  email?: string;
  course?: string;
  roleLabel: string;
  loggedIn: boolean;
}

export interface AppPreferences {
  level: Level;
  language: Language;
  theme: Theme;
  autoSpeak: boolean;
}

export interface AppState {
  profile: UserProfile;
  preferences: AppPreferences;
  history: ScanRecord[];
  completedChallenges: Record<string, ChallengeCompletion>;
  totalPoints: number;
  quizAttempts: number;
  totalQuizCorrect: number;
  totalQuizQuestions: number;
}

export interface ChallengeItem {
  id: string;
  subject: SubjectId;
  points: number;
  title: Record<Language, string>;
  prompt: Record<Language, string>;
  hint: Record<Language, string>;
  targetConcept: string;
}
