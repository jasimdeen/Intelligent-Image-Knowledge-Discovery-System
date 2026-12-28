import { useMemo, useState } from 'react';
import { Volume2, Square, X } from 'lucide-react';
import type { KnowledgeNode, Language, SubjectModule } from '../types';
import { SUBJECT_META, UI } from '../lib/i18n';
import { speakText, stopSpeech } from '../lib/speech';

interface KnowledgeMapProps {
  objectName: string;
  subjects: SubjectModule[];
  language: Language;
  onVoiceUnsupported: () => void;
}

type SelectedItem =
  | { kind: 'subject'; subject: SubjectModule }
  | { kind: 'node'; subject: SubjectModule; node: KnowledgeNode };

export function KnowledgeMap({
  objectName,
  subjects,
  language,
  onVoiceUnsupported,
}: KnowledgeMapProps) {
  const t = UI[language];
  const [selected, setSelected] = useState<SelectedItem | null>(
    subjects[0] ? { kind: 'subject', subject: subjects[0] } : null
  );
  const [speaking, setSpeaking] = useState(false);

  // Radial SVG coordinates in 720x520 viewBox
  const cx = 360;
  const cy = 260;
  const subjectRadius = 148;
  const nodeRadius = 232;

  const layout = useMemo(() => {
    const count = Math.max(1, subjects.length);
    return subjects.map((subject, sIdx) => {
      // Spread nicely around the center, starting from top-left for balanced symmetry
      const baseAngle = count === 1
        ? -Math.PI / 2
        : count === 2
        ? sIdx === 0 ? Math.PI : 0
        : -Math.PI / 2 + (sIdx * 2 * Math.PI) / count;

      const sx = cx + subjectRadius * Math.cos(baseAngle);
      const sy = cy + subjectRadius * Math.sin(baseAngle);

      const nCount = subject.nodes.length;
      const spread = count === 1 ? 1.4 : count === 2 ? 1.15 : 0.72;
      const nodes = subject.nodes.map((node, nIdx) => {
        const offset = nCount === 1 ? 0 : ((nIdx / (nCount - 1)) - 0.5) * spread;
        const nAngle = baseAngle + offset;
        return {
          node,
          x: Math.max(76, Math.min(644, cx + nodeRadius * Math.cos(nAngle))),
          y: Math.max(46, Math.min(474, cy + nodeRadius * Math.sin(nAngle))),
        };
      });

      return { subject, sx, sy, nodes };
    });
  }, [subjects]);

  const handleSpeak = (text: string) => {
    if (speaking) {
      stopSpeech();
      setSpeaking(false);
      return;
    }
    const res = speakText(
      text,
      language,
      () => setSpeaking(false),
      () => setSpeaking(false)
    );
    if (res.unsupported) {
      onVoiceUnsupported();
      setSpeaking(false);
    } else if (res.started) {
      setSpeaking(true);
    }
  };

  const selectItem = (item: SelectedItem) => {
    stopSpeech();
    setSpeaking(false);
    setSelected(item);
  };

  const truncate = (str: string, max: number) =>
    str.length > max ? `${str.slice(0, max - 1)}…` : str;

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600 dark:text-slate-400">
        {t.mapInstruction}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Interactive Radial Map Stage */}
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 sm:p-4 overflow-hidden">
          <div className="w-full overflow-x-auto">
            <svg
              viewBox="0 0 720 520"
              className="w-full h-auto min-w-[300px] select-none"
              role="img"
              aria-label={`Interactive knowledge map for ${objectName}`}
            >
              {/* Subtle orbital guide rings */}
              <circle
                cx={cx}
                cy={cy}
                r={subjectRadius}
                fill="none"
                className="stroke-slate-200/70 dark:stroke-slate-800"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <circle
                cx={cx}
                cy={cy}
                r={nodeRadius}
                fill="none"
                className="stroke-slate-200/50 dark:stroke-slate-800/70"
                strokeWidth="1"
                strokeDasharray="2 8"
              />

              {/* Connectors: Object -> Subject -> Concept Nodes */}
              {layout.map(({ subject, sx, sy, nodes }) => {
                const meta = SUBJECT_META[subject.id];
                const isSubActive = selected?.subject.id === subject.id;
                return (
                  <g key={`lines-${subject.id}`}>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={sx}
                      y2={sy}
                      stroke={meta.color}
                      strokeOpacity={isSubActive ? 0.9 : 0.35}
                      strokeWidth={isSubActive ? 3 : 2}
                    />
                    {nodes.map(({ node, x, y }) => {
                      const isNodeActive =
                        selected?.kind === 'node' && selected.node.id === node.id;
                      return (
                        <line
                          key={`line-${subject.id}-${node.id}`}
                          x1={sx}
                          y1={sy}
                          x2={x}
                          y2={y}
                          stroke={meta.color}
                          strokeOpacity={isNodeActive ? 0.95 : isSubActive ? 0.55 : 0.22}
                          strokeWidth={isNodeActive ? 2.5 : 1.5}
                        />
                      );
                    })}
                  </g>
                );
              })}

              {/* Concept Nodes (Outer Ring) */}
              {layout.map(({ subject, nodes }) => {
                const meta = SUBJECT_META[subject.id];
                return nodes.map(({ node, x, y }) => {
                  const active =
                    selected?.kind === 'node' && selected.node.id === node.id;
                  return (
                    <g
                      key={`node-${subject.id}-${node.id}`}
                      transform={`translate(${x}, ${y})`}
                      onClick={() => selectItem({ kind: 'node', subject, node })}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          selectItem({ kind: 'node', subject, node });
                        }
                      }}
                    >
                      <rect
                        x={-68}
                        y={-18}
                        width={136}
                        height={36}
                        rx={12}
                        className={
                          active
                            ? 'fill-slate-900 dark:fill-white'
                            : 'fill-white dark:fill-slate-800'
                        }
                        stroke={meta.color}
                        strokeWidth={active ? 2.5 : 1.5}
                      />
                      <text
                        x={0}
                        y={4}
                        textAnchor="middle"
                        fontSize={11.5}
                        fontWeight={600}
                        className={
                          active
                            ? 'fill-white dark:fill-slate-950'
                            : 'fill-slate-800 dark:fill-slate-100'
                        }
                      >
                        {truncate(node.label, 18)}
                      </text>
                    </g>
                  );
                });
              })}

              {/* Subject Nodes (Middle Ring) */}
              {layout.map(({ subject, sx, sy }) => {
                const meta = SUBJECT_META[subject.id];
                const active =
                  selected?.kind === 'subject' && selected.subject.id === subject.id;
                return (
                  <g
                    key={`sub-${subject.id}`}
                    transform={`translate(${sx}, ${sy})`}
                    onClick={() => selectItem({ kind: 'subject', subject })}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        selectItem({ kind: 'subject', subject });
                      }
                    }}
                  >
                    <rect
                      x={-54}
                      y={-21}
                      width={108}
                      height={42}
                      rx={14}
                      fill={meta.color}
                      stroke={active ? '#0f172a' : 'transparent'}
                      strokeWidth={active ? 2.5 : 0}
                    />
                    <text
                      x={0}
                      y={5}
                      textAnchor="middle"
                      fontSize={12.5}
                      fontWeight={700}
                      fill="#ffffff"
                    >
                      {truncate(subject.title || meta.labels[language], 14)}
                    </text>
                  </g>
                );
              })}

              {/* Center Object Node */}
              <g transform={`translate(${cx}, ${cy})`}>
                <circle r={54} className="fill-indigo-600/12 dark:fill-indigo-400/15" />
                <circle r={46} className="fill-indigo-600 dark:fill-indigo-500" />
                <text
                  x={0}
                  y={4}
                  textAnchor="middle"
                  fontSize={12.5}
                  fontWeight={700}
                  fill="#ffffff"
                >
                  {truncate(objectName, 14)}
                </text>
              </g>
            </svg>
          </div>

          {/* Tappable horizontal fallback list for effortless thumb access */}
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2">
            {subjects.map((subject) => {
              const meta = SUBJECT_META[subject.id];
              const isSelected = selected?.subject.id === subject.id;
              return (
                <button
                  key={`chip-${subject.id}`}
                  type="button"
                  onClick={() => selectItem({ kind: 'subject', subject })}
                  className={`px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                    isSelected
                      ? `${meta.bgLight} ${meta.bgDark} ${meta.border} ${meta.text}`
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {subject.title || meta.labels[language]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Explanation Deck */}
        <div className="lg:col-span-5 flex flex-col">
          {selected ? (
            <div className="flex-1 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 flex flex-col justify-between animate-fade-slide">
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <p
                      className={`text-xs font-semibold mb-1 ${
                        SUBJECT_META[selected.subject.id].text
                      }`}
                    >
                      {SUBJECT_META[selected.subject.id].labels[language]}
                      {selected.kind === 'node' ? ` · ${selected.subject.title}` : ''}
                    </p>
                    <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white leading-snug">
                      {selected.kind === 'subject'
                        ? selected.subject.title
                        : selected.node.label}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      stopSpeech();
                      setSpeaking(false);
                      setSelected(null);
                    }}
                    aria-label={t.close}
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {selected.kind === 'subject' ? (
                  <div className="space-y-4">
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {selected.subject.overview}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {selected.subject.relevanceReason}
                    </p>

                    <div className="pt-2 space-y-2">
                      {selected.subject.nodes.map((node) => (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => selectItem({ kind: 'node', subject: selected.subject, node })}
                          className="w-full text-left px-4 py-3 min-h-[44px] rounded-xl bg-slate-50 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 transition-colors cursor-pointer"
                        >
                          <div className="text-sm font-semibold text-slate-900 dark:text-white">
                            {node.label}
                          </div>
                          {node.keyFormulaOrFact && (
                            <div className="text-xs font-mono-math text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                              {node.keyFormulaOrFact}
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {selected.node.explanation}
                    </p>
                    {selected.node.keyFormulaOrFact && (
                      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                        <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                          Key Equation / Fact
                        </div>
                        <div className="text-sm font-mono-math font-medium text-indigo-700 dark:text-indigo-300 break-words">
                          {selected.node.keyFormulaOrFact}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="pt-5 mt-5 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleSpeak(
                      selected.kind === 'subject'
                        ? `${selected.subject.title}. ${selected.subject.overview}`
                        : `${selected.node.label}. ${selected.node.explanation} ${selected.node.keyFormulaOrFact}`
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  {speaking ? <Square className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  <span>{speaking ? t.stopSpeaking : t.readAloud}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 p-6 flex items-center justify-center text-center text-sm text-slate-500 dark:text-slate-400">
              {t.mapInstruction}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
