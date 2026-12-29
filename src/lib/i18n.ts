import type { Language, SubjectId, Confidence } from '../types';

export const LANGUAGE_NAMES: Record<Language, string> = {
  en: 'English',
  ta: 'தமிழ்',
  hi: 'हिन्दी',
};

export const SPEECH_LOCALES: Record<Language, string[]> = {
  en: ['en-IN', 'en-US', 'en-GB', 'en'],
  ta: ['ta-IN', 'ta'],
  hi: ['hi-IN', 'hi'],
};

export const ALL_SUBJECT_IDS: SubjectId[] = [
  'tamil',
  'english',
  'maths',
  'science',
  'physics',
  'chemistry',
  'biology',
  'history',
  'geography',
  'economics',
  'computer_science',
];

export const SUBJECT_META: Record<
  SubjectId,
  {
    color: string;
    bgLight: string;
    bgDark: string;
    border: string;
    text: string;
    labels: Record<Language, string>;
  }
> = {
  tamil: {
    color: '#e11d48',
    bgLight: 'bg-rose-50',
    bgDark: 'dark:bg-rose-950/40',
    border: 'border-rose-200 dark:border-rose-800/70',
    text: 'text-rose-700 dark:text-rose-300',
    labels: { en: 'Tamil', ta: 'தமிழ்', hi: 'तमिल' },
  },
  english: {
    color: '#2563eb',
    bgLight: 'bg-blue-50',
    bgDark: 'dark:bg-blue-950/40',
    border: 'border-blue-200 dark:border-blue-800/70',
    text: 'text-blue-700 dark:text-blue-300',
    labels: { en: 'English', ta: 'ஆங்கிலம்', hi: 'अंग्रेज़ी' },
  },
  maths: {
    color: '#d97706',
    bgLight: 'bg-amber-50',
    bgDark: 'dark:bg-amber-950/40',
    border: 'border-amber-200 dark:border-amber-800/70',
    text: 'text-amber-700 dark:text-amber-300',
    labels: { en: 'Mathematics', ta: 'கணிதம்', hi: 'गणित' },
  },
  science: {
    color: '#0891b2',
    bgLight: 'bg-cyan-50',
    bgDark: 'dark:bg-cyan-950/40',
    border: 'border-cyan-200 dark:border-cyan-800/70',
    text: 'text-cyan-700 dark:text-cyan-300',
    labels: { en: 'Science', ta: 'அறிவியல்', hi: 'विज्ञान' },
  },
  physics: {
    color: '#4f46e5',
    bgLight: 'bg-indigo-50',
    bgDark: 'dark:bg-indigo-950/40',
    border: 'border-indigo-200 dark:border-indigo-800/70',
    text: 'text-indigo-700 dark:text-indigo-300',
    labels: { en: 'Physics', ta: 'இயற்பியல்', hi: 'भौतिक विज्ञान' },
  },
  chemistry: {
    color: '#0d9488',
    bgLight: 'bg-teal-50',
    bgDark: 'dark:bg-teal-950/40',
    border: 'border-teal-200 dark:border-teal-800/70',
    text: 'text-teal-700 dark:text-teal-300',
    labels: { en: 'Chemistry', ta: 'வேதியியல்', hi: 'रसायन विज्ञान' },
  },
  biology: {
    color: '#059669',
    bgLight: 'bg-emerald-50',
    bgDark: 'dark:bg-emerald-950/40',
    border: 'border-emerald-200 dark:border-emerald-800/70',
    text: 'text-emerald-700 dark:text-emerald-300',
    labels: { en: 'Biology', ta: 'உயிரியல்', hi: 'जीव विज्ञान' },
  },
  history: {
    color: '#b45309',
    bgLight: 'bg-orange-50',
    bgDark: 'dark:bg-orange-950/40',
    border: 'border-orange-200 dark:border-orange-800/70',
    text: 'text-orange-700 dark:text-orange-300',
    labels: { en: 'History', ta: 'வரலாறு', hi: 'इतिहास' },
  },
  geography: {
    color: '#16a34a',
    bgLight: 'bg-green-50',
    bgDark: 'dark:bg-green-950/40',
    border: 'border-green-200 dark:border-green-800/70',
    text: 'text-green-700 dark:text-green-300',
    labels: { en: 'Geography', ta: 'புவியியல்', hi: 'भूगोल' },
  },
  economics: {
    color: '#9333ea',
    bgLight: 'bg-purple-50',
    bgDark: 'dark:bg-purple-950/40',
    border: 'border-purple-200 dark:border-purple-800/70',
    text: 'text-purple-700 dark:text-purple-300',
    labels: { en: 'Economics', ta: 'பொருளாதாரம்', hi: 'अर्थशास्त्र' },
  },
  computer_science: {
    color: '#c026d3',
    bgLight: 'bg-fuchsia-50',
    bgDark: 'dark:bg-fuchsia-950/40',
    border: 'border-fuchsia-200 dark:border-fuchsia-800/70',
    text: 'text-fuchsia-700 dark:text-fuchsia-300',
    labels: { en: 'Computer Science', ta: 'கணினி அறிவியல்', hi: 'कंप्यूटर विज्ञान' },
  },
};

