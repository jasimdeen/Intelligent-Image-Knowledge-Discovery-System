import type { User } from '@supabase/supabase-js';
import type {
  AnalysisResult,
  AppState,
  ChallengeCompletion,
  Language,
  Level,
  ScanRecord,
  Theme,
} from '../types';
import { DEFAULT_STATE } from './storage';
import { supabase } from './supabase';

export async function loadUserAppState(
  user: User,
  fallbackProfile?: { name?: string; course?: string }
): Promise<AppState> {
  const email = user.email ?? '';
  const defaultName = (
    fallbackProfile?.name ||
    (user.user_metadata?.name as string | undefined) ||
    email.split('@')[0] ||
    'STUDENT'
  ).toUpperCase();
  const defaultCourse =
    fallbackProfile?.course ||
    (user.user_metadata?.course as string | undefined) ||
    'BCA';

  const [{ data: profileRow }, { data: scanRows }, { data: challengeRows }] =
    await Promise.all([
      supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
      supabase
        .from('scans')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(50),
      supabase.from('challenge_completions').select('*').eq('user_id', user.id),
    ]);

  let profile = profileRow;
  if (!profile) {
    const { data: inserted } = await supabase
      .from('profiles')
      .upsert({
        id: user.id,
        name: defaultName,
        email,
        course: defaultCourse,
        level: 'school',
        language: 'en',
        theme: 'dark',
        auto_speak: false,
        total_points: 0,
        quiz_attempts: 0,
        total_quiz_correct: 0,
        total_quiz_questions: 0,
      })
      .select()
      .maybeSingle();
    profile = inserted;
  }

  const history: ScanRecord[] = (scanRows ?? []).map((row) => ({
    id: row.id as string,
    timestamp: new Date(row.created_at as string).getTime(),
    thumbnail: (row.thumbnail as string) ?? '',
    level: (row.level as Level) ?? 'school',
    language: (row.language as Language) ?? 'en',
    result: row.result as AnalysisResult,
    saved: Boolean(row.saved),
    quizScore: typeof row.quiz_score === 'number' ? row.quiz_score : undefined,
    quizTotal: typeof row.quiz_total === 'number' ? row.quiz_total : undefined,
  }));

  const completedChallenges: Record<string, ChallengeCompletion> = {};
  for (const row of challengeRows ?? []) {
    const cid = row.challenge_id as string;
    completedChallenges[cid] = {
      challengeId: cid,
      timestamp: new Date(row.completed_at as string).getTime(),
      detectedObject: (row.detected_object as string) ?? '',
      pointsAwarded: Number(row.points_awarded) || 0,
      thumbnail: (row.thumbnail as string) ?? '',
      feedback: (row.feedback as string) ?? '',
    };
  }

  return {
    profile: {
      name: (profile?.name as string) || defaultName,
      email: (profile?.email as string) || email,
      course: (profile?.course as string) || defaultCourse,
      roleLabel: 'Student Explorer',
      loggedIn: true,
    },
    preferences: {
      level: ((profile?.level as Level) ?? DEFAULT_STATE.preferences.level),
      language: ((profile?.language as Language) ?? DEFAULT_STATE.preferences.language),
      theme: ((profile?.theme as Theme) ?? DEFAULT_STATE.preferences.theme),
      autoSpeak: Boolean(profile?.auto_speak),
    },
    history,
    completedChallenges,
    totalPoints: Number(profile?.total_points) || 0,
    quizAttempts: Number(profile?.quiz_attempts) || 0,
    totalQuizCorrect: Number(profile?.total_quiz_correct) || 0,
    totalQuizQuestions: Number(profile?.total_quiz_questions) || 0,
  };
}

export async function syncProfileToDb(userId: string, state: AppState): Promise<void> {
  await supabase.from('profiles').upsert({
    id: userId,
    name: state.profile.name || 'STUDENT',
    email: state.profile.email || '',
    course: state.profile.course || 'BCA',
    level: state.preferences.level,
    language: state.preferences.language,
    theme: state.preferences.theme,
    auto_speak: state.preferences.autoSpeak,
    total_points: state.totalPoints,
    quiz_attempts: state.quizAttempts,
    total_quiz_correct: state.totalQuizCorrect,
    total_quiz_questions: state.totalQuizQuestions,
    updated_at: new Date().toISOString(),
  });
}

export async function upsertScanToDb(userId: string, record: ScanRecord): Promise<void> {
  await supabase.from('scans').upsert({
    id: record.id,
    user_id: userId,
    created_at: new Date(record.timestamp).toISOString(),
    thumbnail: record.thumbnail,
    level: record.level,
    language: record.language,
    result: record.result,
    saved: record.saved,
    quiz_score: record.quizScore ?? null,
    quiz_total: record.quizTotal ?? null,
  });
}

export async function updateScanSavedInDb(
  userId: string,
  scanId: string,
  saved: boolean
): Promise<void> {
  await supabase.from('scans').update({ saved }).eq('id', scanId).eq('user_id', userId);
}

export async function updateScanQuizInDb(
  userId: string,
  scanId: string,
  score: number,
  total: number
): Promise<void> {
  await supabase
    .from('scans')
    .update({ quiz_score: score, quiz_total: total })
    .eq('id', scanId)
    .eq('user_id', userId);
}

export async function deleteScanFromDb(userId: string, scanId: string): Promise<void> {
  await supabase.from('scans').delete().eq('id', scanId).eq('user_id', userId);
}

export async function clearScansFromDb(userId: string): Promise<void> {
  await supabase.from('scans').delete().eq('user_id', userId);
}

export async function upsertChallengeToDb(
  userId: string,
  completion: ChallengeCompletion
): Promise<void> {
  await supabase.from('challenge_completions').upsert({
    user_id: userId,
    challenge_id: completion.challengeId,
    completed_at: new Date(completion.timestamp).toISOString(),
    detected_object: completion.detectedObject,
    points_awarded: completion.pointsAwarded,
    thumbnail: completion.thumbnail,
    feedback: completion.feedback,
  });
}
