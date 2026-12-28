import { useState } from 'react';
import { Sun, Moon, BookOpen, GraduationCap, Trash2, LogOut } from 'lucide-react';
import type { AppPreferences, Language, Level, Theme } from '../types';
import { LANGUAGE_NAMES, UI } from '../lib/i18n';

interface SettingsScreenProps {
  profileName: string;
  preferences: AppPreferences;
  onUpdatePreferences: (patch: Partial<AppPreferences>) => void;
  onSwitchProfile: () => void;
  onResetData: () => void;
}

export function SettingsScreen({
  profileName,
  preferences,
  onUpdatePreferences,
  onSwitchProfile,
  onResetData,
}: SettingsScreenProps) {
  const t = UI[preferences.language];
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="max-w-2xl mx-auto space-y-5 animate-fade-slide">
      <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white">
        {t.settingsTitle}
      </h1>

      {/* Profile summary */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Active Profile</p>
          <p className="font-display font-bold text-lg text-slate-900 dark:text-white mt-0.5">
            {profileName || 'Student Explorer'}
          </p>
        </div>
        <button
          type="button"
          onClick={onSwitchProfile}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-sm font-medium text-slate-800 dark:text-slate-100 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span className="whitespace-nowrap">{t.signOut}</span>
        </button>
      </div>

      {/* Learning Preferences */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-6">
        {/* Level */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2.5">
            {t.chooseLevel}
          </label>
          <div className="grid grid-cols-2 gap-3">
            {([
              { id: 'school' as Level, label: t.school, Icon: BookOpen },
              { id: 'college' as Level, label: t.college, Icon: GraduationCap },
            ]).map(({ id, label, Icon }) => {
              const active = preferences.level === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onUpdatePreferences({ level: id })}
                  className={`flex items-center justify-center gap-2 py-3 px-4 min-h-[46px] rounded-2xl border text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-700 dark:text-indigo-300'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Language */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2.5">
            {t.chooseLanguage}
          </label>
          <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800">
            {(['en', 'ta', 'hi'] as Language[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onUpdatePreferences({ language: lang })}
                className={`py-2.5 px-3 min-h-[44px] rounded-xl text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                  preferences.language === lang
                    ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {LANGUAGE_NAMES[lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Theme */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2.5">
            {t.themeLabel}
          </label>
          <div className="grid grid-cols-2 gap-3">
            {([
              { id: 'light' as Theme, label: t.lightMode, Icon: Sun },
              { id: 'dark' as Theme, label: t.darkMode, Icon: Moon },
            ]).map(({ id, label, Icon }) => {
              const active = preferences.theme === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onUpdatePreferences({ theme: id })}
                  className={`flex items-center justify-center gap-2 py-3 px-4 min-h-[46px] rounded-2xl border text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-teal-50 dark:bg-teal-950/50 border-teal-500 text-teal-700 dark:text-teal-300'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Auto read-aloud toggle */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
          <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
            {t.autoSpeakLabel}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={preferences.autoSpeak}
            onClick={() => onUpdatePreferences({ autoSpeak: !preferences.autoSpeak })}
            className={`relative w-12 h-7 rounded-full transition-colors cursor-pointer shrink-0 ${
              preferences.autoSpeak
                ? 'bg-teal-600'
                : 'bg-slate-300 dark:bg-slate-700'
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white transition-transform ${
                preferences.autoSpeak ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Reset Local Data */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer min-h-[40px]"
          >
            <Trash2 className="w-4 h-4" />
            <span>{t.clearData}</span>
          </button>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-slate-700 dark:text-slate-300">
              {t.clearDataConfirm}
            </p>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onResetData();
                  setConfirmReset(false);
                }}
                className="px-4 py-2.5 min-h-[42px] rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold cursor-pointer"
              >
                {t.clearData}
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-4 py-2.5 min-h-[42px] rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-medium cursor-pointer"
              >
                {t.close}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