export const CONFIDENCE_LABELS: Record<Confidence, Record<Language, string>> = {
  High: { en: 'High confidence', ta: 'அதிக நம்பகத்தன்மை', hi: 'उच्च विश्वसनीयता' },
  Medium: { en: 'Medium confidence', ta: 'நடுத்தர நம்பகத்தன்மை', hi: 'मध्यम विश्वसनीयता' },
  Low: { en: 'Low confidence', ta: 'குறைந்த நம்பகத்தன்மை', hi: 'कम विश्वसनीयता' },
};

export interface UIStrings {
  appName: string;
  tagline: string;
  getStarted: string;
  demoLoginTitle: string;
  demoLoginSubtitle: string;
  studentNameLabel: string;
  studentNamePlaceholder: string;
  chooseLevel: string;
  chooseLanguage: string;
  school: string;
  college: string;
  schoolDesc: string;
  collegeDesc: string;
  enterApp: string;
  quickDemo: string;
  navHome: string;
  navScan: string;
  navChallenge: string;
  navHistory: string;
  navProgress: string;
  dashboardGreeting: string;
  heroTitle: string;
  heroSubtitle: string;
  scanNow: string;
  tryChallenge: string;
  statPoints: string;
  statScans: string;
  statChallenges: string;
  statQuizAvg: string;
  recentScans: string;
  viewAll: string;
  noScansYet: string;
  noScansDesc: string;
  scanTitle: string;
  scanSubtitle: string;
  openCamera: string;
  uploadImage: string;
  capturePhoto: string;
  stopCamera: string;
  retake: string;
  analyzeObject: string;
  analyzingTitle: string;
  analyzingSubtitle: string;
  cameraDenied: string;
  cameraUnavailable: string;
  offlineMessage: string;
  tabOverview: string;
  tabMap: string;
  tabQuiz: string;
  tabNotes: string;
  confirmTitle: string;
  confirmSubtitle: string;
  customObjectPlaceholder: string;
  confirmButton: string;
  unclearTitle: string;
  readAloud: string;
  stopSpeaking: string;
  voiceUnsupported: string;
  saveLesson: string;
  savedLesson: string;
  relevantSubjects: string;
  mapInstruction: string;
  close: string;
  quizTitle: string;
  quizSubmit: string;
  quizRetake: string;
  quizResult: string;
  notesTitle: string;
  challengeTitle: string;
  challengeSubtitle: string;
  completed: string;
  verifyPhoto: string;
  verifying: string;
  historyTitle: string;
  filterAll: string;
  filterSaved: string;
  delete: string;
  progressTitle: string;
  progressSubtitle: string;
  pointsOverTime: string;
  subjectsExplored: string;
  settingsTitle: string;
  themeLabel: string;
  lightMode: string;
  darkMode: string;
  autoSpeakLabel: string;
  clearData: string;
  clearDataConfirm: string;
  signOut: string;
  retry: string;
}

