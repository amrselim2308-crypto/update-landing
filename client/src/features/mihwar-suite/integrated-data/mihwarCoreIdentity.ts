export interface MihwarLessonStageMeta {
  step: number;
  key:
    | 'discover'
    | 'think_first'
    | 'understand'
    | 'explore'
    | 'connect'
    | 'practice'
    | 'think_beyond'
    | 'life_connection';
  titleEn: string;
  titleAr: string;
  purposeAr: string;
}

export interface MihwarUnderstandingDimension {
  id:
    | 'comprehension'
    | 'thinking_analysis'
    | 'practical_application'
    | 'independence'
    | 'curiosity'
    | 'collaboration';
  titleAr: string;
  titleEn: string;
  guidingPromptAr: string;
  positiveFeedbackTemplateAr: string;
}

export interface MihwarLesson8Stage {
  id: string;
  unitNumber: number;
  unitTitleAr: string;
  lessonTitleAr: string;
  lessonTitleEn?: string;
  moeStatusNote: string;
  isOfficialVerified: boolean;
  /** 1. Let's Discover – هيا نكتشف */
  letsDiscover: string;
  /** 2. Think First – فكر أولاً */
  thinkFirstQuestion: string;
  thinkFirstHint: string;
  /** 3. Understand – نفهم الفكرة */
  understandCore: string;
  keyTerms: { term: string; meaningAr: string }[];
  /** 4. Explore – نستكشف ونجرّب */
  exploreActivity: string;
  safetyNote?: string;
  /** 5. Connect the Ideas – نربط المعلومات */
  connectIdeas: string;
  /** 6. Practice – نطبق ما تعلمناه */
  practiceQuiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
  /** 7. Think Beyond – فكر فيما وراء الدرس */
  thinkBeyondChallenge: string;
  /** 8. MIHWAR Life Connection – المعرفة في الحياة */
  lifeConnection: string;
  understandingDimensionId: MihwarUnderstandingDimension['id'];
}

export const MIHWAR_IDENTITY = {
  brandAr: 'مِحور',
  brandEn: 'MIHWAR',
  taglineAr: 'مِحور — من المعلومة إلى الوعي',
  taglineEn: 'We Learn to Understand Life',
  coreFlowAr: 'المعرفة ← الفهم العميق ← الوعي والتطبيق في الحياة',
  coreFlowEn: 'Knowledge → Understanding → Awareness & Application',
  promiseAr:
    'تعليم يبدأ بالاكتشاف لا بالحفظ؛ نربط كل قاعدة عربية أو معادلة رياضية أو تجربة علمية بحياة الطالب اليومية وعالمه الحقيقي.',
} as const;

export const MIHWAR_LESSON_STAGES: MihwarLessonStageMeta[] = [
  {
    step: 1,
    key: 'discover',
    titleEn: "Let's Discover",
    titleAr: 'هيا نكتشف',
    purposeAr: 'مدخل قصصي أو لغز من الحياة اليومية يفتح باب الفضول قبل القاعدة.',
  },
  {
    step: 2,
    key: 'think_first',
    titleEn: 'Think First',
    titleAr: 'فكر أولاً',
    purposeAr: 'وقفة تفكير قصيرة يلاحظ فيها الطالب ويخمن ويسأل قبل رؤية الإجابة.',
  },
  {
    step: 3,
    key: 'understand',
    titleEn: 'Understand',
    titleAr: 'نفهم الفكرة',
    purposeAr: 'بناء المفهوم بوضوح ولغة قريبة من الطالب مع المصطلح العلمي الصحيح.',
  },
  {
    step: 4,
    key: 'explore',
    titleEn: 'Explore',
    titleAr: 'نستكشف ونجرّب',
    purposeAr: 'نشاط آمن أو ملاحظة عملية تجعل الطالب يختبر الفكرة بيديه.',
  },
  {
    step: 5,
    key: 'connect',
    titleEn: 'Connect the Ideas',
    titleAr: 'نربط المعلومات',
    purposeAr: 'ربط الدرس بما سبقه وبالمواد الأخرى ليرى الطالب الصورة الكاملة.',
  },
  {
    step: 6,
    key: 'practice',
    titleEn: 'Practice',
    titleAr: 'نطبق ما تعلمناه',
    purposeAr: 'تطبيق مباشر وتقييم ذاتي داعم بدون خوف أو عقاب على الخطأ.',
  },
  {
    step: 7,
    key: 'think_beyond',
    titleEn: 'Think Beyond',
    titleAr: 'فكر فيما وراء الدرس',
    purposeAr: 'تحدٍ مفتوح يدرّب العقل على طرح أسئلة أعمق واكتشاف زوايا جديدة.',
  },
  {
    step: 8,
    key: 'life_connection',
    titleEn: 'MIHWAR Life Connection',
    titleAr: 'المعرفة في الحياة',
    purposeAr: 'أين نعيش هذا الدرس في البيت والشارع والمجتمع والعالم من حولنا؟',
  },
];

