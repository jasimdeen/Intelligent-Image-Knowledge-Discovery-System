import { useRef, useState, type ChangeEvent } from 'react';
import {
  Camera,
  Upload,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Trophy,
  X,
  RefreshCw,
} from 'lucide-react';
import type {
  ChallengeCompletion,
  ChallengeItem,
  ChallengeVerifyResult,
  Language,
  Level,
} from '../types';
import { CHALLENGES } from '../lib/challenges';
import { SUBJECT_META, UI } from '../lib/i18n';
import { resizeImageFile, type ResizedImageResult } from '../lib/imageUtils';
import { verifyChallengeImage, ApiError } from '../lib/api';

interface ChallengeScreenProps {
  language: Language;
  level: Level;
  completedChallenges: Record<string, ChallengeCompletion>;
  onChallengeVerified: (completion: ChallengeCompletion) => void;
}

export function ChallengeScreen({
  language,
  level,
  completedChallenges,
  onChallengeVerified,
}: ChallengeScreenProps) {
  const t = UI[language];
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [activeChallenge, setActiveChallenge] = useState<ChallengeItem>(CHALLENGES[0]);
  const [preview, setPreview] = useState<ResizedImageResult | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifyResult, setVerifyResult] = useState<ChallengeVerifyResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSelectChallenge = (item: ChallengeItem) => {
    setActiveChallenge(item);
    setPreview(null);
    setVerifyResult(null);
    setError(null);
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setVerifyResult(null);
    try {
      const resized = await resizeImageFile(file);
      setPreview(resized);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not read photo.');
    }
    e.target.value = '';
  };

  const handleVerify = async () => {
    if (!preview) return;
    setIsVerifying(true);
    setError(null);
    try {
      const res = await verifyChallengeImage({
        imageBase64: preview.base64,
        mimeType: preview.mimeType,
        challengeTitle: activeChallenge.title.en,
        challengePrompt: activeChallenge.prompt.en,
        targetConcept: activeChallenge.targetConcept,
        level,
        language,
      });
      setVerifyResult(res);
      if (res.isClear && res.matched && res.pointsAwarded > 0) {
        onChallengeVerified({
          challengeId: activeChallenge.id,
          timestamp: Date.now(),
          detectedObject: res.detectedObject,
          pointsAwarded: res.pointsAwarded,
          thumbnail: preview.thumbnail,
          feedback: res.feedback,
        });
      }
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : 'Could not verify the photo right now. Please try again.'
      );
    } finally {
      setIsVerifying(false);
    }
  };

  const completed = completedChallenges[activeChallenge.id];

  return (
    <div className="space-y-6 animate-fade-slide">
      {/* Header Banner */}
      <div className="rounded-3xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800 relative">
        <img
          src="/src/assets/images/challenge_lever_desk_1798450661908.jpg"
          alt="Everyday STEM objects including ruler, scissors, magnifying glass, plant, and beaker"
          referrerPolicy="no-referrer"
          className="w-full h-44 sm:h-52 object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/20 flex flex-col justify-end p-5 sm:p-7">
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">
            {t.challengeTitle}
          </h1>
          <p className="text-sm text-slate-200 mt-1 max-w-2xl">
            {t.challengeSubtitle}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Challenge list */}
        <div className="lg:col-span-5 space-y-2.5">
          {CHALLENGES.map((item) => {
            const meta = SUBJECT_META[item.subject];
            const isSelected = activeChallenge.id === item.id;
            const done = completedChallenges[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectChallenge(item)}
                className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-500 dark:border-indigo-400'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-0.5 flex items-center gap-2">
                      <span className={`font-semibold ${meta.text}`}>
                        {meta.labels[language]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-math">{item.points} pts</span>
                    </div>
                    <div className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                      {item.title[language]}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 line-clamp-1">
                      {item.prompt[language]}
                    </div>
                  </div>
                  {done && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Challenge Verification Stage */}
        <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-5">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className={`text-xs font-semibold ${SUBJECT_META[activeChallenge.subject].text}`}>
                {SUBJECT_META[activeChallenge.subject].labels[language]} · {activeChallenge.points} pts
              </span>
              {completed && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>{t.completed} (+{completed.pointsAwarded})</span>
                </span>
              )}
            </div>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
              {activeChallenge.prompt[language]}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">
              {activeChallenge.hint[language]}
            </p>
          </div>

          {error && (
            <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="flex-1">{error}</span>
              <button
                type="button"
                onClick={() => setError(null)}
                aria-label={t.close}
                className="cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Upload / Preview */}
          {preview ? (
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-[16/10] flex items-center justify-center">
                <img
                  src={preview.dataUrl}
                  alt="Challenge submission preview"
                  className="w-full h-full object-contain"
                />
                {isVerifying && (
                  <div className="absolute inset-0 bg-slate-950/65 flex flex-col items-center justify-center text-white">
                    <Loader2 className="w-8 h-8 animate-spin text-teal-300 mb-2" />
                    <span className="text-sm font-medium">{t.verifying}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={isVerifying}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-medium cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>{t.retake}</span>
                </button>
                <button
                  type="button"
                  disabled={isVerifying}
                  onClick={handleVerify}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold cursor-pointer disabled:opacity-50"
                >
                  {isVerifying && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{t.verifyPhoto}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 p-8 text-center">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center mx-auto mb-3">
                <Camera className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>{t.uploadImage}</span>
              </button>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={handleFileChange}
          />

          {/* Verification Result */}
          {verifyResult && (
            <div
              className={`rounded-2xl p-5 border animate-gentle-pop ${
                verifyResult.matched
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800'
                  : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800'
              }`}
            >
              <div className="flex items-start gap-3">
                {verifyResult.matched ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3
                      className={`font-semibold text-base ${
                        verifyResult.matched
                          ? 'text-emerald-900 dark:text-emerald-200'
                          : 'text-amber-900 dark:text-amber-200'
                      }`}
                    >
                      {verifyResult.detectedObject || (verifyResult.matched ? t.completed : t.retry)}
                    </h3>
                    {verifyResult.matched && verifyResult.pointsAwarded > 0 && (
                      <span className="font-mono-math text-sm font-bold text-emerald-700 dark:text-emerald-300">
                        +{verifyResult.pointsAwarded} pts
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {verifyResult.feedback}
                  </p>
                  {verifyResult.howItWorks && (
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                      {verifyResult.howItWorks}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
