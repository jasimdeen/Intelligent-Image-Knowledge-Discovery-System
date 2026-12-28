import type { ChallengeItem } from '../types';

export const CHALLENGES: ChallengeItem[] = [
  {
    id: 'lever-tool',
    subject: 'physics',
    points: 100,
    targetConcept: 'A mechanical lever (Class 1, 2, or 3) that amplifies force or changes direction around a fulcrum, such as scissors, stapler, pliers, bottle opener, tongs, seesaw, or spoon.',
    title: {
      en: 'Simple Lever Hunt',
      ta: 'எளிய நெம்புகோல் தேடல்',
      hi: 'सरल उत्तोलक की खोज',
    },
    prompt: {
      en: 'Find an object that uses a lever',
      ta: 'நெம்புகோலைப் பயன்படுத்தும் ஒரு பொருளைக் கண்டறியவும்',
      hi: 'एक ऐसी वस्तु खोजें जो उत्तोलक (लीवर) का उपयोग करती है',
    },
    hint: {
      en: 'Try scissors, a stapler, nail clipper, tongs, or a spoon prying a lid.',
      ta: 'கத்தரிக்கோல், ஸ்டேப்லர், இடுக்கி அல்லது கரண்டி முயற்சிக்கவும்.',
      hi: 'कैंची, स्टेपलर, चिमटा या चम्मच जैसी वस्तु आज़माएं।',
    },
  },
  {
    id: 'photosynthesis-leaf',
    subject: 'biology',
    points: 100,
    targetConcept: 'A living plant leaf, green stem, or houseplant capable of photosynthesis using chlorophyll.',
    title: {
      en: 'Solar Food Factory',
      ta: 'சூரிய உணவுத் தொழிற்சாலை',
      hi: 'सौर भोजन कारखाना',
    },
    prompt: {
      en: 'Scan a structure that performs photosynthesis',
      ta: 'ஒளிச்சேர்க்கை செய்யும் தாவரப் பகுதியை ஸ்கேன் செய்யவும்',
      hi: 'प्रकाश संश्लेषण करने वाले पौधे के भाग को स्कैन करें',
    },
    hint: {
      en: 'Look for a fresh green leaf, potted plant, or herb near a window.',
      ta: 'பச்சை இலை அல்லது தொட்டிச் செடியை எடுக்கவும்.',
      hi: 'किसी हरे पत्ते या गमले वाले पौधे की फोटो लें।',
    },
  },
  {
    id: 'symmetry-maths',
    subject: 'maths',
    points: 100,
    targetConcept: 'An object exhibiting clear geometric symmetry (bilateral or rotational symmetry) such as a mug top, book, ruler, wheel, analog clock, leaf, or polygon tile.',
    title: {
      en: 'Symmetry in Everyday Life',
      ta: 'அன்றாட வாழ்வில் சமச்சீர்மை',
      hi: 'रोज़मर्रा में सममिति',
    },
    prompt: {
      en: 'Capture an object with clear geometric symmetry',
      ta: 'தெளிவான வடிவியல் சமச்சீர் கொண்ட பொருளைப் படமெடுக்கவும்',
      hi: 'स्पष्ट ज्यामितीय सममिति वाली वस्तु की फोटो लें',
    },
    hint: {
      en: 'A clock face, tiled floor pattern, book cover, or round plate works well.',
      ta: 'கடிகாரம், புத்தகம், தட்டு அல்லது டைல்ஸ் வடிவம் நன்றாகப் பொருந்தும்.',
      hi: 'घड़ी, किताब, गोल प्लेट या टाइल डिज़ाइन अच्छा उदाहरण है।',
    },
  },
  {
    id: 'acid-base-chem',
    subject: 'chemistry',
    points: 100,
    targetConcept: 'A household acidic or basic substance (e.g., lemon/citrus fruit, vinegar, baking soda, soap, detergent, toothpaste, milk, or tomato).',
    title: {
      en: 'Kitchen Chemistry',
      ta: 'சமையலறை வேதியியல்',
      hi: 'रसोई का रसायन',
    },
    prompt: {
      en: 'Find an everyday acidic or basic item',
      ta: 'அமிலம் அல்லது காரம் கொண்ட அன்றாடப் பொருளைக் கண்டறியவும்',
      hi: 'कोई रोज़मर्रा की अम्लीय या क्षारीय वस्तु खोजें',
    },
    hint: {
      en: 'Try a lemon, soap bar, vinegar bottle, toothpaste, or baking soda.',
      ta: 'எலுமிச்சை, சோப்பு, வினிகர் அல்லது பற்பசை முயற்சிக்கவும்.',
      hi: 'नींबू, साबुन, सिरका या टूथपेस्ट आज़माएं।',
    },
  },
  {
    id: 'optics-refraction',
    subject: 'physics',
    points: 100,
    targetConcept: 'A transparent optical object that refracts, magnifies, or reflects light (e.g., eyeglasses, magnifying glass, prism, mirror, glass of water, or camera lens).',
    title: {
      en: 'Light & Optics Finder',
      ta: 'ஒளி மற்றும் ஒளியியல்',
      hi: 'प्रकाश और प्रकाशिकी',
    },
    prompt: {
      en: 'Scan something that bends or reflects light',
      ta: 'ஒளியை வளைக்கும் அல்லது பிரதிபலிக்கும் பொருளை ஸ்கேன் செய்யவும்',
      hi: 'प्रकाश को मोड़ने या परावर्तित करने वाली वस्तु स्कैन करें',
    },
    hint: {
      en: 'Eyeglasses, a clear water glass, mirror, or magnifying lens.',
      ta: 'மூக்குக் கண்ணாடி, கண்ணாடி டம்ளர், முகம் பார்க்கும் கண்ணாடி.',
      hi: 'चश्मा, काँच का गिलास, दर्पण या आवर्धक लेंस।',
    },
  },
  {
    id: 'oxidation-metal',
    subject: 'chemistry',
    points: 100,
    targetConcept: 'A metallic object or surface showing conductivity, luster, alloy properties, or oxidation/rust (e.g., stainless steel spoon, copper coin, key, aluminum can, or iron nail).',
    title: {
      en: 'Metals & Alloys Spotter',
      ta: 'உலோகங்கள் மற்றும் கலவைகள்',
      hi: 'धातु और मिश्र धातु',
    },
    prompt: {
      en: 'Find an object made of metal or alloy',
      ta: 'உலோகம் அல்லது உலோகக் கலவையால் ஆன பொருளைக் கண்டறியவும்',
      hi: 'धातु या मिश्र धातु से बनी वस्तु खोजें',
    },
    hint: {
      en: 'A steel spoon, house key, coin, or metal water bottle.',
      ta: 'எஃகு கரண்டி, சாவி, நாணயம் அல்லது உலோகப் பாட்டில்.',
      hi: 'स्टील चम्मच, चाबी, सिक्का या धातु की बोतल।',
    },
  },
];
