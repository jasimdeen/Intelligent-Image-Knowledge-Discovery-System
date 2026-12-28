import { ArrowRight, Compass } from 'lucide-react';
import type { Language } from '../types';
import { LANGUAGE_NAMES, UI } from '../lib/i18n';

interface SplashScreenProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onContinue: () => void;
}

export function SplashScreen({ language, onLanguageChange, onContinue }: SplashScreenProps) {
  const t = UI[language];

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden flex flex-col">
      {/* Background scientific optics visual with measured contrast scrim */}
      <div className="absolute inset-0">
        <img
          src="/src/assets/images/splash_optics_prism_1798450661365.jpg"
          alt="Optical glass prism refracting light into a spectrum"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/60 to-slate-950" />
      </div>

      {/* Top minimal bar */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5 text-white whitespace-nowrap shrink-0">
          <div className="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center">
            <Compass className="w-5 h-5 text-teal-300" />
          </div>
          <span className="font-display font-semibold text-base tracking-tight">
            {t.appName}
          </span>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-white/10 backdrop-blur-md border border-white/15">
          {(['en', 'ta', 'hi'] as Language[]).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => onLanguageChange(lang)}
              className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === lang
                  ? 'bg-white text-slate-950'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              {LANGUAGE_NAMES[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Centered / balanced hero focal anchor */}
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-6 flex flex-col justify-end pb-14 md:justify-center md:pb-20">
        <div className="max-w-2xl animate-fade-slide">
          <p className="text-sm font-medium text-teal-300 mb-4 tracking-wide">
            Biology · Physics · Chemistry · Maths
          </p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-white mb-5">
            {t.appName}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl mb-9">
            {t.tagline}
          </p>
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[52px] rounded-2xl bg-indigo-500 hover:bg-indigo-400 active:scale-[0.98] text-white font-semibold text-base transition-all cursor-pointer shadow-lg shadow-indigo-950/40"
          >
            <span className="whitespace-nowrap">{t.getStarted}</span>
            <ArrowRight className="w-5 h-5 shrink-0" />
          </button>
        </div>
      </main>
    </div>
  );
}
