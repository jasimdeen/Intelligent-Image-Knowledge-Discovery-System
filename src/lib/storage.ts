import type { AppState, ScanRecord, ChallengeCompletion } from '../types';

const STORAGE_KEY = 'ikds_student_state_v1';

export const DEFAULT_STATE: AppState = {
  profile: {
    name: '',
    email: '',
    course: 'BCA',
    roleLabel: 'Student Explorer',
    loggedIn: false,
  },
  preferences: {
    level: 'school',
    language: 'en',
    theme: 'dark',
    autoSpeak: false,
  },
  history: [],
  completedChallenges: {},
  totalPoints: 0,
  quizAttempts: 0,
  totalQuizCorrect: 0,
  totalQuizQuestions: 0,
};

export function loadAppState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      profile: {
        ...DEFAULT_STATE.profile,
        ...(parsed.profile ?? {}),
      },
      preferences: {
        ...DEFAULT_STATE.preferences,
        ...(parsed.preferences ?? {}),
      },
      history: Array.isArray(parsed.history) ? parsed.history : [],
      completedChallenges: parsed.completedChallenges ?? {},
      totalPoints: typeof parsed.totalPoints === 'number' ? parsed.totalPoints : 0,
      quizAttempts: typeof parsed.quizAttempts === 'number' ? parsed.quizAttempts : 0,
      totalQuizCorrect: typeof parsed.totalQuizCorrect === 'number' ? parsed.totalQuizCorrect : 0,
      totalQuizQuestions: typeof parsed.totalQuizQuestions === 'number' ? parsed.totalQuizQuestions : 0,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveAppState(state: AppState): void {
  try {
    // Keep up to 30 most recent scans to prevent exceeding localStorage quota
    const trimmed: AppState = {
      ...state,
      history: state.history.slice(0, 30),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // Fallback: strip older thumbnails if storage quota is tight
    try {
      const compact: AppState = {
        ...state,
        history: state.history.slice(0, 12).map((item, idx) =>
          idx >= 6 ? { ...item, thumbnail: '' } : item
        ),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore if storage completely unavailable
    }
  }
}

export function resetAppState(): AppState {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return DEFAULT_STATE;
}

export function computeUpdatedStateForScan(prev: AppState, record: ScanRecord): AppState {
  const isNew = !prev.history.some((h) => h.id === record.id);
  return {
    ...prev,
    history: [record, ...prev.history.filter((h) => h.id !== record.id)],
    totalPoints: prev.totalPoints + (isNew && record.result.isClear ? 25 : 0),
  };
}

export function computeUpdatedStateForChallenge(
  prev: AppState,
  completion: ChallengeCompletion
): AppState {
  const existing = prev.completedChallenges[completion.challengeId];
  const bonusDelta = existing
    ? Math.max(0, completion.pointsAwarded - existing.pointsAwarded)
    : completion.pointsAwarded;
  return {
    ...prev,
    completedChallenges: {
      ...prev.completedChallenges,
      [completion.challengeId]: completion,
    },
    totalPoints: prev.totalPoints + bonusDelta,
  };
}
