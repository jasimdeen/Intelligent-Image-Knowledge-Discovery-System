import type { ReactNode } from 'react';
import {
  Home,
  Camera,
  Trophy,
  History,
  BarChart3,
  Settings,
  Sun,
  Moon,
  Compass,
} from 'lucide-react';
import type { Language, Screen, Theme } from '../types';
import { UI } from '../lib/i18n';

interface AppShellProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
  language: Language;
  theme: Theme;
  onToggleTheme: () => void;
  children: ReactNode;
}

export function AppShell({
  activeScreen,
  onNavigate,
  language,
  theme,
  onToggleTheme,
  children,
}: AppShellProps) {
  const t = UI[language];

  const navItems: Array<{ id: Screen; label: string; Icon: typeof Home }> = [
    { id: 'dashboard', label: t.navHome, Icon: Home },
    { id: 'challenge', label: t.navChallenge, Icon: Trophy },
    { id: 'scan', label: t.navScan, Icon: Camera },
    { id: 'history', label: t.navHistory, Icon: History },
    { id: 'progress', label: t.navProgress, Icon: BarChart3 },
  ];

  const isNavActive = (id: Screen) => {
    if (id === 'scan' && activeScreen === 'result') return true;
    return activeScreen === id;
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Compact sticky top bar (<= 56px) */}
      <header className="sticky top-0 z-30 h-14 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="w-full max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2 text-slate-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
          >
            <Compass className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span className="font-display font-bold text-base tracking-tight truncate max-w-[190px] sm:max-w-none">
              {t.appName}
            </span>
          </button>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('settings')}
              aria-label={t.settingsTitle}
              className={`w-10 h-10 min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                activeScreen === 'settings'
                  ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main scrollable content with bottom nav clearance */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-24">
        {children}
      </main>

      {/* Fixed Bottom Navigation Dock (compact 64px height) */}
      <nav
        aria-label="Primary navigation"
        className="fixed bottom-0 left-0 right-0 z-40 pb-safe bg-white/92 dark:bg-slate-900/92 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800/80 md:bg-transparent md:dark:bg-transparent md:border-t-0 md:pointer-events-none md:pb-4"
      >
        <div className="w-full max-w-xl mx-auto grid grid-cols-5 h-16 items-center px-1 md:pointer-events-auto md:bg-white/92 md:dark:bg-slate-900/92 md:backdrop-blur-md md:border md:border-slate-200 md:dark:border-slate-800 md:rounded-2xl md:shadow-lg md:shadow-slate-900/5">
          {navItems.map(({ id, label, Icon }) => {
            const active = isNavActive(id);
            const isCenterScan = id === 'scan';
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className={`flex flex-col items-center justify-center min-h-[48px] px-1 transition-colors cursor-pointer ${
                  isCenterScan
                    ? ''
                    : active
                    ? 'text-indigo-600 dark:text-indigo-400'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {isCenterScan ? (
                  <span
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-transform active:scale-95 ${
                      active
                        ? 'bg-teal-600 text-white shadow-sm'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                ) : (
                  <>
                    <Icon className="w-5 h-5" strokeWidth={active ? 2.4 : 1.9} />
                    <span className="text-[11px] font-medium mt-1 truncate max-w-full leading-none">
                      {label}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
