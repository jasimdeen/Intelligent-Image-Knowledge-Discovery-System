import { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import type { AppPreferences, AppState, ChallengeCompletion, ScanRecord, Screen, SubjectId } from './types';
import {
  computeUpdatedStateForChallenge,
  computeUpdatedStateForScan,
  DEFAULT_STATE,
  saveAppState,
} from './lib/storage';
import { supabase } from './lib/supabase';
import {
  clearScansFromDb,
  deleteScanFromDb,
  loadUserAppState,
  syncProfileToDb,
  updateScanQuizInDb,
  updateScanSavedInDb,
  upsertChallengeToDb,
  upsertScanToDb,
} from './lib/db';
import { analyzeImage, ApiError } from './lib/api';
import type { ResizedImageResult } from './lib/imageUtils';
import { SplashScreen } from './components/SplashScreen';
import { DemoLoginScreen } from './components/DemoLoginScreen';
import { AppShell } from './components/AppShell';
import { DashboardScreen } from './components/DashboardScreen';
import { ScanScreen } from './components/ScanScreen';
import { ResultScreen } from './components/ResultScreen';
import { ChallengeScreen } from './components/ChallengeScreen';
import { HistoryScreen } from './components/HistoryScreen';
import { ProgressScreen } from './components/ProgressScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { Loader2 } from 'lucide-react';

const PROTECTED_SCREENS = new Set<Screen>([
  'dashboard',
  'scan',
  'result',
  'challenge',
  'history',
  'progress',
  'settings',
]);

function parseHashRoute(loggedIn: boolean): { screen: Screen; recordId: string | null } {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  const [segment, param] = raw.split('/');

  if (!loggedIn) {
    if (segment === 'login' || segment === 'register') {
      return { screen: 'login', recordId: null };
    }
    return { screen: 'splash', recordId: null };
  }

  if (segment === 'result' && param) {
    return { screen: 'result', recordId: decodeURIComponent(param) };
  }
  if (PROTECTED_SCREENS.has(segment as Screen)) {
    return { screen: segment as Screen, recordId: null };
  }
  if (segment === 'login') {
    return { screen: 'login', recordId: null };
  }
  return { screen: 'dashboard', recordId: null };
}

function buildHashRoute(screen: Screen, recordId: string | null): string {
  if (screen === 'splash') return '#home';
  if (screen === 'result' && recordId) return `#result/${encodeURIComponent(recordId)}`;
  return `#${screen}`;
}

export default function App() {
  const [authReady, setAuthReady] = useState(false);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [state, setState] = useState<AppState>(DEFAULT_STATE);
  const [screen, setScreen] = useState<Screen>('splash');
  const [activeRecordId, setActiveRecordId] = useState<string | null>(null);
  const [loginMode, setLoginMode] = useState<'login' | 'register'>(() =>
    window.location.hash.includes('register') ? 'register' : 'login'
  );
  const [lastImage, setLastImage] = useState<ResizedImageResult | null>(null);
  const [selectedSubjects, setSelectedSubjects] = useState<SubjectId[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);

  // Hydrate Supabase Auth session on mount and subscribe to changes
  useEffect(() => {
    let cancelled = false;

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (cancelled) return;
      if (session?.user) {
        setAuthUser(session.user);
        const loaded = await loadUserAppState(session.user);
        if (cancelled) return;
        setState(loaded);
        const route = parseHashRoute(true);
        setScreen(route.screen === 'splash' || route.screen === 'login' ? 'dashboard' : route.screen);
        setActiveRecordId(route.recordId);
      } else {
        setAuthUser(null);
        const route = parseHashRoute(false);
        setScreen(route.screen);
      }
      setAuthReady(true);
    });

    const { data: subscription } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' || !session?.user) {
        setAuthUser(null);
        setState(DEFAULT_STATE);
        setActiveRecordId(null);
      }
    });

    return () => {
      cancelled = true;
      subscription.subscription.unsubscribe();
    };
  }, []);

  // Keep local cache updated for fast UI
  useEffect(() => {
    if (authReady) saveAppState(state);
  }, [state, authReady]);

  // Keep URL hash synced with current screen so refresh stays on the same page
  useEffect(() => {
    if (!authReady) return;
    const nextHash = buildHashRoute(screen, activeRecordId);
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, [screen, activeRecordId, authReady]);

  // Handle browser back/forward buttons
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute(Boolean(authUser));
      setScreen(parsed.screen);
      if (parsed.recordId) {
        setActiveRecordId(parsed.recordId);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [authUser]);

  // Sync Tailwind dark mode class & document lang for Tamil/Hindi font switching
  useEffect(() => {
    const root = document.documentElement;
    if (state.preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.lang = state.preferences.language;
  }, [state.preferences.theme, state.preferences.language]);

  const updatePreferences = (patch: Partial<AppPreferences>) => {
    setState((prev) => {
      const next: AppState = {
        ...prev,
        preferences: { ...prev.preferences, ...patch },
      };
      if (authUser) {
        void syncProfileToDb(authUser.id, next);
      }
      return next;
    });
  };

  const handleAuthSuccess = async (
    user: User,
    profileMeta?: { name: string; course: string }
  ) => {
    setAuthUser(user);
    const loaded = await loadUserAppState(user, profileMeta);
    const merged: AppState = {
      ...loaded,
      preferences: {
        ...loaded.preferences,
        level: state.preferences.level,
        language: state.preferences.language,
      },
    };
    setState(merged);
    void syncProfileToDb(user.id, merged);
    setScreen('dashboard');
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setAuthUser(null);
    setState((prev) => ({
      ...DEFAULT_STATE,
      preferences: prev.preferences,
    }));
    setActiveRecordId(null);
    setScanError(null);
    setLoginMode('login');
    setScreen('splash');
  };

  const handleAnalyze = async (image: ResizedImageResult, confirmedObject?: string) => {
    setIsAnalyzing(true);
    setScanError(null);
    setLastImage(image);
    try {
      const result = await analyzeImage({
        imageBase64: image.base64,
        mimeType: image.mimeType,
        level: state.preferences.level,
        language: state.preferences.language,
        confirmedObject,
        selectedSubjects: selectedSubjects.length > 0 ? selectedSubjects : undefined,
      });

      const id =
        confirmedObject && activeRecordId
          ? activeRecordId
          : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

      const existing = state.history.find((h) => h.id === id);
      const record: ScanRecord = {
        id,
        timestamp: Date.now(),
        thumbnail: image.thumbnail,
        level: state.preferences.level,
        language: state.preferences.language,
        result,
        saved: existing?.saved ?? false,
      };

      setState((prev) => {
        const next = computeUpdatedStateForScan(prev, record);
        if (authUser) {
          void upsertScanToDb(authUser.id, record);
          void syncProfileToDb(authUser.id, next);
        }
        return next;
      });
      setActiveRecordId(record.id);
      setScreen('result');
    } catch (err) {
      setScanError(
        err instanceof ApiError
          ? err.message
          : 'Could not analyze the image right now. Please try again.'
      );
      if (screen !== 'scan') {
        setScreen('scan');
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleToggleSave = (id: string) => {
    setState((prev) => {
      const target = prev.history.find((h) => h.id === id);
      const nextSaved = !target?.saved;
      if (authUser) {
        void updateScanSavedInDb(authUser.id, id, nextSaved);
      }
      return {
        ...prev,
        history: prev.history.map((h) =>
          h.id === id ? { ...h, saved: nextSaved } : h
        ),
      };
    });
  };

  const handleDeleteRecord = (id: string) => {
    setState((prev) => ({
      ...prev,
      history: prev.history.filter((h) => h.id !== id),
    }));
    if (authUser) {
      void deleteScanFromDb(authUser.id, id);
    }
    if (activeRecordId === id) {
      setActiveRecordId(null);
      setScreen('history');
    }
  };

  const handleClearAllScans = () => {
    setState((prev) => ({ ...prev, history: [] }));
    setActiveRecordId(null);
    if (authUser) {
      void clearScansFromDb(authUser.id);
    }
  };

  const handleQuizComplete = (recordId: string, score: number, total: number) => {
    setState((prev) => {
      const next: AppState = {
        ...prev,
        history: prev.history.map((h) =>
          h.id === recordId ? { ...h, quizScore: score, quizTotal: total } : h
        ),
        quizAttempts: prev.quizAttempts + 1,
        totalQuizCorrect: prev.totalQuizCorrect + score,
        totalQuizQuestions: prev.totalQuizQuestions + total,
        totalPoints: prev.totalPoints + score * 10,
      };
      if (authUser) {
        void updateScanQuizInDb(authUser.id, recordId, score, total);
        void syncProfileToDb(authUser.id, next);
      }
      return next;
    });
  };

  const handleChallengeVerified = (completion: ChallengeCompletion) => {
    setState((prev) => {
      const next = computeUpdatedStateForChallenge(prev, completion);
      if (authUser) {
        void upsertChallengeToDb(authUser.id, completion);
        void syncProfileToDb(authUser.id, next);
      }
      return next;
    });
  };

  const handleOpenScan = (id: string) => {
    setActiveRecordId(id);
    setScreen('result');
  };

  const handleResetAll = async () => {
    if (authUser) {
      await clearScansFromDb(authUser.id);
    }
    await handleSignOut();
  };

  if (!authReady) {
    return (
      <div className="min-h-screen iikds-cosmic-bg flex items-center justify-center text-white">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-400" />
      </div>
    );
  }

  if (screen === 'splash' || !authUser && screen !== 'login') {
    return (
      <SplashScreen
        language={state.preferences.language}
        onLanguageChange={(language) => updatePreferences({ language })}
        onContinue={() => {
          setLoginMode('login');
          setScreen('login');
        }}
        onOpenRegister={() => {
          setLoginMode('register');
          setScreen('login');
        }}
      />
    );
  }

  if (screen === 'login' || !authUser) {
    return (
      <DemoLoginScreen
        initialCourse={state.profile.course}
        initialMode={loginMode}
        level={state.preferences.level}
        language={state.preferences.language}
        onLevelChange={(level) => updatePreferences({ level })}
        onLanguageChange={(language) => updatePreferences({ language })}
        onBack={() => setScreen('splash')}
        onAuthSuccess={handleAuthSuccess}
      />
    );
  }

  const activeRecord = activeRecordId
    ? state.history.find((h) => h.id === activeRecordId) ?? null
    : null;

  return (
    <AppShell
      activeScreen={screen}
      onNavigate={(next) => {
        setScanError(null);
        setScreen(next);
      }}
      language={state.preferences.language}
      onLanguageChange={(language) => updatePreferences({ language })}
      theme={state.preferences.theme}
      profileName={state.profile.name}
      onToggleTheme={() =>
        updatePreferences({
          theme: state.preferences.theme === 'dark' ? 'light' : 'dark',
        })
      }
      onSignOut={handleSignOut}
    >
      {screen === 'dashboard' && (
        <DashboardScreen
          state={state}
          onNavigate={setScreen}
          onOpenScan={handleOpenScan}
          onQuickAnalyze={(img) => handleAnalyze(img)}
        />
      )}

      {screen === 'scan' && (
        <ScanScreen
          language={state.preferences.language}
          level={state.preferences.level}
          selectedSubjects={selectedSubjects}
          onSelectedSubjectsChange={setSelectedSubjects}
          isAnalyzing={isAnalyzing}
          error={scanError}
          onAnalyze={(img) => handleAnalyze(img)}
          onClearError={() => setScanError(null)}
        />
      )}

      {screen === 'result' && activeRecord && (
        <ResultScreen
          record={activeRecord}
          language={state.preferences.language}
          autoSpeak={state.preferences.autoSpeak}
          canReanalyze={Boolean(lastImage && lastImage.thumbnail === activeRecord.thumbnail)}
          isReanalyzing={isAnalyzing}
          onBack={() => setScreen('scan')}
          onToggleSave={handleToggleSave}
          onConfirmObject={(name) => {
            if (lastImage) {
              handleAnalyze(lastImage, name);
            }
          }}
          onQuizComplete={handleQuizComplete}
          onScanAnother={() => setScreen('scan')}
        />
      )}

      {screen === 'result' && !activeRecord && (
        <ScanScreen
          language={state.preferences.language}
          level={state.preferences.level}
          selectedSubjects={selectedSubjects}
          onSelectedSubjectsChange={setSelectedSubjects}
          isAnalyzing={isAnalyzing}
          error={scanError}
          onAnalyze={(img) => handleAnalyze(img)}
          onClearError={() => setScanError(null)}
        />
      )}

      {screen === 'challenge' && (
        <ChallengeScreen
          language={state.preferences.language}
          level={state.preferences.level}
          completedChallenges={state.completedChallenges}
          onChallengeVerified={handleChallengeVerified}
        />
      )}

      {screen === 'history' && (
        <HistoryScreen
          history={state.history}
          language={state.preferences.language}
          quizAttempts={state.quizAttempts}
          totalQuizCorrect={state.totalQuizCorrect}
          totalQuizQuestions={state.totalQuizQuestions}
          onOpenScan={handleOpenScan}
          onToggleSave={handleToggleSave}
          onDelete={handleDeleteRecord}
          onClearAll={handleClearAllScans}
          onGoScan={() => setScreen('scan')}
        />
      )}

      {screen === 'progress' && <ProgressScreen state={state} />}

      {screen === 'settings' && (
        <SettingsScreen
          profileName={state.profile.name}
          preferences={state.preferences}
          onUpdatePreferences={updatePreferences}
          onSwitchProfile={handleSignOut}
          onResetData={handleResetAll}
        />
      )}
    </AppShell>
  );
}
