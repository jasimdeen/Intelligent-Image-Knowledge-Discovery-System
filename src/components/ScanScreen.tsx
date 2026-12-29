import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  Camera,
  Upload,
  RefreshCw,
  AlertCircle,
  WifiOff,
  Loader2,
  X,
  ScanLine,
} from 'lucide-react';
import type { Language, Level, SubjectId } from '../types';
import { ALL_SUBJECT_IDS, SUBJECT_META, UI } from '../lib/i18n';
import { resizeImageFile, resizeVideoFrame, type ResizedImageResult } from '../lib/imageUtils';

interface ScanScreenProps {
  language: Language;
  level: Level;
  selectedSubjects: SubjectId[];
  onSelectedSubjectsChange: (subjects: SubjectId[]) => void;
  isAnalyzing: boolean;
  error: string | null;
  onAnalyze: (image: ResizedImageResult) => void;
  onClearError: () => void;
}

export function ScanScreen({
  language,
  level,
  selectedSubjects,
  onSelectedSubjectsChange,
  isAnalyzing,
  error,
  onAnalyze,
  onClearError,
}: ScanScreenProps) {
  const t = UI[language];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [preview, setPreview] = useState<ResizedImageResult | null>(null);
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const startCamera = async () => {
    onClearError();
    setCameraError(null);
    setPreview(null);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError(t.cameraUnavailable);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      // Wait next frame so video element is mounted
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => undefined);
        }
      });
    } catch (err) {
      const name = err instanceof Error ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        setCameraError(t.cameraDenied);
      } else {
        setCameraError(t.cameraUnavailable);
      }
    }
  };

  const handleCapture = async () => {
    if (!videoRef.current) return;
    try {
      const resized = await resizeVideoFrame(videoRef.current);
      stopCamera();
      setPreview(resized);
    } catch (err) {
      setCameraError(err instanceof Error ? err.message : t.cameraUnavailable);
    }
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onClearError();
    setCameraError(null);
    stopCamera();
    try {
      const resized = await resizeImageFile(file);
      setPreview(resized);
    } catch (err) {
      setCameraError(err instanceof Error ? err.message : 'Could not read image.');
    }
    e.target.value = '';
  };

  const approxKb = preview ? Math.round((preview.base64.length * 3) / 4 / 1024) : 0;

  const toggleSubject = (subject: SubjectId) => {
    if (selectedSubjects.includes(subject)) {
      onSelectedSubjectsChange(selectedSubjects.filter((s) => s !== subject));
    } else {
      onSelectedSubjectsChange([...selectedSubjects, subject]);
    }
  };

  const pickerTitle =
    language === 'ta'
      ? 'பாடத்தைத் தேர்ந்தெடுக்கவும் (தேர்ந்தெடுத்த பாடம் மட்டும் வெளியீட்டில் வரும்)'
      : language === 'hi'
      ? 'विषय चुनें (केवल चुना गया विषय ही आउटपुट में आएगा)'
      : 'Choose Subject (Only selected subjects appear in output)';

  const autoLabel =
    language === 'ta' ? 'தானியங்கி (அனைத்தும்)' : language === 'hi' ? 'ऑटो (सभी)' : 'All (Auto)';

  return (
    <div className="max-w-3xl mx-auto space-y-5 animate-fade-slide">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white">
            {t.scanTitle}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {t.scanSubtitle}
          </p>
        </div>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
          {level === 'school' ? t.school : t.college} · {language.toUpperCase()}
        </span>
      </div>

      {/* Subject Picker */}
      <div className="rounded-2xl bg-white dark:bg-[#10193a]/80 border border-slate-200 dark:border-white/15 p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            {pickerTitle}
          </p>
          {selectedSubjects.length > 0 && (
            <button
              type="button"
              onClick={() => onSelectedSubjectsChange([])}
              className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-300 hover:underline cursor-pointer whitespace-nowrap"
            >
              {autoLabel}
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onSelectedSubjectsChange([])}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap ${
              selectedSubjects.length === 0
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-transparent shadow-sm'
                : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:border-indigo-400'
            }`}
          >
            {autoLabel}
          </button>

          {ALL_SUBJECT_IDS.map((subjectId) => {
            const active = selectedSubjects.includes(subjectId);
            const meta = SUBJECT_META[subjectId];
            return (
              <button
                key={subjectId}
                type="button"
                onClick={() => toggleSubject(subjectId)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-transparent shadow-sm'
                    : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:border-indigo-400'
                }`}
              >
                {meta.labels[language]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Offline banner */}
      {!isOnline && (
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-sm">
          <WifiOff className="w-5 h-5 shrink-0 mt-0.5" />
          <p>{t.offlineMessage}</p>
        </div>
      )}

      {/* Camera / Error alerts */}
      {(cameraError || error) && (
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p>{error || cameraError}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setCameraError(null);
              onClearError();
            }}
            aria-label={t.close}
            className="text-rose-600 dark:text-rose-300 hover:opacity-75 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Capture / Preview Stage */}
      <div className="rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        {cameraActive ? (
          <div className="relative bg-slate-950 aspect-[4/3] sm:aspect-[16/10] flex items-center justify-center">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
            {/* Subtle framing guide */}
            <div className="pointer-events-none absolute inset-8 sm:inset-12 border border-white/40 rounded-2xl" />
            <div className="absolute bottom-4 inset-x-4 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={stopCamera}
                className="px-4 py-3 min-h-[48px] rounded-2xl bg-slate-900/80 backdrop-blur-sm text-white text-sm font-medium cursor-pointer"
              >
                {t.stopCamera}
              </button>
              <button
                type="button"
                onClick={handleCapture}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-sm font-semibold cursor-pointer shadow-lg"
              >
                <Camera className="w-5 h-5" />
                <span>{t.capturePhoto}</span>
              </button>
            </div>
          </div>
        ) : preview ? (
          <div className="relative bg-slate-950">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden flex items-center justify-center">
              <img
                src={preview.dataUrl}
                alt="Preview of object to analyze"
                className="w-full h-full object-contain bg-slate-950"
              />
              {isAnalyzing && (
                <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center text-white">
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-teal-400 to-transparent animate-scan-beam" />
                  <Loader2 className="w-10 h-10 text-teal-300 animate-spin mb-4" />
                  <h2 className="font-display font-semibold text-lg">{t.analyzingTitle}</h2>
                  <p className="text-sm text-slate-200 mt-1 max-w-sm">{t.analyzingSubtitle}</p>
                </div>
              )}
            </div>

            <div className="p-4 sm:p-5 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-math">
                Resized {preview.width}×{preview.height} · ~{approxKb} KB JPEG
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={isAnalyzing}
                  onClick={() => {
                    setPreview(null);
                    onClearError();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[46px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium transition-colors cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span className="whitespace-nowrap">{t.retake}</span>
                </button>
                <button
                  type="button"
                  disabled={isAnalyzing || !isOnline}
                  onClick={() => onAnalyze(preview)}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[46px] rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white text-sm font-semibold transition-all cursor-pointer disabled:opacity-50"
                >
                  <ScanLine className="w-4 h-4" />
                  <span className="whitespace-nowrap">{t.analyzeObject}</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-8 sm:p-12 text-center flex flex-col items-center justify-center min-h-[300px]">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/70 dark:border-indigo-800/60 flex items-center justify-center mb-5">
              <Camera className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h2 className="font-display font-semibold text-lg text-slate-900 dark:text-white mb-2">
              {t.heroTitle}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mb-7">
              {t.scanSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
              <button
                type="button"
                onClick={startCamera}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                <span className="whitespace-nowrap">{t.openCamera}</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-colors cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span className="whitespace-nowrap">{t.uploadImage}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Quick secondary trigger when camera is off and preview empty */}
      {!cameraActive && !preview && (
        <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span>Good natural light</span>
          <span aria-hidden="true">·</span>
          <span>Single object centered</span>
          <span aria-hidden="true">·</span>
          <span>Auto-resized before sending</span>
        </div>
      )}
    </div>
  );
}
