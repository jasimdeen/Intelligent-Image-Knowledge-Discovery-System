import { useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  Trash2,
  Camera,
  ChevronRight,
  Download,
  BarChart3,
  Image as ImageIcon,
  Search,
  HelpCircle,
  Award,
  RefreshCw,
} from 'lucide-react';
import type { Language, ScanRecord } from '../types';
import { CONFIDENCE_LABELS, SUBJECT_META, UI } from '../lib/i18n';

interface HistoryScreenProps {
  history: ScanRecord[];
  language: Language;
  quizAttempts?: number;
  totalQuizCorrect?: number;
  totalQuizQuestions?: number;
  onOpenScan: (id: string) => void;
  onToggleSave: (id: string) => void;
  onDelete: (id: string) => void;
  onClearAll?: () => void;
  onGoScan: () => void;
}

export function HistoryScreen({
  history,
  language,
  quizAttempts = 0,
  totalQuizCorrect = 0,
  totalQuizQuestions = 0,
  onOpenScan,
  onToggleSave,
  onDelete,
  onClearAll,
  onGoScan,
}: HistoryScreenProps) {
  const t = UI[language];
  const [filter, setFilter] = useState<'all' | 'saved'>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const items = filter === 'saved' ? history.filter((h) => h.saved) : history;
  const savedCount = history.filter((h) => h.saved).length;
  const objectsDetected = history.reduce(
    (sum, h) => sum + Math.max(1, h.result.subjects.length),
    0
  );
  const avgScore =
    totalQuizQuestions > 0
      ? Math.round((totalQuizCorrect / totalQuizQuestions) * 100)
      : 0;
  const overallProgress = Math.min(
    100,
    Math.round(history.length * 10 + savedCount * 10 + quizAttempts * 15)
  );

  return (
    <div className="space-y-6 animate-fade-slide">
      {/* Header + Progress Summary matching IIKDS Learning Hub video */}
      <section className="rounded-3xl bg-white dark:bg-[#10193a]/80 border border-slate-200 dark:border-white/15 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
              Student Activity Centre
            </p>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
              <BarChart3 className="w-6 h-6 text-indigo-500" />
              <span>My Learning Progress</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Track your image recognition activities, learning progress and quiz achievements.
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-800 dark:text-white text-xs font-semibold transition-colors self-start cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Learning Report (PDF)</span>
          </button>
        </div>

        {/* Summary stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
          {[
            { label: 'Images Analyzed', value: history.length, Icon: ImageIcon, color: 'text-blue-500' },
            { label: 'Objects Detected', value: objectsDetected, Icon: Search, color: 'text-emerald-500' },
            { label: 'Lessons Saved', value: savedCount, Icon: Bookmark, color: 'text-purple-500' },
            { label: 'Quizzes Attempted', value: quizAttempts, Icon: HelpCircle, color: 'text-pink-500' },
            { label: 'Average Quiz Score', value: `${avgScore}%`, Icon: Award, color: 'text-amber-500' },
          ].map(({ label, value, Icon, color }) => (
            <div
              key={label}
              className="rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 p-3.5"
            >
              <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-1">
                <Icon className={`w-3.5 h-3.5 ${color}`} />
                <span className="truncate">{label}</span>
              </div>
              <div className="font-display font-extrabold text-2xl font-mono-math text-slate-900 dark:text-white">
                {value}
              </div>
            </div>
          ))}
        </div>

        {/* Overall progress bar */}
        <div className="rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 p-4">
          <div className="flex items-center justify-between text-xs font-semibold mb-2">
            <span className="text-slate-700 dark:text-slate-200">Overall Learning Progress</span>
            <span className="font-mono-math text-emerald-600 dark:text-emerald-400">
              {overallProgress}%
            </span>
          </div>
          <div className="h-3 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2">
            {overallProgress >= 100
              ? 'Your learning progress is 100%. Keep learning and practising!'
              : 'Keep scanning objects and completing quizzes to reach 100%!'}
          </p>
        </div>
      </section>

      {/* AI Recognition Activities list */}
      <section className="rounded-3xl bg-white dark:bg-[#10193a]/80 border border-slate-200 dark:border-white/15 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
              AI Recognition Activities
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              View your previously analyzed images and detected objects.
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-white/10">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  filter === 'all'
                    ? 'bg-white dark:bg-indigo-600 text-indigo-700 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {t.filterAll} ({history.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter('saved')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  filter === 'saved'
                    ? 'bg-white dark:bg-indigo-600 text-indigo-700 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {t.filterSaved} ({savedCount})
              </button>
            </div>

            {onClearAll && history.length > 0 && !confirmClear && (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-300 text-xs font-semibold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Clear History</span>
              </button>
            )}

            {onClearAll && confirmClear && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClear(false);
                  }}
                  className="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold cursor-pointer"
                >
                  Confirm Clear
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-3 py-2 rounded-xl bg-slate-200 dark:bg-white/10 text-xs font-medium cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-white/20 p-10 text-center">
            <h3 className="font-semibold text-base text-slate-900 dark:text-white mb-1">
              {t.noScansYet}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-5">
              {t.noScansDesc}
            </p>
            <button
              type="button"
              onClick={onGoScan}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>{t.scanNow}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 p-4 flex items-center gap-4"
              >
                <button
                  type="button"
                  onClick={() => onOpenScan(item.id)}
                  className="w-16 h-16 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800 shrink-0 cursor-pointer"
                >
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
                </button>

                <button
                  type="button"
                  onClick={() => onOpenScan(item.id)}
                  className="flex-1 min-w-0 text-left cursor-pointer"
                >
                  <div className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                    {item.result.objectName || 'Scanned Object'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    {item.result.subjects
                      .map((s) => SUBJECT_META[s.id].labels[language])
                      .join(' · ')}
                  </div>
                  <div className="text-[11px] text-slate-400 dark:text-slate-400 mt-1">
                    {CONFIDENCE_LABELS[item.result.confidence][language]} ·{' '}
                    {new Date(item.timestamp).toLocaleString()}
                    {typeof item.quizScore === 'number' && typeof item.quizTotal === 'number'
                      ? ` · Quiz ${item.quizScore}/${item.quizTotal}`
                      : ''}
                  </div>
                </button>

                <div className="no-print flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleSave(item.id)}
                    aria-label={item.saved ? t.savedLesson : t.saveLesson}
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                      item.saved
                        ? 'text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-500/20'
                        : 'text-slate-400 hover:bg-slate-200/70 dark:hover:bg-white/10'
                    }`}
                  >
                    {item.saved ? (
                      <BookmarkCheck className="w-4 h-4" />
                    ) : (
                      <Bookmark className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    aria-label={t.delete}
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/20 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenScan(item.id)}
                    aria-label="Open scan"
                    className="w-8 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
