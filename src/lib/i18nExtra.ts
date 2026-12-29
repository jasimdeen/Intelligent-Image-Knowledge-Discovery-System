import type { Language } from '../types';

export interface ExtraStrings {
  // Brand & common
  brandSub: string;
  brandTitle: string;
  footer: string;
  // Splash / Landing
  navModules: string;
  navLogin: string;
  navRegister: string;
  heroBadge: string;
  heroHeadline: string;
  heroBody: string;
  getStartedFree: string;
  viewModules: string;
  liveVisionBadge: string;
  liveVisionTitle: string;
  exploreModulesHeading: string;
  exploreModulesSub: string;
  // Login / Register
  welcomeBack: string;
  createAccount: string;
  loginSubtitle: string;
  registerSubtitle: string;
  fullName: string;
  fullNamePlaceholder: string;
  courseLabel: string;
  coursePlaceholder: string;
  emailLabel: string;
  passwordLabel: string;
  loginBtn: string;
  registerBtn: string;
  noAccount: string;
  haveAccount: string;
  registerNow: string;
  backToHome: string;
  // Sidebar
  sideDashboard: string;
  sideUpload: string;
  sideModules: string;
  sideHistory: string;
  sideProfile: string;
  sideInteractive: string;
  sideAI: string;
  lightModeLabel: string;
  darkModeLabel: string;
  signOutLabel: string;
  // Dashboard
  welcomePrefix: string;
  welcomeSub: string;
  quickAccess: string;
  quickAccessSub: string;
  qaUploadTitle: string;
  qaUploadDesc: string;
  qaLearnTitle: string;
  qaLearnDesc: string;
  qaInteractiveTitle: string;
  qaInteractiveDesc: string;
  qaAITitle: string;
  qaAIDesc: string;
  exploreCta: string;
  statImagesUploaded: string;
  statObjectsDetected: string;
  statRecentActivities: string;
  statLearningPoints: string;
  statQuizAttempts: string;
  statAvgQuizScore: string;
  statSavedLessons: string;
  myLearningProgress: string;
  trackPerformance: string;
  academicOverview: string;
  avgQuizRing: string;
  imagesAnalyzed: string;
  lessonsSaved: string;
  quizzesCompleted: string;
  keepExploring: string;
  studentProfile: string;
  nameField: string;
  emailField: string;
  courseField: string;
  editProfile: string;
  discoverTitle: string;
  discoverSub: string;
  uploadYourImage: string;
  selectImageSub: string;
  chooseImage: string;
  startAnalysis: string;
  exploreLearningModules: string;
  modUploadTitle: string;
  modUploadDesc: string;
  modAITitle: string;
  modAIDesc: string;
  modDiscoveryTitle: string;
  modDiscoveryDesc: string;
  modMultiTitle: string;
  modMultiDesc: string;
  modInteractiveTitle: string;
  modInteractiveDesc: string;
  modProgressTitle: string;
  modProgressDesc: string;
  myAchievements: string;
  achExplorer: string;
  achExplorerDesc: string;
  achSeeker: string;
  achSeekerDesc: string;
  achStar: string;
  achStarDesc: string;
  achChampion: string;
  achChampionDesc: string;
  recentActivities: string;
  recentActivitiesSub: string;
  noActivitiesYet: string;
  subjectsLabel: string;
  dateLabel: string;
  viewAllHistory: string;
  // History / Progress Hub
  studentActivityCentre: string;
  historyHubSub: string;
  downloadReport: string;
  overallProgress: string;
  progressDoneMsg: string;
  progressKeepGoingMsg: string;
  aiActivitiesTitle: string;
  aiActivitiesSub: string;
  clearHistory: string;
  confirmClear: string;
  cancel: string;
  quizLabel: string;
}

