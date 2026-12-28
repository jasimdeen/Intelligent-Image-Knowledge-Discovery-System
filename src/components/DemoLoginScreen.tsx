import { useState, type FormEvent } from 'react';
import { ArrowRight, BookOpen, GraduationCap, Compass } from 'lucide-react';
import type { Language, Level } from '../types';
import { LANGUAGE_NAMES, UI } from '../lib/i18n';

interface DemoLoginScreenProps {
  initialName: string;
  level: Level;
  language: Language;
  onLevelChange: (level: Level) => void;
  onLanguageChange: (lang: Language) => void;
  onComplete: (name: string) => void;
}

export function DemoLoginScreen({
  initialName,
  level,
  language,
  onLevelChange,
  onLanguageChange,
  onComplete,
}: DemoLoginScreenProps) {
  const t = UI[language];
  const [name, setName] = useState(initialName);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onComplete(name.trim() || 'Student');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm animate-gentle-pop">
        {/* Left visual editorial panel on desktop */}
        <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-8 bg-slate-900 text-white">
          <img
            src="/src/assets/images/science_hero_discovery_1798450661126.jpg"
            alt="Botanical leaf, prism, and compass on laboratory desk"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/55 to-slate-900/40" />

          <div className="relative z-10 flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center">
              <Compass className="w-5 h-5 text-teal-300" />
            </div>
            <span className="font-display font-semibold text-base">{t.appName}</span>
          </div>

          <div className="relative z-10">
            <p className="text-sm font-medium text-teal-300 mb-2">School & College Learning</p>
            <h2 className="font-display font-bold text-2xl leading-snug mb-3">
              {t.heroTitle}
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              {t.heroSubtitle}
            </p>
          </div>
        </div>

        {/* Right form panel */}
        <div className="lg:col-span-7 p-6 sm:p-10">
          <div className="flex items-center gap-2.5 lg:hidden mb-6">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center">
              <Compass className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <span className="font-display font-semibold text-base text-slate-900 dark:text-white">
              {t.appName}
            </span>
          </div>

          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mb-2">
            {t.demoLoginTitle}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-7 leading-relaxed">
            {t.demoLoginSubtitle}
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label
                htmlFor="student-name"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
              >
                {t.studentNameLabel}
              </label>
              <input
                id="student-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.studentNamePlaceholder}
                maxLength={40}
                className="w-full px-4 py-3 min-h-[48px] rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-shadow"
              />
            </div>

            {/* Study Level */}
            <div>
              <span className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                {t.chooseLevel}
              </span>
              <div className="grid grid-cols-2 gap-3">
                {([
                  { id: 'school' as Level, label: t.school, desc: t.schoolDesc, Icon: BookOpen },
                  { id: 'college' as Level, label: t.college, desc: t.collegeDesc, Icon: GraduationCap },
                ]).map(({ id, label, desc, Icon }) => {
                  const active = level === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onLevelChange(id)}
                      className={`text-left p-4 rounded-2xl border transition-all cursor-pointer min-h-[84px] ${
                        active
                          ? 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-500 dark:border-indigo-400'
                          : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            active
                              ? 'text-indigo-600 dark:text-indigo-400'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        />
                        <span
                          className={`font-semibold text-sm ${
                            active
                              ? 'text-indigo-900 dark:text-indigo-200'
                              : 'text-slate-900 dark:text-slate-100'
                          }`}
                        >
                          {label}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
                        {desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Language */}
            <div>
              <span className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                {t.chooseLanguage}
              </span>
              <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800">
                {(['en', 'ta', 'hi'] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => onLanguageChange(lang)}
                    className={`py-2.5 px-3 min-h-[44px] rounded-xl text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                      language === lang
                        ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {LANGUAGE_NAMES[lang]}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-2xl bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white font-semibold text-sm transition-all cursor-pointer"
              >
                <span className="whitespace-nowrap">{t.enterApp}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onComplete('Guest Explorer')}
                className="px-5 py-3.5 min-h-[48px] rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-medium text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.quickDemo}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