export const UI: Record<Language, UIStrings> = {
  en: {
    appName: 'Knowledge Discovery',
    tagline: 'Scan any object around you to see the Biology, Physics, Chemistry, and Maths hidden inside it.',
    getStarted: 'Start Discovering',
    demoLoginTitle: 'Student Sign In',
    demoLoginSubtitle: 'Local demo profile. Your scans, points, and saved lessons stay on this device.',
    studentNameLabel: 'Your Name',
    studentNamePlaceholder: 'e.g. Ananya, Karthik, Aarav',
    chooseLevel: 'Study Level',
    chooseLanguage: 'Language',
    school: 'School',
    college: 'College',
    schoolDesc: 'Clear analogies and core principles',
    collegeDesc: 'Deeper laws, mechanisms, and equations',
    enterApp: 'Continue to Dashboard',
    quickDemo: 'Continue as Guest Student',
    navHome: 'Home',
    navScan: 'Scan',
    navChallenge: 'Challenge',
    navHistory: 'History',
    navProgress: 'Progress',
    dashboardGreeting: 'Hello',
    heroTitle: 'Turn everyday objects into science lessons',
    heroSubtitle: 'Point your camera or upload a photo to generate a live knowledge map, quiz, and study notes.',
    scanNow: 'Scan an Object',
    tryChallenge: 'Open Challenges',
    statPoints: 'Points',
    statScans: 'Scans',
    statChallenges: 'Challenges',
    statQuizAvg: 'Quiz Avg',
    recentScans: 'Recent Discoveries',
    viewAll: 'View all',
    noScansYet: 'No scans yet',
    noScansDesc: 'Capture a leaf, scissors, spoon, or water bottle to build your first knowledge map.',
    scanTitle: 'Scan Object',
    scanSubtitle: 'Capture a clear, well-lit photo with one main object centered.',
    openCamera: 'Use Camera',
    uploadImage: 'Upload Photo',
    capturePhoto: 'Capture',
    stopCamera: 'Close Camera',
    retake: 'Choose Another',
    analyzeObject: 'Analyze Object',
    analyzingTitle: 'Analyzing your photo...',
    analyzingSubtitle: 'Identifying the object and connecting relevant subjects',
    cameraDenied: 'Camera permission was denied. You can allow camera access in your browser settings or upload a photo instead.',
    cameraUnavailable: 'No camera was detected on this device. Please upload an image from your gallery or files.',
    offlineMessage: 'You appear to be offline. Reconnect to the internet to analyze images.',
    tabOverview: 'Overview',
    tabMap: 'Knowledge Map',
    tabQuiz: 'Quiz',
    tabNotes: 'Notes',
    confirmTitle: 'Not completely sure — please confirm',
    confirmSubtitle: 'Pick the closest match or type the object name so the explanation is accurate.',
    customObjectPlaceholder: 'Type object name...',
    confirmButton: 'Confirm & Explain',
    unclearTitle: 'Photo needs a clearer view',
    readAloud: 'Listen',
    stopSpeaking: 'Stop',
    voiceUnsupported: 'Voice read-aloud is not available in this language on your device.',
    saveLesson: 'Save',
    savedLesson: 'Saved',
    relevantSubjects: 'Relevant Subjects',
    mapInstruction: 'Tap any subject or concept node to inspect its explanation.',
    close: 'Close',
    quizTitle: '5-Question Quick Quiz',
    quizSubmit: 'Check Answers',
    quizRetake: 'Try Again',
    quizResult: 'You scored',
    notesTitle: 'Revision Notes',
    challengeTitle: 'Discovery Challenges',
    challengeSubtitle: 'Find a real object that matches each prompt. Photos are verified live to earn points.',
    completed: 'Completed',
    verifyPhoto: 'Verify Photo',
    verifying: 'Checking photo...',
    historyTitle: 'Scan History',
    filterAll: 'All Scans',
    filterSaved: 'Saved Lessons',
    delete: 'Delete',
    progressTitle: 'Your Progress',
    progressSubtitle: 'Track points earned, subjects discovered, and quiz performance saved on this device.',
    pointsOverTime: 'Points Progress',
    subjectsExplored: 'Subjects Explored',
    settingsTitle: 'Settings',
    themeLabel: 'Appearance',
    lightMode: 'Light',
    darkMode: 'Dark',
    autoSpeakLabel: 'Auto read summary after scan',
    clearData: 'Reset Local Data',
    clearDataConfirm: 'Clear all saved scans, quiz scores, challenges, and points on this device?',
    signOut: 'Switch Profile',
    retry: 'Try Again',
  },
  ta: {
    appName: 'அறிவு கண்டுபிடிப்பு',
    tagline: 'உங்களைச் சுற்றியுள்ள எந்தப் பொருளையும் ஸ்கேன் செய்து அதில் உள்ள உயிரியல், இயற்பியல், வேதியியல் மற்றும் கணிதத்தை அறியுங்கள்.',
    getStarted: 'கண்டுபிடிக்கத் தொடங்குங்கள்',
    demoLoginTitle: 'மாணவர் உள்நுழைவு',
    demoLoginSubtitle: 'உள்ளூர் மாதிரி சுயவிவரம். உங்கள் ஸ்கேன்கள், புள்ளிகள் மற்றும் பாடங்கள் இந்தச் சாதனத்தில் சேமிக்கப்படும்.',
    studentNameLabel: 'உங்கள் பெயர்',
    studentNamePlaceholder: 'எ.கா. அனன்யா, கார்த்திக்',
    chooseLevel: 'கல்வி நிலை',
    chooseLanguage: 'மொழி',
    school: 'பள்ளி',
    college: 'கல்லூரி',
    schoolDesc: 'எளிய எடுத்துக்காட்டுகள் மற்றும் அடிப்படைகள்',
    collegeDesc: 'ஆழமான விதிகள், செயல்முறைகள் மற்றும் சமன்பாடுகள்',
    enterApp: 'முகப்புக்குச் செல்லவும்',
    quickDemo: 'விருந்தினர் மாணவராகத் தொடரவும்',
    navHome: 'முகப்பு',
    navScan: 'ஸ்கேன்',
    navChallenge: 'சவால்',
    navHistory: 'வரலாறு',
    navProgress: 'முன்னேற்றம்',
    dashboardGreeting: 'வணக்கம்',
    heroTitle: 'அன்றாடப் பொருட்களை அறிவியல் பாடங்களாக மாற்றுங்கள்',
    heroSubtitle: 'கேமரா அல்லது புகைப்படத்தைப் பயன்படுத்தி அறிவு வரைபடம், வினாடி வினா மற்றும் குறிப்புகளைப் பெறுங்கள்.',
    scanNow: 'பொருளை ஸ்கேன் செய்',
    tryChallenge: 'சவால்கள்',
    statPoints: 'புள்ளிகள்',
    statScans: 'ஸ்கேன்கள்',
    statChallenges: 'சவால்கள்',
    statQuizAvg: 'வினாடி சராசரி',
    recentScans: 'சமீபத்திய கண்டுபிடிப்புகள்',
    viewAll: 'அனைத்தையும் பார்',
    noScansYet: 'இன்னும் ஸ்கேன்கள் இல்லை',
    noScansDesc: 'ஒரு இலை, கத்தரிக்கோல் அல்லது தண்ணீர் பாட்டிலை ஸ்கேன் செய்து தொடங்குங்கள்.',
    scanTitle: 'பொருளை ஸ்கேன் செய்',
    scanSubtitle: 'ஒரே ஒரு முக்கியப் பொருளை மையமாகக் கொண்டு தெளிவான புகைப்படம் எடுக்கவும்.',
    openCamera: 'கேமரா திற',
    uploadImage: 'படம் பதிவேற்று',
    capturePhoto: 'படம் எடு',
    stopCamera: 'கேமரா மூடு',
    retake: 'வேறு படம் தேர்வு செய்',
    analyzeObject: 'பகுப்பாய்வு செய்',
    analyzingTitle: 'புகைப்படம் பகுப்பாய்வு செய்யப்படுகிறது...',
    analyzingSubtitle: 'பொருளைக் கண்டறிந்து தொடர்புடைய பாடங்களை இணைக்கிறது',
    cameraDenied: 'கேமரா அனுமதி மறுக்கப்பட்டது. உலாவி அமைப்புகளில் அனுமதிக்கவும் அல்லது படத்தைப் பதிவேற்றவும்.',
    cameraUnavailable: 'இந்தச் சாதனத்தில் கேமரா இல்லை. கோப்புகளிலிருந்து படத்தைப் பதிவேற்றவும்.',
    offlineMessage: 'நீங்கள் ஆஃப்லைனில் உள்ளீர்கள். பகுப்பாய்வு செய்ய இணையத்துடன் இணைக்கவும்.',
    tabOverview: 'சுருக்கம்',
    tabMap: 'அறிவு வரைபடம்',
    tabQuiz: 'வினாடி வினா',
    tabNotes: 'குறிப்புகள்',
    confirmTitle: 'உறுதிப்படுத்தவும்',
    confirmSubtitle: 'சரியான பொருளைத் தேர்ந்தெடுக்கவும் அல்லது தட்டச்சு செய்யவும்.',
    customObjectPlaceholder: 'பொருளின் பெயர்...',
    confirmButton: 'உறுதிப்படுத்தி விளக்கு',
    unclearTitle: 'படம் இன்னும் தெளிவாக இருக்க வேண்டும்',
    readAloud: 'கேள்',
    stopSpeaking: 'நிறுத்து',
    voiceUnsupported: 'இந்த மொழிக்கான குரல் வாசிப்பு உங்கள் சாதனத்தில் இல்லை.',
    saveLesson: 'சேமி',
    savedLesson: 'சேமிக்கப்பட்டது',
    relevantSubjects: 'தொடர்புடைய பாடங்கள்',
    mapInstruction: 'விளக்கத்தைப் பார்க்க எந்தப் பாட அல்லது கருத்து முனையையும் தட்டவும்.',
    close: 'மூடு',
    quizTitle: '5-கேள்வி வினாடி வினா',
    quizSubmit: 'பதில்களைச் சரிபார்',
    quizRetake: 'மீண்டும் முயற்சி செய்',
    quizResult: 'உங்கள் மதிப்பெண்',
    notesTitle: 'சுருக்கமான குறிப்புகள்',
    challengeTitle: 'கண்டுபிடிப்புச் சவால்கள்',
    challengeSubtitle: 'ஒவ்வொரு பணிக்கும் பொருந்தும் உண்மையான பொருளைக் கண்டறிந்து புள்ளிகள் பெறுங்கள்.',
    completed: 'முடிந்தது',
    verifyPhoto: 'படத்தைச் சரிபார்',
    verifying: 'சரிபார்க்கிறது...',
    historyTitle: 'ஸ்கேன் வரலாறு',
    filterAll: 'அனைத்து ஸ்கேன்கள்',
    filterSaved: 'சேமித்த பாடங்கள்',
    delete: 'நீக்கு',
    progressTitle: 'உங்கள் முன்னேற்றம்',
    progressSubtitle: 'புள்ளிகள், கற்ற பாடங்கள் மற்றும் வினாடி வினா செயல்திறனைப் பார்க்கவும்.',
    pointsOverTime: 'புள்ளிகள் முன்னேற்றம்',
    subjectsExplored: 'கற்ற பாடங்கள்',
    settingsTitle: 'அமைப்புகள்',
    themeLabel: 'தோற்றம்',
    lightMode: 'ஒளி',
    darkMode: 'இருள்',
    autoSpeakLabel: 'ஸ்கேனுக்குப் பிறகு தானாகப் படிக்கவும்',
    clearData: 'தரவை அழி',
    clearDataConfirm: 'இந்தச் சாதனத்தில் உள்ள அனைத்து ஸ்கேன்கள் மற்றும் புள்ளிகளை நீக்கவா?',
    signOut: 'சுயவிவரத்தை மாற்று',
    retry: 'மீண்டும் முயற்சி செய்',
  },
  hi: {
    appName: 'ज्ञान खोज प्रणाली',
    tagline: 'अपने आस-पास की किसी भी वस्तु को स्कैन करें और उसमें छिपे जीव विज्ञान, भौतिकी, रसायन और गणित को जानें।',
    getStarted: 'खोज शुरू करें',
    demoLoginTitle: 'छात्र साइन इन',
    demoLoginSubtitle: 'स्थानीय डेमो प्रोफ़ाइल। आपके स्कैन, अंक और सहेजे गए पाठ इसी डिवाइस पर सुरक्षित रहते हैं।',
    studentNameLabel: 'आपका नाम',
    studentNamePlaceholder: 'जैसे अनन्या, कार्तिक, आरव',
    chooseLevel: 'शिक्षा स्तर',
    chooseLanguage: 'भाषा',
    school: 'स्कूल',
    college: 'कॉलेज',
    schoolDesc: 'सरल उदाहरण और मूल सिद्धांत',
    collegeDesc: 'गहन नियम, प्रक्रियाएं और समीकरण',
    enterApp: 'डैशबोर्ड पर जाएं',
    quickDemo: 'अतिथि छात्र के रूप में जारी रखें',
    navHome: 'होम',
    navScan: 'स्कैन',
    navChallenge: 'चुनौती',
    navHistory: 'इतिहास',
    navProgress: 'प्रगति',
    dashboardGreeting: 'नमस्ते',
    heroTitle: 'रोज़मर्रा की वस्तुओं को विज्ञान के पाठ बनाएं',
    heroSubtitle: 'लाइव नॉलेज मैप, क्विज़ और नोट्स बनाने के लिए कैमरा खोलें या फोटो अपलोड करें।',
    scanNow: 'वस्तु स्कैन करें',
    tryChallenge: 'चुनौतियाँ देखें',
    statPoints: 'अंक',
    statScans: 'स्कैन',
    statChallenges: 'चुनौतियाँ',
    statQuizAvg: 'क्विज़ औसत',
    recentScans: 'हाल की खोजें',
    viewAll: 'सभी देखें',
    noScansYet: 'अभी कोई स्कैन नहीं',
    noScansDesc: 'अपना पहला नॉलेज मैप बनाने के लिए पत्ती, कैंची या पानी की बोतल स्कैन करें।',
    scanTitle: 'वस्तु स्कैन करें',
    scanSubtitle: 'अच्छी रोशनी में एक मुख्य वस्तु की स्पष्ट फोटो लें।',
    openCamera: 'कैमरा खोलें',
    uploadImage: 'फोटो अपलोड करें',
    capturePhoto: 'फोटो लें',
    stopCamera: 'कैमरा बंद करें',
    retake: 'दूसरी फोटो चुनें',
    analyzeObject: 'विश्लेषण करें',
    analyzingTitle: 'आपकी फोटो का विश्लेषण हो रहा है...',
    analyzingSubtitle: 'वस्तु की पहचान कर संबंधित विषयों से जोड़ा जा रहा है',
    cameraDenied: 'कैमरा अनुमति अस्वीकार कर दी गई है। ब्राउज़र सेटिंग में अनुमति दें या फोटो अपलोड करें।',
    cameraUnavailable: 'इस डिवाइस पर कैमरा नहीं मिला। कृपया अपनी गैलरी से फोटो अपलोड करें।',
    offlineMessage: 'आप ऑफ़लाइन हैं। विश्लेषण के लिए इंटरनेट से कनेक्ट करें।',
    tabOverview: 'सारांश',
    tabMap: 'नॉलेज मैप',
    tabQuiz: 'क्विज़',
    tabNotes: 'नोट्स',
    confirmTitle: 'कृपया वस्तु की पुष्टि करें',
    confirmSubtitle: 'सही व्याख्या के लिए सबसे उपयुक्त विकल्प चुनें या नाम लिखें।',
    customObjectPlaceholder: 'वस्तु का नाम लिखें...',
    confirmButton: 'पुष्टि करें और समझें',
    unclearTitle: 'अधिक स्पष्ट फोटो चाहिए',
    readAloud: 'सुनें',
    stopSpeaking: 'रोकें',
    voiceUnsupported: 'आपके डिवाइस पर इस भाषा के लिए आवाज़ उपलब्ध नहीं है।',
    saveLesson: 'सहेजें',
    savedLesson: 'सहेजा गया',
    relevantSubjects: 'संबंधित विषय',
    mapInstruction: 'व्याख्या देखने के लिए किसी भी विषय या बिंदु पर टैप करें।',
    close: 'बंद करें',
    quizTitle: '5-प्रश्न क्विज़',
    quizSubmit: 'उत्तर जांचें',
    quizRetake: 'फिर से प्रयास करें',
    quizResult: 'आपका स्कोर',
    notesTitle: 'रिवीज़न नोट्स',
    challengeTitle: 'खोज चुनौतियाँ',
    challengeSubtitle: 'प्रत्येक कार्य से मेल खाने वाली असली वस्तु खोजें और अंक कमाएं।',
    completed: 'पूर्ण',
    verifyPhoto: 'फोटो जांचें',
    verifying: 'जांचा जा रहा है...',
    historyTitle: 'स्कैन इतिहास',
    filterAll: 'सभी स्कैन',
    filterSaved: 'सहेजे गए पाठ',
    delete: 'हटाएं',
    progressTitle: 'आपकी प्रगति',
    progressSubtitle: 'अर्जित अंक, खोजे गए विषय और क्विज़ प्रदर्शन देखें।',
    pointsOverTime: 'अंक प्रगति',
    subjectsExplored: 'खोजे गए विषय',
    settingsTitle: 'सेटिंग्स',
    themeLabel: 'थीम',
    lightMode: 'लाइट',
    darkMode: 'डार्क',
    autoSpeakLabel: 'स्कैन के बाद सारांश स्वचालित पढ़ें',
    clearData: 'स्थानीय डेटा हटाएं',
    clearDataConfirm: 'क्या आप इस डिवाइस पर सहेजे गए सभी स्कैन और अंक हटाना चाहते हैं?',
    signOut: 'प्रोफ़ाइल बदलें',
    retry: 'फिर से कोशिश करें',
  },
};