export const EXTRA_UI: Record<Language, ExtraStrings> = {
  en: {
    brandSub: 'Knowledge Discovery',
    brandTitle: 'Intelligent Image Knowledge Discovery',
    footer: '© 2026 IIKDS | Intelligent Image Knowledge Discovery System',
    navModules: 'Modules',
    navLogin: 'Login',
    navRegister: 'Register',
    heroBadge: 'AI-Powered Learning Platform',
    heroHeadline: 'Intelligent Image Knowledge Discovery System',
    heroBody:
      'Upload any image and the system preprocesses it, detects objects and scenes, connects concepts across Biology, Physics, Chemistry, and Maths, and generates interactive quizzes — all in one dashboard built for students, researchers, and teachers.',
    getStartedFree: 'Get Started Free',
    viewModules: 'View Project Modules',
    liveVisionBadge: 'Live Gemini AI Vision',
    liveVisionTitle: 'Scan any object to unlock knowledge maps, notes & quizzes',
    exploreModulesHeading: 'Explore Project Modules',
    exploreModulesSub: 'Everything you need to turn everyday images into structured academic knowledge.',
    welcomeBack: 'Welcome Back!',
    createAccount: 'Create Account',
    loginSubtitle: 'Login to your IIKDS account',
    registerSubtitle: 'Start discovering knowledge from images',
    fullName: 'Full Name',
    fullNamePlaceholder: 'Enter your name',
    courseLabel: 'Course / Department',
    coursePlaceholder: 'e.g., BCA, B.Sc, Class 12',
    emailLabel: 'Email Address',
    passwordLabel: 'Password',
    loginBtn: 'Login',
    registerBtn: 'Register',
    noAccount: "Don't have an account? ",
    haveAccount: 'Already have an account? ',
    registerNow: 'Register Now',
    backToHome: 'Back to Home',
    sideDashboard: 'Dashboard',
    sideUpload: 'Image Upload',
    sideModules: 'Learning Modules',
    sideHistory: 'Recognition History',
    sideProfile: 'My Profile',
    sideInteractive: 'Interactive Learning',
    sideAI: 'AI Recognition',
    lightModeLabel: 'Light Mode',
    darkModeLabel: 'Dark Mode',
    signOutLabel: 'Sign Out',
    welcomePrefix: 'Welcome',
    welcomeSub: 'Discover knowledge through intelligent image learning.',
    quickAccess: 'Quick Access',
    quickAccessSub: 'Continue your intelligent learning journey.',
    qaUploadTitle: 'Upload Image',
    qaUploadDesc: 'Discover knowledge from any image.',
    qaLearnTitle: 'Start Learning',
    qaLearnDesc: 'Explore different subjects and concepts.',
    qaInteractiveTitle: 'Interactive Learning',
    qaInteractiveDesc: 'Learn through quizzes and activities.',
    qaAITitle: 'AI Recognition',
    qaAIDesc: 'Discover objects using artificial intelligence.',
    exploreCta: 'Explore',
    statImagesUploaded: 'Images Uploaded',
    statObjectsDetected: 'Objects Detected',
    statRecentActivities: 'Recent Activities',
    statLearningPoints: 'Learning Points',
    statQuizAttempts: 'Quiz Attempts',
    statAvgQuizScore: 'Average Quiz Score',
    statSavedLessons: 'Saved Lessons',
    myLearningProgress: 'My Learning Progress',
    trackPerformance: 'Track your learning performance.',
    academicOverview: 'Academic Overview',
    avgQuizRing: 'Avg Quiz Score',
    imagesAnalyzed: 'Images Analyzed',
    lessonsSaved: 'Lessons Saved',
    quizzesCompleted: 'Quizzes Completed',
    keepExploring: 'Keep exploring and keep learning!',
    studentProfile: 'Student Profile',
    nameField: 'Name',
    emailField: 'Email',
    courseField: 'Course',
    editProfile: 'Edit Profile',
    discoverTitle: 'Discover Knowledge from Images',
    discoverSub: 'Upload an image and explore the knowledge behind it.',
    uploadYourImage: 'Upload Your Image',
    selectImageSub: 'Select an image from your device to begin learning.',
    chooseImage: 'Choose Image',
    startAnalysis: 'Start Image Analysis',
    exploreLearningModules: 'Explore Learning Modules',
    modUploadTitle: 'Image Upload',
    modUploadDesc: 'Upload and preprocess images.',
    modAITitle: 'AI Recognition',
    modAIDesc: 'Identify objects using artificial intelligence.',
    modDiscoveryTitle: 'Knowledge Discovery',
    modDiscoveryDesc: 'Explore subject-related knowledge.',
    modMultiTitle: 'Multilingual Learning',
    modMultiDesc: 'Learn in different languages.',
    modInteractiveTitle: 'Interactive Learning',
    modInteractiveDesc: 'Explore quizzes, diagrams and notes.',
    modProgressTitle: 'Learning Progress',
    modProgressDesc: 'Track your previous activities.',
    myAchievements: 'My Learning Achievements',
    achExplorer: 'Image Explorer',
    achExplorerDesc: 'Start analyzing images',
    achSeeker: 'Knowledge Seeker',
    achSeekerDesc: 'Discover new objects',
    achStar: 'Learning Star',
    achStarDesc: 'Save learning lessons',
    achChampion: 'Quiz Champion',
    achChampionDesc: 'Complete interactive quizzes',
    recentActivities: 'Recent Recognition Activities',
    recentActivitiesSub: 'View your latest image analysis results.',
    noActivitiesYet: 'No recognition activities yet. Upload your first image to begin!',
    subjectsLabel: 'Subjects',
    dateLabel: 'Date',
    viewAllHistory: 'View All Recognition History',
    studentActivityCentre: 'Student Activity Centre',
    historyHubSub: 'Track your image recognition activities, learning progress and quiz achievements.',
    downloadReport: 'Download Learning Report (PDF)',
    overallProgress: 'Overall Learning Progress',
    progressDoneMsg: 'Your learning progress is 100%. Keep learning and practising!',
    progressKeepGoingMsg: 'Keep scanning objects and completing quizzes to reach 100%!',
    aiActivitiesTitle: 'AI Recognition Activities',
    aiActivitiesSub: 'View your previously analyzed images and detected objects.',
    clearHistory: 'Clear History',
    confirmClear: 'Confirm Clear',
    cancel: 'Cancel',
    quizLabel: 'Quiz',
  },
  ta: {
    brandSub: 'அறிவு கண்டுபிடிப்பு',
    brandTitle: 'நுண்ணறிவு பட அறிவு கண்டுபிடிப்பு',
    footer: '© 2026 IIKDS | நுண்ணறிவு பட அறிவு கண்டுபிடிப்பு அமைப்பு',
    navModules: 'தொகுதிகள்',
    navLogin: 'உள்நுழை',
    navRegister: 'பதிவு செய்',
    heroBadge: 'செயற்கை நுண்ணறிவு கற்றல் தளம்',
    heroHeadline: 'நுண்ணறிவு பட அறிவு கண்டுபிடிப்பு அமைப்பு',
    heroBody:
      'எந்தப் படத்தையும் பதிவேற்றவும் — உயிரியல், இயற்பியல், வேதியியல் மற்றும் கணிதக் கருத்துக்களை இணைத்து அறிவு வரைபடம், குறிப்புகள் மற்றும் வினாடி வினாக்களை மாணவர்கள், ஆசிரியர்கள் மற்றும் ஆராய்ச்சியாளர்களுக்காக உருவாக்குகிறது.',
    getStartedFree: 'இலவசமாகத் தொடங்குங்கள்',
    viewModules: 'தொகுதிகளைப் பார்க்கவும்',
    liveVisionBadge: 'நேரடி Gemini AI பார்வை',
    liveVisionTitle: 'அறிவு வரைபடம், குறிப்புகள் & வினாடி வினாக்களைப் பெற எந்தப் பொருளையும் ஸ்கேன் செய்யவும்',
    exploreModulesHeading: 'திட்டத் தொகுதிகளை ஆராய்க',
    exploreModulesSub: 'அன்றாடப் படங்களை கட்டமைக்கப்பட்ட கல்வியறிவாக மாற்ற தேவையான அனைத்தும்.',
    welcomeBack: 'மீண்டும் வருக!',
    createAccount: 'கணக்கை உருவாக்கு',
    loginSubtitle: 'உங்கள் IIKDS கணக்கில் உள்நுழையவும்',
    registerSubtitle: 'படங்களிலிருந்து அறிவைக் கண்டறியத் தொடங்குங்கள்',
    fullName: 'முழுப் பெயர்',
    fullNamePlaceholder: 'உங்கள் பெயரை உள்ளிடவும்',
    courseLabel: 'படிப்பு / துறை',
    coursePlaceholder: 'எ.கா., BCA, B.Sc, 12-ஆம் வகுப்பு',
    emailLabel: 'மின்னஞ்சல் முகவரி',
    passwordLabel: 'கடவுச்சொல்',
    loginBtn: 'உள்நுழை',
    registerBtn: 'பதிவு செய்',
    noAccount: 'கணக்கு இல்லையா? ',
    haveAccount: 'ஏற்கனவே கணக்கு உள்ளதா? ',
    registerNow: 'இப்போது பதிவு செய்',
    backToHome: 'முகப்புக்குத் திரும்பு',
    sideDashboard: 'டாஷ்போர்டு',
    sideUpload: 'படம் பதிவேற்று',
    sideModules: 'கற்றல் தொகுதிகள்',
    sideHistory: 'ஸ்கேன் வரலாறு',
    sideProfile: 'என் சுயவிவரம்',
    sideInteractive: 'செயல்வழி கற்றல்',
    sideAI: 'AI அடையாளம்',
    lightModeLabel: 'ஒளி பயன்முறை',
    darkModeLabel: 'இருள் பயன்முறை',
    signOutLabel: 'வெளியேறு',
    welcomePrefix: 'வணக்கம்',
    welcomeSub: 'நுண்ணறிவு படக் கற்றல் மூலம் அறிவைக் கண்டறியுங்கள்.',
    quickAccess: 'விரைவு அணுகல்',
    quickAccessSub: 'உங்கள் நுண்ணறிவு கற்றல் பயணத்தைத் தொடருங்கள்.',
    qaUploadTitle: 'படம் பதிவேற்று',
    qaUploadDesc: 'எந்தப் படத்திலிருந்தும் அறிவைக் கண்டறியவும்.',
    qaLearnTitle: 'கற்கத் தொடங்கு',
    qaLearnDesc: 'பல்வேறு பாடங்கள் மற்றும் கருத்துக்களை ஆராய்க.',
    qaInteractiveTitle: 'செயல்வழி கற்றல்',
    qaInteractiveDesc: 'வினாடி வினாக்கள் மற்றும் செயல்பாடுகள் மூலம் கற்றுக்கொள்ளுங்கள்.',
    qaAITitle: 'AI அடையாளம்',
    qaAIDesc: 'செயற்கை நுண்ணறிவு மூலம் பொருட்களைக் கண்டறியவும்.',
    exploreCta: 'ஆராய்க',
    statImagesUploaded: 'பதிவேற்றிய படங்கள்',
    statObjectsDetected: 'கண்டறிந்த பொருட்கள்',
    statRecentActivities: 'சமீபத்திய செயல்பாடுகள்',
    statLearningPoints: 'கற்றல் புள்ளிகள்',
    statQuizAttempts: 'வினாடி வினா முயற்சிகள்',
    statAvgQuizScore: 'சராசரி மதிப்பெண்',
    statSavedLessons: 'சேமித்த பாடங்கள்',
    myLearningProgress: 'என் கற்றல் முன்னேற்றம்',
    trackPerformance: 'உங்கள் கற்றல் செயல்திறனைப் பின்தொடரவும்.',
    academicOverview: 'கல்விச் சுருக்கம்',
    avgQuizRing: 'சராசரி மதிப்பெண்',
    imagesAnalyzed: 'பகுப்பாய்வு செய்த படங்கள்',
    lessonsSaved: 'சேமித்த பாடங்கள்',
    quizzesCompleted: 'முடித்த வினாடி வினாக்கள்',
    keepExploring: 'தொடர்ந்து ஆராய்ந்து கற்றுக்கொள்ளுங்கள்!',
    studentProfile: 'மாணவர் சுயவிவரம்',
    nameField: 'பெயர்',
    emailField: 'மின்னஞ்சல்',
    courseField: 'படிப்பு',
    editProfile: 'சுயவிவரத்தைத் திருத்து',
    discoverTitle: 'படங்களிலிருந்து அறிவைக் கண்டறியுங்கள்',
    discoverSub: 'ஒரு படத்தைப் பதிவேற்றி அதன் பின்னால் உள்ள அறிவியலை அறிக.',
    uploadYourImage: 'உங்கள் படத்தைப் பதிவேற்றவும்',
    selectImageSub: 'கற்றலைத் தொடங்க உங்கள் சாதனத்திலிருந்து ஒரு படத்தைத் தேர்ந்தெடுக்கவும்.',
    chooseImage: 'படத்தைத் தேர்வு செய்',
    startAnalysis: 'பகுப்பாய்வைத் தொடங்கு',
    exploreLearningModules: 'கற்றல் தொகுதிகளை ஆராய்க',
    modUploadTitle: 'படம் பதிவேற்று',
    modUploadDesc: 'படங்களைப் பதிவேற்றிச் செயலாக்கவும்.',
    modAITitle: 'AI அடையாளம்',
    modAIDesc: 'செயற்கை நுண்ணறிவு மூலம் பொருட்களை அடையாளம் காணவும்.',
    modDiscoveryTitle: 'அறிவு கண்டுபிடிப்பு',
    modDiscoveryDesc: 'பாடம் சார்ந்த அறிவை ஆராய்க.',
    modMultiTitle: 'பல மொழி கற்றல்',
    modMultiDesc: 'பல்வேறு மொழிகளில் கற்றுக்கொள்ளுங்கள்.',
    modInteractiveTitle: 'செயல்வழி கற்றல்',
    modInteractiveDesc: 'வினாடி வினாக்கள், வரைபடங்கள் மற்றும் குறிப்புகளை ஆராய்க.',
    modProgressTitle: 'கற்றல் முன்னேற்றம்',
    modProgressDesc: 'உங்கள் முந்தைய செயல்பாடுகளைப் பார்க்கவும்.',
    myAchievements: 'என் கற்றல் சாதனைகள்',
    achExplorer: 'பட ஆய்வாளர்',
    achExplorerDesc: 'படங்களைப் பகுப்பாய்வு செய்யத் தொடங்குங்கள்',
    achSeeker: 'அறிவு தேடுபவர்',
    achSeekerDesc: 'புதிய பொருட்களைக் கண்டறியவும்',
    achStar: 'கற்றல் நட்சத்திரம்',
    achStarDesc: 'பாடங்களைச் சேமிக்கவும்',
    achChampion: 'வினாடி வினா வெற்றியாளர்',
    achChampionDesc: 'வினாடி வினாக்களை முடிக்கவும்',
    recentActivities: 'சமீபத்திய ஸ்கேன் செயல்பாடுகள்',
    recentActivitiesSub: 'உங்கள் சமீபத்திய படப் பகுப்பாய்வு முடிவுகளைப் பார்க்கவும்.',
    noActivitiesYet: 'இன்னும் செயல்பாடுகள் இல்லை. தொடங்க முதல் படத்தைப் பதிவேற்றவும்!',
    subjectsLabel: 'பாடங்கள்',
    dateLabel: 'தேதி',
    viewAllHistory: 'அனைத்து ஸ்கேன் வரலாற்றையும் பார்',
    studentActivityCentre: 'மாணவர் செயல்பாட்டு மையம்',
    historyHubSub: 'உங்கள் படப் பகுப்பாய்வு செயல்பாடுகள், கற்றல் முன்னேற்றம் மற்றும் வினாடி வினா சாதனைகளைப் பார்க்கவும்.',
    downloadReport: 'கற்றல் அறிக்கையைப் பதிவிறக்கு (PDF)',
    overallProgress: 'ஒட்டுமொத்த கற்றல் முன்னேற்றம்',
    progressDoneMsg: 'உங்கள் கற்றல் முன்னேற்றம் 100%! தொடர்ந்து பயிற்சி செய்யுங்கள்.',
    progressKeepGoingMsg: '100% அடைய தொடர்ந்து பொருட்களை ஸ்கேன் செய்து வினாடி வினாக்களை முடிக்கவும்!',
    aiActivitiesTitle: 'AI அடையாளச் செயல்பாடுகள்',
    aiActivitiesSub: 'முன்பு பகுப்பாய்வு செய்யப்பட்ட படங்கள் மற்றும் கண்டறிந்த பொருட்களைப் பார்க்கவும்.',
    clearHistory: 'வரலாற்றை அழி',
    confirmClear: 'உறுதிப்படுத்து',
    cancel: 'ரத்து செய்',
    quizLabel: 'வினாடி வினா',
  },
  hi: {
    brandSub: 'ज्ञान खोज',
    brandTitle: 'बुद्धिमान छवि ज्ञान खोज',
    footer: '© 2026 IIKDS | बुद्धिमान छवि ज्ञान खोज प्रणाली',
    navModules: 'मॉड्यूल',
    navLogin: 'लॉगिन',
    navRegister: 'रजिस्टर',
    heroBadge: 'AI-संचालित शिक्षण मंच',
    heroHeadline: 'बुद्धिमान छवि ज्ञान खोज प्रणाली',
    heroBody:
      'कोई भी छवि अपलोड करें और यह सिस्टम जीव विज्ञान, भौतिकी, रसायन और गणित से जोड़कर छात्रों, शोधकर्ताओं और शिक्षकों के लिए इंटरैक्टिव नॉलेज मैप, नोट्स और क्विज़ तैयार करता है।',
    getStartedFree: 'मुफ़्त शुरू करें',
    viewModules: 'मॉड्यूल देखें',
    liveVisionBadge: 'लाइव Gemini AI विज़न',
    liveVisionTitle: 'नॉलेज मैप, नोट्स और क्विज़ पाने के लिए कोई भी वस्तु स्कैन करें',
    exploreModulesHeading: 'प्रोजेक्ट मॉड्यूल देखें',
    exploreModulesSub: 'रोज़मर्रा की छवियों को व्यवस्थित शैक्षिक ज्ञान में बदलने के लिए सब कुछ।',
    welcomeBack: 'फिर से स्वागत है!',
    createAccount: 'खाता बनाएं',
    loginSubtitle: 'अपने IIKDS खाते में लॉगिन करें',
    registerSubtitle: 'छवियों से ज्ञान खोजना शुरू करें',
    fullName: 'पूरा नाम',
    fullNamePlaceholder: 'अपना नाम लिखें',
    courseLabel: 'कोर्स / विभाग',
    coursePlaceholder: 'जैसे BCA, B.Sc, कक्षा 12',
    emailLabel: 'ईमेल पता',
    passwordLabel: 'पासवर्ड',
    loginBtn: 'लॉगिन',
    registerBtn: 'रजिस्टर करें',
    noAccount: 'खाता नहीं है? ',
    haveAccount: 'पहले से खाता है? ',
    registerNow: 'अभी रजिस्टर करें',
    backToHome: 'होम पर लौटें',
    sideDashboard: 'डैशबोर्ड',
    sideUpload: 'इमेज अपलोड',
    sideModules: 'लर्निंग मॉड्यूल',
    sideHistory: 'स्कैन इतिहास',
    sideProfile: 'मेरी प्रोफ़ाइल',
    sideInteractive: 'इंटरैक्टिव लर्निंग',
    sideAI: 'AI पहचान',
    lightModeLabel: 'लाइट मोड',
    darkModeLabel: 'डार्क मोड',
    signOutLabel: 'साइन आउट',
    welcomePrefix: 'स्वागत है',
    welcomeSub: 'बुद्धिमान छवि शिक्षा के माध्यम से ज्ञान की खोज करें।',
    quickAccess: 'त्वरित पहुंच',
    quickAccessSub: 'अपनी बुद्धिमान सीखने की यात्रा जारी रखें।',
    qaUploadTitle: 'इमेज अपलोड करें',
    qaUploadDesc: 'किसी भी छवि से ज्ञान खोजें।',
    qaLearnTitle: 'सीखना शुरू करें',
    qaLearnDesc: 'विभिन्न विषयों और अवधारणाओं का अन्वेषण करें।',
    qaInteractiveTitle: 'इंटरैक्टिव लर्निंग',
    qaInteractiveDesc: 'क्विज़ और गतिविधियों के माध्यम से सीखें।',
    qaAITitle: 'AI पहचान',
    qaAIDesc: 'कृत्रिम बुद्धिमत्ता से वस्तुओं की पहचान करें।',
    exploreCta: 'देखें',
    statImagesUploaded: 'अपलोड की गई छवियां',
    statObjectsDetected: 'पहचानी गई वस्तुएं',
    statRecentActivities: 'हाल की गतिविधियां',
    statLearningPoints: 'लर्निंग पॉइंट्स',
    statQuizAttempts: 'क्विज़ प्रयास',
    statAvgQuizScore: 'औसत क्विज़ स्कोर',
    statSavedLessons: 'सहेजे गए पाठ',
    myLearningProgress: 'मेरी सीखने की प्रगति',
    trackPerformance: 'अपने सीखने के प्रदर्शन को ट्रैक करें।',
    academicOverview: 'शैक्षणिक सारांश',
    avgQuizRing: 'औसत क्विज़ स्कोर',
    imagesAnalyzed: 'विश्लेषित छवियां',
    lessonsSaved: 'सहेजे गए पाठ',
    quizzesCompleted: 'पूर्ण क्विज़',
    keepExploring: 'खोजते रहें और सीखते रहें!',
    studentProfile: 'छात्र प्रोफ़ाइल',
    nameField: 'नाम',
    emailField: 'ईमेल',
    courseField: 'कोर्स',
    editProfile: 'प्रोफ़ाइल संपादित करें',
    discoverTitle: 'छवियों से ज्ञान खोजें',
    discoverSub: 'एक छवि अपलोड करें और उसके पीछे का विज्ञान जानें।',
    uploadYourImage: 'अपनी छवि अपलोड करें',
    selectImageSub: 'सीखना शुरू करने के लिए अपने डिवाइस से छवि चुनें।',
    chooseImage: 'छवि चुनें',
    startAnalysis: 'विश्लेषण शुरू करें',
    exploreLearningModules: 'लर्निंग मॉड्यूल देखें',
    modUploadTitle: 'इमेज अपलोड',
    modUploadDesc: 'छवियों को अपलोड और प्रीप्रोसेस करें।',
    modAITitle: 'AI पहचान',
    modAIDesc: 'कृत्रिम बुद्धिमत्ता से वस्तुओं की पहचान करें।',
    modDiscoveryTitle: 'ज्ञान खोज',
    modDiscoveryDesc: 'विषय-संबंधित ज्ञान खोजें।',
    modMultiTitle: 'बहुभाषी शिक्षा',
    modMultiDesc: 'विभिन्न भाषाओं में सीखें।',
    modInteractiveTitle: 'इंटरैक्टिव लर्निंग',
    modInteractiveDesc: 'क्विज़, चित्र और नोट्स देखें।',
    modProgressTitle: 'सीखने की प्रगति',
    modProgressDesc: 'अपनी पिछली गतिविधियां देखें।',
    myAchievements: 'मेरी उपलब्धियां',
    achExplorer: 'छवि खोजकर्ता',
    achExplorerDesc: 'छवियों का विश्लेषण शुरू करें',
    achSeeker: 'ज्ञान साधक',
    achSeekerDesc: 'नई वस्तुओं की खोज करें',
    achStar: 'लर्निंग स्टार',
    achStarDesc: 'सीखे गए पाठ सहेजें',
    achChampion: 'क्विज़ चैंपियन',
    achChampionDesc: 'इंटरैक्टिव क्विज़ पूरे करें',
    recentActivities: 'हाल की पहचान गतिविधियां',
    recentActivitiesSub: 'अपने नवीनतम छवि विश्लेषण परिणाम देखें।',
    noActivitiesYet: 'अभी कोई गतिविधि नहीं है। शुरू करने के लिए पहली छवि अपलोड करें!',
    subjectsLabel: 'विषय',
    dateLabel: 'तारीख',
    viewAllHistory: 'पूरा इतिहास देखें',
    studentActivityCentre: 'छात्र गतिविधि केंद्र',
    historyHubSub: 'अपनी छवि पहचान गतिविधियों, सीखने की प्रगति और क्विज़ उपलब्धियों को ट्रैक करें।',
    downloadReport: 'लर्निंग रिपोर्ट डाउनलोड करें (PDF)',
    overallProgress: 'कुल सीखने की प्रगति',
    progressDoneMsg: 'आपकी सीखने की प्रगति 100% है। सीखते और अभ्यास करते रहें!',
    progressKeepGoingMsg: '100% तक पहुंचने के लिए वस्तुएं स्कैन करते और क्विज़ हल करते रहें!',
    aiActivitiesTitle: 'AI पहचान गतिविधियां',
    aiActivitiesSub: 'अपनी पहले विश्लेषित छवियों और पहचानी गई वस्तुओं को देखें।',
    clearHistory: 'इतिहास साफ करें',
    confirmClear: 'पुष्टि करें',
    cancel: 'रद्द करें',
    quizLabel: 'क्विज़',
  },
};
