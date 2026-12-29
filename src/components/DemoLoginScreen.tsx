import { useState, type FormEvent } from 'react';
import { ArrowLeft, Compass, BookOpen, GraduationCap, AlertCircle } from 'lucide-react';
import type { Language, Level } from '../types';
import { LANGUAGE_NAMES, UI } from '../lib/i18n';
import { EXTRA_UI } from '../lib/i18nExtra';
import { loginAccount, registerAccount, type AuthErrorCode } from '../lib/auth';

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

const AUTH_ERRORS: Record<AuthErrorCode, Record<Language, string>> = {
  MISSING_NAME: {
    en: 'Please enter your full name.',
    ta: 'உங்கள் முழுப் பெயரை உள்ளிடவும்.',
    hi: 'कृपया अपना पूरा नाम लिखें।',
  },
  INVALID_EMAIL: {
    en: 'Please enter a valid email address.',
    ta: 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
    hi: 'कृपया एक मान्य ईमेल पता दर्ज करें।',
  },
  WEAK_PASSWORD: {
    en: 'Password must be at least 6 characters.',
    ta: 'கடவுச்சொல் குறைந்தது 6 எழுத்துகள் இருக்க வேண்டும்.',
    hi: 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।',
  },
  ALREADY_REGISTERED: {
    en: 'This email is already registered. Please login instead.',
    ta: 'இந்த மின்னஞ்சல் ஏற்கனவே பதிவு செய்யப்பட்டுள்ளது. தயவுசெய்து உள்நுழையவும்.',
    hi: 'यह ईमेल पहले से पंजीकृत है। कृपया लॉगिन करें।',
  },
  NOT_REGISTERED: {
    en: 'This email is not registered. Please register first to login.',
    ta: 'இந்த மின்னஞ்சல் பதிவு செய்யப்படவில்லை. உள்நுழைய முதலில் பதிவு செய்யவும்.',
    hi: 'यह ईमेल पंजीकृत नहीं है। लॉगिन करने के लिए पहले रजिस्टर करें।',
  },
  WRONG_PASSWORD: {
    en: 'Incorrect password. Please try again.',
    ta: 'தவறான கடவுச்சொல். மீண்டும் முயற்சிக்கவும்.',
    hi: 'गलत पासवर्ड। कृपया फिर से प्रयास करें।',
  },
};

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
  const t = UI[language];
  const x = EXTRA_UI[language];
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [course, setCourse] = useState(initialCourse || 'BCA');
  const [authError, setAuthError] = useState<AuthErrorCode | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const switchMode = (next: 'login' | 'register') => {
    setMode(next);
    setAuthError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setSubmitting(true);
    try {
      const result =
        mode === 'register'
          ? await registerAccount({ name, email, course, password })
          : await loginAccount({ email, password });

      if (!result.ok) {
        setAuthError(result.code);
        return;
      }

      onComplete({
        name: result.account.name,
        email: result.account.email,
        course: result.account.course,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen iikds-login-bg flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl shadow-indigo-950/35 p-7 sm:p-9 animate-gentle-pop">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white shadow-md mb-3">
            <Compass className="w-6 h-6" />
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
            {mode === 'login' ? x.welcomeBack : x.createAccount}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {mode === 'login' ? x.loginSubtitle : x.registerSubtitle}
          </p>
        </div>

        {authError && (
          <div className="mb-4 flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p>{AUTH_ERRORS[authError][language]}</p>
              {authError === 'NOT_REGISTERED' && (
                <button
                  type="button"
                  onClick={() => switchMode('register')}
                  className="mt-1 underline font-semibold text-blue-700 cursor-pointer"
                >
                  {x.registerNow}
                </button>
              )}
              {authError === 'ALREADY_REGISTERED' && (
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="mt-1 underline font-semibold text-blue-700 cursor-pointer"
                >
                  {x.loginBtn}
                </button>
              )}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <>
              <div>
                <label htmlFor="iikds-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {x.fullName}
                </label>
                <input
                  id="iikds-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setAuthError(null);
                  }}
                  placeholder={x.fullNamePlaceholder}
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="iikds-course" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {x.courseLabel}
                </label>
                <input
                  id="iikds-course"
                  type="text"
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  placeholder={x.coursePlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </>
          )}

          <div>
            <label htmlFor="iikds-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
              {x.emailLabel}
            </label>
            <input
              id="iikds-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setAuthError(null);
              }}
              placeholder="you@example.com"
              required
              className="w-full px-4 py-2.5 rounded-xl bg-blue-50/70 border border-blue-200/80 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="iikds-password" className="block text-xs font-semibold text-slate-700 mb-1.5">
              {x.passwordLabel}
            </label>
            <input
              id="iikds-password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setAuthError(null);
              }}
              placeholder={mode === 'register' ? 'Min. 6 characters' : '••••••••'}
              required
              minLength={mode === 'register' ? 6 : 1}
              className="w-full px-4 py-2.5 rounded-xl bg-blue-50/70 border border-blue-200/80 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            {([
              { id: 'school' as Level, label: t.school, Icon: BookOpen },
              { id: 'college' as Level, label: t.college, Icon: GraduationCap },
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
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-95 active:scale-[0.99] text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 transition-all cursor-pointer mt-2 disabled:opacity-60"
          >
            {mode === 'login' ? x.loginBtn : x.registerBtn}
          </button>
        </form>

        <div className="mt-5 text-center space-y-2">
          <p className="text-xs text-slate-600">
            {mode === 'login' ? x.noAccount : x.haveAccount}
            <button
              type="button"
              onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
              className="font-semibold text-blue-600 hover:underline cursor-pointer"
            >
              {mode === 'login' ? x.registerNow : x.loginBtn}
            </button>
          </p>

          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{x.backToHome}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
