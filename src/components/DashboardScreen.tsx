import { useRef, useState, type ChangeEvent } from 'react';
import {
  Camera,
  Upload,
  BookOpen,
  Sparkles,
  Brain,
  ArrowRight,
  Image as ImageIcon,
  Search,
  Activity,
  Star,
  HelpCircle,
  Award,
  Bookmark,
  Languages,
  BarChart3,
  Trophy,
  User,
  Edit3,
  Clock,
  Rocket,
} from 'lucide-react';
import type { AppState, Screen } from '../types';
import { SUBJECT_META } from '../lib/i18n';
import { EXTRA_UI } from '../lib/i18nExtra';
import { resizeImageFile, type ResizedImageResult } from '../lib/imageUtils';

interface DashboardScreenProps {
  state: AppState;
  onNavigate: (screen: Screen) => void;
  onOpenScan: (id: string) => void;
  onQuickAnalyze?: (image: ResizedImageResult) => void;
}

export function DashboardScreen({
  state,
  onNavigate,
  onOpenScan,
  onQuickAnalyze,
}: DashboardScreenProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<ResizedImageResult | null>(null);
  const [selectedName, setSelectedName] = useState('');
  const [uploadError, setUploadError] = useState<string | null>(null);

  const lang = state.preferences.language;
  const x = EXTRA_UI[lang];
  const userName = (state.profile.name || 'EXPLORER').toUpperCase();
  const userInitial = userName.charAt(0) || 'E';
  const userEmail = state.profile.email || 'student@iikds.edu';
  const userCourse = state.profile.course || (state.preferences.level === 'college' ? 'College' : 'School');

  const imagesCount = state.history.length;
  const objectsDetected = state.history.reduce(
    (sum, item) => sum + Math.max(1, item.result.subjects.length),
    0
  );
  const savedLessons = state.history.filter((h) => h.saved).length;
  const quizAttempts = state.quizAttempts;
  const quizAvgNum =
    state.totalQuizQuestions > 0
      ? Math.round((state.totalQuizCorrect / state.totalQuizQuestions) * 100)
      : 0;
  const recent = state.history.slice(0, 6);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    try {
      const resized = await resizeImageFile(file);
      setSelectedFile(resized);
      setSelectedName(file.name);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Could not read image.');
    }
    e.target.value = '';
  };

  const handleStartAnalysis = () => {
    if (selectedFile && onQuickAnalyze) {
      onQuickAnalyze(selectedFile);
      return;
    }
    onNavigate('scan');
  };

  const ringRadius = 38;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (quizAvgNum / 100) * ringCircumference;

  const achievements = [
    { title: x.achExplorer, desc: x.achExplorerDesc, unlocked: imagesCount >= 1, Icon: ImageIcon },
    { title: x.achSeeker, desc: x.achSeekerDesc, unlocked: objectsDetected >= 3, Icon: Search },
    { title: x.achStar, desc: x.achStarDesc, unlocked: savedLessons >= 1, Icon: Star },
    { title: x.achChampion, desc: x.achChampionDesc, unlocked: quizAttempts >= 1, Icon: Trophy },
  ];

  const isDark = state.preferences.theme === 'dark';
  const cardCls = isDark
    ? 'iikds-glass rounded-2xl text-white'
    : 'bg-white rounded-2xl border border-slate-200 shadow-sm text-slate-900';
  const mutedCls = isDark ? 'text-slate-400' : 'text-slate-500';
  const headingCls = isDark ? 'text-white' : 'text-slate-900';

  return (
    <div className="space-y-8 animate-fade-slide">
      <section className="iikds-welcome-banner rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 text-white relative overflow-hidden">
        <div
          className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-white/10 blur-2xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10">
          <h1 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight">
            {x.welcomePrefix}, {userName}! <span aria-hidden="true">👋</span>
          </h1>
          <p className="text-sm sm:text-base text-purple-100 mt-1.5">
            {x.welcomeSub}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('settings')}
          className="relative z-10 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 backdrop-blur-md transition-colors self-start sm:self-center cursor-pointer"
        >
          <span className="w-8 h-8 rounded-full bg-white/25 flex items-center justify-center font-bold text-sm">
            {userInitial}
          </span>
          <span className="text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap">
            {userName}
          </span>
        </button>
      </section>

      <section>
        <div className="mb-4">
          <h2 className={`font-display font-bold text-xl flex items-center gap-2 ${headingCls}`}>
            <Rocket className="w-5 h-5 text-amber-400" />
            <span>{x.quickAccess}</span>
          </h2>
          <p className={`text-xs sm:text-sm mt-0.5 ${mutedCls}`}>
            {x.quickAccessSub}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: x.qaUploadTitle, desc: x.qaUploadDesc, gradient: 'from-blue-600 via-blue-500 to-cyan-500', Icon: Upload, screen: 'scan' as Screen },
            { title: x.qaLearnTitle, desc: x.qaLearnDesc, gradient: 'from-emerald-600 via-teal-500 to-cyan-500', Icon: BookOpen, screen: 'challenge' as Screen },
            { title: x.qaInteractiveTitle, desc: x.qaInteractiveDesc, gradient: 'from-indigo-600 via-purple-600 to-violet-500', Icon: Sparkles, screen: 'progress' as Screen },
            { title: x.qaAITitle, desc: x.qaAIDesc, gradient: 'from-fuchsia-600 via-pink-500 to-rose-500', Icon: Brain, screen: 'scan' as Screen },
          ].map(({ title, desc, gradient, Icon, screen }) => (
            <button
              key={title}
              type="button"
              onClick={() => onNavigate(screen)}
              className={`group text-left rounded-2xl p-5 bg-gradient-to-br ${gradient} text-white shadow-lg hover:-translate-y-0.5 transition-all flex flex-col justify-between min-h-[168px] cursor-pointer`}
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-base mb-1">{title}</h3>
                <p className="text-xs text-white/85 leading-relaxed">{desc}</p>
              </div>
              <div className="inline-flex items-center gap-1 text-xs font-semibold mt-4 group-hover:translate-x-0.5 transition-transform">
                <span>{x.exploreCta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {[
          { label: x.statImagesUploaded, value: String(imagesCount), Icon: ImageIcon, iconBg: 'bg-blue-500/20 text-blue-400' },
          { label: x.statObjectsDetected, value: String(objectsDetected), Icon: Search, iconBg: 'bg-emerald-500/20 text-emerald-400' },
          { label: x.statRecentActivities, value: String(recent.length), Icon: Activity, iconBg: 'bg-fuchsia-500/20 text-fuchsia-400' },
          { label: x.statLearningPoints, value: String(state.totalPoints), Icon: Star, iconBg: 'bg-amber-500/20 text-amber-400' },
          { label: x.statQuizAttempts, value: String(quizAttempts), Icon: HelpCircle, iconBg: 'bg-purple-500/20 text-purple-400' },
          { label: x.statAvgQuizScore, value: `${quizAvgNum}%`, Icon: Award, iconBg: 'bg-cyan-500/20 text-cyan-400' },
          { label: x.statSavedLessons, value: String(savedLessons), Icon: Bookmark, iconBg: 'bg-rose-500/20 text-rose-400' },
        ].map(({ label, value, Icon, iconBg }) => (
          <div key={label} className={`${cardCls} p-5 transition-all`}>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${iconBg}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className={`font-display font-extrabold text-3xl font-mono-math ${headingCls}`}>
              {value}
            </div>
            <div className={`text-xs mt-1 ${mutedCls}`}>{label}</div>
          </div>
        ))}
      </section>

      <section className={`${cardCls} p-6`}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <div>
            <h2 className={`font-display font-bold text-lg flex items-center gap-2 ${headingCls}`}>
              <BarChart3 className="w-5 h-5 text-cyan-400" />
              <span>{x.myLearningProgress}</span>
            </h2>
            <p className={`text-xs mt-0.5 ${mutedCls}`}>{x.trackPerformance}</p>
          </div>
          <span
            className={`text-xs font-medium px-3 py-1 rounded-full ${
              isDark ? 'bg-white/10 text-blue-200 border border-white/10' : 'bg-blue-50 text-blue-700'
            }`}
          >
            {x.academicOverview}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4 flex flex-col items-center justify-center">
            <div className="relative w-28 h-28">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r={ringRadius}
                  fill="none"
                  stroke={isDark ? 'rgba(255,255,255,0.1)' : '#e2e8f0'}
                  strokeWidth="10"
                />
                <circle
                  cx="50"
                  cy="50"
                  r={ringRadius}
                  fill="none"
                  stroke="url(#iikdsRingGrad)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                />
                <defs>
                  <linearGradient id="iikdsRingGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#38bdf8" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`font-display font-extrabold text-xl ${headingCls}`}>
                  {quizAvgNum}%
                </span>
                <span className={`text-[9px] text-center leading-tight px-2 ${mutedCls}`}>
                  {x.avgQuizRing}
                </span>
              </div>
            </div>
          </div>

          <div className="md:col-span-8 space-y-4">
            {[
              { label: x.imagesAnalyzed, val: imagesCount, pct: Math.min(100, imagesCount * 10), grad: 'from-blue-500 to-cyan-400' },
              { label: x.lessonsSaved, val: savedLessons, pct: Math.min(100, savedLessons * 20), grad: 'from-purple-500 to-fuchsia-400' },
              { label: x.quizzesCompleted, val: quizAttempts, pct: Math.min(100, quizAttempts * 25), grad: 'from-emerald-500 to-teal-400' },
            ].map((bar) => (
              <div
                key={bar.label}
                className={`rounded-xl p-3.5 ${
                  isDark ? 'bg-white/5 border border-white/10' : 'bg-slate-50 border border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-medium mb-2">
                  <span>{bar.label}</span>
                  <span className="font-mono-math">{bar.val}</span>
                </div>
                <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-slate-200'}`}>
                  <div className={`h-full rounded-full bg-gradient-to-r ${bar.grad}`} style={{ width: `${bar.pct}%` }} />
                </div>
              </div>
            ))}

            <p className="text-center text-xs text-blue-300 font-medium pt-1">
              {x.keepExploring}
            </p>
          </div>
        </div>
      </section>

      <section className={`${cardCls} p-6`}>
        <h2 className={`font-display font-bold text-lg flex items-center gap-2 mb-4 ${headingCls}`}>
          <User className="w-5 h-5 text-indigo-400" />
          <span>{x.studentProfile}</span>
        </h2>

        <div className="space-y-1.5 text-sm mb-5">
          <p>
            <span className="font-semibold">{x.nameField}:</span>{' '}
            <span className={mutedCls}>{userName}</span>
          </p>
          <p>
            <span className="font-semibold">{x.emailField}:</span>{' '}
            <span className={mutedCls}>{userEmail}</span>
          </p>
          <p>
            <span className="font-semibold">{x.courseField}:</span>{' '}
            <span className={mutedCls}>{userCourse}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('settings')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 text-white text-xs font-semibold shadow-md cursor-pointer"
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>{x.editProfile} →</span>
        </button>
      </section>

      <section className={`${cardCls} p-6`}>
        <div className="mb-5">
          <h2 className={`font-display font-bold text-lg flex items-center gap-2 ${headingCls}`}>
            <Camera className="w-5 h-5 text-purple-400" />
            <span>{x.discoverTitle}</span>
          </h2>
          <p className={`text-xs mt-0.5 ${mutedCls}`}>{x.discoverSub}</p>
        </div>

        <div
          className={`rounded-2xl border border-dashed p-8 text-center flex flex-col items-center justify-center ${
            isDark ? 'border-indigo-400/35 bg-[#0a1230]/60' : 'border-indigo-300 bg-indigo-50/40'
          }`}
        >
          {selectedFile ? (
            <div className="mb-4 flex flex-col items-center">
              <img
                src={selectedFile.thumbnail}
                alt="Selected preview"
                className="w-32 h-32 object-cover rounded-xl border border-white/20 shadow-md mb-2"
              />
              <p className="text-xs font-medium">{selectedName}</p>
            </div>
          ) : (
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 flex items-center justify-center mb-4">
              <Camera className="w-7 h-7 text-indigo-300" />
            </div>
          )}

          <h3 className={`font-display font-bold text-base mb-1 ${headingCls}`}>
            {x.uploadYourImage}
          </h3>
          <p className={`text-xs mb-5 max-w-sm ${mutedCls}`}>
            {x.selectImageSub}
          </p>

          {uploadError && <p className="text-xs text-rose-400 mb-3">{uploadError}</p>}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/*"
            className="hidden"
            onChange={handleFileChange}
          />

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {x.chooseImage}
            </button>
            <button
              type="button"
              onClick={handleStartAnalysis}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-95 text-white text-xs font-semibold transition-all shadow-md cursor-pointer"
            >
              {x.startAnalysis} →
            </button>
          </div>
        </div>
      </section>

      <section>
        <h2 className={`font-display font-bold text-lg flex items-center gap-2 mb-4 ${headingCls}`}>
          <BookOpen className="w-5 h-5 text-blue-400" />
          <span>{x.exploreLearningModules}</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: x.modUploadTitle, desc: x.modUploadDesc, Icon: Upload, screen: 'scan' as Screen, color: 'text-blue-400 bg-blue-500/15' },
            { title: x.modAITitle, desc: x.modAIDesc, Icon: Brain, screen: 'scan' as Screen, color: 'text-purple-400 bg-purple-500/15' },
            { title: x.modDiscoveryTitle, desc: x.modDiscoveryDesc, Icon: BookOpen, screen: 'challenge' as Screen, color: 'text-emerald-400 bg-emerald-500/15' },
            { title: x.modMultiTitle, desc: x.modMultiDesc, Icon: Languages, screen: 'settings' as Screen, color: 'text-cyan-400 bg-cyan-500/15' },
            { title: x.modInteractiveTitle, desc: x.modInteractiveDesc, Icon: Sparkles, screen: 'progress' as Screen, color: 'text-pink-400 bg-pink-500/15' },
            { title: x.modProgressTitle, desc: x.modProgressDesc, Icon: BarChart3, screen: 'history' as Screen, color: 'text-amber-400 bg-amber-500/15' },
          ].map(({ title, desc, Icon, screen, color }) => (
            <button
              key={title}
              type="button"
              onClick={() => onNavigate(screen)}
              className={`${cardCls} p-5 text-left flex items-start gap-3.5 transition-all hover:-translate-y-0.5 cursor-pointer`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`font-display font-bold text-sm mb-1 ${headingCls}`}>{title}</h3>
                <p className={`text-xs leading-relaxed ${mutedCls}`}>{desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 className={`font-display font-bold text-lg flex items-center gap-2 mb-4 ${headingCls}`}>
          <Trophy className="w-5 h-5 text-amber-400" />
          <span>{x.myAchievements}</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map(({ title, desc, unlocked, Icon }) => (
            <div
              key={title}
              className={`${cardCls} p-5 text-center transition-all ${
                unlocked ? 'ring-1 ring-amber-400/50' : 'opacity-75'
              }`}
            >
              <div
                className={`w-11 h-11 rounded-2xl mx-auto flex items-center justify-center mb-3 ${
                  unlocked
                    ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/25'
                    : isDark
                    ? 'bg-white/10 text-slate-400'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <h3 className={`font-display font-bold text-sm ${headingCls}`}>{title}</h3>
              <p className={`text-[11px] mt-1 ${mutedCls}`}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4">
          <h2 className={`font-display font-bold text-lg flex items-center gap-2 ${headingCls}`}>
            <Clock className="w-5 h-5 text-blue-400" />
            <span>{x.recentActivities}</span>
          </h2>
          <p className={`text-xs mt-0.5 ${mutedCls}`}>{x.recentActivitiesSub}</p>
        </div>

        {recent.length === 0 ? (
          <div className={`${cardCls} p-8 text-center`}>
            <p className={`text-sm mb-4 ${mutedCls}`}>{x.noActivitiesYet}</p>
            <button
              type="button"
              onClick={() => onNavigate('scan')}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold cursor-pointer"
            >
              {x.qaUploadTitle}
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-5">
              {recent.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenScan(item.id)}
                  className={`${cardCls} p-5 text-left transition-all hover:-translate-y-0.5 cursor-pointer`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500/20 to-indigo-500/20 flex items-center justify-center shrink-0 overflow-hidden">
                      {item.thumbnail ? (
                        <img
                          src={item.thumbnail}
                          alt={item.result.objectName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Brain className="w-5 h-5 text-rose-400" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className={`font-display font-bold text-sm truncate ${headingCls}`}>
                        {item.result.objectName || 'Scanned Object'}
                      </h3>
                      <p className={`text-[11px] mt-1 ${mutedCls}`}>
                        {x.subjectsLabel}: {item.result.subjects.length || 1}
                        {item.result.subjects.length > 0
                          ? ` (${item.result.subjects
                              .slice(0, 2)
                              .map((s) => SUBJECT_META[s.id].labels[lang])
                              .join(', ')})`
                          : ''}
                      </p>
                      <p className={`text-[11px] mt-0.5 ${mutedCls}`}>
                        {x.dateLabel}: {new Date(item.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-colors cursor-pointer"
            >
              <span>{x.viewAllHistory}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </>
        )}
      </section>
    </div>
  );
}