export const UNDERSTANDING_DIMENSIONS: MihwarUnderstandingDimension[] = [
  {
    id: 'comprehension',
    titleAr: 'الاستيعاب والفهم العميق',
    titleEn: 'Comprehension & Deep Grasp',
    guidingPromptAr: 'هل أستطيع شرح الفكرة الأساسية بكلماتي البسيطة؟',
    positiveFeedbackTemplateAr: 'تركيزك على الفهم قبل الحفظ يبني قاعدة راسخة لا تُنسى.',
  },
  {
    id: 'thinking_analysis',
    titleAr: 'التفكير والتحليل',
    titleEn: 'Thinking & Analysis',
    guidingPromptAr: 'هل قارنت بين المعطيات وسألت «لماذا» قبل أن أختار الإجابة؟',
    positiveFeedbackTemplateAr: 'قدرتك على التوقف والتفكير قبل الحل علامة عقل منظم.',
  },
  {
    id: 'practical_application',
    titleAr: 'التطبيق العملي',
    titleEn: 'Practical Application',
    guidingPromptAr: 'كيف جرّبت هذا المفهوم في نشاط أو مسألة من الواقع؟',
    positiveFeedbackTemplateAr: 'تحويل المعلومة إلى تجربة فعلية يثبت التعلم في الذاكرة.',
  },
  {
    id: 'independence',
    titleAr: 'الاستقلالية في التعلم',
    titleEn: 'Learning Independence',
    guidingPromptAr: 'هل حاولت بنفسي أولاً وبحثت عن الدليل قبل طلب الحل الجاهز؟',
    positiveFeedbackTemplateAr: 'خطوتك في المحاولة المستقلة تبني ثقتك بنفسك كمتعلم.',
  },
  {
    id: 'curiosity',
    titleAr: 'الفضول وطرح الأسئلة',
    titleEn: 'Curiosity & Questioning',
    guidingPromptAr: 'ما السؤال الجديد الذي خطرت به لك بعد انتهاء الدرس؟',
    positiveFeedbackTemplateAr: 'السؤال الذكي هو بداية كل اكتشاف علمي أو إنساني حقيقي.',
  },
  {
    id: 'collaboration',
    titleAr: 'التعاون والمسؤولية',
    titleEn: 'Collaboration & Responsibility',
    guidingPromptAr: 'كيف استمعت لغيري أو شاركت دوري بمسؤولية مع أسرتي وزملائي؟',
    positiveFeedbackTemplateAr: 'روح الفريق واحترام الآخر تجعل المعرفة ذات قيمة في المجتمع.',
  },
];

export interface UnderstandingProfileRecord {
  profileId: string;
  learnerName: string;
  gradeLabel: string;
  updatedAt: string;
  scores: Record<MihwarUnderstandingDimension['id'], number>;
  completedLessonIds: string[];
  reflections: {
    id: string;
    lessonTitle: string;
    note: string;
    createdAt: string;
  }[];
}
