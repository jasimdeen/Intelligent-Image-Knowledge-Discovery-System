import { useEffect, useState } from 'react';
import type { AppPreferences, AppState, ChallengeCompletion, ScanRecord, Screen } from './types';
import {
  computeUpdatedStateForChallenge,
  computeUpdatedStateForScan,
  loadAppState,
  resetAppState,
  saveAppState,
} from './lib/storage';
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

const SCREEN_PATHS: Record<Screen, string> = {
  splash: '/',
  login: '/login',
  dashboard: '/dashboard',
  scan: '/upload',
  result: '/result',
  challenge: '/modules',
  history: '/history',
  progress: '/progress',
  settings: '/profile',
};

function parseRouteFromHash(): { screen: Screen | null; recordId: string | null } {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/') return { screen: 'splash', recordId: null };
  if (raw.startsWith('/result/')) {
    const recordId = decodeURIComponent(raw.slice('/result/'.length));
    return { screen: 'result', recordId: recordId || null };
  }
  const match = (Object.entries(SCREEN_PATHS) as Array<[Screen, string]>).find(
    ([, path]) => path === raw
  );
  return { screen: match ? match[0] : null, recordId: null };
}

function getInitialRoute(loggedIn: boolean, history: ScanRecord[]): { screen: Screen; recordId: string | null } {
  const { screen, recordId } = parseRouteFromHash();
  if (!loggedIn) {
    return {
      screen: screen === 'login' ? 'login' : 'splash',
      recordId: null,
    };
  }
  if (!screen || screen === 'splash' || screen === 'login') {
    return { screen: 'dashboard', recordId: null };
  }
  if (screen === 'result') {
    if (recordId && history.some((h) => h.id === recordId)) {
      return { screen: 'result', recordId };
    }
    return { screen: history.length > 0 ? 'result' : 'scan', recordId: history[0]?.id ?? null };
  }
  return { screen, recordId: null };
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [initialRoute] = useState(() => {
    const loaded = loadAppState();
    return getInitialRoute(loaded.profile.loggedIn, loaded.history);
  });
  const [screen, setScreen] = useState<Screen>(initialRoute.screen);
  const [activeRecordId, setActiveRecordId] = useState<string | null>(initialRoute.recordId);
  const [loginMode, setLoginMode] = useState<'login' | 'register'>('login');
  const [lastImage, setLastImage] = useState<ResizedImageResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);

  // Sync URL hash with current screen & record so refresh and back/forward work
  useEffect(() => {
    const targetHash =
      screen === 'result' && activeRecordId
        ? `#/result/${encodeURIComponent(activeRecordId)}`
        : `#${SCREEN_PATHS[screen]}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, [screen, activeRecordId]);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialRoute(state.profile.loggedIn, state.history);
      setScreen(next.screen);
      setActiveRecordId(next.recordId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [state.profile.loggedIn, state.history]);

  // Persist state to localStorage
  useEffect(() => {
    saveAppState(state);
  }, [state]);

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
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...patch },
    }));
  };

  const handleLoginComplete = (profile: { name: string; email: string; course: string }) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        name: profile.name,
        email: profile.email,
        course: profile.course,
        loggedIn: true,
      },
    }));
    setScreen('dashboard');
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

      setState((prev) => computeUpdatedStateForScan(prev, record));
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
    setState((prev) => ({
      ...prev,
      history: prev.history.map((h) =>
        h.id === id ? { ...h, saved: !h.saved } : h
      ),
    }));
  };

  const handleDeleteRecord = (id: string) => {
    setState((prev) => ({
      ...prev,
      history: prev.history.filter((h) => h.id !== id),
    }));
    if (activeRecordId === id) {
      setActiveRecordId(null);
      setScreen('history');
    }
  };

  const handleQuizComplete = (recordId: string, score: number, total: number) => {
    setState((prev) => ({
      ...prev,
      history: prev.history.map((h) =>
        h.id === recordId ? { ...h, quizScore: score, quizTotal: total } : h
      ),
      quizAttempts: prev.quizAttempts + 1,
      totalQuizCorrect: prev.totalQuizCorrect + score,
      totalQuizQuestions: prev.totalQuizQuestions + total,
      totalPoints: prev.totalPoints + score * 10,
    }));
  };

  const handleChallengeVerified = (completion: ChallengeCompletion) => {
    setState((prev) => computeUpdatedStateForChallenge(prev, completion));
  };

  const handleSignOut = () => {
    setState((prev) => {
      const nextState: AppState = {
        ...prev,
        profile: {
          ...prev.profile,
          loggedIn: false,
        },
      };
      saveAppState(nextState);
      return nextState;
    });
    setActiveRecordId(null);
    setScanError(null);
    setLoginMode('login');
    window.history.replaceState(null, '', '#/');
    setScreen('splash');
  };

  const handleOpenScan = (id: string) => {
    setActiveRecordId(id);
    setScreen('result');
  };

  const handleResetAll = () => {
    const fresh = resetAppState();
    setState(fresh);
    setActiveRecordId(null);
    setLastImage(null);
    setScreen('splash');
  };

  if (screen === 'splash') {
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

  if (screen === 'login') {
    return (
      <DemoLoginScreen
        initialName={state.profile.name}
        initialEmail={state.profile.email}
        initialCourse={state.profile.course}
        initialMode={loginMode}
        level={state.preferences.level}
        language={state.preferences.language}
        onLevelChange={(level) => updatePreferences({ level })}
        onLanguageChange={(language) => updatePreferences({ language })}
        onBack={() => setScreen('splash')}
        onComplete={handleLoginComplete}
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
          onClearAll={() => {
            setState((prev) => ({ ...prev, history: [] }));
            setActiveRecordId(null);
          }}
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
