import { useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Cell,
  CartesianGrid,
} from 'recharts';
import type { AppState, SubjectId } from '../types';
import { ALL_SUBJECT_IDS, SUBJECT_META, UI } from '../lib/i18n';
import { CHALLENGES } from '../lib/challenges';

interface ProgressScreenProps {
  state: AppState;
}

export function ProgressScreen({ state }: ProgressScreenProps) {
  const lang = state.preferences.language;
  const t = UI[lang];

  const subjectData = useMemo(() => {
    const counts = {} as Record<SubjectId, number>;
    for (const id of ALL_SUBJECT_IDS) counts[id] = 0;
    for (const item of state.history) {
      for (const s of item.result.subjects) {
        counts[s.id] = (counts[s.id] || 0) + 1;
      }
    }
    const explored = ALL_SUBJECT_IDS.filter((id) => counts[id] > 0);
    const idsToShow = explored.length > 0 ? explored : ALL_SUBJECT_IDS.slice(0, 4);
    return idsToShow.map((id) => ({
      id,
      name: SUBJECT_META[id].labels[lang],
      count: counts[id],
      color: SUBJECT_META[id].color,
    }));
  }, [state.history, lang]);

  const timelineData = useMemo(() => {
    const events: Array<{ timestamp: number; pts: number; label: string }> = [];
    for (const item of state.history) {
      if (item.result.isClear) {
        events.push({
          timestamp: item.timestamp,
          pts: 25,
          label: new Date(item.timestamp).toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
          }),
        });
      }
      if (typeof item.quizScore === 'number') {
        events.push({
          timestamp: item.timestamp + 1,
          pts: item.quizScore * 10,
          label: new Date(item.timestamp).toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
          }),
        });
      }
    }
    for (const c of Object.values(state.completedChallenges)) {
      events.push({
        timestamp: c.timestamp,
        pts: c.pointsAwarded,
        label: new Date(c.timestamp).toLocaleDateString(undefined, {
          month: 'short',
          day: 'numeric',
        }),
      });
    }
    events.sort((a, b) => a.timestamp - b.timestamp);

    let running = 0;
    const points = events.map((ev, idx) => {
      running += ev.pts;
      return { idx: idx + 1, label: ev.label, total: running };
    });
    return points;
  }, [state.history, state.completedChallenges]);

  const quizAvg =
    state.totalQuizQuestions > 0
      ? Math.round((state.totalQuizCorrect / state.totalQuizQuestions) * 100)
      : 0;

  return (
    <div className="space-y-6 animate-fade-slide">
      <div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white">
          {t.progressTitle}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          {t.progressSubtitle}
        </p>
      </div>

      {/* Summary metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[
          { label: t.statPoints, value: String(state.totalPoints), color: 'text-indigo-600 dark:text-indigo-400' },
          { label: t.statScans, value: String(state.history.length), color: 'text-slate-900 dark:text-white' },
          { label: t.statChallenges, value: `${Object.keys(state.completedChallenges).length}/${CHALLENGES.length}`, color: 'text-teal-600 dark:text-teal-400' },
          { label: t.statQuizAvg, value: state.totalQuizQuestions > 0 ? `${quizAvg}%` : '—', color: 'text-slate-900 dark:text-white' },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5"
          >
            <div className={`font-display font-bold text-2xl sm:text-3xl font-mono-math ${card.color}`}>
              {card.value}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {card.label}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Points Cumulative Chart */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
          <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4">
            {t.pointsOverTime}
          </h2>
          {timelineData.length === 0 ? (
            <div className="h-60 flex items-center justify-center text-sm text-slate-500 dark:text-slate-400 text-center px-4">
              {t.noScansDesc}
            </div>
          ) : (
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timelineData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                  <defs>
                    <linearGradient id="pointsFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 11, fill: '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: '1px solid rgba(148,163,184,0.3)',
                      backgroundColor: '#0f172a',
                      color: '#fff',
                      fontSize: 12,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="total"
                    stroke="#4f46e5"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#pointsFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Subjects Explored Chart */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
          <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4">
            {t.subjectsExplored}
          </h2>
          {state.history.length === 0 ? (
            <div className="h-60 flex items-center justify-center text-sm text-slate-500 dark:text-slate-400 text-center px-4">
              {t.noScansDesc}
            </div>
          ) : (
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subjectData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11, fill: '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 11, fill: '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: '1px solid rgba(148,163,184,0.3)',
                      backgroundColor: '#0f172a',
                      color: '#fff',
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="count" radius={[10, 10, 0, 0]}>
                    {subjectData.map((entry) => (
                      <Cell key={entry.id} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
