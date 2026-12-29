import { useState, type ReactNode } from 'react';
import {
  LayoutDashboard,
  Upload,
  BookOpen,
  History,
  User,
  Brain,
  Sparkles,
  Sun,
  Moon,
  Menu,
  X,
  LogOut,
} from 'lucide-react';
import type { Language, Screen, Theme } from '../types';
import { LANGUAGE_NAMES } from '../lib/i18n';
import { EXTRA_UI } from '../lib/i18nExtra';

interface AppShellProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
  language: Language;
  onLanguageChange?: (lang: Language) => void;
  theme: Theme;
  profileName?: string;
  onToggleTheme: () => void;
  onSignOut?: () => void;
  children: ReactNode;
}

export function AppShell({
  activeScreen,
  onNavigate,
  language,
  onLanguageChange,
  theme,
  profileName,
  onToggleTheme,
  onSignOut,
  children,
}: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const x = EXTRA_UI[language];

  const navItems: Array<{
    id: string;
    screen: Screen;
    label: string;
    Icon: typeof LayoutDashboard;
    matchScreens: Screen[];
  }> = [
    { id: 'dashboard', screen: 'dashboard', label: x.sideDashboard, Icon: LayoutDashboard, matchScreens: ['dashboard'] },
    { id: 'upload', screen: 'scan', label: x.sideUpload, Icon: Upload, matchScreens: ['scan'] },
    { id: 'modules', screen: 'challenge', label: x.sideModules, Icon: BookOpen, matchScreens: ['challenge'] },
    { id: 'history', screen: 'history', label: x.sideHistory, Icon: History, matchScreens: ['history'] },
    { id: 'profile', screen: 'settings', label: x.sideProfile, Icon: User, matchScreens: ['settings'] },
    { id: 'interactive', screen: 'progress', label: x.sideInteractive, Icon: Sparkles, matchScreens: ['progress'] },
    { id: 'ai', screen: 'result', label: x.sideAI, Icon: Brain, matchScreens: ['result'] },
  ];

  const handleNav = (screen: Screen) => {
    setMobileOpen(false);
    onNavigate(screen);
  };

  const isDark = theme === 'dark';

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <button
        type="button"
        onClick={() => handleNav('dashboard')}
        className="flex items-center gap-3 px-4 py-5 text-left cursor-pointer"
      >
        <div className="leading-tight">
          <div className={`font-display font-extrabold text-xl tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            IIKDS
          </div>
          <div className={`text-[11px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {x.brandSub}
          </div>
        </div>
      </button>

      <nav className="flex-1 px-3 py-2 space-y-1.5 overflow-y-auto" aria-label="Sidebar navigation">
        {navItems.map(({ id, screen, label, Icon, matchScreens }) => {
          const active = matchScreens.includes(activeScreen);
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleNav(screen)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/30'
                  : isDark
                  ? 'text-slate-300 hover:text-white hover:bg-white/8'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-[18px] h-[18px] shrink-0" />
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom controls including live language switcher */}
      <div className={`p-3 border-t space-y-2 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
        {onLanguageChange && (
          <div className={`grid grid-cols-3 gap-1 p-1 rounded-xl ${isDark ? 'bg-white/8' : 'bg-slate-100'}`}>
            {(['en', 'ta', 'hi'] as Language[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onLanguageChange(lang)}
                className={`py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  language === lang
                    ? 'bg-blue-600 text-white shadow-sm'
                    : isDark
                    ? 'text-slate-300 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lang === 'en' ? 'EN' : LANGUAGE_NAMES[lang]}
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={onToggleTheme}
          className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
            isDark
              ? 'text-slate-300 hover:text-white hover:bg-white/8'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          <span>{isDark ? x.lightModeLabel : x.darkModeLabel}</span>
        </button>

        {onSignOut && (
          <button
            type="button"
            onClick={onSignOut}
            className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
              isDark
                ? 'text-rose-300 hover:text-rose-200 hover:bg-rose-500/10'
                : 'text-rose-600 hover:bg-rose-50'
            }`}
          >
            <LogOut className="w-4 h-4" />
            <span>{x.signOutLabel}</span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen flex ${isDark ? 'iikds-cosmic-bg text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <aside
        className={`hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 z-30 border-r ${
          isDark ? 'bg-[#090f26]/90 border-white/10 backdrop-blur-xl' : 'bg-white border-slate-200'
        }`}
      >
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className={`relative z-10 w-64 max-w-[82vw] h-full border-r ${isDark ? 'bg-[#090f26] border-white/10' : 'bg-white border-slate-200'}`}>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="absolute top-4 right-3 w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        <header
          className={`lg:hidden sticky top-0 z-20 h-14 px-4 flex items-center justify-between border-b backdrop-blur-md ${
            isDark ? 'bg-[#090f26]/85 border-white/10' : 'bg-white/90 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="w-9 h-9 rounded-lg flex items-center justify-center cursor-pointer hover:bg-white/10"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-display font-extrabold text-lg">IIKDS</span>
          </div>

          <div className="flex items-center gap-2">
            {profileName && (
              <span className="text-xs font-semibold truncate max-w-[120px] opacity-80">
                {profileName}
              </span>
            )}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-lg flex items-center justify-center cursor-pointer hover:bg-white/10"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>

        <footer className={`py-5 px-6 text-center text-xs border-t ${isDark ? 'border-white/10 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
          {x.footer}
        </footer>
      </div>
    </div>
  );
}
