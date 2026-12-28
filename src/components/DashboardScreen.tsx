import { Camera, Trophy, ArrowRight, Bookmark, ChevronRight } from 'lucide-react';
import type { AppState, Screen } from '../types';
import { CONFIDENCE_LABELS, SUBJECT_META, UI } from '../lib/i18n';
import { CHALLENGES } from '../lib/challenges';

interface DashboardScreenProps {
  state: AppState;
  onNavigate: (screen: Screen) => void;
  onOpenScan: (id: string) => void;
}

export function DashboardScreen({
  state,
  onNavigate,
  onOpenScan,
}: DashboardScreenProps) {
  const lang = state.preferences.language;
  const t = UI[lang];
  const quizAvg =
    state.totalQuizQuestions > 0
      ? `${Math.round((state.totalQuizCorrect / state.totalQuizQuestions) * 100)}%`
      : '—';
  const completedCount = Object.keys(state.completedChallenges).length;
  const recent = state.history.slice(0, 4);

  return (
    <div className="space-y-6 animate-fade-slide">
      {/* Greeting + Hero 2-column split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-sm font-medium text-teal-600 dark:text-teal-400 mb-2">
              {t.dashboardGreeting}, {state.profile.name || 'Explorer'} ·{' '}
              {state.preferences.level === 'school' ? t.school : t.college}
            </p>
            <h1 className="font-display font-bold text-2xl sm:text-4xl text-slate-900 dark:text-white leading-tight mb-3">
              {t.heroTitle}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
              {t.heroSubtitle}
            </p>
          </div>

          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => onNavigate('scan')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-2xl bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white text-sm font-semibold transition-all cursor-pointer"
            >
              <Camera className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap">{t.scanNow}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('challenge')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-colors cursor-pointer"
            >
              <Trophy className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
              <span className="whitespace-nowrap">{t.tryChallenge}</span>
            </button>
          </div>
        </div>

        {/* Hero visual card */}
        <div className="lg:col-span-5 rounded-3xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800 relative min-h-[200px]">
          <img
            src="/src/assets/images/science_hero_discovery_1798450661126.jpg"
            alt="Botanical leaf, optical prism, and compass on laboratory desk"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent flex items-end p-5">
            <div className="text-white">
              <p className="text-xs text-teal-300 font-medium mb-0.5">
                {CHALLENGES[0].title[lang]}
              </p>
              <p className="text-sm font-semibold">
                {CHALLENGES[0].prompt[lang]}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4-column stat strip below hero */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[
          { label: t.statPoints, value: String(state.totalPoints), accent: 'text-indigo-600 dark:text-indigo-400' },
          { label: t.statScans, value: String(state.history.length), accent: 'text-slate-900 dark:text-white' },
          { label: t.statChallenges, value: `${completedCount}/${CHALLENGES.length}`, accent: 'text-teal-600 dark:text-teal-400' },
          { label: t.statQuizAvg, value: quizAvg, accent: 'text-slate-900 dark:text-white' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5"
          >
            <div className={`font-display font-bold text-2xl sm:text-3xl font-mono-math ${stat.accent}`}>
              {stat.value}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Discoveries */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
            {t.recentScans}
          </h2>
          {state.history.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer whitespace-nowrap"
            >
              <span>{t.viewAll}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {recent.length === 0 ? (
          <div className="py-10 px-4 text-center rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-dashed border-slate-200 dark:border-slate-700">
            <h3 className="font-semibold text-base text-slate-900 dark:text-white mb-1">
              {t.noScansYet}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-5">
              {t.noScansDesc}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('scan')}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>{t.scanNow}</span>
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {recent.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenScan(item.id)}
                className="w-full py-3.5 flex items-center gap-4 text-left hover:bg-slate-50/80 dark:hover:bg-slate-800/40 -mx-2 px-2 rounded-xl transition-colors cursor-pointer"
              >
                <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800 shrink-0">
                  {item.thumbnail ? (
                    <img
                      src={item.thumbnail}
                      alt={item.result.objectName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                      <Camera className="w-5 h-5" />
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                      {item.result.objectName || 'Scanned Object'}
                    </span>
                    {item.saved && (
                      <Bookmark className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                    )}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    {item.result.subjects
                      .map((s) => SUBJECT_META[s.id].labels[lang])
                      .join(' · ')}
                    {item.result.subjects.length > 0 ? ' · ' : ''}
                    {CONFIDENCE_LABELS[item.result.confidence][lang]}
                  </div>
                </div>

                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
