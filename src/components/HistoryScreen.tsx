import { useState } from 'react';
import { Bookmark, BookmarkCheck, Trash2, Camera, ChevronRight } from 'lucide-react';
import type { Language, ScanRecord } from '../types';
import { CONFIDENCE_LABELS, SUBJECT_META, UI } from '../lib/i18n';

interface HistoryScreenProps {
  history: ScanRecord[];
  language: Language;
  onOpenScan: (id: string) => void;
  onToggleSave: (id: string) => void;
  onDelete: (id: string) => void;
  onGoScan: () => void;
}

export function HistoryScreen({
  history,
  language,
  onOpenScan,
  onToggleSave,
  onDelete,
  onGoScan,
}: HistoryScreenProps) {
  const t = UI[language];
  const [filter, setFilter] = useState<'all' | 'saved'>('all');

  const items = filter === 'saved' ? history.filter((h) => h.saved) : history;

  return (
    <div className="space-y-5 animate-fade-slide">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white">
          {t.historyTitle}
        </h1>

        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 self-start">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3.5 py-2 min-h-[38px] rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filter === 'all'
                ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {t.filterAll} ({history.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('saved')}
            className={`px-3.5 py-2 min-h-[38px] rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filter === 'saved'
                ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {t.filterSaved} ({history.filter((h) => h.saved).length})
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center">
          <h2 className="font-semibold text-base text-slate-900 dark:text-white mb-1">
            {t.noScansYet}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-5">
            {t.noScansDesc}
          </p>
          <button
            type="button"
            onClick={onGoScan}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold cursor-pointer"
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
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex items-center gap-4"
            >
              <button
                type="button"
                onClick={() => onOpenScan(item.id)}
                className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0 cursor-pointer"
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
                <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                  {CONFIDENCE_LABELS[item.result.confidence][language]} ·{' '}
                  {new Date(item.timestamp).toLocaleDateString()}
                  {typeof item.quizScore === 'number' && typeof item.quizTotal === 'number'
                    ? ` · Quiz ${item.quizScore}/${item.quizTotal}`
                    : ''}
                </div>
              </button>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleSave(item.id)}
                  aria-label={item.saved ? t.savedLesson : t.saveLesson}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                    item.saved
                      ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60'
                      : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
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
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenScan(item.id)}
                  aria-label="Open scan"
                  className="w-8 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
