import { useState, type FormEvent } from 'react';
import { ArrowLeft, Compass, BookOpen, GraduationCap } from 'lucide-react';
import type { Language, Level } from '../types';
import { LANGUAGE_NAMES } from '../lib/i18n';

interface DemoLoginScreenProps {
  initialName: string;
  initialEmail?: string;
  initialCourse?: string;
  initialMode?: 'login' | 'register';
  level: Level;
  language: Language;
  onLevelChange: (level: Level) => void;
  onLanguageChange: (lang: Language) => void;
  onBack?: () => void;
  onComplete: (profile: { name: string; email: string; course: string }) => void;
}

export function DemoLoginScreen({
  initialName,
  initialEmail = '',
  initialCourse = 'BCA',
  initialMode = 'login',
  level,
  language,
  onLevelChange,
  onLanguageChange,
  onBack,
  onComplete,
}: DemoLoginScreenProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [course, setCourse] = useState(initialCourse || 'BCA');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const derivedName =
      name.trim() ||
      (email.includes('@') ? email.split('@')[0].replace(/[._-]+/g, ' ') : '') ||
      'Student';
    const formattedName = derivedName.toUpperCase();
    onComplete({
      name: formattedName,
      email: email.trim() || 'student@iikds.edu',
      course: course.trim() || 'BCA',
    });
  };

  return (
    <div className="min-h-screen iikds-login-bg flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl shadow-indigo-950/35 p-7 sm:p-9 animate-gentle-pop">
        {/* Top icon */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white shadow-md mb-3">
            <Compass className="w-6 h-6" />
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
            {mode === 'login' ? 'Welcome Back!' : 'Create Account'}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {mode === 'login'
              ? 'Login to your IIKDS account'
              : 'Start discovering knowledge from images'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <>
              <div>
                <label
                  htmlFor="iikds-name"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="iikds-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label
                  htmlFor="iikds-course"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Course / Department
                </label>
                <input
                  id="iikds-course"
                  type="text"
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  placeholder="e.g., BCA, B.Sc, Class 12"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </>
          )}

          <div>
            <label
              htmlFor="iikds-email"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Email Address
            </label>
            <input
              id="iikds-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required={mode === 'register'}
              className="w-full px-4 py-2.5 rounded-xl bg-blue-50/70 border border-blue-200/80 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label
              htmlFor="iikds-password"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Password
            </label>
            <input
              id="iikds-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-xl bg-blue-50/70 border border-blue-200/80 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Study Level & Language compact row */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            {([
              { id: 'school' as Level, label: 'School', Icon: BookOpen },
              { id: 'college' as Level, label: 'College', Icon: GraduationCap },
            ]).map(({ id, label, Icon }) => {
              const active = level === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onLevelChange(id)}
                  className={`flex items-center justify-center gap-1.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-indigo-50 border-indigo-500 text-indigo-700'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100">
            {(['en', 'ta', 'hi'] as Language[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onLanguageChange(lang)}
                className={`py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  language === lang
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {LANGUAGE_NAMES[lang]}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-95 active:scale-[0.99] text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 transition-all cursor-pointer mt-2"
          >
            {mode === 'login' ? 'Login' : 'Register'}
          </button>
        </form>

        <div className="mt-5 text-center space-y-2">
          <p className="text-xs text-slate-600">
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              type="button"
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              className="font-semibold text-blue-600 hover:underline cursor-pointer"
            >
              {mode === 'login' ? 'Register Now' : 'Login'}
            </button>
          </p>

          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
