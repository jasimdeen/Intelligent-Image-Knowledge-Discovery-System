import { ArrowRight, Upload, Brain, BookOpen, Languages, Sparkles, BarChart3 } from 'lucide-react';
import type { Language } from '../types';
import { LANGUAGE_NAMES } from '../lib/i18n';
import { EXTRA_UI } from '../lib/i18nExtra';

interface SplashScreenProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onContinue: () => void;
  onOpenRegister?: () => void;
}

export function SplashScreen({
  language,
  onLanguageChange,
  onContinue,
  onOpenRegister,
}: SplashScreenProps) {
  const x = EXTRA_UI[language];

  const modules = [
    { title: x.modUploadTitle, desc: x.modUploadDesc, Icon: Upload, color: 'text-blue-600 bg-blue-50' },
    { title: x.modAITitle, desc: x.modAIDesc, Icon: Brain, color: 'text-purple-600 bg-purple-50' },
    { title: x.modDiscoveryTitle, desc: x.modDiscoveryDesc, Icon: BookOpen, color: 'text-emerald-600 bg-emerald-50' },
    { title: x.modMultiTitle, desc: x.modMultiDesc, Icon: Languages, color: 'text-cyan-600 bg-cyan-50' },
    { title: x.modInteractiveTitle, desc: x.modInteractiveDesc, Icon: Sparkles, color: 'text-pink-600 bg-pink-50' },
    { title: x.modProgressTitle, desc: x.modProgressDesc, Icon: BarChart3, color: 'text-amber-600 bg-amber-50' },
  ];

  const scrollToModules = () => {
    document.getElementById('project-modules')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-display font-bold text-sm shadow-sm">
              II
            </div>
            <div className="leading-tight">
              <div className="font-display font-bold text-lg text-slate-900 tracking-tight">
                IIKDS
              </div>
              <div className="text-[10px] text-slate-500 hidden sm:block">
                {x.brandTitle}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100">
              {(['en', 'ta', 'hi'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onLanguageChange(lang)}
                  className={`px-2 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    language === lang
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {LANGUAGE_NAMES[lang]}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={scrollToModules}
              className="hidden md:inline-flex text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              {x.navModules}
            </button>
            <button
              type="button"
              onClick={onContinue}
              className="hidden sm:inline-flex text-sm font-semibold text-slate-700 hover:text-blue-700 px-2 py-1.5 cursor-pointer"
            >
              {x.navLogin}
            </button>
            <button
              type="button"
              onClick={onOpenRegister ?? onContinue}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors shadow-sm cursor-pointer whitespace-nowrap"
            >
              {x.navRegister}
            </button>
          </div>
        </div>
      </header>

      <section className="iikds-hero-gradient text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 25%, #60a5fa 0%, transparent 40%), radial-gradient(circle at 80% 70%, #818cf8 0%, transparent 42%)',
          }}
        />
        <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 animate-fade-slide">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[11px] font-semibold tracking-wider uppercase text-blue-50 mb-5">
              {x.heroBadge}
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[52px] leading-[1.12] tracking-tight text-white mb-5">
              {x.heroHeadline}
            </h1>
            <p className="text-base sm:text-lg text-blue-100 leading-relaxed max-w-xl mb-8">
              {x.heroBody}
            </p>
            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenRegister ?? onContinue}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-blue-50 text-blue-700 font-bold text-sm shadow-lg shadow-blue-950/25 transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>{x.getStartedFree}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={scrollToModules}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/40 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <span>{x.viewModules}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 animate-gentle-pop">
            <div className="rounded-2xl overflow-hidden bg-white p-2 shadow-2xl shadow-blue-950/40">
              <div className="rounded-xl overflow-hidden aspect-[16/10] bg-slate-900 relative">
                <img
                  src="/src/assets/images/science_hero_discovery_1798450661126.jpg"
                  alt="Intelligent Image Knowledge Discovery workspace"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent flex items-end p-5">
                  <div className="text-white">
                    <div className="text-xs font-semibold text-cyan-300 mb-0.5">
                      {x.liveVisionBadge}
                    </div>
                    <div className="font-display font-bold text-base">
                      {x.liveVisionTitle}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="project-modules" className="w-full max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display font-bold text-3xl text-slate-900 mb-2">
            {x.exploreModulesHeading}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            {x.exploreModulesSub}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {modules.map(({ title, desc, Icon, color }) => (
            <div
              key={title}
              className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-md hover:border-blue-200 transition-all"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-base text-slate-900 mb-1.5">
                {title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-auto border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
        {x.footer}
      </footer>
    </div>
  );
}
