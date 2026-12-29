import { useState, type FormEvent } from 'react';
import { ArrowLeft, Compass, BookOpen, GraduationCap, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import type { Language, Level } from '../types';
import { LANGUAGE_NAMES, UI } from '../lib/i18n';
import { EXTRA_UI } from '../lib/i18nExtra';
import { supabase } from '../lib/supabase';
import { LoginBackdrop } from './LoginBackdrop';

interface DemoLoginScreenProps {
  initialCourse?: string;
  initialMode?: 'login' | 'register';
  level: Level;
  language: Language;
  onLevelChange: (level: Level) => void;
  onLanguageChange: (lang: Language) => void;
  onBack?: () => void;
  onAuthSuccess: (user: User, profileMeta?: { name: string; course: string }) => void;
}

export function DemoLoginScreen({
  initialCourse = 'BCA',
  initialMode = 'login',
  level,
  language,
  onLevelChange,
  onLanguageChange,
  onBack,
  onAuthSuccess,
}: DemoLoginScreenProps) {
  const t = UI[language];
  const x = EXTRA_UI[language];
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [course, setCourse] = useState(initialCourse || 'BCA');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const switchMode = (next: 'login' | 'register') => {
    setMode(next);
    setErrorMsg(null);
    setInfoMsg(null);
  };

  const mapAuthError = (rawMessage: string): string => {
    const lower = rawMessage.toLowerCase();
    if (lower.includes('invalid login credentials')) {
      return language === 'ta'
        ? 'தவறான மின்னஞ்சல் அல்லது கடவுச்சொல். முதலில் பதிவு செய்யவும்.'
        : language === 'hi'
        ? 'गलत ईमेल या पासवर्ड। पहले रजिस्टर करें।'
        : 'Invalid email or password. Only registered accounts can login.';
    }
    if (lower.includes('email not confirmed')) {
      return language === 'ta'
        ? 'உங்கள் மின்னஞ்சலைச் சரிபார்த்து உறுதிப்படுத்தவும்.'
        : language === 'hi'
        ? 'कृपया अपना ईमेल सत्यापित करें और फिर लॉगिन करें।'
        : 'Please confirm your email address from your inbox before logging in.';
    }
    if (lower.includes('user already registered') || lower.includes('already been registered')) {
      return language === 'ta'
        ? 'இந்த மின்னஞ்சல் ஏற்கனவே பதிவு செய்யப்பட்டுள்ளது. தயவுசெய்து உள்நுழையவும்.'
        : language === 'hi'
        ? 'यह ईमेल पहले से पंजीकृत है। कृपया लॉगिन करें।'
        : 'This email is already registered. Please login instead.';
    }
    if (lower.includes('password should be at least')) {
      return language === 'ta'
        ? 'கடவுச்சொல் குறைந்தது 6 எழுத்துகள் இருக்க வேண்டும்.'
        : language === 'hi'
        ? 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।'
        : 'Password must be at least 6 characters.';
    }
    return rawMessage;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    const cleanCourse = course.trim() || 'BCA';

    if (mode === 'register' && !cleanName) {
      setErrorMsg(
        language === 'ta'
          ? 'உங்கள் முழுப் பெயரை உள்ளிடவும்.'
          : language === 'hi'
          ? 'कृपया अपना पूरा नाम लिखें।'
          : 'Please enter your full name.'
      );
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'register') {
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            data: {
              name: cleanName.toUpperCase(),
              course: cleanCourse,
            },
          },
        });
        if (error) {
          setErrorMsg(mapAuthError(error.message));
          return;
        }
        if (data.session && data.user) {
          onAuthSuccess(data.user, { name: cleanName.toUpperCase(), course: cleanCourse });
          return;
        }
        // Email confirmation is enabled in Supabase Auth settings
        setInfoMsg(
          language === 'ta'
            ? 'கணக்கு உருவாக்கப்பட்டது! உங்கள் மின்னஞ்சல் இன்பாக்ஸில் உறுதிப்படுத்தி பின்னர் உள்நுழையவும்.'
            : language === 'hi'
            ? 'खाता बन गया है! कृपया अपने ईमेल इनबॉक्स से पुष्टि करें और फिर लॉगिन करें।'
            : 'Account created! Please check your email inbox to confirm your account, then login.'
        );
        setMode('login');
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (error) {
          setErrorMsg(mapAuthError(error.message));
          return;
        }
        if (data.user) {
          onAuthSuccess(data.user);
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4 sm:p-6">
      <LoginBackdrop />
      <div className="relative z-10 w-full max-w-md rounded-3xl bg-white/95 backdrop-blur-md border border-white/80 shadow-2xl shadow-indigo-900/15 p-7 sm:p-9 animate-gentle-pop">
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

        {errorMsg && (
          <div className="mb-4 flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <p>{errorMsg}</p>
          </div>
        )}

        {infoMsg && (
          <div className="mb-4 flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <p>{infoMsg}</p>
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
                    setErrorMsg(null);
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
                setErrorMsg(null);
              }}
              placeholder="you@example.com"
              required
              autoComplete="email"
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
                setErrorMsg(null);
              }}
              placeholder={mode === 'register' ? 'Min. 6 characters' : '••••••••'}
              required
              minLength={mode === 'register' ? 6 : 1}
              autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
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
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-95 active:scale-[0.99] text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 transition-all cursor-pointer mt-2 disabled:opacity-60 inline-flex items-center justify-center gap-2"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{mode === 'login' ? x.loginBtn : x.registerBtn}</span>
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
