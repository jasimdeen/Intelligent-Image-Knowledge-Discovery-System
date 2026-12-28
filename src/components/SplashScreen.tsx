import { ArrowRight, Upload, Brain, BookOpen, Languages, Sparkles, BarChart3 } from 'lucide-react';
import type { Language } from '../types';
import { LANGUAGE_NAMES } from '../lib/i18n';

interface SplashScreenProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onContinue: () => void;
  onOpenRegister?: () => void;
}

const MODULES = [
  {
    title: 'Image Upload',
    desc: 'Capture or upload any photo directly from your camera or device.',
    Icon: Upload,
    color: 'text-blue-600 bg-blue-50',
  },
  {
    title: 'AI Recognition',
    desc: 'Identify real-world objects and scenes accurately with Gemini AI.',
    Icon: Brain,
    color: 'text-purple-600 bg-purple-50',
  },
  {
    title: 'Knowledge Discovery',
    desc: 'Uncover structured Biology, Physics, Chemistry, and Maths concepts.',
    Icon: BookOpen,
    color: 'text-emerald-600 bg-emerald-50',
  },
  {
    title: 'Multilingual Learning',
    desc: 'Switch seamlessly between English, Tamil, and Hindi explanations.',
    Icon: Languages,
    color: 'text-cyan-600 bg-cyan-50',
  },
  {
    title: 'Interactive Quizzes',
    desc: 'Reinforce learning with tailored MCQs, notes, and discovery challenges.',
    Icon: Sparkles,
    color: 'text-pink-600 bg-pink-50',
  },
  {
    title: 'Learning Progress',
    desc: 'Track scans, scores, achievements, and export your PDF report.',
    Icon: BarChart3,
    color: 'text-amber-600 bg-amber-50',
  },
];

export function SplashScreen({
  language,
  onLanguageChange,
  onContinue,
  onOpenRegister,
}: SplashScreenProps) {
  const scrollToModules = () => {
    document.getElementById('project-modules')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Clean white navbar matching IIKDS landing video */}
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
                Intelligent Image Knowledge Discovery
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-5">
            <div className="hidden md:flex items-center gap-1 p-1 rounded-lg bg-slate-100">
              {(['en', 'ta', 'hi'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onLanguageChange(lang)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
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
              className="hidden sm:inline-flex text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              Modules
            </button>
            <button
              type="button"
              onClick={onContinue}
              className="text-sm font-semibold text-slate-700 hover:text-blue-700 px-2.5 py-1.5 cursor-pointer"
            >
              Login
            </button>
            <button
              type="button"
              onClick={onOpenRegister ?? onContinue}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors shadow-sm cursor-pointer whitespace-nowrap"
            >
              Register
            </button>
          </div>
        </div>
      </header>

      {/* Bold blue gradient hero section */}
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
              AI-Powered Learning Platform
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-tight text-white mb-5">
              Intelligent Image Knowledge Discovery System
            </h1>
            <p className="text-base sm:text-lg text-blue-100 leading-relaxed max-w-xl mb-8">
              Upload any image and the system preprocesses it, detects objects and scenes,
              connects concepts across Biology, Physics, Chemistry, and Maths, and generates
              interactive quizzes — all in one dashboard built for students, researchers, and teachers.
            </p>
            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenRegister ?? onContinue}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-blue-50 text-blue-700 font-bold text-sm shadow-lg shadow-blue-950/25 transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={scrollToModules}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/40 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <span>View Project Modules</span>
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
                      Live Gemini AI Vision
                    </div>
                    <div className="font-display font-bold text-base">
                      Scan any object to unlock knowledge maps, notes & quizzes
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Modules grid */}
      <section id="project-modules" className="w-full max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display font-bold text-3xl text-slate-900 mb-2">
            Explore Project Modules
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Everything you need to turn everyday images into structured academic knowledge.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {MODULES.map(({ title, desc, Icon, color }) => (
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
        © 2026 IIKDS | Intelligent Image Knowledge Discovery System
      </footer>
    </div>
  );
}
