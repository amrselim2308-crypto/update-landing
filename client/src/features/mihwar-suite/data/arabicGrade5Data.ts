export type TermId = 'term1' | 'term2';

export interface GrammarDiscoveryStep {
  questionPrompt: string;
  studentHint: string;
  discoveredAnswer: string;
  grammaticalLabel: string;
  caseSign: string;
}

export interface GrammarComparisonPair {
  title: string;
  exampleA: string;
  roleA: string;
  exampleB: string;
  roleB: string;
  clueToDistinguish: string;
}

export interface GrammarExampleItem {
  sentence: string;
  targetWord: string;
  wordRole: string;
  caseMark: string;
  whyThisMark: string;
}

export interface QuizQuestionItem {
  id: string;
  type: 'mcq' | 'error_fix' | 'complete' | 'parse';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GrammarMysteryUnit {
  id: string;
  order: number;
  term: TermId;
  termLabel: string;
  title: string;
  mysteryTitle: string;
  mihwarHookStory: string;
  hookImage?: string;
  hookImageCaption?: string;
  puzzleQuestion: string;
  sampleSentence: string;
  discoverySteps: GrammarDiscoveryStep[];
  officialMoeRule: string;
  mihwarSimpleExplanation: string;
  examples: GrammarExampleItem[];
  commonMistakeTrap: {
    wrongSentence: string;
    whyStudentsFallForIt: string;
    correctSentence: string;
    quickRuleFix: string;
  };
  comparisonPair: GrammarComparisonPair;
  exercises: QuizQuestionItem[];
}

export interface DifferenceGameItem {
  id: string;
  title: string;
  subtitle: string;
  leftConcept: {
    name: string;
    howToSpot: string;
    example: string;
    highlightWord: string;
  };
  rightConcept: {
    name: string;
    howToSpot: string;
    example: string;
    highlightWord: string;
  };
  middleRule: string;
  miniChallenges: QuizQuestionItem[];
}

export interface ReadingModule {
  id: string;
  term: TermId;
  axisTitle: string;
  lessonTitle: string;
  lessonType: 'قراءة' | 'نص معلوماتي' | 'قصة استماع';
  image: string;
  imageCaption: string;
  mihwarJourneyIntro: string;
  passageParagraphs: string[];
  contextClues: Array<{
    word: string;
    sentenceInText: string;
    meaning: string;
    opposite?: string;
    discoveryTip: string;
  }>;
  mainIdea: string;
  supportingDetails: string[];
  questions: QuizQuestionItem[];
}

export interface PoetryModule {
  id: string;
  term: TermId;
  title: string;
  poetOrSource: string;
  verses: Array<{
    line: string;
    kidFriendlyMeaning: string;
    beautyImage: string;
  }>;
  overallMoral: string;
  questions: QuizQuestionItem[];
}

export interface VocabFamilyItem {
  id: string;
  rootWord: string;
  familyMembers: Array<{ word: string; roleInSentence: string }>;
  synonymPair: { word: string; synonym: string; antonym: string };
  contextChallenges: Array<{
    sentenceA: string;
    meaningA: string;
    sentenceB: string;
    meaningB: string;
    sharedWord: string;
  }>;
}

export interface WritingWorkshop {
  id: string;
  term: TermId;
  title: string;
  goal: string;
  mihwarThinkingSteps: string[];
  requiredElements: string[];
  modelTitle: string;
  modelText: string[];
  guidedPromptPlaceholder: string;
}

export interface SpellingLesson {
  id: string;
  term: TermId;
  title: string;
  errorHuntPair: {
    wrong: string;
    right: string;
    whyRight: string;
  };
  officialRule: string;
  mihwarTrick: string;
  examples: Array<{ word: string; reason: string }>;
  questions: QuizQuestionItem[];
}

export interface AssessmentExam {
  id: string;
  title: string;
  scopeLabel: string;
  durationMinutes: number;
  readingPassageTitle: string;
  readingPassage: string;
  questions: QuizQuestionItem[];
}

export interface DownloadableAsset {
  id: string;
  fileName: string;
  href: string;
  format: 'PDF' | 'PPTX';
  title: string;
  description: string;
  pageOrSlideEstimate: string;
}

export const ARABIC_G5_PHOTOS = {
  cover: '/images/arabic_g5_masterbook_cover_1796089076024.jpg',
  doorMystery: '/images/arabic_g5_door_mystery_1796089078216.jpg',
  nileRiver: '/images/arabic_g5_nile_river_1796089078385.jpg',
  egyptMarket: '/images/arabic_g5_egypt_market_1796089078306.jpg',
  smallProject: '/images/arabic_g5_small_project_1796089078342.jpg',
  studentsTeam: '/images/arabic_g5_students_team_1796089078208.jpg',
} as const;

export const DOWNLOADABLE_ASSETS: DownloadableAsset[] = [
  {
    id: 'masterbook',
    fileName: 'MIHWAR_Arabic_Grade5_Masterbook.pdf',
    href: '/downloads/arabic-g5/MIHWAR_Arabic_Grade5_Masterbook.pdf',
    format: 'PDF',
    title: 'الكتاب الرئيسي الشامل (Masterbook)',
    description:
      'المنهج المصري الكامل للصف الخامس الابتدائي (الترمين 2026–2027): النحو، القراءة، النصوص، المفردات، التعبير، الإملاء، والتقييمات.',
    pageOrSlideEstimate: 'كتاب رقمي متكامل RTL',
  },
  {
    id: 'grammar',
    fileName: 'MIHWAR_Arabic_Grade5_Grammar_Masterbook.pdf',
    href: '/downloads/arabic-g5/MIHWAR_Arabic_Grade5_Grammar_Masterbook.pdf',
    format: 'PDF',
    title: 'كتاب النحو المستقل: النحو بلا خوف',
    description:
      'نسخة مستقلة كاملة لتعليم النحو من الصفر بأسلوب المحقق: 9 مهمات نحوية، خرائط إعراب ذهنية، وألعاب مقارنة الفروق.',
    pageOrSlideEstimate: 'منهج النحو الكامل مستقلاً',
  },
  {
    id: 'pptx',
    fileName: 'MIHWAR_Arabic_Grade5_Lessons.pptx',
    href: '/downloads/arabic-g5/MIHWAR_Arabic_Grade5_Lessons.pptx',
    format: 'PPTX',
    title: 'شرائح الشرح الأونلاين (PowerPoint)',
    description:
      'عرض تقديمي تفاعلي جاهز للمدرسين والمنصات التعليمية، مقسم إلى أكثر من 45 شريحة مع الصور الواقعية وملاحظات المعلم.',
    pageOrSlideEstimate: '48 شريحة تعليمية + ملاحظات',
  },
  {
    id: 'practice',
    fileName: 'MIHWAR_Arabic_Grade5_Practice.pdf',
    href: '/downloads/arabic-g5/MIHWAR_Arabic_Grade5_Practice.pdf',
    format: 'PDF',
    title: 'كراسة التدريبات والامتحانات الرسمية',
    description:
      'تدريبات تطبيقية بعد كل قاعدة، ألعاب تصويب الأخطاء الشائعة، و3 امتحانات شاملة تحاكي تقييمات وزارة التربية والتعليم.',
    pageOrSlideEstimate: 'أوراق عمل + 3 امتحانات',
  },
  {
    id: 'answer-key',
    fileName: 'MIHWAR_Arabic_Grade5_Answer_Key.pdf',
    href: '/api/library/files/arabic-g5/MIHWAR_Arabic_Grade5_Answer_Key.pdf',
    format: 'PDF',
    title: 'دليل الإجابات المُفسَّر (Answer Key)',
    description:
      'إجابات نموذجية كاملة مع شرح سبب اختيار كل إجابة وخطوات الإعراب خطوة بخطوة حتى يفهم الطالب ولا يحفظ.',
    pageOrSlideEstimate: 'حلول + تفسير لكل سؤال',
  },
];

export const GRAMMAR_MYSTERIES: GrammarMysteryUnit[] = [
  {
    id: 'g5-gram-1',
    order: 1,
    term: 'term1',
    termLabel: 'الفصل الدراسي الأول · التأسيس',
    title: 'تأسيس وبناء الجملة (الاسمية والفعلية)',
    mysteryTitle: 'المهمة 1: الجملة بدأت بإيه؟',
    mihwarHookStory:
      'تخيّل إن الجملة في العربي عاملة زي القطر: لازم تبص على أول عربية (أول كلمة) عشان تعرف القطر ده رايح فين! لو أول كلمة «اسم» زي (الشمسُ ساطعةٌ) يبقى ده قطر الجملة الاسمية. ولو أول كلمة «حاجة بتحصل / فعل» زي (أشرقتِ الشمسُ) يبقى ده قطر الجملة الفعلية!',
    hookImage: ARABIC_G5_PHOTOS.studentsTeam,
    hookImageCaption: 'تلاميذ الصف الخامس يحللون الجمل بخطوة السؤال الأول: بدأت بإيه؟',
    puzzleQuestion:
      'جملة «المكتبةُ مملوءةٌ بالكتبِ» وجملة «قرأَ زيادٌ قصةً» — مين فيهم اسمية ومين فعلية؟ وإزاي تتأكد في ثانيتين؟',
    sampleSentence: 'التلميذُ المجتهدُ محبوبٌ — يكتبُ التلميذُ الواجبَ.',
    discoverySteps: [
      {
        questionPrompt: '1. بص على أول كلمة: «التلميذُ» — تقبل (الـ)؟',
        studentHint: 'جرّب تحط «ال» أو تنطقها وحدها كاسم إنسان أو شيء.',
        discoveredAnswer: 'أيوة، «التلميذ» اسم يبدأ بـ الـ!',
        grammaticalLabel: 'جملة اسمية (أولها اسم = مبتدأ)',
        caseSign: 'المبتدأ والخبر مرفوعان',
      },
      {
        questionPrompt: '2. الكلمة اللي كملت المعنى عن التلميذ: «التلميذُ المجتهدُ ماله؟»',
        studentHint: 'لا تتوقف عند الصفة (المجتهدُ)! اسأل: ماله؟',
        discoveredAnswer: 'محبوبٌ! هي دي اللي أخبرتنا وكملت الجملة.',
        grammaticalLabel: 'خبر مرفوع',
        caseSign: 'الضمة (لأنه مفرد)',
      },
      {
        questionPrompt: '3. بص على الجملة الثانية: «يكتبُ التلميذُ الواجبَ» — بدأت بإيه؟',
        studentHint: 'هل «يكتب» اسم ولا حركة وفعل بيحصل الآن؟',
        discoveredAnswer: 'فعل مضارع بيحصل دلوقتي!',
        grammaticalLabel: 'جملة فعلية (فعل + فاعل)',
        caseSign: 'الفاعل مرفوع بالضمة',
      },
    ],
    officialMoeRule:
      'تنقسم الجملة في اللغة العربية إلى قسمين: الجملة الاسمية (وتتكون من ركنين أساسيين هما المبتدأ والخبر، وكلاهما مرفوع)، والجملة الفعلية (وتتكون من ركنين أساسيين هما الفعل والفاعل، وقد يأتي معها المفعول به).',
    mihwarSimpleExplanation:
      'في مِحور ما بنحفظش الإعراب، إحنا بنحقق مع الجملة: (1) أول كلمة اسم -> مبتدأ، واسأل «ماله؟» تطلع الخبر. (2) أول كلمة فعل -> اسأل «مين اللي عمله؟» يطلع الفاعل!',
    examples: [
      {
        sentence: 'النيلُ عظيمٌ في بلادِنا.',
        targetWord: 'عظيمٌ',
        wordRole: 'خبر مرفوع',
        caseMark: 'الضمة',
        whyThisMark: 'أخبر عن المبتدأ (النيل) وأتمّ معنى الجملة، وهو اسم مفرد.',
      },
      {
        sentence: 'الماءُ الصافي نعمةٌ غاليةٌ.',
        targetWord: 'نعمةٌ',
        wordRole: 'خبر مرفوع',
        caseMark: 'الضمة',
        whyThisMark: 'لو قلنا «الماءُ الصافي» وسكتنا المعنى ناقص! «نعمةٌ» هي اللي كملت المعنى.',
      },
      {
        sentence: 'يزرعُ الفلاحُ القمحَ في الشتاءِ.',
        targetWord: 'الفلاحُ',
        wordRole: 'فاعل مرفوع',
        caseMark: 'الضمة',
        whyThisMark: 'هو من قام بفعل الزراعة، وجاء في جملة فعلية بعد الفعل.',
      },
    ],
    commonMistakeTrap: {
      wrongSentence: 'الظن أن «المجتهدُ» في «التلميذُ المجتهدُ متفوقٌ» هي الخبر.',
      whyStudentsFallForIt: 'الطالب يأخذ الكلمة الثانية تلقائيًا على أنها الخبر دون اختبار المعنى.',
      correctSentence: '«متفوقٌ» هي الخبر لأنها أجابت عن سؤال: التلميذ المجتهد ماله؟',
      quickRuleFix: 'اسأل دايمًا بعد المبتدأ: «ماله؟ / مالها؟» — الكلمة اللي ترد وتقفل المعنى هي الخبر.',
    },
    comparisonPair: {
      title: 'الخبر vs الصفة (النعت)',
      exampleA: 'الحديقةُ الجميلةُ واسعةٌ.',
      roleA: 'الجميلةُ: وصف فقط لم يكمل الجملة، أما «واسعةٌ» فهي الخبر.',
      exampleB: 'الحديقةُ واسعةٌ.',
      roleB: 'واسعةٌ: خبر مرفوع بالضمة لأنه أتمّ المعنى مباشرة.',
      clueToDistinguish: 'الخبر غالباً نكرة تكمل الجملة وتقف عندها ويبقى المعنى مفيدًا.',
    },
    exercises: [
      {
        id: 'g1-q1',
        type: 'mcq',
        question: 'في جملة: «الشمسُ المشرقةُ تبعثُ الدفءَ»، ما نوع الجملة؟ وما الخبر؟',
        options: [
          'اسمية، والخبر: المشرقةُ',
          'فعلية، والخبر: الدفءَ',
          'اسمية، والخبر: جملة «تبعثُ الدفءَ» (أتمّت المعنى بعد الشمس المشرقة)',
          'فعلية، والفاعل: الشمسُ',
        ],
        correctIndex: 2,
        explanation:
          'الجملة بدأت باسم (الشمسُ) فهي جملة اسمية. وكلمة «المشرقةُ» صفة فقط لم تتمّ المعنى، أما «تبعث الدفء» فهي التي أخبرتنا عن الشمس.',
      },
      {
        id: 'g1-q2',
        type: 'error_fix',
        question: 'اكتشف الخطأ النحوي في: «السماءَ صافيةٌ في الصباحِ»:',
        options: [
          'صافيةٌ خطأ والصواب صافيةً',
          'السماءَ خطأ والصواب السماءُ لأنها مبتدأ مرفوع بالضمة',
          'الصباحِ خطأ والصواب الصباحُ',
          'الجملة صحيحة ولا يوجد خطأ',
        ],
        correctIndex: 1,
        explanation:
          '«السماءُ» جاءت في بداية الجملة الاسمية فهي مبتدأ مرفوع، وعلامة رفع المفرد الضمة لا الفتحة.',
      },
    ],
  },
  {
    id: 'g5-gram-2',
    order: 2,
    term: 'term1',
    termLabel: 'الفصل الدراسي الأول · الدرس 1',
    title: 'الجملة الفعلية: الفاعل والمفعول به (المفرد والتكسير)',
    mysteryTitle: 'المهمة 2: لغز الباب المفتوح — فتحَ أحمدُ البابَ',
    mihwarHookStory:
      'تخيّل إننا دخلنا البيت ولقينا الباب مفتوحًا! سألنا فورًا زي المحققين: إيه اللي حصل؟ (فتحَ). مين اللي فتحه؟ (أحمدُ). طيب أحمد فتح إيه؟ إيه الحاجة اللي وقع عليها الفتح؟ (البابَ). مبروك! أنت كده لسه مكتشف أركان الجملة الفعلية الثلاثة بنفسك من غير ما تحفظ تعريف واحد!',
    hookImage: ARABIC_G5_PHOTOS.doorMystery,
    hookImageCaption: 'تحقيق مِحور الشهير: فتحَ أحمدُ البابَ — مين فتح؟ وإيه اللي اتفتح؟',
    puzzleQuestion:
      'لو بدلنا التشكيل وقلنا: «أكلَ السمكَ الصيادُ»! مين اللي أكل التاني؟ الصياد ولا السمك؟ ولماذا؟',
    sampleSentence: 'فتحَ أحمدُ البابَ — قرأَ التلاميذُ الكتبَ.',
    discoverySteps: [
      {
        questionPrompt: '1. إيه الحدث اللي حصل في البيت؟',
        studentHint: 'الكلمة اللي بتدل على حركة تمت في زمن ماضٍ.',
        discoveredAnswer: '«فتحَ» — ده الحدث اللي حصل.',
        grammaticalLabel: 'فعل ماضٍ مبني على الفتح',
        caseSign: 'بداية الجملة الفعلية',
      },
      {
        questionPrompt: '2. مين اللي عمل الفعل ومسك الأكرة؟',
        studentHint: 'اسأل: مين اللي فتح؟',
        discoveredAnswer: '«أحمدُ» — هو اللي قام بالفعل.',
        grammaticalLabel: 'فاعل مرفوع',
        caseSign: 'علامة رفعه الضمة (مفرد)',
      },
      {
        questionPrompt: '3. الفتح ده وقع على مين؟ أحمد فتح إيه؟',
        studentHint: 'اسأل: فتح إيه؟ الإجابة هي الشيء اللي اتعمل فيه الفعل.',
        discoveredAnswer: '«البابَ» — هو اللي اتفتح ووقع عليه الفعل.',
        grammaticalLabel: 'مفعول به منصوب',
        caseSign: 'علامة نصبه الفتحة (مفرد / جمع تكسير)',
      },
    ],
    officialMoeRule:
      'المفعول به اسم منصوب دائمًا يدل على من وقع عليه فعل الفاعل. وتكون علامة نصبه الفتحة إذا كان اسمًا مفردًا أو جمع تكسير، ولا يشترط وجود المفعول به في كل جملة فعلية (فقد يكتفي الفعل بالفاعل مثل: نام الطفلُ).',
    mihwarSimpleExplanation:
      'الفاعل والمفعول به عاملين زي «اللاعب والكرة»: اللاعب هو اللي بيشوط (الفاعل مرفوع)، والكرة هي اللي بتتشاط (المفعول به منصوب). وحتى لو اتقدم المفعول به في الجملة، الفتحة والضمة بيكشفوا مين عمل الفعل!',
    examples: [
      {
        sentence: 'رتبَ عمرُ الغرفَ قبل السفرِ.',
        targetWord: 'الغرفَ',
        wordRole: 'مفعول به منصوب',
        caseMark: 'الفتحة',
        whyThisMark: 'جمع تكسير وقع عليه فعل الترتيب (عمر رتب إيه؟ الغرفَ).',
      },
      {
        sentence: 'حملَ البريدُ الرسائلَ بسرعةٍ.',
        targetWord: 'الرسائلَ',
        wordRole: 'مفعول به منصوب',
        caseMark: 'الفتحة',
        whyThisMark: 'جمع تكسير وقع عليه الحمل، لذا نُصب بالفتحة.',
      },
      {
        sentence: 'شربَ القطُّ اللبنَ.',
        targetWord: 'اللبنَ',
        wordRole: 'مفعول به منصوب',
        caseMark: 'الفتحة',
        whyThisMark: 'اسم مفرد وقع عليه فعل الشرب.',
      },
    ],
    commonMistakeTrap: {
      wrongSentence: 'الاعتقاد أن «القصةَ» فاعل في جملة: «قرأتِ القصةَ سلمى».',
      whyStudentsFallForIt: 'لأن الطالب تعود أن أول اسم بعد الفعل يكون فاعلًا دون أن يسأل: مين اللي قرأ؟',
      correctSentence: '«سلمى» هي الفاعل (هي من قرأت)، و«القصةَ» مفعول به منصوب بالفتحة.',
      quickRuleFix: 'أوعى تحكم بالترتيب! اسأل دايمًا بالمعنى: «مين اللي عمل؟» و«عمل إيه؟».',
    },
    comparisonPair: {
      title: 'الفاعل vs المفعول به',
      exampleA: 'كافأَ المعلمُ المتفوقَ.',
      roleA: 'المعلمُ: فاعل مرفوع بالضمة (هو الذي قدّم المكافأة).',
      exampleB: 'كافأَ المعلمُ المتفوقَ.',
      roleB: 'المتفوقَ: مفعول به منصوب بالفتحة (هو الذي نال المكافأة).',
      clueToDistinguish: 'الفاعل = قام بالفعل (مرفوع) | المفعول به = وقع عليه الفعل (منصوب).',
    },
    exercises: [
      {
        id: 'g2-q1',
        type: 'mcq',
        question: 'أعرب كلمة «الأشجارَ» في جملة: «يزرعُ التلاميذُ الأشجارَ في الحديقةِ»:',
        options: [
          'فاعل مرفوع وعلامة رفعه الضمة',
          'مفعول به منصوب وعلامة نصبه الفتحة لأنه جمع تكسير',
          'اسم مجرور وعلامة جره الكسرة',
          'خبر مرفوع وعلامة رفعه الضمة',
        ],
        correctIndex: 1,
        explanation:
          'التلاميذ هم الفاعل (من زرعوا)، وما وقع عليه الزرع هو «الأشجارَ»، وهي جمع تكسير فتنصب بالفتحة.',
      },
      {
        id: 'g2-q2',
        type: 'parse',
        question: 'في الجملة الذكية: «عالجَ المريضَ الطبيبُ الماهرُ»، من الفاعل؟',
        options: [
          'المريضَ لأنه جاء بعد الفعل مباشرة',
          'الطبيبُ لأنه من قام بفعل العلاج وهو مرفوع بالضمة',
          'الماهرُ لأنه آخر كلمة',
          'لا يوجد فاعل في الجملة',
        ],
        correctIndex: 1,
        explanation:
          'المعنى والضمة هما الحَكَم: الطبيب هو من يعالج، وليس المريض! فالطبيبُ فاعل مرفوع مؤخر، والمريضَ مفعول به مقدم منصوب بالفتحة.',
      },
    ],
  },
  {
    id: 'g5-gram-3',
    order: 3,
    term: 'term1',
    termLabel: 'الفصل الدراسي الأول · الدرس 2',
    title: 'إعراب المثنى وعلامات رفعه ونصبه وجره',
    mysteryTitle: 'المهمة 3: لغز التوأم المتطابق — الولدان أم الولدين؟',
    mihwarHookStory:
      'تخيّل عندك توأم شبه بعض تمامًا! أحيانًا يلبسوا جاكيت فيه (الألف والنون: انِ)، وأحيانًا يبدّلوه بجاكيت فيه (الياء والنون: يْنِ). إمتى يلبسوا «انِ» وإمتى يلبسوا «يْنِ»؟ لو كانوا في مكان القوة والرفع (مبتدأ / خبر / فاعل) يرفعوا إيدهم لفوق بـ «انِ» زي (حضرَ اللاعبانِ). ولو وقع عليهم الفعل أو سبقهم حرف جر ينزلوا على الأرض بـ «يْنِ» زي (شجعتُ اللاعبَيْنِ)!',
    puzzleQuestion:
      'إيه الفرق بين «سلمتُ على عثمانَ» و«سلمتُ على الصديقَيْنِ»؟ هل «عثمان» مثنى عشان آخره (ان)؟',
    sampleSentence: 'الكتابانِ مفيدانِ — قرأتُ قصتَيْنِ — مررتُ بصديقَيْنِ.',
    discoverySteps: [
      {
        questionPrompt: '1. جرب تشيل «ان» أو «ين» من كلمة «كتابانِ»: رجعت «كتاب»؟',
        studentHint: 'المثنى الحقيقي لو شيلت الزيادة يرجع مفرد سليم يدل على 2.',
        discoveredAnswer: 'أيوة! «كتاب + ان = كتابانِ» يدل على اثنين.',
        grammaticalLabel: 'مثنى حقيقي',
        caseSign: 'يرفع بالألف، وينصب ويجر بالياء',
      },
      {
        questionPrompt: '2. طب جرّب تشيل «ان» من «رمضان» أو «ين» من «مسكين»!',
        studentHint: 'هل «رمض» معناها واحد؟ وهل «مسك» مفرد مسكين؟',
        discoveredAnswer: 'لأ! دي حروف أصلية في مفرد واحد، مش مثنى.',
        grammaticalLabel: 'اسم مفرد (خدعة امتحانية!)',
        caseSign: 'يعرب بالضمة والفتحة والكسرة',
      },
      {
        questionPrompt: '3. كلمة «يلعبانِ» آخرها «ان»، هل هي مثنى؟',
        studentHint: 'المثنى لازم يكون «اسم» وليس فعلًا!',
        discoveredAnswer: 'لا، «يلعبان» فعل، والمثنى اسم فقط.',
        grammaticalLabel: 'فعل مضارع (ليس مثنى)',
        caseSign: 'تحقق دائماً: اسم + يدل على 2',
      },
    ],
    officialMoeRule:
      'المثنى هو كل اسم دلّ على اثنين أو اثنتين بزيادة ألف ونون (انِ) في حالة الرفع، أو ياء ونون (يْنِ) في حالتي النصب والجر على مفرده. يُرفع المثنى وعلامة رفعه الألف، ويُنصب ويُجر وعلامة نصبه وجره الياء.',
    mihwarSimpleExplanation:
      'امسك الميزان في إيدك: المثنى بيكسب (الألف) في 3 أماكن بس: المبتدأ، الخبر، الفاعل. وبياخد (الياء) في مكانين: المفعول به، والاسم المجرور (أو المضاف إليه). وخد بالك إن نون المثنى دايمًا تحتها كسرة!',
    examples: [
      {
        sentence: 'تقدّمَ المتسابقانِ إلى خطِّ البدايةِ.',
        targetWord: 'المتسابقانِ',
        wordRole: 'فاعل مرفوع',
        caseMark: 'الألف',
        whyThisMark: 'مثنى قام بفعل التقدم، وعلامة رفع المثنى الألف.',
      },
      {
        sentence: 'زرعَ الفلاحُ شجرتَيْنِ مثمرتَيْنِ.',
        targetWord: 'شجرتَيْنِ',
        wordRole: 'مفعول به منصوب',
        caseMark: 'الياء',
        whyThisMark: 'مثنى وقع عليه فعل الزرع، وعلامة نصب المثنى الياء.',
      },
      {
        sentence: 'سلّمتُ على الضيفَيْنِ الكريمَيْنِ.',
        targetWord: 'الضيفَيْنِ',
        wordRole: 'اسم مجرور بعلى',
        caseMark: 'الياء',
        whyThisMark: 'مثنى سبقه حرف الجر (على)، وعلامة جر المثنى الياء.',
      },
    ],
    commonMistakeTrap: {
      wrongSentence: 'اشترى أبي كتابانِ جديدانِ.',
      whyStudentsFallForIt: 'نسيان أن «كتابان» هنا وقع عليها الشراء فهي مفعول به منصوب وليست فاعلًا.',
      correctSentence: 'اشترى أبي كتابَيْنِ جديدَيْنِ.',
      quickRuleFix: 'اسأل: مين اشترى؟ (أبي = فاعل) · اشترى إيه؟ (مفعول به) -> يبقى ياء ونون فورًا!',
    },
    comparisonPair: {
      title: 'المثنى vs المفرد المنتهي بـ (ان)',
      exampleA: 'فازَ السباحانِ بالسباقِ.',
      roleA: 'السباحانِ: مثنى يدل على 2 ومفرده «سباح»، مرفوع بالألف.',
      exampleB: 'صامَ حسانُ شهرَ رمضانَ.',
      roleB: 'حسانُ / رمضانَ: مفردان (شخص واحد / شهر واحد)، النون أصلية.',
      clueToDistinguish: 'اقرأ الكلمة دون (ان): إذا بقيت كلمة سليمة تدل على مفرد + المعنى = 2 فهي مثنى.',
    },
    exercises: [
      {
        id: 'g3-q1',
        type: 'complete',
        question: 'أكمل بمثنى صحيح نحويًا: «كافأَ المديرُ .......... لتفوقِهما».',
        options: ['الطالبانِ', 'الطالبَيْنِ', 'الطالبينَ', 'طالبٌ'],
        correctIndex: 1,
        explanation:
          'المدير هو الفاعل، والكلمة المطلوبة مفعول به منصوب لأنه مثنى (لتفوقهما)، فنختار «الطالبَيْنِ» بالياء والنون المفتوح ما قبلها.',
      },
      {
        id: 'g3-q2',
        type: 'mcq',
        question: 'أي من الكلمات الآتية لا يُعدّ مثنى؟',
        options: ['مدرستانِ', 'قلمَيْنِ', 'تعاونَ', 'فائزَيْنِ'],
        correctIndex: 2,
        explanation:
          '«تعاونَ» فعل ماضٍ وليس اسمًا يدل على اثنين، بينما باقي الكلمات أسماء مثناة مفردها (مدرسة، قلم، فائز).',
      },
    ],
  },
  {
    id: 'g5-gram-4',
    order: 4,
    term: 'term1',
    termLabel: 'الفصل الدراسي الأول · الدرس 3',
    title: 'أنواع الجموع الثلاثة: المذكر السالم والمؤنث السالم والتكسير',
    mysteryTitle: 'المهمة 4: محكمة الجموع — سليم ولا اتكسر؟',
    mihwarHookStory:
      'ليه سموه «جمع سالم» وليه سموا التاني «جمع تكسير»؟ تخيّل عندك مكعبات ليجو اسمها «مهندس». لما جمعتها قمت ضايف في آخرها (ون / ين) وبقت «مهندسون» — جسم الكلمة الأصلي سِلِم وما اتكسرش! أما كلمة «كتاب» لما جمعتها بقت «كُتُب» أو «أقلام» — حروف المفرد اتكسرت واتبدلت وتبعترت، عشان كده سموه «جمع تكسير»!',
    puzzleQuestion:
      'كلمة «مَيادين» و«مساكين» و«أصوات» آخرها (ين) و(ات) — هل هي جمع مذكر سالم ومؤنث سالم؟ ولا في خدعة مستخبية؟',
    sampleSentence: 'المصريونَ مبدعونَ — الطبيباتُ رحيماتٌ — الكتبُ والأقلامُ على المكتبِ.',
    discoverySteps: [
      {
        questionPrompt: '1. شيل (ين) من «مساكين» و(ات) من «أصوات»: رجع المفرد سليم؟',
        studentHint: 'مفرد مساكين «مسكين» ومفرد أصوات «صوت». التاء في «صوت» أصلية!',
        discoveredAnswer: 'لأ! «مساك» مش مفرد، والتاء في «صوت» أصلية مش زيادة!',
        grammaticalLabel: 'جمع تكسير (وليس جمعًا سالمًا)',
        caseSign: 'يعرب بالضمة والفتحة والكسرة',
      },
      {
        questionPrompt: '2. كلمة «فائزون» شيل (ون) -> تبقى «فائز»؟ وبتدل على عاقل مذكر؟',
        studentHint: 'تحقق من الشرطين: (1) اسم مذكر عاقل (2) المفرد سلم من التغيير.',
        discoveredAnswer: 'أيوة! «فائز» مفرد سليم ومذكر عاقل.',
        grammaticalLabel: 'جمع مذكر سالم',
        caseSign: 'يرفع بالواو وينصب ويجر بالياء',
      },
      {
        questionPrompt: '3. كلمة «مهندسات» أضفنا (ات) على مفردها المؤنث بعد حذف التاء المربوطة:',
        studentHint: 'كل جمع بزيادة (ات) على مفرده يسمى جمع مؤنث سالم.',
        discoveredAnswer: 'مهندسة -> مهندسات: جمع مؤنث سالم.',
        grammaticalLabel: 'جمع مؤنث سالم',
        caseSign: 'يرفع بالضمة وينصب ويجر بالكسرة!',
      },
    ],
    officialMoeRule:
      'ينقسم الجمع إلى ثلاثة أنواع: (1) جمع المذكر السالم: ما دل على أكثر من اثنين بزيادة (ون) أو (ين) على مفرده المذكر العاقل. (2) جمع المؤنث السالم: ما دل على أكثر من اثنتين بزيادة (ات) على مفرده. (3) جمع التكسير: ما دل على أكثر من اثنين أو اثنتين بتغيير صورة مفرده.',
    mihwarSimpleExplanation:
      'اختبار الـ 3 ثوانٍ: شيل آخر حرفين في الكلمة (ون / ين / ات). لو الكلمة رجعت لمفردها السليم يبقى جمع سالم، ولو لقيت حروف المفرد متغيرة أو التاء أصلية يبقى جمع تكسير فورًا!',
    examples: [
      {
        sentence: 'يتقنُ المهندسونَ تصميمَ المباني.',
        targetWord: 'المهندسونَ',
        wordRole: 'فاعل مرفوع (جمع مذكر سالم)',
        caseMark: 'الواو',
        whyThisMark: 'مفرده «مهندس» بزيادة واو ونون للعاقل المذكر، ويرفع بالواو.',
      },
      {
        sentence: 'المعلماتُ المخلصاتُ قدوةٌ للأجيالِ.',
        targetWord: 'المعلماتُ',
        wordRole: 'مبتدأ مرفوع (جمع مؤنث سالم)',
        caseMark: 'الضمة',
        whyThisMark: 'جمع بزيادة ألف وتاء على مفرده، ويرفع بالضمة.',
      },
      {
        sentence: 'قرأَ التلاميذُ قصصًا عن العلماءِ.',
        targetWord: 'العلماءِ',
        wordRole: 'اسم مجرور (جمع تكسير)',
        caseMark: 'الكسرة',
        whyThisMark: 'تغيرت صورة مفرده (عالم -> علماء)، فيعامل معاملة المفرد في الإعراب.',
      },
    ],
    commonMistakeTrap: {
      wrongSentence: 'اعتبار «أبيات» و«أوقات» جمع مؤنث سالم لأن آخرهما (ات).',
      whyStudentsFallForIt: 'الاعتماد على الشكل الظاهري فقط دون إرجاع الكلمة إلى مفردها.',
      correctSentence: '«أبيات» مفردها «بيت» و«أوقات» مفردها «وقت»، فالتاء أصلية؛ إذن هما جمع تكسير!',
      quickRuleFix: 'رجّع الجمع لمفرده قبل ما تسميه: لو لقيت (ت) جوه المفرد، يبقى جمع تكسير.',
    },
    comparisonPair: {
      title: 'جمع المذكر السالم vs جمع التكسير المنتهي بـ (ين)',
      exampleA: 'شاهدتُ الصيادِينَ في الميناءِ.',
      roleA: 'الصيادِينَ: جمع مذكر سالم (مفرده صياد)، منصوب بالياء.',
      exampleB: 'تُزهرُ الحدائقُ في الميادينِ.',
      roleB: 'الميادينِ: جمع تكسير (مفرده ميدان)، مجرور بالكسرة لا بالياء!',
      clueToDistinguish: 'ضع «ون» بدل «ين»: «صيادون» صح (مذكر سالم)، أما «ميادون» غلط (تكسير)!',
    },
    exercises: [
      {
        id: 'g4-q1',
        type: 'mcq',
        question: 'حدد الكلمة التي تُعد جمع تكسير مما يلي:',
        options: ['المعلمون', 'الممرضات', 'فنون', 'المهندسين'],
        correctIndex: 2,
        explanation:
          '«فنون» مفردها «فن» وقد أضيفت واو ونون لغير العاقل ولا تتغير لـ «فنين»، لذا هي جمع تكسير وتُعرب بالحركات (ضمة/فتحة/كسرة).',
      },
      {
        id: 'g4-q2',
        type: 'error_fix',
        question: 'ما نوع الجمع في كلمة «شياطين» وما علامة إعرابها في «نعوذُ باللهِ من الشياطينِ»؟',
        options: [
          'جمع مذكر سالم مجرور بالياء',
          'جمع تكسير مجرور وعلامة جره الكسرة',
          'مثنى مجرور بالياء',
          'جمع مؤنث سالم مجرور بالكسرة',
        ],
        correctIndex: 1,
        explanation:
          'مفردها «شيطان» ولا يصح أن نقول «شياطون»، إذن هي جمع تكسير وعلامة جره الكسرة.',
      },
    ],
  },
  {
    id: 'g5-gram-5',
    order: 5,
    term: 'term1',
    termLabel: 'الفصل الدراسي الأول · الدرس 4',
    title: 'علامات رفع الفاعل والمبتدأ والخبر (الضمة / الألف / الواو)',
    mysteryTitle: 'المهمة 5: بطاقة القوة — علامة الرفع بتتغير إمتى؟',
    mihwarHookStory:
      'الفاعل والمبتدأ والخبر كلهم أصدقاء في «فريق الرفع» — يعني دايمًا مرفوعين! بس كل واحد فيهم بيلبس تاج مختلف على حسب عدده: لو هو مفرد أو جمع تكسير أو جمع مؤنث سالم بيلبس تاج «الضمة». لو مثنى بيلبس تاج «الألف». لو جمع مذكر سالم بيلبس تاج «الواو»!',
    puzzleQuestion:
      'في جملة: «نجحَ المتفوقونَ» و«نجحتِ المتفوقاتُ» — الاتنين جمع، ليه الأول بالواو والتاني بالضمة؟',
    sampleSentence: 'المخلصونَ فائزونَ — تبارى الفريقانِ — تعاونتِ الطالباتُ.',
    discoverySteps: [
      {
        questionPrompt: '1. الكلمة اللي مرفوعة نوعها إيه؟ «الفريقانِ»:',
        studentHint: 'هل بتدل على واحد ولا اتنين ولا جمع؟',
        discoveredAnswer: 'مثنى (فريق + ان).',
        grammaticalLabel: 'فاعل مرفوع',
        caseSign: 'علامة الرفع: الألف',
      },
      {
        questionPrompt: '2. طب كلمة «المخلصونَ» نوعها إيه؟',
        studentHint: 'اسم مذكر عاقل آخره واو ونون زائدة.',
        discoveredAnswer: 'جمع مذكر سالم.',
        grammaticalLabel: 'مبتدأ مرفوع',
        caseSign: 'علامة الرفع: الواو',
      },
      {
        questionPrompt: '3. طب كلمة «الطالباتُ» أو «الجنودُ»:',
        studentHint: 'جمع مؤنث سالم أو جمع تكسير.',
        discoveredAnswer: 'الاثنان يرفعان بالعلامة الأصلية.',
        grammaticalLabel: 'فاعل مرفوع',
        caseSign: 'علامة الرفع: الضمة',
      },
    ],
    officialMoeRule:
      'يُرفع المبتدأ والخبر والفاعل وعلامة رفعهم: (1) الضمة: إذا كان الاسم مفردًا أو جمع تكسير أو جمع مؤنث سالمًا. (2) الألف: إذا كان الاسم مثنى. (3) الواو: إذا كان الاسم جمع مذكر سالمًا.',
    mihwarSimpleExplanation:
      'احفظ أغنية الرفع في مِحور: «الألف للمثنى (2)، الواو للرجالة العاقلين (جمع مذكر سالم)، والضمة لباقي العيلة كلها (مفرد + تكسير + مؤنث سالم)!».',
    examples: [
      {
        sentence: 'المواطنونَ حريصونَ على نظافةِ الحيِّ.',
        targetWord: 'المواطنونَ',
        wordRole: 'مبتدأ مرفوع',
        caseMark: 'الواو',
        whyThisMark: 'جمع مذكر سالم جاء في بداية الجملة الاسمية.',
      },
      {
        sentence: 'أبدعتِ الرساماتُ في المعرضِ السنويِّ.',
        targetWord: 'الرساماتُ',
        wordRole: 'فاعل مرفوع',
        caseMark: 'الضمة',
        whyThisMark: 'جمع مؤنث سالم قام بفعل الإبداع، فيُرفع بالضمة.',
      },
      {
        sentence: 'الجسرانِ قويانِ فوق النهرِ.',
        targetWord: 'قويانِ',
        wordRole: 'خبر مرفوع',
        caseMark: 'الألف',
        whyThisMark: 'مثنى أتمّ معنى الجملة عن المبتدأ، فيُرفع بالألف.',
      },
    ],
    commonMistakeTrap: {
      wrongSentence: 'شرحَ المعلمينَ الدرسَ بوضوحٍ.',
      whyStudentsFallForIt: 'الخلط بين واو الرفع وياء النصب في جمع المذكر السالم.',
      correctSentence: 'شرحَ المعلمونَ الدرسَ بوضوحٍ (لأنهم فاعل مرفوع بالواو).',
      quickRuleFix: 'أول ما تلاقي الفاعل جمع مذكر سالم: طيّر الياء وحط «ون» فورًا!',
    },
    comparisonPair: {
      title: 'رفع جمع المؤنث السالم vs رفع جمع المذكر السالم',
      exampleA: 'شاركتِ المتسابقاتُ في المسابقةِ.',
      roleA: 'المتسابقاتُ: فاعل مرفوع بالضمة (جمع مؤنث سالم).',
      exampleB: 'شاركِ المتسابقونَ في المسابقةِ.',
      roleB: 'المتسابقونَ: فاعل مرفوع بالواو (جمع مذكر سالم).',
      clueToDistinguish: 'الجمع بـ (ات) لا يأخذ واوًا أبدًا، علامته هنا الضمة.',
    },
    exercises: [
      {
        id: 'g5-q1',
        type: 'error_fix',
        question: 'صوّب الجملة الآتية: «تعاونَ الصديقَيْنِ في رسمِ اللوحةِ».',
        options: [
          'تعاونَ الصديقونَ في رسمِ اللوحةِ',
          'تعاونَ الصديقانِ في رسمِ اللوحةِ (لأنه فاعل مثنى مرفوع بالألف)',
          'تعاونَ الصديقِ في رسمِ اللوحةِ',
          'الجملة صحيحة',
        ],
        correctIndex: 1,
        explanation:
          'من قام بالتعاون؟ «الصديقان»؛ إذن موقعهما فاعل مرفوع، وعلامة رفع المثنى الألف وليس الياء.',
      },
      {
        id: 'g5-q2',
        type: 'mcq',
        question: '«حضرَ العمالُ مبكرينَ» — علامة رفع كلمة «العمالُ» هي:',
        options: ['الواو', 'الألف', 'الضمة لأنه جمع تكسير', 'الفتحة'],
        correctIndex: 2,
        explanation:
          'كلمة «العمال» مفردها «عامل» وتكسرت صورة مفردها عند الجمع؛ فهي جمع تكسير وعلامة رفعها الضمة.',
      },
    ],
  },
  {
    id: 'g5-gram-6',
    order: 6,
    term: 'term1',
    termLabel: 'الفصل الدراسي الأول · الدرس 5',
    title: 'علامات نصب المفعول به (الفتحة / الياء / الكسرة!)',
    mysteryTitle: 'المهمة 6: سرّ الكسرة المفاجئ في المفعول به!',
    mihwarHookStory:
      'في عالم النحو كلنا متعودين إن المفعول به بياخد «الفتحة» لو كان مفرد أو تكسير، و«الياء» لو كان مثنى أو جمع مذكر سالم. بس فيه ضيف واحد عنيد في النحو اسمه «جمع المؤنث السالم»! قال أنا ما بحبش الفتحة على التاء بتاعتي خالص! لما أقع مفعول به حطوا لي «كسرة» بدل الفتحة!',
    puzzleQuestion:
      'ليه بننطق «كرمتِ المدرسةُ المتفوقاتِ» بالكسرة مع إن «المتفوقاتِ» مفعول به مش اسم مجرور؟',
    sampleSentence: 'شجعَ الجمهورُ اللاعبِينَ — كرّمتِ المعلمةُ المتفوقاتِ — اشترى خالدٌ قصتَيْنِ.',
    discoverySteps: [
      {
        questionPrompt: '1. اسأل في جملة «كرّمتِ المعلمةُ المتفوقاتِ»: المعلمة كرمت مين؟',
        studentHint: 'مين اللي وقع عليه التكريم؟',
        discoveredAnswer: '«المتفوقاتِ» — وقع عليهن فعل التكريم.',
        grammaticalLabel: 'مفعول به منصوب',
        caseSign: 'لكن نوع الكلمة: جمع مؤنث سالم',
      },
      {
        questionPrompt: '2. جمع المؤنث السالم بيتنصب بإيه في العربي؟',
        studentHint: 'تذكر: الفتحة ممنوعة مع جمع المؤنث السالم!',
        discoveredAnswer: 'علامة نصبه الكسرة نيابةً عن الفتحة!',
        grammaticalLabel: 'مفعول به منصوب وعلامة نصبه الكسرة',
        caseSign: 'أشهر فخ في امتحانات الصف الخامس',
      },
      {
        questionPrompt: '3. ولو المفعول به كان مثنى أو جمع مذكر سالم زي «اللاعبِينَ»؟',
        studentHint: 'فكر في حرف النصب المشترك بين المثنى والمذكر السالم.',
        discoveredAnswer: 'ينصب وعلامة نصبه الياء!',
        grammaticalLabel: 'مفعول به منصوب وعلامة نصبه الياء',
        caseSign: 'الياء في المثنى والمذكر السالم',
      },
    ],
    officialMoeRule:
      'المفعول به اسم منصوب دائمًا، وعلامات نصبه ثلاث: (1) الفتحة: مع المفرد وجمع التكسير. (2) الياء: مع المثنى وجمع المذكر السالم. (3) الكسرة نيابةً عن الفتحة: مع جمع المؤنث السالم.',
    mihwarSimpleExplanation:
      'جدول الجيب السحري للمفعول به: مفرد أو تكسير = فتحة | مثنى أو مذكر سالم = ياء | مؤنث سالم = كسرة (مفاجأة!)، وخلي بالك تفرّق بين نون المثنى (تحتها كسرة: لاعِبَيْنِ) ونون المذكر السالم (فوقها فتحة: لاعِبِينَ).',
    examples: [
      {
        sentence: 'زارَ السياحُ الآثارَ الفرعونيةَ.',
        targetWord: 'الآثارَ',
        wordRole: 'مفعول به منصوب',
        caseMark: 'الفتحة',
        whyThisMark: 'جمع تكسير وقع عليه فعل الزيارة.',
      },
      {
        sentence: 'تحترمُ الشعوبُ المخلصِينَ لوطنِهم.',
        targetWord: 'المخلصِينَ',
        wordRole: 'مفعول به منصوب',
        caseMark: 'الياء',
        whyThisMark: 'جمع مذكر سالم وقع عليه فعل الاحترام.',
      },
      {
        sentence: 'تسقي الأمُّ النباتاتِ في الشرفةِ.',
        targetWord: 'النباتاتِ',
        wordRole: 'مفعول به منصوب',
        caseMark: 'الكسرة (نيابة عن الفتحة)',
        whyThisMark: 'جمع مؤنث سالم وقع عليه السقي، وجمع المؤنث السالم يُنصب بالكسرة.',
      },
    ],
    commonMistakeTrap: {
      wrongSentence: 'رأيتُ الزائراتَ في المتحفِ المصريِّ.',
      whyStudentsFallForIt: 'وضع فتحة فوق «الزائرات» ظنًا أن كل مفعول به يُنصب بالفتحة.',
      correctSentence: 'رأيتُ الزائراتِ في المتحفِ المصريِّ (مفعول به منصوب بالكسرة).',
      quickRuleFix: 'أول ما تشوف «ات» في المفعول به، اقفل الفتحة وحط كسرة تحت التاء فورًا!',
    },
    comparisonPair: {
      title: 'المفعول به المثنى vs المفعول به جمع المذكر السالم',
      exampleA: 'كافأَ المعلمُ الطالبَيْنِ.',
      roleA: 'الطالبَيْنِ: مثنى، الحرف قبل الياء مفتوح والنون مكسورة.',
      exampleB: 'كافأَ المعلمُ المتفوقِينَ.',
      roleB: 'المتفوقِينَ: جمع مذكر سالم، الحرف قبل الياء مكسور والنون مفتوحة.',
      clueToDistinguish: 'انطق الكلمة بصوت واضح: «طالبَيْنِ» (2) ولا «متفوقِينَ» (كثير)؟',
    },
    exercises: [
      {
        id: 'g6-q1',
        type: 'mcq',
        question: 'اضبط كلمة «اللوحات» في الجملة: «رسمَ الفنانُ اللوحات... الجميلةَ»:',
        options: [
          'اللوحاتُ (بالضمة)',
          'اللوحاتَ (بالفتحة)',
          'اللوحاتِ (بالكسرة لأنه مفعول به جمع مؤنث سالم)',
          'اللوحاتين',
        ],
        correctIndex: 2,
        explanation:
          'الفنان هو الفاعل، و«اللوحات» مفعول به، ولأنها جمع مؤنث سالم فعلامة نصبها الكسرة.',
      },
      {
        id: 'g6-q2',
        type: 'complete',
        question: 'قدّرَ المجتمعُ .......... لإخلاصهم في العملِ.',
        options: ['العاملونَ', 'العاملينَ', 'العاملانِ', 'العاملُ'],
        correctIndex: 1,
        explanation:
          'الكلمة مفعول به جمع مذكر سالم (بدليل ضمير الجمع «لإخلاصهم»)، والمفعول به هنا منصوب وعلامة نصبه الياء: العاملينَ.',
      },
    ],
  },
  {
    id: 'g5-gram-7',
    order: 7,
    term: 'term2',
    termLabel: 'الفصل الدراسي الثاني · الدرس 1',
    title: 'حروف الجر والاسم المجرور وعلامات جره',
    mysteryTitle: 'المهمة 7: قاطرة الجر — حروف بتسحب الاسم وراها!',
    mihwarHookStory:
      'تخيّل 8 إشارات مرور في الشارع (مِن، إلى، عَن، على، في، والباء، والكاف، واللام). أول ما واحد منهم يقف قدّام أي اسم، بيسحبه لتحت ويجرّه وراه! بس يا ترى يجره بإيه؟ لو مفرد أو تكسير أو مؤنث سالم يجره بـ «الكسرة». ولو مثنى أو مذكر سالم يجره بـ «الياء»!',
    hookImage: ARABIC_G5_PHOTOS.nileRiver,
    hookImageCaption: 'سارتِ المراكبُ في النيلِ بين القريتَيْنِ — حرف الجر «في» يجرّ الاسم بعده.',
    puzzleQuestion:
      'بص على كلمة «للمعلمِينَ» و«بالصبرِ» — أين حرف الجر في الكلمتين دول مع إنه لازق فيهم؟',
    sampleSentence: 'ذهبتُ إلى المدرسةِ — سلمتُ على الصديقَيْنِ — نرحبُ بالسائحِينَ.',
    discoverySteps: [
      {
        questionPrompt: '1. بص قبل الاسم: لقيت (من / إلى / عن / على / في) أو حرف متصل (بـ / كـ / لـ)؟',
        studentHint: 'تحقق أن الحرف زائد على بنية الاسم وليس حرفًا أصليًا مثل «باسم» أو «كريم».',
        discoveredAnswer: 'أيوة، حرف الجر موجود قبل الاسم مباشرة!',
        grammaticalLabel: 'اسم مجرور بحرف الجر',
        caseSign: 'دائمًا مجرور',
      },
      {
        questionPrompt: '2. علامة الجر إيه لو الكلمة «المدرسة» أو «الأصدقاء» أو «الطالبات»؟',
        studentHint: 'دول مفرد أو جمع تكسير أو جمع مؤنث سالم.',
        discoveredAnswer: 'علامة جره الكسرة!',
        grammaticalLabel: 'اسم مجرور وعلامة جره الكسرة',
        caseSign: 'العلامة الأصلية للجر',
      },
      {
        questionPrompt: '3. ولو الكلمة بعد حرف الجر «الصديقَيْنِ» أو «السائحِينَ»؟',
        studentHint: 'ده مثنى أو جمع مذكر سالم.',
        discoveredAnswer: 'علامة جره الياء!',
        grammaticalLabel: 'اسم مجرور وعلامة جره الياء',
        caseSign: 'الياء في المثنى والمذكر السالم',
      },
    ],
    officialMoeRule:
      'حروف الجر ثمانية: خمسة منفصلة (من، إلى، عن، على، في) وثلاثة متصلة بالاسم (الباء، الكاف، اللام). الاسم الواقع بعد حرف الجر يكون مجرورًا وعلامة جره: الكسرة (للمفرد وجمع التكسير وجمع المؤنث السالم)، أو الياء (للمثنى وجمع المذكر السالم).',
    mihwarSimpleExplanation:
      'الاسم المجرور أسهل درس في النحو: مفتاحه في جيبك! لمّا تشوف حرف جر، الكلمة اللي بعده على طول «اسم مجرور». وبص على نوعها: مفرد/تكسير/مؤنث = كسرة، مثنى/مذكر = ياء. وأوعى تنسى إن «لـ + الـ» بتتشال الألف وتبقى «لِلـ» زي: للمعلمين.',
    examples: [
      {
        sentence: 'يستعدُّ التلاميذُ للامتحانِ بهدوءٍ.',
        targetWord: 'للامتحانِ',
        wordRole: 'اللام حرف جر، الامتحانِ اسم مجرور',
        caseMark: 'الكسرة',
        whyThisMark: 'اسم مفرد سبقه حرف الجر المتصل (اللام).',
      },
      {
        sentence: 'تحدثتُ عن المشروعَيْنِ الصغيرَيْنِ.',
        targetWord: 'المشروعَيْنِ',
        wordRole: 'اسم مجرور بعن',
        caseMark: 'الياء',
        whyThisMark: 'مثنى وقع بعد حرف الجر (عن).',
      },
      {
        sentence: 'تهتمُّ الدولةُ بالمخترعِينَ.',
        targetWord: 'بالمخترعِينَ',
        wordRole: 'الباء حرف جر، المخترعِينَ اسم مجرور',
        caseMark: 'الياء',
        whyThisMark: 'جمع مذكر سالم وقع بعد الباء.',
      },
    ],
    commonMistakeTrap: {
      wrongSentence: 'سلمتُ على الفائزونَ في الحفلِ.',
      whyStudentsFallForIt: 'ترك علامة الرفع (الواو) بعد حرف الجر.',
      correctSentence: 'سلمتُ على الفائزِينَ في الحفلِ.',
      quickRuleFix: 'أول ما ييجي حرف جر، ممنوع وجود (الألف) أو (الواو) في الكلمة اللي بعده؛ اقلبها (ياء) فورًا!',
    },
    comparisonPair: {
      title: 'حرف الجر المتصل vs الحرف الأصلي في الكلمة',
      exampleA: 'أكتبُ بالقلمِ وأجري كالأسدِ.',
      roleA: 'الباء والكاف هنا زائدان (يمكن حذفهما -> القلم، الأسد) فهما حرفا جر.',
      exampleB: 'سافرَ باسمٌ وكريمٌ إلى أسوانَ.',
      roleB: 'الباء في «باسم» والكاف في «كريم» من أصل الكلمة، وليستا حرفي جر!',
      clueToDistinguish: 'شيل الحرف الأول: لو بقى اسم سليم بمعنى، يبقى حرف جر متصل.',
    },
    exercises: [
      {
        id: 'g7-q1',
        type: 'mcq',
        question: '«حصلتِ الطالبتانِ على جائزتَيْنِ» — إعراب «جائزتَيْنِ»:',
        options: [
          'مفعول به منصوب بالياء',
          'اسم مجرور بعلى وعلامة جره الياء لأنه مثنى',
          'فاعل مرفوع بالألف',
          'اسم مجرور وعلامة جره الكسرة',
        ],
        correctIndex: 1,
        explanation:
          'سبقها حرف الجر «على»، وهي تدل على اثنين (مثنى)، لذا تُجر وعلامة جرها الياء.',
      },
      {
        id: 'g7-q2',
        type: 'error_fix',
        question: 'صوّب الخطأ في: «استعنتُ في بحثي بالمكتباتُ الرقميةِ»:',
        options: [
          'بالمكتباتِ (اسم مجرور بالكسرة)',
          'الرقميةُ',
          'بحثيَ',
          'لا يوجد خطأ',
        ],
        correctIndex: 0,
        explanation:
          'اتصلت الباء بكلمة «المكتبات» فصارت اسمًا مجرورًا، وجمع المؤنث السالم يُجر بالكسرة لا بالضمة.',
      },
    ],
  },
  {
    id: 'g5-gram-8',
    order: 8,
    term: 'term2',
    termLabel: 'الفصل الدراسي الثاني · الدرس 2',
    title: 'المفعول المطلق وأنواعه (المؤكد للفعل والمبين للنوع)',
    mysteryTitle: 'المهمة 8: صدى الفعل في الجملة!',
    mihwarHookStory:
      'لما تدخل مكان واسع وتنادي بصوت عالٍ، الصوت يرجعلك تاني بنفس حروفه! في الجملة الفعلية ساعات الفعل بيعمل نفس الحركة: «انطلقَ الصاروخُ انطلاقًا» — كلمة «انطلاقًا» اتولدت من نفس حروف الفعل «انطلقَ»! ساعات تيجي لوحدها عشان تأكد إن الفعل حصل فعلًا (مؤكد للفعل)، وساعات تجيب معاها كلمة توصفها عشان تقولنا حصل إزاي (مبين للنوع) زي: «انطلقَ الصاروخُ انطلاقًا سريعًا»!',
    puzzleQuestion:
      'قارن بين: «أحبُّ القراءةَ حبًّا» و«أحبُّ القراءةَ حبًّا جمًّا» — مين المؤكد للفعل ومين المبين للنوع؟ وليه كلمة «القراءةَ» مش مفعول مطلق؟',
    sampleSentence: 'اجتهدَ الطالبُ اجتهادًا — دافعَ الجنديُّ دفاعَ الأبطالِ.',
    discoverySteps: [
      {
        questionPrompt: '1. بص على الكلمة المنصوبة: «انطلاقًا» شبه الفعل «انطلق» في حروفه؟',
        studentHint: 'لازم يكون اسم منصوب مأخوذ من نفس جذر/لفظ الفعل الموجود في الجملة.',
        discoveredAnswer: 'أيوة! حروف الفعل موجودة جوه الاسم المنصوب.',
        grammaticalLabel: 'مفعول مطلق منصوب وعلامة نصبه الفتحة',
        caseSign: 'مأخوذ من لفظ الفعل',
      },
      {
        questionPrompt: '2. الكلمة اللي بعد الفعل وقفت عند «انطلاقًا.» ولا جيه بعدها صفة أو مضاف إليه؟',
        studentHint: 'لو مفيش بعده كلمة توصفه أو توضحه يبقى جاي يأكد بس.',
        discoveredAnswer: 'وقف لوحده -> إذن هو مؤكد للفعل.',
        grammaticalLabel: 'مفعول مطلق مؤكد للفعل',
        caseSign: 'يؤكد حدوث الفعل فقط',
      },
      {
        questionPrompt: '3. ولو قلنا «دافعَ الجنديُّ دفاعَ الأبطالِ» أو «صبرتُ صبرًا جميلًا»؟',
        studentHint: 'هنا وضحنا شكل الدفاع (دفاع الأبطال) أو نوع الصبر (جميلًا).',
        discoveredAnswer: 'جيه بعده كلمة وضحت نوعه -> إذن هو مبين للنوع!',
        grammaticalLabel: 'مفعول مطلق مبين للنوع',
        caseSign: 'يتبعه نعت أو مضاف إليه',
      },
    ],
    officialMoeRule:
      'المفعول المطلق اسم منصوب مأخوذ من لفظ الفعل يذكر لتأكيد الفعل أو لبيان نوعه. أنواعه المقررة: (1) مؤكد للفعل (مثل: نجحَ المجتهدُ نجاحًا). (2) مبين للنوع (مثل: صبرَ الصادقُ صبرًا جميلًا، أو سارَ القطارُ سيرَ السهمِ).',
    mihwarSimpleExplanation:
      'عشان تصطاد المفعول المطلق في ثانيتين: دور على توأم الفعل! كلمة منصوبة شبه الفعل بالظبط. لقيته واقف لوحده؟ (مؤكد للفعل). لقيت وراه كلمة بتوصفه أو بتوضحه؟ (مبين للنوع). وأوعى تنسى إنه غير المفعول به اللي بنسأل عنه بـ «عمل إيه؟».',
    examples: [
      {
        sentence: 'ارتفعَ البناءُ ارتفاعًا.',
        targetWord: 'ارتفاعًا',
        wordRole: 'مفعول مطلق مؤكد للفعل منصوب',
        caseMark: 'الفتحة',
        whyThisMark: 'اسم منصوب من لفظ الفعل «ارتفع» ولم يأتِ بعده وصف أو إضافة.',
      },
      {
        sentence: 'انطلقَ المتسابقُ انطلاقًا سريعًا.',
        targetWord: 'انطلاقًا',
        wordRole: 'مفعول مطلق مبين للنوع منصوب',
        caseMark: 'الفتحة',
        whyThisMark: 'اسم منصوب من لفظ «انطلق» وتبعته كلمة «سريعًا» لتبين نوعه.',
      },
      {
        sentence: 'انقضَّ النسرُ انقضاضَ الصقرِ.',
        targetWord: 'انقضاضَ',
        wordRole: 'مفعول مطلق مبين للنوع منصوب',
        caseMark: 'الفتحة',
        whyThisMark: 'بيّن نوع الانقضاض بالإضافة إلى «الصقرِ».',
      },
    ],
    commonMistakeTrap: {
      wrongSentence: 'استخراج «جديدًا» كمفعول مطلق في: «قرأتُ كتابًا جديدًا».',
      whyStudentsFallForIt: 'ظن الطالب أن أي اسم منوّن بالفتح في آخر الجملة مفعول مطلق!',
      correctSentence: 'المفعول المطلق لا بد أن يكون من نفس حروف الفعل (مثل: قرأتُ الكتابَ قراءةً ممتعةً -> قراءةً).',
      quickRuleFix: 'توأم الفعل شرط أساسي: «فعل + اسم من نفس الحروف». مفيش تشابه؟ يبقى مش مفعول مطلق!',
    },
    comparisonPair: {
      title: 'المفعول به vs المفعول المطلق',
      exampleA: 'كتبَ التلميذُ الدرسَ.',
      roleA: 'الدرسَ: مفعول به (وقع عليه فعل الكتابة، وليس من لفظ «كتب»).',
      exampleB: 'كتبَ التلميذُ الدرسَ كتابةً منسقةً.',
      roleB: 'كتابةً: مفعول مطلق مبين للنوع (مأخوذ من لفظ الفعل «كتب» ومعه صفة).',
      clueToDistinguish: 'يمكن وجود المفعول به والمفعول المطلق في نفس الجملة: المفعول به يختلف عن لفظ الفعل، والمفعول المطلق توأمه!',
    },
    exercises: [
      {
        id: 'g8-q1',
        type: 'mcq',
        question: 'حدد نوع المفعول المطلق في: «تقدّمَ الوطنُ تقدّمًا ملحوظًا»:',
        options: [
          'مؤكد للفعل',
          'مبين للنوع (لوجود كلمة «ملحوظًا» التي وصفت التقدم)',
          'مفعول به منصوب',
          'مضاف إليه',
        ],
        correctIndex: 1,
        explanation:
          'كلمة «تقدّمًا» مأخوذة من الفعل «تقدّمَ»، وقد جاءت بعدها كلمة «ملحوظًا» توضح نوع هذا التقدم، لذا فهو مبين للنوع.',
      },
      {
        id: 'g8-q2',
        type: 'complete',
        question: 'أكمل بمفعول مطلق مؤكد للفعل: «أحبُّ وطني ..........».',
        options: ['كثيرًا', 'حبًّا', 'شديدًا', 'حبيبًا'],
        correctIndex: 1,
        explanation:
          'المطلوب اسم منصوب من لفظ الفعل «أحبُّ» بدون كلمة تصفه بعده ليؤكد الفعل، وهو «حبًّا».',
      },
    ],
  },
  {
    id: 'g5-gram-9',
    order: 9,
    term: 'term2',
    termLabel: 'الفصل الدراسي الثاني · الدرس 3',
    title: 'المضاف والمضاف إليه وعلامات جره',
    mysteryTitle: 'المهمة 9: لغز المفتاح الغامض — مفتاح إيه بالظبط؟',
    mihwarHookStory:
      'تخيّل دخلت الأوضة وقلت: «أنا لقيت مفتاح!» الكل هيسألك فورًا: «مفتاح إيه؟ مفتاح العربية؟ ولا مفتاح الشقة؟ ولا مفتاح الدولاب؟» كلمة «مفتاح» لوحدها غامضة ونكرة! أول ما تحط جنبها كلمة تحددها وتوضحها زي: «مفتاحُ الغرفةِ» -> الكلمة الأولى اسمها (مضاف) وتتعرب حسب مكانها في الجملة، والكلمة التانية اللي وضحتها اسمها (مضاف إليه) ودي دايمًا مجرورة!',
    hookImage: ARABIC_G5_PHOTOS.egyptMarket,
    hookImageCaption: 'تجارُ السوقِ المصريِّ — كلمة «السوقِ» أضافت وضوحًا وحدّدت من هم التجار!',
    puzzleQuestion:
      'في جملة: «شربَ الطفلُ عصيرَ البرتقالِ» — ليه «عصيرَ» مفعول به منصوب، بينما «البرتقالِ» مضاف إليه مجرور؟',
    sampleSentence: 'كتابُ التلميذِ نظيفٌ — جهودُ المصريينَ عظيمةٌ — بابُ الفصلَيْنِ مفتوحٌ.',
    discoverySteps: [
      {
        questionPrompt: '1. بص على الاسم الأول «عصيرَ»: هل عليه تنوين؟',
        studentHint: 'كلمة «عصيرَ» بدون تنوين لأنها تحتاج إلى الكلمة التي بعدها لتوضحها (عصير إيه؟).',
        discoveredAnswer: 'لا يوجد تنوين، وهي اسم نكرة احتاج للتوضيح.',
        grammaticalLabel: 'مضاف (يُعرب حسب موقعه في الجملة)',
        caseSign: 'عصيرَ هنا مفعول به منصوب',
      },
      {
        questionPrompt: '2. الكلمة التي أزالت الغموض وقالت لنا نوع العصير: «البرتقالِ»:',
        studentHint: 'كلمة جاءت لتخصيص وتوضيح الاسم النكرة قبلها.',
        discoveredAnswer: 'البرتقالِ هي الموضح المخصص!',
        grammaticalLabel: 'مضاف إليه مجرور دائمًا',
        caseSign: 'الكسرة (مفرد / تكسير / مؤنث سالم)',
      },
      {
        questionPrompt: '3. ولو المضاف إليه كان مثنى أو جمع مذكر سالم زي «جهودُ المصريينَ»؟',
        studentHint: 'فكر في علامة الجر المشتركة للمثنى وجمع المذكر السالم.',
        discoveredAnswer: 'مضاف إليه مجرور وعلامة جره الياء!',
        grammaticalLabel: 'مضاف إليه مجرور بالياء',
        caseSign: 'الياء في المثنى والمذكر السالم',
      },
    ],
    officialMoeRule:
      'المضاف إليه اسم مجرور دائمًا يوضح الاسم الذي قبله (المضاف) ويخصصه. يُجر المضاف إليه وعلامة جره الكسرة إذا كان مفردًا أو جمع تكسير أو جمع مؤنث سالمًا، ويُجر بالياء إذا كان مثنى أو جمع مذكر سالمًا.',
    mihwarSimpleExplanation:
      'اختبار مِحور السحري للمضاف إليه: حط كلمة «بتاع / بتوع» في عقلك بين الكلمتين! (بابُ [بتاع] الفصلِ)، (حقوقُ [بتوع] المواطنينَ)، (مفاتيحُ [بتوع] النجاحِ). لو المعنى ركب وبقى تمام + الكلمة الأولى نكرة بلا تنوين -> التانية مضاف إليه مجرور 100%!',
    examples: [
      {
        sentence: 'مكتبةُ المدرسةِ مليئةٌ بالقصصِ.',
        targetWord: 'المدرسةِ',
        wordRole: 'مضاف إليه مجرور',
        caseMark: 'الكسرة',
        whyThisMark: 'اسم معرفة أوضح النكرة قبله (مكتبة)، وهو مفرد فيُجر بالكسرة.',
      },
      {
        sentence: 'صوتُ العصافيرِ جميلٌ في الصباحِ.',
        targetWord: 'العصافيرِ',
        wordRole: 'مضاف إليه مجرور',
        caseMark: 'الكسرة',
        whyThisMark: 'جمع تكسير أوضح ما قبله (صوت إيه؟ صوت العصافير).',
      },
      {
        sentence: 'شجاعةُ الجنديَّيْنِ مشهودةٌ.',
        targetWord: 'الجنديَّيْنِ',
        wordRole: 'مضاف إليه مجرور',
        caseMark: 'الياء',
        whyThisMark: 'مثنى أوضح الاسم قبله (شجاعة)، وعلامة جر المثنى الياء.',
      },
    ],
    commonMistakeTrap: {
      wrongSentence: 'تقديرُ المعلمونَ واجبٌ على كلِّ طالبٍ.',
      whyStudentsFallForIt: 'ظن الطالب أن المضاف إليه يُرفع بالواو أو يظنه فاعلًا دون ملاحظة أن «تقديرُ» اسم بدأ الجملة!',
      correctSentence: 'تقديرُ المعلمِينَ واجبٌ على كلِّ طالبٍ (مضاف إليه مجرور بالياء).',
      quickRuleFix: 'تذكّر: «كل / بعض / جميع / غير / أمام / فوق / بين» يأتي بعدها غالبًا مضاف إليه مجرور دائمًا!',
    },
    comparisonPair: {
      title: 'المضاف إليه vs المفعول به',
      exampleA: 'صنعَ النجارُ بابَ الغرفةِ.',
      roleA: 'بابَ: مفعول به منصوب (النجار صنع إيه؟ باب) | الغرفةِ: مضاف إليه مجرور بالكسرة.',
      exampleB: 'تُقاسُ نهضةُ الأممِ بالعلمِ.',
      roleB: 'نهضةُ: فاعل مرفوع | الأممِ: مضاف إليه مجرور (ليس مفعولًا لأن النهضة مضافة للأمم).',
      clueToDistinguish: 'المفعول به يقع عليه الفعل؛ أما المضاف إليه فيوضّح اسمًا نكرة قبله («اسم + اسم يحدده»).',
    },
    exercises: [
      {
        id: 'g9-q1',
        type: 'mcq',
        question: 'أعرب كلمة «الفلاحِينَ» في جملة: «إنتاجُ الفلاحِينَ وفيرٌ هذا العامَ»:',
        options: [
          'فاعل مرفوع بالواو',
          'مفعول به منصوب بالياء',
          'مضاف إليه مجرور وعلامة جره الياء لأنه جمع مذكر سالم',
          'خبر مرفوع',
        ],
        correctIndex: 2,
        explanation:
          'كلمة «إنتاجُ» اسم نكرة في أول الجملة (مبتدأ)، وأوضحته كلمة «الفلاحينَ» (إنتاج مين؟) فهي مضاف إليه مجرور بالياء.',
      },
      {
        id: 'g9-q2',
        type: 'error_fix',
        question: 'صوّب الخطأ: «يستفيدُ التلاميذُ من نصائحِ الوالدانِ»:',
        options: [
          'الوالدينِ (مضاف إليه مجرور بالياء لأنه مثنى)',
          'نصائحُ',
          'التلاميذَ',
          'لا يوجد خطأ',
        ],
        correctIndex: 0,
        explanation:
          '«نصائحِ» اسم مجرور بمن، وأوضحته كلمة «الوالدَيْنِ» فتُعرب مضافًا إليه مجرورًا وعلامة جره الياء لأنه مثنى.',
      },
    ],
  },
];

export const DIFFERENCE_GAMES: DifferenceGameItem[] = [
  {
    id: 'diff-subj-obj',
    title: 'لعبة المقارنة 1: الفاعل × المفعول به',
    subtitle: 'من فعل؟ ومن وقع عليه الفعل؟',
    leftConcept: {
      name: 'الفاعل (البطل المنفِّذ)',
      howToSpot: 'اسأل قبل الفعل: «مين اللي عمل الفعل؟» — دائمًا مرفوع.',
      example: 'سجلَ اللاعبُ هدفًا.',
      highlightWord: 'اللاعبُ',
    },
    rightConcept: {
      name: 'المفعول به (المتأثّر بالفعل)',
      howToSpot: 'اسأل بعد الفعل والفاعل: «عمل إيه؟ / مين اتعمل فيه؟» — دائمًا منصوب.',
      example: 'سجلَ اللاعبُ هدفًا.',
      highlightWord: 'هدفًا',
    },
    middleRule: 'علامة الإعراب تحمي المعنى حتى لو تغيّر ترتيب الجملة: (أكرمَ الضيفَ المضيفُ).',
    miniChallenges: [
      {
        id: 'd1-c1',
        type: 'mcq',
        question: 'في جملة: «نقلَتِ الأخبارَ الصحيفةُ الصباحيةُ»، ما إعراب «الأخبارَ»؟',
        options: [
          'فاعل مرفوع بالضمة',
          'مفعول به مقدم منصوب بالفتحة',
          'مبتدأ مرفوع',
          'مضاف إليه',
        ],
        correctIndex: 1,
        explanation:
          'الصحيفة هي التي نقلت (الفاعل)، والأخبار هي الشيء الذي نُقل (مفعول به منصوب بالفتحة).',
      },
    ],
  },
  {
    id: 'diff-mub-kha',
    title: 'لعبة المقارنة 2: المبتدأ × الخبر',
    subtitle: 'رأس الجملة الاسمية vs كاشف معناها',
    leftConcept: {
      name: 'المبتدأ (بداية الكلام)',
      howToSpot: 'اسم نبدأ به الجملة الاسمية لنتحدث عنه — دائمًا مرفوع.',
      example: 'النهرُ العظيمُ عذبٌ.',
      highlightWord: 'النهرُ',
    },
    rightConcept: {
      name: 'الخبر (مُتمِّم المعنى)',
      howToSpot: 'الكلمة التي تجيب عن سؤال: «ماله؟» وتغلق المعنى بوضوح — دائمًا مرفوع.',
      example: 'النهرُ العظيمُ عذبٌ.',
      highlightWord: 'عذبٌ',
    },
    middleRule: 'لا تتعجل وتختَر الكلمة الثانية؛ الخبر هو الذي يخبر ويتمم الفائدة ولو جاء في آخر الجملة.',
    miniChallenges: [
      {
        id: 'd2-c1',
        type: 'mcq',
        question: 'ما الخبر في: «الأشجارُ الخضراءُ في الحديقةِ مثمرةٌ»؟',
        options: ['الخضراءُ', 'الحديقةِ', 'مثمرةٌ', 'الأشجارُ'],
        correctIndex: 2,
        explanation:
          'الأشجار الخضراء في الحديقة مالها؟ الإجابة التي أتمّت المعنى هي: مثمرةٌ (خبر مرفوع بالضمة).',
      },
    ],
  },
  {
    id: 'diff-pos',
    title: 'لعبة المقارنة 3: الاسم × الفعل × الحرف',
    subtitle: 'مفاتيح الكشف السريع عن نوع الكلمة',
    leftConcept: {
      name: 'الاسم (يدل على ذات أو معنى)',
      howToSpot: 'يقبل (الـ) أو التنوين أو التاء المربوطة أو حرف الجر قبله.',
      example: 'العملُ شرفٌ للإنسانِ.',
      highlightWord: 'العملُ',
    },
    rightConcept: {
      name: 'الفعل والحرف',
      howToSpot: 'الفعل يدل على حدث + زمن (ولا يقبل الـ). الحرف يربط الكلام وليس له معنى وحده.',
      example: 'يسعى المجتهدُ نحو التفوقِ.',
      highlightWord: 'يسعى',
    },
    middleRule: 'اختبار الكاشف: جرّب «الـ» أو «قد»؛ «الـ» تدخل على الاسم فقط، و«قد/سوف» تدخل على الفعل.',
    miniChallenges: [
      {
        id: 'd3-c1',
        type: 'mcq',
        question: 'كلمة «تعاون» في: «التعاونُ مثمرٌ» vs «تعاونَ الأصدقاءُ»:',
        options: [
          'اسمان في الجملتين',
          'فعلان في الجملتين',
          'الأولى اسم (لوجود الـ) والثانية فعل ماضٍ',
          'الأولى فعل والثانية حرف',
        ],
        correctIndex: 2,
        explanation:
          'دخول (الـ) على «التعاون» دليل قطعي على الاسمية، أما «تعاونَ» فتدل على حدث في الماضي ولا تقبل الـ.',
      },
    ],
  },
  {
    id: 'diff-num',
    title: 'لعبة المقارنة 4: المفرد × المثنى × الجمع',
    subtitle: 'ميّز العدد قبل ما تحط علامة الإعراب!',
    leftConcept: {
      name: 'المفرد والمثنى (1 أو 2)',
      howToSpot: 'المفرد يدل على 1، والمثنى اسم يدل على 2 بزيادة (انِ) أو (يْنِ).',
      example: 'قلمانِ (مثنى) ≠ عثمانُ (مفرد).',
      highlightWord: 'قلمانِ',
    },
    rightConcept: {
      name: 'الجمع بأنواعه الثلاثة (3 فأكثر)',
      howToSpot: 'مذكر سالم (ون/ين للعاقل)، مؤنث سالم (ات)، تكسير (تغير المفرد).',
      example: 'مهندسونَ · طبيباتٌ · كُتُبٌ.',
      highlightWord: 'مهندسونَ',
    },
    middleRule: 'القاعدة الذهبية: حدّد نوع الكلمة من حيث العدد أولاً، ثم حدد موقعها، ثم انطق علامتها!',
    miniChallenges: [
      {
        id: 'd4-c1',
        type: 'mcq',
        question: 'أي مجموعة تضم مثنىً وجمع مذكر سالم وجمع تكسير على الترتيب؟',
        options: [
          'كتابانِ — معلمونَ — أقلامٌ',
          'شعبانُ — مهندسونَ — طالباتٌ',
          'فائزانِ — فنونٌ — معلماتٌ',
          'طالبٌ — طالبانِ — طلابٌ',
        ],
        correctIndex: 0,
        explanation:
          'كتابانِ (مثنى)، معلمونَ (جمع مذكر سالم)، أقلامٌ (جمع تكسير مفرده قلم).',
      },
    ],
  },
  {
    id: 'diff-gender',
    title: 'لعبة المقارنة 5: المذكر × المؤنث في مطابقة الجملة',
    subtitle: 'إمتى نحط تاء التأنيث للفعل؟',
    leftConcept: {
      name: 'الفاعل المذكر',
      howToSpot: 'نستخدم معه الفعل بلا تاء تأنيث: «شرحَ المعلمُ / يكتبُ الطالبُ».',
      example: 'وصلَ القطارُ سريعًا.',
      highlightWord: 'وصلَ',
    },
    rightConcept: {
      name: 'الفاعل المؤنث',
      howToSpot: 'نلحق تاء ساكنة آخر الماضي (شرحَتْ) أو تاء في أول المضارع (تشرحُ).',
      example: 'تفوّقتِ الطالبةُ الموهوبةُ.',
      highlightWord: 'تفوّقتِ',
    },
    middleRule: 'طابق دائمًا بين الفعل والفاعل وبين المبتدأ والخبر في التذكير والتأنيث.',
    miniChallenges: [
      {
        id: 'd5-c1',
        type: 'error_fix',
        question: 'صوّب الخطأ في المطابقة: «تحرصُ الطالبُ على النظافةِ»:',
        options: [
          'تحرصُ الطالبتانِ',
          'يحرصُ الطالبُ على النظافةِ (أو تحرصُ الطالبةُ)',
          'تحرصَ الطالبُ',
          'لا خطأ في الجملة',
        ],
        correctIndex: 1,
        explanation:
          'المضارع المبدوء بتاء يناسب الفاعل المؤنث (الطالبةُ)، أما الفاعل المذكر (الطالبُ) فيناسبه الياء: يحرصُ الطالبُ.',
      },
    ],
  },
  {
    id: 'diff-mudaf-obj',
    title: 'لعبة المقارنة 6: المضاف إليه × المفعول به',
    subtitle: 'الفرق الحاسم بين التوضيح ووقوع الفعل',
    leftConcept: {
      name: 'المضاف إليه (اسم يوضح اسمًا قبله)',
      howToSpot: 'اسم + اسم (بتاع إيه؟) — مجرور دائمًا بالكسرة أو الياء.',
      example: 'أغصانُ الشجرةِ خضراءُ.',
      highlightWord: 'الشجرةِ',
    },
    rightConcept: {
      name: 'المفعول به (اسم وقع عليه الفعل)',
      howToSpot: 'فعل + فاعل + إيه؟ — منصوب دائمًا بالفتحة أو الياء أو الكسرة.',
      example: 'سقى البستانيُّ الشجرةَ.',
      highlightWord: 'الشجرةَ',
    },
    middleRule: 'نفس الكلمة «الشجرة» تتغير حركتها: إذا وضّحت اسمًا صارت مجرورة (الشجرةِ)، وإذا وقع عليها الفعل صارت منصوبة (الشجرةَ).',
    miniChallenges: [
      {
        id: 'd6-c1',
        type: 'mcq',
        question: 'اضبط كلمة «الوطن» في الجملتين: (1) نحمي الوطن... (2) حبُّ الوطن... واجبٌ:',
        options: [
          '(1) الوطنَ — (2) الوطنِ',
          '(1) الوطنِ — (2) الوطنَ',
          '(1) الوطنُ — (2) الوطنُ',
          '(1) الوطنَ — (2) الوطنُ',
        ],
        correctIndex: 0,
        explanation:
          'في الأولى: نحمي نحن الوطنَ -> مفعول به منصوب بالفتحة. وفي الثانية: حبُّ إيه؟ حبُّ الوطنِ -> مضاف إليه مجرور بالكسرة.',
      },
    ],
  },
];

export const READING_MODULES: ReadingModule[] = [
  {
    id: 'read-1',
    term: 'term1',
    axisTitle: 'المحور الأول: أكتشف ذاتي (عرفت قدراتي)',
    lessonTitle: 'رحلة اكتشاف المهارات: أنا أستطيع والاختلاف والتميز',
    lessonType: 'قراءة',
    image: ARABIC_G5_PHOTOS.studentsTeam,
    imageCaption: 'التلاميذ يتعاونون لاكتشاف نقاط قوتهم ومهاراتهم الفريدة داخل الفصل.',
    mihwarJourneyIntro:
      'تخيّل إنك دخلت فصلًا ولقيت مسابقة رسم، بس صاحبك آسر زعلان وبيقول: «أنا فاشل ومش بعرف أرسم!» — هل معنى إننا ما بنعرفش نعمل حاجة معينة إننا فاشلين؟ تعالى نكتشف في الرحلة دي إن كل واحد فينا عنده بصمة وموهبة مختلفة!',
    passageParagraphs: [
      'رفض آسر الاشتراك في مسابقة القصة أو الرسم لأنه تعثر في اختبار سريع وظن أنه لا يمتلك أي موهبة. لكن معلمته الذكية لم تتركه يستسلم؛ فقد قسمت الفصل إلى مجموعات، وجعلت كل تلميذ يقود المهمة التي يتقنها.',
      'اكتشف آسر أثناء التخطيط أن لديه قدرة مدهشة على ترتيب الأفكار وتقسيم الأدوار وتنظيم وقت الفريق بدقة، بينما برع صديقه في الرسم وآخر في الإلقاء. عندها أدرك آسر أن الاختلاف بين البشر ليس عيبًا، بل هو سر التكامل والنجاح.',
      'لقد خلق الله البشر مختلفين في الشكل واللغة والقدرات؛ فكما يحتاج الجسد إلى اليد والعين والقلب معًا ليعمل بكفاءة، يحتاج المجتمع إلى الطبيب والمهندس والمزارع والكاتب.',
    ],
    contextClues: [
      {
        word: 'تعثر',
        sentenceInText: 'لأنه تعثر في اختبار سريع',
        meaning: 'واجه صعوبة / أخفق مؤقتًا',
        opposite: 'تجاوز / تفوق',
        discoveryTip: 'تخيل شخصًا يمشي فتعثرت قدمه؛ أي واجه عائقًا وتوقف للحظة.',
      },
      {
        word: 'التكامل',
        sentenceInText: 'بل هو سر التكامل والنجاح',
        meaning: 'أن يُتمّم بعضنا بعضًا ويسد نقص غيره',
        opposite: 'التنافر / التفكك',
        discoveryTip: 'من كلمة «كامل»؛ كل شخص يضيف جزءًا فتكتمل الصورة.',
      },
      {
        word: 'يتقنها',
        sentenceInText: 'يقود المهمة التي يتقنها',
        meaning: 'يجيدها ويفعلها بأعلى جودة',
        opposite: 'يهملها',
        discoveryTip: 'المتقن هو الذي يعمل بدقة وإخلاص.',
      },
    ],
    mainIdea: 'لكل إنسان مهارات وقدرات متفردة، واختلافنا وتكاملنا هما أساس نجاح الفريق والمجتمع.',
    supportingDetails: [
      'الخطأ أو الإخفاق المؤقت لا يعني انعدام الموهبة.',
      'دور المعلم والأسرة مساعدة الطفل على تجريب أنشطة متنوعة ليكتشف قدراته.',
      'التعاون يجمع مهارات التخطيط والرسم والتنظيم لإخراج عمل متكامل.',
    ],
    questions: [
      {
        id: 'r1-q1',
        type: 'mcq',
        question: 'ما السبب الحقيقي وراء تغيّر نظرة آسر لنفسه في نهاية الموقف؟',
        options: [
          'لأنه انسحب من المسابقة تمامًا',
          'لأنه جرّب العمل الجماعي واكتشف مهارته في التخطيط وتنظيم الوقت',
          'لأن الاختبار كان ملغيًا',
          'لأنه قلد صديقه في الرسم',
        ],
        correctIndex: 1,
        explanation:
          'من النص: حين شارك آسر في المجموعة اكتشف قدرته على ترتيب الأفكار وتنظيم الوقت، وهو ما أعاد له ثقته بنفسه.',
      },
      {
        id: 'r1-q2',
        type: 'mcq',
        question: 'استنتج المقصود بـ «الاختلاف سر التكامل» من خلال سياق الفقرة الأخيرة:',
        options: [
          'يجب أن يعمل كل الناس في مهنة واحدة',
          'المهن والمهارات المتنوعة تسد حاجات بعضها وتبني المجتمع كأعضاء الجسد',
          'الاختلاف يسبب الخلاف الدائم',
          'القراءة أهم من الرسم',
        ],
        correctIndex: 1,
        explanation:
          'شبّه النص المجتمع بالجسد الذي تتكامل أعضاؤه (اليد والعين والقلب)، وبذلك يؤدي تنوع المهن إلى بناء المجتمع.',
      },
    ],
  },
  {
    id: 'read-2',
    term: 'term1',
    axisTitle: 'المحور الأول / الثاني: نيلنا أمانة والانتماء',
    lessonTitle: 'سر الحياة: حماية نهر النيل وترشيد المياه',
    lessonType: 'نص معلوماتي',
    image: ARABIC_G5_PHOTOS.nileRiver,
    imageCaption: 'نهر النيل الخالد شريان الحياة في مصر ومصدر الخيرات والزراعة منذ آلاف السنين.',
    mihwarJourneyIntro:
      'تخيّل إنك واقف على كوبري قصر النيل وشايف المراكب ماشية والمية بتلمع في الشمس. هل فكرت مرة لو مية النيل قلّت أو اتلوثت حياتنا هتبقى إزاي؟ القصة دي رحلة جوه شريان مصر الأعظم عشان نعرف إزاي نحافظ على كل نقطة مية!',
    passageParagraphs: [
      'يمتد نهر النيل عبر آلاف الكيلومترات ليصل إلى أرض مصر حاملًا معه الحياة والنماء للأراضي الزراعية والمدن والقرى. لم يكن النيل يومًا مجرد مجرى مائي عابر، بل كان معلمًا للمصريين علّمهم التعاون وبناء الجسور وتنظيم مواسم الري والزراعة.',
      'في العصر الحديث، ومع زيادة عدد السكان وتغيرات المناخ، أصبحت قطرة الماء ثروة قومية لا يجوز إهدارها. لذلك اتجهت الدولة والمزارعون إلى أساليب الري الحديثة مثل الري بالتنقيط والري بالرش، ومنع إلقاء المخلفات في مجرى النهر.',
      'إن حماية النيل مسؤولية فردية تبدأ من المنزل: بإغلاق الصنبور جيدًا أثناء غسل الأسنان، وعدم الإسراف في غسل السيارات، ونشر الوعي بين الأصدقاء بأن الماء أمانة للأجيال القادمة.',
    ],
    contextClues: [
      {
        word: 'النماء',
        sentenceInText: 'حاملًا معه الحياة والنماء',
        meaning: 'الزيادة والازدهار والخير',
        opposite: 'الجدب / النقصان',
        discoveryTip: 'فكر في النبات حين ينمو ويكبر؛ النماء هو الازدهار والزيادة.',
      },
      {
        word: 'إهدارها',
        sentenceInText: 'ثروة قومية لا يجوز إهدارها',
        meaning: 'تضييعها والإسراف فيها دون فائدة',
        opposite: 'ترشيدها / الحفاظ عليها',
        discoveryTip: 'إذا تُرك الصنبور مفتوحًا بلا داعٍ فهذا إهدار.',
      },
    ],
    mainIdea: 'نهر النيل شريان الحياة في مصر، وحمايته من التلوث والإهدار واجب وطني وأخلاقي بالري الحديث والسلوك اليومي الواعي.',
    supportingDetails: [
      'علّم النيل المصريين قديمًا التعاون وتنظيم الزراعة.',
      'الري بالتنقيط والري بالرش يقللان الفاقد من المياه.',
      'تبدأ المسؤولية من سلوك الطالب داخل بيته ومدرسته.',
    ],
    questions: [
      {
        id: 'r2-q1',
        type: 'mcq',
        question: 'ما العلاقة بين زيادة عدد السكان والاتجاه إلى الري بالتنقيط؟',
        options: [
          'علاقة تضاد',
          'الزيادة السكانية زادت الحاجة للمياه، فكان الري الحديث حلًّا لتوفيرها وحسن استغلالها',
          'لا توجد علاقة بينهما',
          'الري بالتنقيط يزيد التلوث',
        ],
        correctIndex: 1,
        explanation:
          'تشير الفقرة الثانية بوضوح إلى أن زيادة السكان وتغير المناخ جعلا ترشيد المياه بالري الحديث ضرورة حتمية.',
      },
    ],
  },
  {
    id: 'read-3',
    term: 'term2',
    axisTitle: 'المحور الثالث: مجتمعي (السوق المصري)',
    lessonTitle: 'التجارة على مر الزمان وصُنع في مصر',
    lessonType: 'نص معلوماتي',
    image: ARABIC_G5_PHOTOS.egyptMarket,
    imageCaption: 'الأسواق المصرية العريقة تجمع بين جودة المنتجات اليدوية والابتكار الاقتصادي.',
    mihwarJourneyIntro:
      'تخيّل نفسك رجعت بالزمن 4000 سنة وعايز تشتري كيس قمح أو فخار، بس ما فيش جنيهات ولا ورق فلوس أصلًا! كنت هتدفع إزاي؟ بالـ «مقايضة»! تعالى نلف السوق المصري من أيام المقايضة لحد التجارة الإلكترونية ومنتجات «صُنع في مصر»!',
    passageParagraphs: [
      'بدأت التجارة في تاريخ الإنسان بنظام بسيط يُعرف بـ «المقايضة»؛ حيث كان الفلاح يعطي جاره قمحًا ليأخذ منه جلدًا أو أواني فخارية. ومع اتساع الأسواق وصعوبة حمل السلع الثقيلة، اخترع البشر العملات المعدنية ثم الورقية ثم بطاقات الدفع الرقمية والتجارة الإلكترونية.',
      'تمتلك مصر موقعًا استراتيجيًا يجعلها جسرًا تجاريًا بين القارات، وتشتهر منتجاتها بالقطن المصري طويل التيلة، والحرف اليدوية، والمنتجات الغذائية والصناعية التي تحمل بفخر شعار «صنع في مصر».',
      'عندما نشتري منتجًا محليًا عالي الجودة، فإننا ندعم آلاف الأسر والعاملين في المصانع والورش الوطنية، ونساعد اقتصاد بلدنا على النمو والازدهار.',
    ],
    contextClues: [
      {
        word: 'المقايضة',
        sentenceInText: 'بدأت التجارة بنظام بسيط يُعرف بالمقايضة',
        meaning: 'تبادل سلعة بسلعة أخرى دون استخدام نقود',
        opposite: 'البيع بالنقد',
        discoveryTip: 'شوف المثال اللي وراها مباشرة في النص: «يعطي قمحًا ليأخذ أواني».',
      },
      {
        word: 'استراتيجيًا',
        sentenceInText: 'تمتلك مصر موقعًا استراتيجيًا',
        meaning: 'مهمًا ومميزًا يؤثر في التجارة والحركة العالمية',
        discoveryTip: 'ربط مصر بين قارات العالم يوضح معنى الأهمية الاستراتيجية.',
      },
    ],
    mainIdea: 'تطورت التجارة من المقايضة إلى الرقمية، ودعم المنتجات الوطنية عالية الجودة يقوي الاقتصاد المصري.',
    supportingDetails: [
      'صعوبة حمل السلع دفعت البشر لابتكار النقود.',
      'مصر جسر تجاري بفضل موقعها وتنوع منتجاتها الزراعية والصناعية.',
      'شراء المنتج المصري يدعم العمال والورش المحلية.',
    ],
    questions: [
      {
        id: 'r3-q1',
        type: 'mcq',
        question: 'لماذا لم يستمر البشر في الاعتماد على المقايضة وحدها؟',
        options: [
          'لأن القمح اختفى',
          'بسبب اتساع الأسواق وصعوبة حمل السلع وتقدير قيمتها المتبادلة',
          'لأن الناس لم يحبوا الفخار',
          'بسبب اختراع الطائرات فقط',
        ],
        correctIndex: 1,
        explanation:
          'مع توسع التبادل، كان حمل البضائع ومطابقة حاجات الطرفين صعبًا، فظهرت النقود لتسهيل البيع والشراء.',
      },
    ],
  },
  {
    id: 'read-4',
    term: 'term2',
    axisTitle: 'المحور الثالث والرابع: المشروعات الصغيرة والمسئولية',
    lessonTitle: 'فكر صغير.. مشروع كبير ومسئوليتي تجاه عالمي',
    lessonType: 'قصة استماع',
    image: ARABIC_G5_PHOTOS.smallProject,
    imageCaption: 'ورشة حرفية مصرية صغيرة: كل مشروع كبير بدأ بفكرة متقنة وعزيمة صادقة.',
    mihwarJourneyIntro:
      'هل لازم يبقى معاك مليون جنيه عشان تبدأ مشروع؟ لأ خالص! أصحاب أكبر الورش والمصانع بدأوا بطاولة صغيرة وأدوات بسيطة وفكرة تحل مشكلة عند الناس. يلا نشوف إزاي الفكرة الصغيرة بتكبر وتخدم المجتمع والبيئة!',
    passageParagraphs: [
      'تمثل المشروعات الصغيرة والمتوسطة عصب الاقتصاد في كثير من الدول؛ فهي توفر فرص عمل للشباب، وتنتج سلعًا تناسب احتياجات السوق المحلي وتنافس في التصدير عندما تلتزم بمعايير الجودة والأمانة.',
      'ومع حماس الإنتاج، تأتي «المسئولية تجاه نفسي وعالمي»؛ فصاحب المشروع الناجح يراعي قواعد السلامة، ويحترم حقوق العمال والمشترين بالإنصاف والصدق في المواصفات والأسعار، كما يلتزم بحماية البيئة من النفايات بإعادة التدوير.',
      'وهكذا تجتمع القيم الأخلاقية — كالاحترام والإنصاف والأمانة — مع العلم والعمل لتصنع مواطنًا منتجًا يبني مستقبله ووطنه.',
    ],
    contextClues: [
      {
        word: 'عصب الاقتصاد',
        sentenceInText: 'تمثل المشروعات الصغيرة عصب الاقتصاد',
        meaning: 'الأساس القوي الذي يعتمد عليه الاقتصاد ويستمد منه حركته',
        discoveryTip: 'كما ينقل العصب الإشارات والحركة في الجسم، تحرك هذه المشروعات السوق.',
      },
      {
        word: 'الإنصاف',
        sentenceInText: 'يحترم حقوق العمال والمشترين بالإنصاف',
        meaning: 'العدل وإعطاء كل ذي حق حقه',
        opposite: 'الظلم / الجور',
        discoveryTip: 'تذكر محور «دعوة للإنصاف»: المساواة بالعدل.',
      },
    ],
    mainIdea: 'المشروعات الصغيرة تدعم الاقتصاد، واكتمال نجاحها مرهون بالأمانة والإنصاف واحترام البيئة.',
    supportingDetails: [
      'المشروع الناجح يبدأ بدراسة حاجة الناس والالتزام بالجودة.',
      'الأخلاق المهنية (الأمانة والإنصاف) تحفظ ثقة العملاء.',
      'إعادة التدوير تحمي البيئة وتخفض التكاليف.',
    ],
    questions: [
      {
        id: 'r4-q1',
        type: 'mcq',
        question: 'كيف يربط النص بين النجاح الاقتصادي والقيم الأخلاقية؟',
        options: [
          'يعتبر أن الأمانة والإنصاف واحترام البيئة شروط لاستمرار المشروع وثقة الناس فيه',
          'يفصل تمامًا بين العمل والأخلاق',
          'يرى أن التلوث ضروري للربح',
          'يشترط أن يكون المشروع ضخمًا من اليوم الأول',
        ],
        correctIndex: 0,
        explanation:
          'توضح الفقرة الثانية والثالثة أن الجودة والأمانة والإنصاف وإعادة التدوير أساس نجاح واستدامة أي مشروع.',
      },
    ],
  },
];

export const POETRY_MODULES: PoetryModule[] = [
  {
    id: 'poem-1',
    term: 'term1',
    title: 'رسالة المعلّم (أحمد شوقي)',
    poetOrSource: 'أمير الشعراء أحمد شوقي — المحور الأول',
    verses: [
      {
        line: 'قُم لِلمُعَلِّمِ وَفِّهِ التَبجيلا ... كادَ المُعَلِّمُ أَن يَكونَ رَسولا',
        kidFriendlyMeaning:
          'الشاعر يطلب منا أن نقوم احترامًا للمعلم ونعطيه حقه كاملًا من التقدير؛ لأن دوره في تربية العقول عظيم يقترب من رسالة الأنبياء.',
        beautyImage:
          'تعبير مجازي عظيم يشبه مكانة المعلم برسالة الرسل في الهداية ونشر النور.',
      },
      {
        line: 'أَعَلِمتَ أَشرَفَ أَو أَجَلَّ مِنَ الَّذي ... يَبني وَيُنشِئُ أَنفُسًا وَعُقولا',
        kidFriendlyMeaning:
          'هل تعرف مهنة أعظم من مهنة المعلم الذي يبني شخصية التلاميذ ويُنمّي عقولهم بالعلم والأخلاق؟',
        beautyImage:
          'تصوير للعقول والنفوس كأنها مبانٍ عظيمة يشيدها المعلم لبنةً لبنة — واستفهام غرضه التعظيم والنفي أن يوجد أشرف منه.',
      },
    ],
    overallMoral: 'احترام المعلم والوفاء له أساس رقي الأوطان؛ لأنه صانع الأجيال وباني العقول.',
    questions: [
      {
        id: 'p1-q1',
        type: 'mcq',
        question: 'ما الجمال في قول الشاعر: «يبني وينشئ أنفسًا وعقولا»؟',
        options: [
          'تعبير حقيقي يعني بناء مدارس من الطوب',
          'تعبير مجازي صوّر فيه العقول والنفوس بمبانٍ تُبنى وتُشيَّد بالعلم والتربية',
          'يدل على التعب',
          'مجرد ترادف للتقليل',
        ],
        correctIndex: 1,
        explanation:
          'العقول لا تُبنى بالطوب، بل شُبهت بالبناء لإظهار أثر المعلم العميق والدقيق في تكوينها.',
      },
    ],
  },
  {
    id: 'poem-2',
    term: 'term1',
    title: 'جمال التنوع وقبول الآخر',
    poetOrSource: 'المحور الثاني — علاقتي مع الآخرين',
    verses: [
      {
        line: 'تَنوّعَتِ الوُجوهُ فَكُلُّ لَونٍ ... يُضيءُ الكَونَ إِبداعًا وَفَنّا',
        kidFriendlyMeaning:
          'اختلاف ألوان البشر ولغاتهم وعاداتهم ليس سببًا للفرقة، بل يشبه لوحة جميلة تتجاور فيها الألوان فتصنع الجمال.',
        beautyImage:
          'تعبير مجازي يصور كل ثقافة ولون إنساني بضوء ونور يزيّن الكون.',
      },
      {
        line: 'وَبِالتَعَاوُنِ الصَّادِقِ نَعلو ... ونَبني المَجدَ إِنسانًا فَأَمنا',
        kidFriendlyMeaning:
          'حين يتعاون الجميع بصدق رغم اختلافهم، ترتفع الأوطان ويعم الأمان والخير للجميع.',
        beautyImage:
          'صوّر المجد بناءً عاليًا يشترك المختلفون في تشييده بالمحبة والتعاون.',
      },
    ],
    overallMoral: 'الاختلاف بين البشر آية جمال، وبالتعاون والاحترام المتبادل نبني عالمًا آمنًا.',
    questions: [
      {
        id: 'p2-q1',
        type: 'mcq',
        question: 'ماذا يعني «كل لونٍ يضيء الكون إبداعًا»؟',
        options: [
          'المصباح الكهربائي هو الأجمل',
          'تعدد الثقافات والقدرات يثري الحياة الإنسانية ويضيف لها جمالًا وإبداعًا',
          'يجب أن نرتدي لونًا واحدًا',
          'تعبير يدل على الحزن',
        ],
        correctIndex: 1,
        explanation:
          'استخدم الشاعر الضوء والإبداع ليعبر عن القيمة الإيجابية لتنوع البشر وتكاملهم.',
      },
    ],
  },
  {
    id: 'poem-3',
    term: 'term2',
    title: 'العلم والعمل أساس النهضة',
    poetOrSource: 'المحور الثالث — مجتمعي والمشروعات الصغيرة',
    verses: [
      {
        line: 'بِالعِلمِ نَكتَشِفُ الطَّريقَ إِلى العُلا ... وَبِجُهدِ أَيدينا يَدومُ بَقاؤُنا',
        kidFriendlyMeaning:
          'العلم ينير لنا الطريق الصحيح نحو القمة، والعمل والاجتهاد بالأيدي هما اللذان يحفظان استمرار النجاح.',
        beautyImage:
          'تصوير للعلم بمصباح يوضح طريق التقدم، ومزج بديع بين الفكر (العلم) والتطبيق (جهد الأيدي).',
      },
      {
        line: 'لا يَرتَقي وَطَنٌ بِلا مُتَعَلِّمٍ ... يَبني الحَياةَ وَيُتقِنُ الأَعمالا',
        kidFriendlyMeaning:
          'لا يمكن لأي بلد أن يتقدم دون أبناء متعلمين يجمعون بين المعرفة وإتقان العمل.',
        beautyImage:
          'تأكيد قاطع على ترابط العلم والإتقان، وتصوير للحياة كبناء يُصان بالإتقان.',
      },
    ],
    overallMoral: 'العلم بلا عمل شجرة بلا ثمر، والعمل بلا علم قد يضل الطريق؛ وبالاثنين معًا تنهض الأوطان.',
    questions: [
      {
        id: 'p3-q1',
        type: 'mcq',
        question: 'ما الفكرة المحورية التي تجمع البيتين؟',
        options: [
          'العلم وحده يكفي دون عمل',
          'العمل اليدوي لا يحتاج إلى علم',
          'تقدم الوطن يقوم على التكامل بين العلم النافع وإتقان العمل',
          'الكسل يجلب المجد',
        ],
        correctIndex: 2,
        explanation:
          'جمع الشاعر بين «بالعلم نكتشف» و«بجهد أيدينا» و«متعلم يتقن الأعمال» ليؤكد تكاملهما.',
      },
    ],
  },
];

export const VOCAB_FAMILIES: VocabFamilyItem[] = [
  {
    id: 'vf-1',
    rootWord: 'عَـ مَـ لَ (العمل)',
    familyMembers: [
      { word: 'عَمَلٌ', roleInSentence: 'اسم (الجهد النافع)' },
      { word: 'عامِلٌ / عمّالٌ', roleInSentence: 'اسم فاعل (من يقوم بالعمل)' },
      { word: 'مَعْمَلٌ', roleInSentence: 'اسم مكان (مكان التجارب والعمل)' },
      { word: 'يَعمَلُ / اعْمَلْ', roleInSentence: 'فعل مضارع وأمر' },
    ],
    synonymPair: { word: 'الإتقان', synonym: 'الإجادة', antonym: 'الإهمال' },
    contextChallenges: [
      {
        sharedWord: 'عَمِلَ',
        sentenceA: 'عَمِلَ المهندسُ على تصميمِ الجسرِ.',
        meaningA: 'بذل جهدًا وأنجز مهمة',
        sentenceB: 'عَمِلَ الدواءُ مفعولَه في الشفاءِ.',
        meaningB: 'أثّر وأحدث نتيجة',
      },
    ],
  },
  {
    id: 'vf-2',
    rootWord: 'زَ رَ عَ (الزراعة)',
    familyMembers: [
      { word: 'زِراعةٌ', roleInSentence: 'مصدر (حرفة الفلاحة والغرس)' },
      { word: 'مُزارِعٌ', roleInSentence: 'من يزرع الأرض' },
      { word: 'مَزْرَعةٌ', roleInSentence: 'مكان الزرع' },
      { word: 'مزروعاتٌ', roleInSentence: 'النباتات المغروسة' },
    ],
    synonymPair: { word: 'النماء', synonym: 'الازدهار', antonym: 'الذبول' },
    contextChallenges: [
      {
        sharedWord: 'حصدَ',
        sentenceA: 'حصدَ الفلاحُ القمحَ في الصيفِ.',
        meaningA: 'جمع المحصول الناضج',
        sentenceB: 'حصدَ المجتهدُ ثمرةَ تعبِه بالتفوقِ.',
        meaningB: 'نال نتيجة واجتهاد عمله',
      },
    ],
  },
  {
    id: 'vf-3',
    rootWord: 'صَـ نَـ عَ (الصناعة)',
    familyMembers: [
      { word: 'صِناعةٌ', roleInSentence: 'تحويل الخامات إلى منتجات' },
      { word: 'صانِعٌ / صُنّاعٌ', roleInSentence: 'الحرفي والمنتِج' },
      { word: 'مَصْنَعٌ', roleInSentence: 'المكان المخصص للإنتاج' },
      { word: 'مَصْنوعاتٌ', roleInSentence: 'السلع المنتَجة' },
    ],
    synonymPair: { word: 'الابتكار', synonym: 'الإبداع', antonym: 'التقليد' },
    contextChallenges: [
      {
        sharedWord: 'قَدَّمَ',
        sentenceA: 'قَدَّمَ الصانعُ منتجًا متقنًا للسوقِ.',
        meaningA: 'أنتج وعرض للبيع',
        sentenceB: 'قَدَّمَ الطالبُ الاعتذارَ لزميلِه.',
        meaningB: 'أظهر وعبّر بأدب',
      },
    ],
  },
];

export const WRITING_WORKSHOPS: WritingWorkshop[] = [
  {
    id: 'write-1',
    term: 'term1',
    title: 'كتابة سيرة ذاتية احترافية',
    goal: 'أن يحكي الطالب عن نفسه ونشأته ودراسته وموقف مؤثر مرّ به وطموحه المستقبلي بلغة عربية منظمة.',
    mihwarThinkingSteps: [
      '1. عرّف نفسك: اسمك، تاريخ ومكان ميلادك، وأفراد أسرتك.',
      '2. احكِ رحلتك الدراسية: الحضانة، المرحلة الابتدائية، ومادتك المفضلة.',
      '3. اختَر موقفًا لا تنساه (يوم صعب تعلمت منه أو يوم فوز سعيد).',
      '4. اكتب حلمك وطموحك للمستقبل: ماذا تريد أن تصبح وكيف تخدم وطنك؟',
    ],
    requiredElements: ['من أنا', 'رحلتي الدراسية', 'موقف لا أنساه', 'حلمي في المستقبل'],
    modelTitle: 'نموذج تطبيقي: أنا زياد',
    modelText: [
      'اسمي زياد، وُلدتُ في محافظة الجيزة عام 2015، وأعيش مع أسرتي الصغيرة التي تشجعني دائمًا على القراءة.',
      'التحقتُ بالحضانة ثم بالمدرسة الابتدائية، وأنا الآن في الصف الخامس، وأحب مادة اللغة العربية والعلوم.',
      'من المواقف التي لا أنساها يوم شاركتُ في مشروع تدوير الورق بالمدرسة، واكتشفتُ أن التعاون يصنع المعجزات.',
      'أحلم أن أصبح مهندسًا زراعيًا أبتكر طرقًا حديثة لتوفير مياه النيل وزيادة خيرات بلدي.',
    ],
    guidedPromptPlaceholder:
      'اكتب هنا مسودة سيرتك الذاتية في 4 فقرات قصيرة (من أنا، دراستي، موقفي، حلمي)...',
  },
  {
    id: 'write-2',
    term: 'term2',
    title: 'كتابة غلاف منتج مصري',
    goal: 'أن يصمم الطالب بيانات غلاف منتج غذائي أو صناعي بدقة وموضوعية كما في المنهج المطور.',
    mihwarThinkingSteps: [
      '1. اكتب اسم المنتج بشكل واضح وجذاب.',
      '2. حدد المحتويات/المكونات بدقة وبنسبة واضحة.',
      '3. اكتب تعليمات مهمة للحفظ والاستخدام، وبلد المنشأ (صنع في مصر).',
      '4. أضف طريقة التحضير أو الاستخدام وتاريخ الإنتاج وتاريخ الانتهاء.',
    ],
    requiredElements: [
      'اسم المنتج',
      'المحتويات',
      'تعليمات الحفظ',
      'بلد المنشأ (صنع في مصر)',
      'تاريخ الإنتاج والانتهاء',
    ],
    modelTitle: 'نموذج تطبيقي: مربى التين الطبيعية (صنع في مصر)',
    modelText: [
      'اسم المنتج: مربى تين سيوة الطبيعية — وزن صافي 350 جم.',
      'المحتويات: تين طبيعي طازج 70%، سكر قصب طبيعي، عصير ليمون.',
      'تعليمات الحفظ: يُحفظ في مكان بارد وجاف، وبعد الفتح يُحفظ بالثلاجة ويُستهلك خلال 15 يومًا.',
      'بلد المنشأ: صُنع في جمهورية مصر العربية | تاريخ الإنتاج: 2026/11/01 — تاريخ الانتهاء: 2027/11/01.',
    ],
    guidedPromptPlaceholder:
      'صمّم بيانات غلاف لمنتج مصري من اختيارك (عسل نحل / عصير مانجو / أرز مصري)...',
  },
  {
    id: 'write-3',
    term: 'term2',
    title: 'كتابة رسالة بريد إلكتروني رسمية',
    goal: 'أن يتعلم الطالب التواصل الرسمي المهذب مع معلم أو مدير مشروع أو جهة مسؤولة.',
    mihwarThinkingSteps: [
      '1. حدد البريد الإلكتروني للمرسل والمرسل إليه وموضوع الرسالة بدقة.',
      '2. ابدأ بتحية رسمية مهذبة، ثم قدّم نفسك بإيجاز.',
      '3. اكتب فكرة الرسالة (الهدف أو الطلب) بلغة واضحة ومرتبة.',
      '4. اختم بتمنيات طيبة واسمك وصفّتك.',
    ],
    requiredElements: [
      'من / إلى / الموضوع',
      'التحية الافتتاحية',
      'التعريف وهدف الرسالة',
      'الطلب المحدد',
      'الخاتمة المهذبة',
    ],
    modelTitle: 'نموذج تطبيقي: طلب تنظيم يوم لزراعة شتلات بالمدرسة',
    modelText: [
      'إلى: مدير المدرسة | الموضوع: مبادرة تشجير فناء المدرسة.',
      'تحية طيبة وبعد، أنا الطالب كريم أحمد بالصف الخامس الابتدائي، ويسعدني عرض فكرة فريق البيئة بفصلنا.',
      'نقترح تخصيص ساعة صباح الخميس لزراعة عشرين شتلة ظل برفقة معلم العلوم لتجميل الفناء وتنقية الهواء.',
      'نرجو من سيادتكم الموافقة وتحديد الموعد المناسب، ولكم جزيل الشكر والتقدير.',
    ],
    guidedPromptPlaceholder:
      'اكتب رسالة بريد إلكتروني رسمية تقترح فيها مشروعًا صغيرًا أو مسابقة في مدرستك...',
  },
];

export const SPELLING_LESSONS: SpellingLesson[] = [
  {
    id: 'spell-1',
    term: 'term1',
    title: 'حروف تُنطق ولا تُكتب',
    errorHuntPair: {
      wrong: 'هاذا الكتابُ مفيدٌ لاكنّه طويلٌ.',
      right: 'هذا الكتابُ مفيدٌ لكنّه طويلٌ.',
      whyRight:
        'أسماء الإشارة (هذا، هذه، هذان، هؤلاء، ذلك) وحروف مثل (لكن، إله، الرحمن) ننطق فيها ألفًا بعد الحرف الأول ولكننا لا نكتبها في الرسم الإملائي.',
    },
    officialRule:
      'توجد كلمات شائعة في اللغة العربية يُنطق فيها حرف الألف مدًّا ولا يُكتب رسميًا، ومن أشهرها: (هذا، هذه، هذان، هؤلاء، ذلك، لكن، الله، إله، طه)، وكذلك الأسماء الموصولة (الذي، التي، الذين) التي تُكتب بلام واحدة لا اثنتين.',
    mihwarTrick:
      '«الأذن تسمع ألفًا — والقلم يخبئها!» احفظ القائمة الذهبية للـ 7 كلمات المشهورة وراقبها جيدًا عند الإملاء.',
    examples: [
      { word: 'هذا / هذه / هؤلاء', reason: 'ننطق مدًّا بالألف بعد الهاء ولا نكتبه.' },
      { word: 'لكن / لكنّ', reason: 'ننطق ألفًا بعد اللام ولا نكتبها.' },
      { word: 'الذي / التي / الذين', reason: 'ننطق لامين ونكتب لامًا واحدة مشددة.' },
    ],
    questions: [
      {
        id: 'sp1-q1',
        type: 'error_fix',
        question: 'اكتشف الجملة المكتوبة إملائيًا بشكل صحيح 100%:',
        options: [
          'هاذه الطالبة اللتي فازت ذكية',
          'هذه الطالبةُ التي فازتْ ذكيةٌ',
          'هذه الطالبة الّتي لاكنها تأخرت',
          'ذالك الكتاب رائع',
        ],
        correctIndex: 1,
        explanation:
          'تُكتب «هذه» بدون ألف بعد الهاء، و«التي» بلام واحدة فقط.',
      },
    ],
  },
  {
    id: 'spell-2',
    term: 'term1',
    title: 'الهمزة المتطرفة (آخر الكلمة)',
    errorHuntPair: {
      wrong: 'المناخُ هادءٌ والشاطىءُ نظيفٌ.',
      right: 'المناخُ هادئٌ والشاطئُ نظيفٌ، والجوُّ دافئٌ في المساءِ.',
      whyRight:
        'الهمزة المتطرفة تنظر فقط لحركة الحرف الذي قبلها مباشرة: الكسرة تأخذ (ئ)، الضمة تأخذ (ؤ)، الفتحة تأخذ (أ)، والسكون أو المد يأخذ السطر (ء).',
    },
    officialRule:
      'تُكتب الهمزة المتطرفة في آخر الكلمة تبعًا لحركة الحرف الذي يسبقها فقط: على الياء (ئ) إذا كان ما قبلها مكسورًا، وعلى الواو (ؤ) إذا كان مضمومًا، وعلى الألف (أ) إذا كان مفتوحًا، وعلى السطر (ء) إذا كان ساكنًا أو حرف مد.',
    mihwarTrick:
      'في الهمزة المتطرفة انسَ حركة الهمزة نفسها! حط عينك بس على الكرسي اللي قبلها: كسرة -> ئ | ضمة -> ؤ | فتحة -> أ | سكون/مد -> على السطر ء!',
    examples: [
      { word: 'شاطِئ / قارِئ', reason: 'ما قبل الهمزة مكسور -> على الياء (ئ).' },
      { word: 'لُؤلُؤ / تكافُؤ', reason: 'ما قبل الهمزة مضموم -> على الواو (ؤ).' },
      { word: 'قرَأ / ملجَأ', reason: 'ما قبل الهمزة مفتوح -> على الألف (أ).' },
      { word: 'شَيْء / هدُوء / سمَاء / جُزْء', reason: 'ما قبلها مد أو سكون -> على السطر (ء).' },
    ],
    questions: [
      {
        id: 'sp2-q1',
        type: 'mcq',
        question: 'لماذا كُتبت الهمزة في كلمة «بُطْء» على السطر؟',
        options: [
          'لأن ما قبلها مفتوح',
          'لأن ما قبلها حرف ساكن (الطاء ساكنة)',
          'لأن ما قبلها مكسور',
          'لأنها في أول الكلمة',
        ],
        correctIndex: 1,
        explanation:
          'الطاء في «بُطْء» ساكنة، والهمزة المتطرفة بعد السكون تُكتب مفردة على السطر.',
      },
    ],
  },
  {
    id: 'spell-3',
    term: 'term2',
    title: 'الهمزة المتوسطة وسُلّم أقوى الحركات',
    errorHuntPair: {
      wrong: 'سألني المعلمُ سأالًا عن مسألةِ البيئة.',
      right: 'سألني المعلمُ سؤالًا عن مَسْأَلةِ التفاؤلِ.',
      whyRight:
        'في «سُؤال» الضمة أقوى من الفتحة فتفوز الواو (ؤ). وفي «مَسْأَلة» الفتحة أقوى من السكون فتفوز الألف (أ).',
    },
    officialRule:
      'عند كتابة الهمزة المتوسطة نقارن بين حركة الهمزة وحركة الحرف الذي قبلها، ونكتبها على الحرف الذي يناسب أقوى الحركتين وفق الترتيب: (1) الكسرة أقوى الحركات (يناسبها نبرة ئـ)، (2) الضمة (يناسبها واو ؤ)، (3) الفتحة (يناسبها ألف أ)، (4) السكون أضعفها.',
    mihwarTrick:
      'الكسرة هي الملكة (تفوز دايمًا بالـ ئـ)، بعدها الضمة (تأخذ ؤ)، بعدها الفتحة (تأخذ أ)، والسكون ضعيف ما يقدرش يشيل همزة. ولو اتفتحت الهمزة بعد مد ألف أو واو تقعد على السطر (تفاءَل، مروءَة).',
    examples: [
      { word: 'بِئْر / سُئِلَ', reason: 'الكسرة حاضرة -> أقوى الحركات -> على نبرة (ئـ).' },
      { word: 'مُؤْمن / رُؤْية / تفاؤُل', reason: 'الضمة غلبت السكون أو الفتحة -> على الواو (ؤ).' },
      { word: 'مَسْأَلة / رَأْس / فَأْس', reason: 'الفتحة غلبت السكون -> على الألف (أ).' },
      { word: 'قِراءَة / تَفاءَل', reason: 'مفتوحة بعد ألف مد -> على السطر.' },
    ],
    questions: [
      {
        id: 'sp3-q1',
        type: 'mcq',
        question: 'اختر الكتابة الصحيحة: «المصريُّ .......... بحبِّ وطنِه».',
        options: ['يتفائل', 'يتفاءَل', 'يتفأَل', 'يتفاؤل'],
        correctIndex: 1,
        explanation:
          'الهمزة هنا مفتوحة بعد ألف مد ساكنة (تَـفَـاءَلَ)، فتكتب على السطر.',
      },
    ],
  },
  {
    id: 'spell-4',
    term: 'term2',
    title: 'التاء المربوطة والمفتوحة والهاء + الألف اللينة',
    errorHuntPair: {
      wrong: 'المكتبه جميله ومشروعاتِ الدولة مثمره، وقضى القاضى بالعدل.',
      right: 'المكتبةُ جميلةٌ ومشروعاتُ الدولةِ مثمرةٌ، وقضى القاضي بالعدلِ.',
      whyRight:
        'عند الوقف ننطق التاء المربوطة هاءً وعند الوصل تاءً (المكتبةُ)، أما التاء المفتوحة فتظل تاءً في الحالين (مشروعاتْ / مشروعاتُ). والفعل الثلاثي «قضى» مضارعه «يقضي» بالياء فتُكتب ألفه لينة مقصورة (ى).',
    },
    officialRule:
      'التاء المربوطة (ـة/ة) تُنطق تاءً في الوصل وهاءً في الوقف؛ والتاء المفتوحة (ت) تُنطق تاءً دائمًا؛ والهاء (ـه/ه) تُنطق هاءً دائمًا. أما الألف اللينة آخر الفعل الثلاثي فتُكتب ممدودة (ا) إذا كان أصلها واوًا (دعا -> يدعو) ومقصورة (ى) إذا كان أصلها ياءً (قضى -> يقضي).',
    mihwarTrick:
      'حط تنوين أو وصل الكلمة! لو قلبت تاء تبقى مربوطة (مدرسةٌ)، لو فضلت هاء تبقى هاء بدون نقط (مياهٌ)، ولو فضلت تاء عند الوقف تبقى مفتوحة (بنتْ/بيتْ). وفي الفعل الثلاثي هات المضارع فورًا: الواو تجيب (ا) والياء تجيب (ى)!',
    examples: [
      { word: 'مدرسةٌ / حديقةٌ', reason: 'تاء مربوطة (هاء عند الوقف وتاء عند الوصل).' },
      { word: 'مياهٌ / وجوهٌ', reason: 'هاء أصلية بدون نقطتين.' },
      { word: 'دعا (يدعو) ≠ رمى (يرمي)', reason: 'المضارع يكشف أصل الألف اللينة.' },
    ],
    questions: [
      {
        id: 'sp4-q1',
        type: 'mcq',
        question: 'أي فعل كُتبت ألفه اللينة بطريقة صحيحة؟',
        options: ['سعا الطالب للنجاح', 'دعى المؤمن ربه', 'نما الزرعُ في الحقلِ', 'مشا الطفل'],
        correctIndex: 2,
        explanation:
          'مضارع «نما» هو «ينمو» (أصل الألف واو) لذا تُكتب ألفًا ممدودة (نما). أما سعى/مشى فأصلهما ياء (يسعى/يمشي) ودعا أصله واو (يدعو).',
      },
    ],
  },
];

export const ASSESSMENT_EXAMS: AssessmentExam[] = [
  {
    id: 'exam-term1',
    title: 'النموذج الأول: تقييم شامل على الفصل الدراسي الأول',
    scopeLabel: 'المحاور 1–2 · الجملة الاسمية والفعلية · المثنى والجموع · الفاعل والمفعول به · الإملاء',
    durationMinutes: 45,
    readingPassageTitle: 'نص القراءة التطبيقي (من وحي المنهج)',
    readingPassage:
      'أطلقَ التلاميذُ مبادرةً جميلةً بعنوان «مدرستنا خضراء». تعاونَ الطالبانِ زيادٌ وكريمٌ في تجهيزِ شتلاتِ الريحانِ، بينما شجعتِ المعلماتُ المشاركاتِ في غرسِ الأزهارِ، وأعدّ المصممونَ لوحاتٍ إرشاديةً لتوعيةِ الجميعِ بأهميةِ الزراعةِ والنظافةِ.',
    questions: [
      {
        id: 'ex1-q1',
        type: 'mcq',
        question: '1. ما معنى كلمة «مبادرة» في سياق الفقرة؟',
        options: ['تأجيل', 'خطوة إيجابية سريعة لعمل مفيد', 'تردد', 'انسحاب'],
        correctIndex: 1,
        explanation: 'أطلق التلاميذ فكرة عملية مفيدة وتحركوا لتنفيذها، وهي معنى المبادرة.',
      },
      {
        id: 'ex1-q2',
        type: 'parse',
        question: '2. أعرب كلمة «الطالبانِ» في: «تعاونَ الطالبانِ»:',
        options: [
          'مبتدأ مرفوع بالضمة',
          'فاعل مرفوع وعلامة رفعه الألف لأنه مثنى',
          'مفعول به منصوب بالياء',
          'خبر مرفوع بالألف',
        ],
        correctIndex: 1,
        explanation: '«تعاونَ» فعل ماضٍ، ومن قام بالتعاون هما الطالبان؛ فاعل مرفوع وعلامة رفعه الألف لأنه مثنى.',
      },
      {
        id: 'ex1-q3',
        type: 'mcq',
        question: '3. في عبارة «شجعتِ المعلماتُ المشاركاتِ»، ما إعراب «المشاركاتِ»؟',
        options: [
          'اسم مجرور بالكسرة',
          'فاعل مرفوع بالضمة',
          'مفعول به منصوب وعلامة نصبه الكسرة لأنه جمع مؤنث سالم',
          'جمع تكسير',
        ],
        correctIndex: 2,
        explanation: 'المعلماتُ فاعل (من شجّعن)، و«المشاركاتِ» وقع عليهن التشجيع، ولأنهن جمع مؤنث سالم يُنصبن بالكسرة.',
      },
      {
        id: 'ex1-q4',
        type: 'complete',
        question: '4. ما نوع الجمع في كلمة «المصممونَ» وما علامة رفعه؟',
        options: [
          'جمع تكسير مرفوع بالضمة',
          'جمع مذكر سالم مرفوع وعلامة رفعه الواو',
          'مثنى مرفوع بالألف',
          'جمع مؤنث سالم',
        ],
        correctIndex: 1,
        explanation: 'مفرده «مصمم» (عاقل مذكر) بزيادة واو ونون، وجاء فاعلًا للفعل «أعدّ» فيُرفع بالواو.',
      },
      {
        id: 'ex1-q5',
        type: 'error_fix',
        question: '5. اختر الضبط الصحيح لكلمة «لوحات» في «أعدّ المصممونَ لوحات...»:',
        options: ['لوحاتُ', 'لوحاتَ', 'لوحاتٍ (تنوين كسر لأنها مفعول به جمع مؤنث سالم)', 'لوحاتان'],
        correctIndex: 2,
        explanation: '«لوحات» مفعول به جمع مؤنث سالم غير معرف بـ ال، فينصب بكسرتين (لوحاتٍ).',
      },
      {
        id: 'ex1-q6',
        type: 'mcq',
        question: '6. أي كلمة من القطعة تنتهي بهمزة متطرفة كُتبت على السطر لأن ما قبلها مد بالألف؟',
        options: ['خضراء', 'الجميع', 'إرشادية', 'زياد'],
        correctIndex: 0,
        explanation: '«خضراء» همزة متطرفة سبقتها ألف مد ساكنة، لذا كُتبت مفردة على السطر.',
      },
    ],
  },
  {
    id: 'exam-term2',
    title: 'النموذج الثاني: تقييم شامل على الفصل الدراسي الثاني',
    scopeLabel: 'المحاور 3–4 · حروف الجر · المفعول المطلق · المضاف إليه · الهمزة المتوسطة والألف اللينة',
    durationMinutes: 45,
    readingPassageTitle: 'نص القراءة التطبيقي (السوق والمشروع الصغير)',
    readingPassage:
      'دخلَ الزائرُ إلى السوقِ المصريِّ فرأى إتقانَ الصانعِينَ في تشكيلِ الفخارِ ونقشِ النحاسِ. تأملَ الزائرُ هذا الفنَّ تأمّلًا عميقًا، ثم اشترى تحفتَيْنِ لأسرتِه تشجيعًا للصناعةِ الوطنيةِ التي ترفعُ شأنَ البلادِ.',
    questions: [
      {
        id: 'ex2-q1',
        type: 'parse',
        question: '1. أعرب كلمة «الصانعِينَ» في: «رأى إتقانَ الصانعِينَ»:',
        options: [
          'مفعول به منصوب بالياء',
          'مضاف إليه مجرور وعلامة جره الياء لأنه جمع مذكر سالم',
          'فاعل مرفوع بالواو',
          'اسم مجرور بالكسرة',
        ],
        correctIndex: 1,
        explanation: '«إتقانَ» اسم نكرة وقع مفعولًا به، وجاءت «الصانعِينَ» لتوضحه (إتقان مين؟) فهي مضاف إليه مجرور بالياء.',
      },
      {
        id: 'ex2-q2',
        type: 'mcq',
        question: '2. في جملة «تأملَ الزائرُ هذا الفنَّ تأمّلًا عميقًا»، ما نوع «تأمّلًا»؟',
        options: [
          'مفعول به منصوب',
          'مفعول مطلق مؤكد للفعل',
          'مفعول مطلق مبين للنوع (لوجود صفة «عميقًا» بعده)',
          'مضاف إليه مجرور',
        ],
        correctIndex: 2,
        explanation: '«تأمّلًا» مأخوذ من لفظ الفعل «تأملَ»، وتبعته كلمة «عميقًا» التي بينت نوع التأمل.',
      },
      {
        id: 'ex2-q3',
        type: 'parse',
        question: '3. ما إعراب كلمة «تحفتَيْنِ» في «اشترى تحفتَيْنِ»؟',
        options: [
          'مثنى مرفوع بالألف',
          'مفعول به منصوب وعلامة نصبه الياء لأنه مثنى',
          'اسم مجرور بالياء',
          'جمع مذكر سالم',
        ],
        correctIndex: 1,
        explanation: 'الزائر اشترى إيه؟ تحفتينِ (وقع عليهما فعل الشراء)، وهما مثنى فيُنصبان بالياء.',
      },
      {
        id: 'ex2-q4',
        type: 'mcq',
        question: '4. استخرج من الفقرة اسمًا يحتوي على حرف يُنطق ولا يُكتب:',
        options: ['الزائرُ', 'هذا (ننطق ألفًا بعد الهاء ولا نكتبها)', 'المصريُّ', 'السوقِ'],
        correctIndex: 1,
        explanation: '«هذا» من أشهر الكلمات التي ينطق فيها مد بالألف بعد الهاء ولا يُكتب.',
      },
      {
        id: 'ex2-q5',
        type: 'error_fix',
        question: '5. أي ضبط صحيح للكلمتين في عبارة: «فوائدِ المشروعاتِ الصغيرةِ»؟',
        options: [
          'المشروعاتِ: مضاف إليه مجرور وعلامة جره الكسرة',
          'المشروعاتَ: مفعول به',
          'المشروعاتُ: مبتدأ',
          'المشروعاتين',
        ],
        correctIndex: 0,
        explanation: '«فوائد» نكرة أوضحتها «المشروعاتِ»، وجمع المؤنث السالم يُجر بالكسرة.',
      },
    ],
  },
  {
    id: 'exam-final',
    title: 'النموذج الثالث: اختبار التحدي النهائي (العام الكامل 2026–2027)',
    scopeLabel: 'جميع القواعد النحوية والإملائية + الفهم القرائي وتصويب الأخطاء',
    durationMinutes: 60,
    readingPassageTitle: 'نص القراءة النهائي: جيلٌ يقرأ ويبني',
    readingPassage:
      'إنّ احترامَ الآراءِ والعملَ الجادَّ يصنعانِ مستقبلًا مشرقًا. يحرصُ الباحثونَ على دراسةِ المشكلاتِ دراسةً دقيقةً؛ حتى يقدّموا حلولًا عمليةً تنفعُ المواطنِينَ وتُعلي قيمةَ الوطنِ.',
    questions: [
      {
        id: 'ex3-q1',
        type: 'mcq',
        question: '1. ما إعراب «الآراءِ» في «احترامَ الآراءِ»؟',
        options: [
          'مضاف إليه مجرور وعلامة جره الكسرة لأنه جمع تكسير',
          'مفعول به منصوب',
          'فاعل مرفوع',
          'خبر مرفوع',
        ],
        correctIndex: 0,
        explanation: '«احترام» اسم نكرة أوضحته كلمة «الآراءِ» (احترام إيه؟)، وجمع التكسير يُجر بالكسرة.',
      },
      {
        id: 'ex3-q2',
        type: 'parse',
        question: '2. ما علامة رفع الفاعل في «يحرصُ الباحثونَ»؟',
        options: ['الضمة', 'الألف', 'الواو لأنه جمع مذكر سالم', 'ثبوت النون'],
        correctIndex: 2,
        explanation: '«الباحثونَ» فاعل مرفوع، وهو جمع مذكر سالم، فعلامة رفعه الواو.',
      },
      {
        id: 'ex3-q3',
        type: 'mcq',
        question: '3. «على دراسةِ المشكلاتِ دراسةً دقيقةً» — ما نوع «دراسةً» الثانية؟',
        options: [
          'اسم مجرور',
          'مفعول مطلق مبين للنوع (بوجود صفة «دقيقةً»)',
          'فاعل',
          'مبتدأ',
        ],
        correctIndex: 1,
        explanation: 'من لفظ الفعل المقدر أو المصدر المرتبط بالدراسة، وصفته «دقيقةً» تبين نوعه.',
      },
      {
        id: 'ex3-q4',
        type: 'error_fix',
        question: '4. صوّب الجملة: «شاهدتُ المسافرونَ في المطارَيْنِ المزدحمانِ».',
        options: [
          'شاهدتُ المسافرينَ في المطارَيْنِ المزدحمَيْنِ',
          'شاهدتُ المسافرونَ في المطارانِ',
          'شاهدتُ المسافرينَ في المطارانِ المزدحمَيْنِ',
          'الجملة صحيحة',
        ],
        correctIndex: 0,
        explanation:
          '«المسافرين» مفعول به منصوب بالياء (جمع مذكر سالم)، و«المطارين المزدحمين» مجروران بالياء لأنهما مثنى.',
      },
    ],
  },
];
