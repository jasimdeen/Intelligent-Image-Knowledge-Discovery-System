import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Volume2,
  Square,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Loader2,
  Copy,
  Check,
  RefreshCw,
} from 'lucide-react';
import type { AnalysisResult, Language, QuizQuestion, ScanRecord } from '../types';
import { CONFIDENCE_LABELS, SUBJECT_META, UI } from '../lib/i18n';
import { translateAnalysisResult } from '../lib/api';
import { speakText, stopSpeech } from '../lib/speech';
import { KnowledgeMap } from './KnowledgeMap';

function textMatchesLanguage(text: string, target: Language): boolean {
  if (!text || !text.trim()) return true;
  if (target === 'ta') return /[\u0B80-\u0BFF]/.test(text);
  if (target === 'hi') return /[\u0900-\u097F]/.test(text);
  return !/[\u0B80-\u0BFF\u0900-\u097F]/.test(text);
}

const TRANS_CACHE_KEY = 'ikds_translation_cache_v1';

function loadCachedTranslation(key: string): AnalysisResult | null {
  try {
    const raw = localStorage.getItem(TRANS_CACHE_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, AnalysisResult>;
    return map[key] ?? null;
  } catch {
    return null;
  }
}

function saveCachedTranslation(key: string, value: AnalysisResult): void {
  try {
    const raw = localStorage.getItem(TRANS_CACHE_KEY);
    const map: Record<string, AnalysisResult> = raw ? JSON.parse(raw) : {};
    map[key] = value;
    // Keep last 20 cached translations to stay well under quota
    const keys = Object.keys(map);
    if (keys.length > 20) {
      delete map[keys[0]];
    }
    localStorage.setItem(TRANS_CACHE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage errors
  }
}

function shuffleQuizOptions(quiz: QuizQuestion[]): QuizQuestion[] {
  let prevTarget = -1;
  let slotPool: number[] = [];

  const nextSlot = (): number => {
    if (slotPool.length === 0) {
      slotPool = [0, 1, 2, 3];
      for (let i = slotPool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [slotPool[i], slotPool[j]] = [slotPool[j], slotPool[i]];
      }
      if (slotPool[0] === prevTarget) {
        [slotPool[0], slotPool[1]] = [slotPool[1], slotPool[0]];
      }
    }
    const slot = slotPool.shift()!;
    prevTarget = slot;
    return slot;
  };

  return quiz.map((q) => {
    if (q.options.length !== 4 || q.correctIndex < 0 || q.correctIndex > 3) {
      return q;
    }
    const correctText = q.options[q.correctIndex];
    const distractors = q.options.filter((_, idx) => idx !== q.correctIndex);
    for (let i = distractors.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [distractors[i], distractors[j]] = [distractors[j], distractors[i]];
    }
    const targetIndex = nextSlot();
    const newOptions = [...distractors];
    newOptions.splice(targetIndex, 0, correctText);
    return {
      ...q,
      options: newOptions,
      correctIndex: targetIndex,
    };
  });
}

type ResultTab = 'overview' | 'map' | 'quiz' | 'notes';

interface ResultScreenProps {
  record: ScanRecord;
  language: Language;
  autoSpeak: boolean;
  canReanalyze: boolean;
  isReanalyzing: boolean;
  onBack: () => void;
  onToggleSave: (id: string) => void;
  onConfirmObject: (confirmedName: string) => void;
  onQuizComplete: (recordId: string, score: number, total: number) => void;
  onScanAnother: () => void;
}

export function ResultScreen({
  record,
  language,
  autoSpeak,
  canReanalyze,
  isReanalyzing,
  onBack,
  onToggleSave,
  onConfirmObject,
  onQuizComplete,
  onScanAnother,
}: ResultScreenProps) {
  const t = UI[language];
  const [translationCache, setTranslationCache] = useState<Record<string, AnalysisResult>>({});
  const [isTranslating, setIsTranslating] = useState(false);
  const [translationError, setTranslationError] = useState<string | null>(null);
  const [retryTick, setRetryTick] = useState(0);

  const cacheKey = `${record.id}:${language}`;
  const persistedTranslation = loadCachedTranslation(cacheKey);
  const alreadyMatchesLanguage =
    textMatchesLanguage(record.result.summary, language) &&
    textMatchesLanguage(record.result.objectName, language);
  const result = alreadyMatchesLanguage
    ? record.result
    : translationCache[cacheKey] ?? persistedTranslation ?? record.result;

  const [activeTab, setActiveTab] = useState<ResultTab>('overview');
  const [speaking, setSpeaking] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [customName, setCustomName] = useState('');
  const [copiedNotes, setCopiedNotes] = useState(false);

  // Quiz state (shuffled so correct answers sit in varied option positions)
  const [shuffledQuiz, setShuffledQuiz] = useState<QuizQuestion[]>(() =>
    shuffleQuizOptions(record.result.quiz)
  );
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Automatically translate ALL scan details (A to Z) whenever the displayed text
  // is not actually in the selected language (even if record.language matched!)
  useEffect(() => {
    setTranslationError(null);
    if (!record.result.isClear) return;
    if (alreadyMatchesLanguage) {
      setIsTranslating(false);
      return;
    }
    if (translationCache[cacheKey] || persistedTranslation) {
      if (!translationCache[cacheKey] && persistedTranslation) {
        setTranslationCache((prev) => ({ ...prev, [cacheKey]: persistedTranslation }));
      }
      setIsTranslating(false);
      return;
    }

    let cancelled = false;
    setIsTranslating(true);
    translateAnalysisResult({
      targetLanguage: language,
      result: record.result,
    })
      .then((translated) => {
        if (cancelled) return;
        saveCachedTranslation(cacheKey, translated);
        setTranslationCache((prev) => ({
          ...prev,
          [cacheKey]: translated,
        }));
      })
      .catch(() => {
        if (cancelled) return;
        setTranslationError(
          language === 'ta'
            ? 'விவரங்களை மொழிபெயர்க்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.'
            : language === 'hi'
            ? 'विवरण का अनुवाद नहीं हो सका। कृपया पुनः प्रयास करें।'
            : 'Could not translate details right now. Please try again.'
        );
      })
      .finally(() => {
        if (!cancelled) setIsTranslating(false);
      });

    return () => {
      cancelled = true;
    };
  }, [record.id, language, cacheKey, alreadyMatchesLanguage, retryTick]);

  // Keep shuffled quiz synced when translated result arrives (preserving question option order when possible)
  useEffect(() => {
    if (isTranslating) return;
    setShuffledQuiz((prev) => {
      if (prev.length === result.quiz.length && prev.every((q, i) => q.id === result.quiz[i].id)) {
        // Already shuffled for this record — keep translated text aligned by question id
        return result.quiz;
      }
      return shuffleQuizOptions(result.quiz);
    });
  }, [result, isTranslating]);

  useEffect(() => {
    setShuffledQuiz(shuffleQuizOptions(record.result.quiz));
    setAnswers({});
    setQuizSubmitted(false);
    setActiveTab('overview');
    setVoiceNotice(null);
    stopSpeech();
    setSpeaking(false);

    if (autoSpeak && result.isClear && result.summary) {
      const res = speakText(
        `${result.objectName}. ${result.summary}`,
        language,
        () => setSpeaking(false),
        () => setSpeaking(false)
      );
      if (res.unsupported) {
        setVoiceNotice(t.voiceUnsupported);
      } else if (res.started) {
        setSpeaking(true);
      }
    }

    return () => {
      stopSpeech();
    };
  }, [record.id]);

  const handleToggleSpeak = (text: string) => {
    setVoiceNotice(null);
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
      setVoiceNotice(t.voiceUnsupported);
      setSpeaking(false);
    } else if (res.started) {
      setSpeaking(true);
    }
  };

  const handleQuizSubmit = () => {
    let correct = 0;
    for (const q of shuffledQuiz) {
      if (answers[q.id] === q.correctIndex) correct += 1;
    }
    setQuizSubmitted(true);
    onQuizComplete(record.id, correct, shuffledQuiz.length);
  };

  const handleCopyNotes = async () => {
    const text = `${result.objectName}\n\n${result.shortNotes.map((n) => `- ${n}`).join('\n')}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedNotes(true);
      setTimeout(() => setCopiedNotes(false), 1800);
    } catch {
      // Clipboard blocked in some contexts
    }
  };

  const confidenceStyle =
    result.confidence === 'High'
      ? { color: 'text-emerald-700 dark:text-emerald-300', Icon: CheckCircle2 }
      : result.confidence === 'Medium'
      ? { color: 'text-amber-700 dark:text-amber-300', Icon: AlertTriangle }
      : { color: 'text-rose-700 dark:text-rose-300', Icon: HelpCircle };
  const ConfIcon = confidenceStyle.Icon;

  // Unclear photo fallback screen
  if (!result.isClear) {
    return (
      <div className="max-w-2xl mx-auto space-y-5 animate-fade-slide">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer min-h-[40px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.navScan}</span>
        </button>

        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
          {record.thumbnail && (
            <div className="aspect-[16/9] bg-slate-950 flex items-center justify-center">
              <img
                src={record.thumbnail}
                alt="Unclear scanned image"
                className="w-full h-full object-contain opacity-80"
              />
            </div>
          )}
          <div className="p-6 sm:p-8 text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/50 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
            <h1 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2">
              {t.unclearTitle}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-6 leading-relaxed">
              {result.clarityIssue || t.scanSubtitle}
            </p>
            <button
              type="button"
              onClick={onScanAnother}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{t.retake}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fade-slide">
      {/* Back row */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer min-h-[40px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.retake}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleToggleSpeak(`${result.objectName}. ${result.summary}`)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-400 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer transition-colors"
          >
            {speaking ? <Square className="w-4 h-4 text-teal-600" /> : <Volume2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />}
            <span className="whitespace-nowrap">{speaking ? t.stopSpeaking : t.readAloud}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(record.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl border text-sm font-medium cursor-pointer transition-colors ${
              record.saved
                ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-indigo-300'
            }`}
          >
            {record.saved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            <span className="whitespace-nowrap">{record.saved ? t.savedLesson : t.saveLesson}</span>
          </button>
        </div>
      </div>

      {voiceNotice && (
        <div className="px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-xs">
          {voiceNotice}
        </div>
      )}

      {isTranslating && (
        <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-indigo-500/15 border border-indigo-400/30 text-indigo-700 dark:text-indigo-200 text-xs font-medium">
          <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          <span>
            {language === 'ta'
              ? 'அனைத்து விவரங்களும் தமிழில் மொழிபெயர்க்கப்படுகின்றன...'
              : language === 'hi'
              ? 'सभी विवरण हिन्दी में अनुवाद किए जा रहे हैं...'
              : 'Translating all details to English...'}
          </span>
        </div>
      )}

      {translationError && !isTranslating && (
        <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-200 text-xs">
          <span>{translationError}</span>
          <button
            type="button"
            onClick={() => setRetryTick((n) => n + 1)}
            className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold cursor-pointer whitespace-nowrap"
          >
            {t.retry}
          </button>
        </div>
      )}

      {/* Confirmation prompt if confidence is Low or model asked to confirm */}
      {result.needsConfirmation && (
        <div className="rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/80 p-4 sm:p-5 space-y-3">
          <div className="flex items-start gap-2.5">
            <HelpCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-semibold text-sm text-amber-900 dark:text-amber-200">
                {t.confirmTitle}
              </h2>
              <p className="text-xs text-amber-800/90 dark:text-amber-300/90 mt-0.5">
                {t.confirmSubtitle}
              </p>
            </div>
          </div>

          {canReanalyze ? (
            <div className="space-y-3">
              {result.suggestedAlternatives.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {result.suggestedAlternatives.map((alt) => (
                    <button
                      key={alt}
                      type="button"
                      disabled={isReanalyzing}
                      onClick={() => onConfirmObject(alt)}
                      className="px-3.5 py-2 min-h-[38px] rounded-xl bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-amber-100 dark:hover:bg-amber-900/40 cursor-pointer disabled:opacity-50"
                    >
                      {alt}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder={t.customObjectPlaceholder}
                  className="flex-1 px-3.5 py-2.5 min-h-[42px] rounded-xl bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  disabled={isReanalyzing || !customName.trim()}
                  onClick={() => onConfirmObject(customName.trim())}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold cursor-pointer disabled:opacity-50"
                >
                  {isReanalyzing && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span className="whitespace-nowrap">{t.confirmButton}</span>
                </button>
              </div>
            </div>
          ) : (
            <p className="text-xs text-amber-800 dark:text-amber-300">
              {t.retake} to re-analyze this photo with confirmation.
            </p>
          )}
        </div>
      )}

      {/* Main Object Header Card */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
        {record.thumbnail && (
          <div className="md:col-span-4 bg-slate-950 flex items-center justify-center min-h-[200px]">
            <img
              src={record.thumbnail}
              alt={result.objectName}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className={`${record.thumbnail ? 'md:col-span-8' : 'md:col-span-12'} p-5 sm:p-7 flex flex-col justify-center`}>
          <div className={`inline-flex items-center gap-1.5 text-xs font-semibold mb-2 ${confidenceStyle.color}`}>
            <ConfIcon className="w-4 h-4 shrink-0" />
            <span>{CONFIDENCE_LABELS[result.confidence][language]}</span>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
            <span className="text-slate-500 dark:text-slate-400 font-normal">
              {record.level === 'school' ? t.school : t.college}
            </span>
          </div>

          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mb-2.5">
            {result.objectName}
          </h1>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-2xl">
            {result.summary}
          </p>

          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {t.relevantSubjects}:
            </span>
            {result.subjects.map((sub, i) => (
              <span key={sub.id} className="inline-flex items-center gap-3">
                <span className={SUBJECT_META[sub.id].text + ' font-medium'}>
                  {SUBJECT_META[sub.id].labels[language]}
                </span>
                {i < result.subjects.length - 1 && (
                  <span aria-hidden="true">·</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Tabs */}
      <div className="flex items-center gap-1 p-1 rounded-2xl bg-slate-200/70 dark:bg-slate-800/80 overflow-x-auto">
        {([
          { id: 'overview' as ResultTab, label: t.tabOverview },
          { id: 'map' as ResultTab, label: t.tabMap },
          { id: 'quiz' as ResultTab, label: `${t.tabQuiz} (${result.quiz.length})` },
          { id: 'notes' as ResultTab, label: t.tabNotes },
        ]).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 min-w-[92px] py-2.5 px-3 min-h-[42px] rounded-xl text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-slide">
          {result.subjects.map((subject) => {
            const meta = SUBJECT_META[subject.id];
            return (
              <div
                key={subject.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <h2 className={`font-display font-bold text-lg ${meta.text}`}>
                      {subject.title || meta.labels[language]}
                    </h2>
                    <span className="text-xs text-slate-400 dark:text-slate-500">
                      {meta.labels[language]}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                    {subject.relevanceReason}
                  </p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                    {subject.overview}
                  </p>
                  <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                    {subject.nodes.map((node) => (
                      <div key={node.id}>
                        <div className="text-sm font-semibold text-slate-900 dark:text-white">
                          {node.label}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-0.5">
                          {node.explanation}
                        </p>
                        {node.keyFormulaOrFact && (
                          <div className="text-xs font-mono-math text-indigo-600 dark:text-indigo-400 mt-1">
                            {node.keyFormulaOrFact}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'map' && (
        <div className="animate-fade-slide">
          <KnowledgeMap
            objectName={result.objectName}
            subjects={result.subjects}
            language={language}
            onVoiceUnsupported={() => setVoiceNotice(t.voiceUnsupported)}
          />
        </div>
      )}

      {activeTab === 'quiz' && (
        <div className="max-w-3xl mx-auto space-y-4 animate-fade-slide">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
              {t.quizTitle}
            </h2>
            {quizSubmitted && (
              <span className="text-sm font-semibold text-teal-700 dark:text-teal-300 font-mono-math">
                {t.quizResult}:{' '}
                {shuffledQuiz.filter((q) => answers[q.id] === q.correctIndex).length}/
                {shuffledQuiz.length}
              </span>
            )}
          </div>

          {shuffledQuiz.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 text-sm text-slate-500">
              No quiz questions available for this scan.
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {shuffledQuiz.map((q, idx) => {
                  const chosen = answers[q.id];
                  const isCorrect = chosen === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5"
                    >
                      <p className={`text-xs font-semibold mb-1.5 ${SUBJECT_META[q.subject].text}`}>
                        {idx + 1}. {SUBJECT_META[q.subject].labels[language]}
                      </p>
                      <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white mb-3.5 leading-snug">
                        {q.question}
                      </h3>
                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const selected = chosen === optIdx;
                          let style =
                            'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-indigo-300';
                          if (quizSubmitted) {
                            if (optIdx === q.correctIndex) {
                              style =
                                'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                            } else if (selected && optIdx !== q.correctIndex) {
                              style =
                                'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-900 dark:text-rose-200';
                            }
                          } else if (selected) {
                            style =
                              'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-900 dark:text-indigo-200';
                          }
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={quizSubmitted}
                              onClick={() =>
                                setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                              }
                              className={`w-full text-left px-4 py-3 min-h-[44px] rounded-xl border text-sm transition-colors cursor-pointer disabled:cursor-default ${style}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted && (
                        <div
                          className={`mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs leading-relaxed ${
                            isCorrect
                              ? 'text-emerald-700 dark:text-emerald-300'
                              : 'text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          <span className="font-semibold">
                            {isCorrect
                              ? language === 'ta'
                                ? 'சரி · '
                                : language === 'hi'
                                ? 'सही · '
                                : 'Correct · '
                              : language === 'ta'
                              ? 'விளக்கம் · '
                              : language === 'hi'
                              ? 'व्याख्या · '
                              : 'Explanation · '}
                          </span>
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-3 pt-2">
                {!quizSubmitted ? (
                  <button
                    type="button"
                    disabled={Object.keys(answers).length < shuffledQuiz.length}
                    onClick={handleQuizSubmit}
                    className="px-6 py-3 min-h-[48px] rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {t.quizSubmit}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setShuffledQuiz(shuffleQuizOptions(result.quiz));
                      setAnswers({});
                      setQuizSubmitted(false);
                    }}
                    className="px-6 py-3 min-h-[48px] rounded-2xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {t.quizRetake}
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {activeTab === 'notes' && (
        <div className="max-w-3xl mx-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-7 animate-fade-slide">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
              {t.notesTitle}
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleToggleSpeak(result.shortNotes.join('. '))}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 text-xs font-semibold cursor-pointer"
              >
                {speaking ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{speaking ? t.stopSpeaking : t.readAloud}</span>
              </button>
              <button
                type="button"
                onClick={handleCopyNotes}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold cursor-pointer"
              >
                {copiedNotes ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>
                  {copiedNotes
                    ? language === 'ta'
                      ? 'நகலெடுக்கப்பட்டது'
                      : language === 'hi'
                      ? 'कॉपी हो गया'
                      : 'Copied'
                    : language === 'ta'
                    ? 'நகலெடு'
                    : language === 'hi'
                    ? 'कॉपी'
                    : 'Copy'}
                </span>
              </button>
            </div>
          </div>

          <ul className="space-y-3 divide-y divide-slate-100 dark:divide-slate-800">
            {result.shortNotes.map((note, idx) => (
              <li
                key={idx}
                className={`text-sm text-slate-700 dark:text-slate-300 leading-relaxed flex gap-3 ${
                  idx > 0 ? 'pt-3' : ''
                }`}
              >
                <span className="font-mono-math text-xs font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
