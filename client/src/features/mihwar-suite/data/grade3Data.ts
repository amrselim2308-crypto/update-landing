import type { MihwarLesson8Stage } from './mihwarCoreIdentity';

export type Grade3TrackFilter = 'all' | 'general' | 'languages';

export interface Grade3Subject {
  id: string;
  code: string;
  titleAr: string;
  titleEn: string;
  weeklyPeriodsNote: string;
  trackType: 'general_and_languages' | 'languages_only' | 'religious_track';
  trackNoteAr: string;
  overviewAr: string;
  officialStatusAr: string;
  accentColor: 'teal' | 'emerald' | 'amber' | 'sky' | 'indigo' | 'rose';
  unitsOutline: {
    unitTitleAr: string;
    topicsAr: string[];
    statusNote: string;
  }[];
  lessons: MihwarLesson8Stage[];
  linkedProductId: string;
}

export interface Grade3EnrichmentTrack {
  id: string;
  letterCode: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H';
  titleEn: string;
  titleAr: string;
  taglineAr: string;
  separationNoticeAr: string;
  ageAppropriateSkills: string[];
  handsOnMission: {
    titleAr: string;
    challengePromptAr: string;
    stepsAr: string[];
    lifeConnectionAr: string;
    safetyRuleAr: string;
  };
  miniCheck: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  linkedProductId: string;
}

export const GRADE3_HERO_IMAGE = '/images/grade3_junior_hero_1796094806902.jpg';
export const GRADE3_ENRICHMENT_IMAGE = '/images/grade3_enrichment_studio_1796094808143.jpg';

export const GRADE3_OVERVIEW = {
  productNameEn: 'MIHWAR JUNIOR – GRADE 3',
  productNameAr: 'مِحور جونيور — الصف الثالث الابتدائي',
  academicYear: '2026–2027',
  philosophyAr:
    'تجربة تعليمية دافئة ومستقلة لطفل الثامنة والتاسعة: لا حفظ بلا معنى، ولا أوامر جافة. نكتشف الكلمة والعدد والسؤال من حياة الطفل في البيت والمدرسة والحي.',
  moeComplianceNoticeAr:
    'التوافق التنظيمي 2026–2027: تشمل الخطة الرسمية للصف الثالث الابتدائي في مصر: اللغة العربية، الرياضيات، اللغة الإنجليزية (Connect 3)، التربية الدينية (الإسلامية أو المسيحية حسب المسار)، التربية البدنية والصحية، وأنشطة التوكاتسو — مع إضافة Connect Plus حصريًا لمدارس اللغات والخاصة. لا تُدرج العلوم أو الدراسات أو ICT كمواد وزارية مستقلة في ثالثة ابتدائي.',
  verificationBadgeAr:
    'مراجعة منهجية مستمرة: الهيكل العام للمواد والوحدات الأساسية مطابق للخطة الوزارية المصرية، وتُحدَّث أرقام الصفحات التفصيلية فور إتاحة نسخ PDF الوزارية لعام 2026–2027.',
};

export const GRADE3_SUBJECTS: Grade3Subject[] = [
  {
    id: 'g3-arabic',
    code: 'G3-AR',
    titleAr: 'اللغة العربية — نكتشف الكلمة والحكاية',
    titleEn: 'Arabic Language (Grade 3)',
    weeklyPeriodsNote: '4.5 فترة أسبوعيًا (منها نصف فترة للقراءة والاستماع)',
    trackType: 'general_and_languages',
    trackNoteAr: 'مقرر رسمي لجميع المدارس (عربي ولغات)',
    overviewAr:
      'محور «مجتمعي» ومحور «العالم من حولي»: بناء مهارات الاستماع والفهم القرائي والتعبير والأساليب والتراكيب بأسلوب قصصي قريب من الطفل.',
    officialStatusAr: 'هيكل المحاور الستة موثق · تفاصيل نصوص 2026–2027 قيد المطابقة النهائية',
    accentColor: 'amber',
    linkedProductId: 'prod-g3-arabic-pack',
    unitsOutline: [
      {
        unitTitleAr: 'المحور الأول: مجتمعي (أكون متميزًا · عائلتي · ما يملؤني)',
        topicsAr: [
          'قصة الاستماع والنص المعلوماتي في كل موضوع',
          'التمييز بين الفعل الماضي والمضارع والأمر من سياق الحكاية',
          'أساليب النداء والاستفهام والتعجب والتعبير الكتابي عن موقف يومي',
        ],
        statusNote: 'موثق وفق هيكل منهج الصف الثالث الابتدائي',
      },
      {
        unitTitleAr: 'المحور الثاني: العالم من حولي (الكون · الكوكب · حماية كوكبنا)',
        topicsAr: [
          'قراءة نصوص معلوماتية عن الشمس والطاقة وإعادة التدوير',
          'حروف الجر وأدوات الربط (و، ف، ثم) وبناء فقرة مترابطة',
          'تحليل المقاطع الصوتية والتمييز بين اللام الشمسية والقمرية والتنوين',
        ],
        statusNote: 'موثق وفق هيكل منهج الصف الثالث الابتدائي',
      },
    ],
    lessons: [
      {
        id: 'g3-ar-l1',
        unitNumber: 1,
        unitTitleAr: 'المحور الأول: مجتمعي',
        lessonTitleAr: 'سرُّ الفعل في الحكاية: هل حدث أم يحدث الآن أم نطلبه؟',
        lessonTitleEn: 'Verb Tense Discovery in Stories',
        moeStatusNote: 'متوافق مع الأساليب والتراكيب الرسمية للصف الثالث الابتدائي',
        isOfficialVerified: true,
        letsDiscover:
          'زار سيف حديقة الجد صباح الجمعة. قال الجد: «سقيتُ الزرعَ أمسِ، وأنا أجمعُ الطماطمَ الآن، والآن افتحْ السلةَ يا سيف!». لاحظ سيف أن الكلمة تتغير حسب الزمن!',
        thinkFirstQuestion:
          'في جملة الجد ثلاث كلمات تدل على عمل: (سقيتُ – أجمعُ – افتحْ). أي كلمة حدثت وانتهت قبل أن يتكلم؟ وأي كلمة فيها طلب لطيف؟',
        thinkFirstHint: 'اسأل نفسك: متى وقع الفعل؟ أمس أم الآن أم في اللحظة القادمة؟',
        understandCore:
          'الكلمة التي تدل على عمل مرتبط بزمن نسميها «الفعل»: الفعل الماضي يدل على عمل انتهى (مثل: زَرَعَ، شَرِبَ)، والفعل المضارع يدل على عمل يحدث الآن أو يستمر (مثل: يَزْرَعُ، نَقْرَأُ)، وفعل الأمر نطلب به تنفيذ شيء برفق ووضوح (مثل: احْفَظْ، تَعَاوَنْ).',
        keyTerms: [
          { term: 'الفعل الماضي', meaningAr: 'حدث وانتهى قبل لحظة الكلام (قرأَ – تعاونَ).' },
          { term: 'الفعل المضارع', meaningAr: 'يحدث الآن ومستمر (يقرأُ – نساعدُ).' },
          { term: 'فعل الأمر', meaningAr: 'طلب تنفيذ عمل في المستقبل القريب (افتحْ – رتبْ).' },
        ],
        exploreActivity:
          'اكتب 3 بطاقات ملونة في البيت: بطاقة زرقاء (أمس)، بطاقة خضراء (الآن)، بطاقة صفراء (اطلب بلطف). اسحب بطاقة وقل جملة من حياتك تمثل زمنها.',
        connectIdeas:
          'كما نرتب أحداث القصة إلى (بداية ← منتصف ← طلب في النهاية)، نرتب الأفعال في لغتنا حسب الزمن حتى يفهم المستمع متى وقع الحدث.',
        practiceQuiz: [
          {
            question: '«تَرسُمُ مريمُ خريطةً جميلةً الآن» — ما نوع الفعل «ترسمُ»؟',
            options: ['فعل ماضٍ انتهى', 'فعل مضارع يحدث الآن', 'فعل أمر للطلب'],
            correctIndex: 1,
            explanation: 'لأن مريم ما زالت ترسم الآن في لحظة الكلام، فالفعل «ترسمُ» فعل مضارع.',
          },
          {
            question: 'أي جملة تبدأ بفعل أمر مهذب؟',
            options: ['شَرِبَ القِطُّ الماءَ', 'يَحْمِلُ أخي الحقيبةَ', 'رَتِّبْ مكتبَك قبل النوم'],
            correctIndex: 2,
            explanation: '«رَتِّبْ» يطلب تنفيذ عمل، ولذلك هو فعل أمر.',
          },
          {
            question: '«زارَ التلاميذُ مكتبةَ المدرسةِ أمسِ» — ما الفعل الذي يدل على حدث انتهى؟',
            options: ['التلاميذُ', 'زارَ', 'مكتبةَ'],
            correctIndex: 1,
            explanation: '«زارَ» كلمة تدل على عمل وقع في الماضي وانتهى أمس.',
          },
        ],
        thinkBeyondChallenge:
          'لماذا لا نستطيع كتابة وصفة طعام واضحة إذا استخدمنا الفعل الماضي فقط بدل فعل الأمر؟',
        lifeConnection:
          'عندما تكتب قائمة مهامك اليومية تستخدم فعل الأمر (رتّب/جهّز)، وعندما تحكي لوالديك عما جرى في المدرسة تستخدم الماضي، وحين تصف ما تتعلمه الآن تستخدم المضارع.',
        understandingDimensionId: 'comprehension',
      },
      {
        id: 'g3-ar-l2',
        unitNumber: 2,
        unitTitleAr: 'المحور الأول: مجتمعي — الأساليب',
        lessonTitleAr: 'كيف نسأل بذكاء؟ أدوات الاستفهام وصناعة السؤال الدقيق',
        lessonTitleEn: 'Asking Smart Questions',
        moeStatusNote: 'متوافق مع مهارات القراءة والاستماع والأساليب اللغوية',
        isOfficialVerified: true,
        letsDiscover:
          'وقف طلاب الفصل أمام شتلة صغيرة لم تنمُ مثل بقية الشتلات. كل تلميذ سأل سؤالاً مختلفًا: «أين كانت؟»، «كم كوب ماء أخذت؟»، «لماذا أوراقها صفراء؟».',
        thinkFirstQuestion:
          'إذا أردنا معرفة المكان فقط، هل نستخدم «متى» أم «أين»؟ وإذا أردنا معرفة السبب؟',
        thinkFirstHint: 'كل أداة استفهام مثل مفتاح خاص يفتح صندوق نوع واحد من المعلومات.',
        understandCore:
          'نبدأ جملة السؤال بأداة استفهام مناسبة وننهيها بعلامة الاستفهام (؟): «مَن» للعاقل، «ما/ماذا» لغير العاقل، «متى» للزمان، «أين» للمكان، «كم» للعدد، و«لماذا» للسبب، و«هل» للإجابة بنعم أو لا.',
        keyTerms: [
          { term: 'أين ومتى', meaningAr: '«أين» للسؤال عن المكان، و«متى» للسؤال عن الزمان والوقت.' },
          { term: 'لماذا وكيف', meaningAr: '«لماذا» للسؤال عن السبب، و«كيف» للسؤال عن الحال أو الطريقة.' },
          { term: 'مَن وكم', meaningAr: '«مَن» للشخص العاقل، و«كم» للعدد أو المقدار.' },
        ],
        exploreActivity:
          'العب لعبة «المحقق اللطيف» مع والدك أو أخيك: اختر شيئًا في الغرفة واسمح للآخر بـ 4 أسئلة فقط باستخدام أدوات استفهام مختلفة ليكتشفه.',
        connectIdeas:
          'أداة الاستفهام الصحيحة توفر الوقت في العربي والعلوم والحساب؛ فاختيار «لماذا» يفتح التفكير في السبب والنتيجة.',
        practiceQuiz: [
          {
            question: '«_____ تضعون كتبَ الفصل؟» — الإجابة: «على الرفِّ الأيمن». ما الأداة المناسبة؟',
            options: ['أين', 'متى', 'كم'],
            correctIndex: 0,
            explanation: 'الإجابة تدل على مكان (على الرف)، لذا نستخدم «أين».',
          },
          {
            question: '«_____ يصحو الفلاحُ مبكرًا؟» — الإجابة: «ليسقيَ الزرعَ قبل اشتداد الشمس».',
            options: ['كم', 'لماذا', 'أين'],
            correctIndex: 1,
            explanation: 'الإجابة تذكر السبب، لذلك الأداة المناسبة هي «لماذا».',
          },
          {
            question: 'ما علامة الترقيم التي نضعها في نهاية جملة الاستفهام؟',
            options: ['النقطة (.)', 'علامة التعجب (!)', 'علامة الاستفهام (؟)'],
            correctIndex: 2,
            explanation: 'نختم كل سؤال بعلامة الاستفهام (؟).',
          },
        ],
        thinkBeyondChallenge:
          'ما الفرق بين سؤال يبدأ بـ «هل» وسؤال يبدأ بـ «لماذا» عندما نريد فهم مشكلة في الفصل؟',
        lifeConnection:
          'في الحياة اليومية، الشخص الذي يعرف كيف يختار السؤال الصحيح يصل للمعلومة الدقيقة بسرعة وبأدب.',
        understandingDimensionId: 'curiosity',
      },
      {
        id: 'g3-ar-l3',
        unitNumber: 3,
        unitTitleAr: 'المحور الأول: مجتمعي — الأساليب والتعبيرات',
        lessonTitleAr: 'النداء والتعجب والنفي: كيف يلوّن صوتك ومعناك الكلمات؟',
        lessonTitleEn: 'Vocative, Exclamation & Negation Styles',
        moeStatusNote: 'متوافق مع أساليب النداء والتعجب والنفي للصف الثالث الابتدائي',
        isOfficialVerified: true,
        letsDiscover:
          'نادت ندى أخاها في الحديقة: «يا كريمُ، انظرْ! ما أجملَ ألوانَ الفراشةِ! لا تلمسْ جناحها حتى لا تتأذى». ثلاث جمل متتالية: نداء، فدهشة، فنصيحة بالنهي!',
        thinkFirstQuestion:
          'كيف عرفتَ أن ندى تتعجب من جمال الفراشة، وأنها تنصح أخاها ألا يؤذيها؟',
        thinkFirstHint: 'راقب البداية والنهاية: «يا + اسم»، و«ما + أجمل + !»، و«لا + فعل مضارع».',
        understandCore:
          'أسلوب النداء يبدأ بأداة «يا» لجذب انتباه شخص باحترام (يا أخي). أسلوب التعجب يبدأ بـ «ما» وعلى وزن «أفعل» وينتهي بعلامة التعجب (!) ليُظهر الدهشة (ما أوسعَ البحرَ!). أما أسلوب النهي فيبدأ بـ «لا» ليطلب التوقف عن فعل ضار (لا تُسرعْ).',
        keyTerms: [
          { term: 'أسلوب النداء', meaningAr: 'يا + المنادى، مثل: يا مريمُ، حافظي على الماء.' },
          { term: 'أسلوب التعجب', meaningAr: 'ما + أفعلَ + المتعجب منه + (!)، مثل: ما أروعَ التعاونَ!' },
          { term: 'أسلوب النهي / النفي', meaningAr: 'النهي: طلب الامتناع (لا تقطفْ)، والنفي: إنكار حدوث الفعل (لم أُهمِلْ / لن أكذبَ).' },
        ],
        exploreActivity:
          'اكتب لافتة مصغرة لغرفتك أو فناء المدرسة تستخدم فيها أسلوب تعجب واحدًا («ما أنظفَ فصلَنا!») وأسلوب نداء مع نهي لطيف («يا صديقي، لا تُلقِ الورقَ على الأرض»).',
        connectIdeas:
          'علامات الترقيم (!) و(؟) و(.) تشبه إشارات المرور؛ فهي تخبر القارئ بنبرة صوتك ومشاعرك قبل أن يسمعك.',
        practiceQuiz: [
          {
            question: 'أي جملة تُمثّل أسلوب تعجب مكتمل الأركان؟',
            options: [
              'هل السماءُ صافيةٌ اليوم؟',
              'ما أعذبَ ماءَ النيلِ!',
              'يا أحمدُ، اكتبْ واجبك.',
            ],
            correctIndex: 1,
            explanation: 'تبدأ بـ «ما أعذبَ» وتنتهي بعلامة التعجب (!).',
          },
          {
            question: '«لا تهملْ سقيَ النباتاتِ في الصيف» — هذا الأسلوب يدل على:',
            options: ['النهي الناصح عن الإهمال', 'التعجب', 'الاستفهام'],
            correctIndex: 0,
            explanation: 'استخدام «لا» للطلب بترك الإهمال يُسمى أسلوب نهي.',
          },
          {
            question: 'ما الفارق بين «لم أذهبْ للملعب أمسِ» و«لن أذهبَ غدًا»؟',
            options: [
              '«لم» تنفي الماضي و«لن» تنفي المستقبل',
              'كلاهما للتعجب',
              '«لن» للماضي و«لم» للمستقبل',
            ],
            correctIndex: 0,
            explanation: '«لم» تدخل على المضارع فتقلب معناه للماضي المنفي، أما «لن» فتنفي الحدث في المستقبل.',
          },
        ],
        thinkBeyondChallenge:
          'كيف تتحول نصيحة «لا ترفعْ صوتكَ» من أمر قاسٍ إلى نصيحة مهذبة باستخدام أسلوب النداء الطيب؟',
        lifeConnection:
          'في الحديث مع الآخرين، الكلمة المبدوءة بنداء لطيف ثم طلب واضح تجعل الزملاء يقبلون النصيحة بابتسامة.',
        understandingDimensionId: 'comprehension',
      },
      {
        id: 'g3-ar-l4',
        unitNumber: 4,
        unitTitleAr: 'المحور الثاني: العالم من حولي — التعبير والربط',
        lessonTitleAr: 'حروف الجر وأدوات الربط وبناء فقرة مترابطة عن الطبيعة',
        lessonTitleEn: 'Prepositions, Connectors & Paragraph Writing',
        moeStatusNote: 'متوافق مع التعبير الكتابي وحروف الجر للصف الثالث الابتدائي',
        isOfficialVerified: true,
        letsDiscover:
          'أراد عمر كتابة فقرة عن الشمس والطاقة النظيفة، فكتب جملًا متقطعة: «الشمس تشرق. نأخذ الطاقة. تضيء البيت». ساعدته أخته ليربطها: «تشرقُ الشمسُ في الصباحِ، فـتمدُّ الأرضَ بالدفءِ، ثم نستفيدُ من نورها لتوليدِ الكهرباءِ النظيفة».',
        thinkFirstQuestion:
          'ما الكلمات والحروف الصغيرة التي ربطت الجمل ببعضها وجعلت القراءة سلسة كالماء الجاري؟',
        thinkFirstHint: 'ابحث عن حروف الجر (في، بـ، من، إلى، على) وحروف العطف (و، ف، ثم).',
        understandCore:
          'حروف الجر (مِن، إلى، عن، على، في، الباء، الكاف، اللام) تربط الأسماء وتحدد المكان والوسيلة والسبب. وحروف العطف ترتب الأحداث: «و» للمشاركة معًا، «فـ» للسرعة المباشرة، و«ثم» للترتيب بعد مهلة. بجمع هذه الأدوات تتحول الجمل المتفرقة إلى فقرة متماسكة لها فكرة رئيسية.',
        keyTerms: [
          { term: 'حروف الجر', meaningAr: 'حروف منفصلة (من، إلى، عن، على، في) ومتصلة (بـ، كـ، لـ) يجر ما بعدها.' },
          { term: 'حروف العطف (و / ف / ثم)', meaningAr: '«و» للجمع، «فـ» للترتيب السريع، «ثم» للترتيب مع التراخي.' },
          { term: 'الفكرة الرئيسية', meaningAr: 'المعنى الجامع الذي تتحدث عنه كل جمل الفقرة.' },
        ],
        exploreActivity:
          'اختر 3 صور متتابعة (مثلاً: شراء بذور ← وضعها في التربة ← ظهور أوراق خضراء بعد أسبوع)، واكتب فقرة من 3 جمل تستخدم فيها حرفَي جر وحرف العطف «ثم».',
        connectIdeas:
          'كما نربط الجمل بـ «ثم» و«فـ» في اللغة العربية، نربط خطوات القصة بالإنجليزية بـ First, Next, Finally، ونرتب خطوات الحل في الرياضيات!',
        practiceQuiz: [
          {
            question: '«زرعَ الفلاحُ القمحَ _____ حصده بعد شهورٍ طويلة» — أي حرف عطف يناسب المهلة الطويلة؟',
            options: ['فـ', 'ثم', 'على'],
            correctIndex: 1,
            explanation: 'الحصاد يأتي بعد شهور من الزراعة (ترتيب مع مهلة زمنية)، فنستخدم «ثم».',
          },
          {
            question: '«نكتبُ _____ القلمِ على الورقِ» — ما حرف الجر المتصل الصحيح؟',
            options: ['بـ (بالقلمِ)', 'من', 'في'],
            correctIndex: 0,
            explanation: 'حرف الباء المتصل يفيد الاستعانة بالأداة: «بالقلمِ».',
          },
          {
            question: '«وصلَ القطارُ إلى المحطةِ فـركبَ المسافرون فورًا» — لماذا استُخدمت «فـ»؟',
            options: [
              'لأنهم ركبوا بعد أسبوع',
              'لأن الركوب حدث بسرعة بعد توقف القطار مباشرة',
              'لأنها حرف جر',
            ],
            correctIndex: 1,
            explanation: 'الفاء تفيد الترتيب والتعقيب السريع دون مهلة طويلة.',
          },
        ],
        thinkBeyondChallenge:
          'اقرأ فقرة عن «إعادة التدوير» في كتابك وحاول حذف كل حروف العطف والجر؛ كيف يتغير الفهم والجمال؟',
        lifeConnection:
          'كتابة رسالة واضحة لمدير المدرسة أو بطاقة معايدة أو ملخص علمي تعتمد على حسن الربط بين الأفكار لا على كثرة الكلمات.',
        understandingDimensionId: 'independence',
      },
    ],
  },
  {
    id: 'g3-math',
    code: 'G3-MA',
    titleAr: 'الرياضيات — نفهم الفكرة قبل الحساب',
    titleEn: 'Mathematics (Arabic & Languages Track)',
    weeklyPeriodsNote: '3.5 فترة أسبوعيًا (عربي أو Math للغات)',
    trackType: 'general_and_languages',
    trackNoteAr: 'متاح بنسخة عربي ونسخة Math للمدارس اللغات',
    overviewAr:
      'الضرب وخواصه، قراءة الوقت، القسمة والتوزيع العادل، الأعداد الكبيرة، الكسور الأساسية، وقياس الأطوال والمحيط عبر التفكير البصري قبل حفظ الجداول.',
    officialStatusAr: 'موثق وفق فصول الرياضيات للصف الثالث الابتدائي',
    accentColor: 'sky',
    linkedProductId: 'prod-g3-math-pack',
    unitsOutline: [
      {
        unitTitleAr: 'الفصول 1 و 2 و 3: الضرب والمصفوفات والقسمة والوقت',
        topicsAr: [
          'تمثيل الضرب كصفوف وأعمدة (المصفوفة Array) قبل حفظ النواتج',
          'خاصية الإبدال والتوزيع لفك مسائل الضرب الصعبة',
          'الربط بين الضرب والقسمة كعمليتين متعاكستين وقراءة الساعة بالدقائق',
        ],
        statusNote: 'موثق وفق خطة الترم الأول الرسمية',
      },
      {
        unitTitleAr: 'الفصول 4 و 5 و 6: الأعداد الكبيرة والكسور والطول والمحيط',
        topicsAr: [
          'القيمة المكانية حتى مئات الألوف ومقارنة الأعداد',
          'فهم الكسر كجزء متساوٍ من كل ومقارنة الكسور البسيطة',
          'المتر والسنتيمتر والمليمتر ومحيط المربع والمستطيل',
        ],
        statusNote: 'موثق وفق خطة الصف الثالث الابتدائي',
      },
    ],
    lessons: [
      {
        id: 'g3-ma-l1',
        unitNumber: 1,
        unitTitleAr: 'الفصل الأول: الضرب والأنماط البصرية',
        lessonTitleAr: 'المصفوفات وخاصية التوزيع: كيف نحسب 7 × 6 بدون خوف؟',
        lessonTitleEn: 'Arrays & Distributive Property',
        moeStatusNote: 'متوافق مع الفصل الأول رياضيات الصف الثالث',
        isOfficialVerified: true,
        letsDiscover:
          'تساعد هيا والدتها في ترتيب علبة كعك فيها 6 صفوف، في كل صف 7 قطع. نسيت هيا ناتج 6 × 7، لكنها تذكرت 6 × 5 = 30!',
        thinkFirstQuestion:
          'إذا عرفنا عدد القطع في أول 5 أعمدة (6 × 5 = 30)، كم عمودًا تبقّى؟ وكيف نجمع الباقي؟',
        thinkFirstHint: 'قسّم الـ 7 أعمدة إلى (5 أعمدة + عمودين).',
        understandCore:
          'عملية الضرب تعني جمعًا متكررًا لمجموعات متساوية. وعندما يصعب عليك ضرب عدد كبير، قسّمه بذكاء إلى رقمين أسهل (خاصية التوزيع): 6 × 7 = (6 × 5) + (6 × 2) = 30 + 12 = 42. وخاصية الإبدال تعني أن 6 × 7 = 7 × 6.',
        keyTerms: [
          { term: 'المصفوفة (Array)', meaningAr: 'ترتيب الأشياء في صفوف أفقية وأعمدة رأسية متساوية.' },
          { term: 'خاصية التوزيع', meaningAr: 'تقسيم أحد العددين لمجموعتين أسهل في الحساب ثم جمع الناتجين.' },
          { term: 'خاصية الإبدال', meaningAr: 'تغيير ترتيب العددين في الضرب لا يغير الناتج (4×5 = 5×4).' },
        ],
        exploreActivity:
          'أحضر 24 زرًا أو حبة فول، ورتّبها في شكل مستطيل مرتين بطريقتين مختلفتين (مثلاً: 4 صفوف × 6 أعمدة، أو 3 صفوف × 8 أعمدة) واكتشف أن المجموع لا يتغير!',
        connectIdeas:
          'إذا عرفت أن 6 × 7 = 42، فأنت في اللحظة نفسها عرفت أن 42 ÷ 6 = 7 وأن 42 ÷ 7 = 6!',
        practiceQuiz: [
          {
            question: 'رتّب معلم 4 صفوف من الكراسي في كل صف 8 كراسٍ. ما جملة الضرب المعبّرة؟',
            options: ['4 + 8 = 12', '4 × 8 = 32', '8 − 4 = 4'],
            correctIndex: 1,
            explanation: '4 مجموعات متساوية في كل منها 8 عناصر تعني 4 × 8 = 32.',
          },
          {
            question: 'أي تقسيم صحيح لحساب 9 × 6 بخاصية التوزيع؟',
            options: ['(9 × 5) + (9 × 1)', '(9 + 5) × (9 + 1)', '(9 × 3) × (9 × 3)'],
            correctIndex: 0,
            explanation: 'نقسم 6 إلى (5 + 1)، ثم نضرب 9 في كل جزء ونجمع الناتجين: 45 + 9 = 54.',
          },
          {
            question: 'إذا كان 3 × 8 = 24، فما ناتج 8 × 3 باستخدام خاصية الإبدال؟',
            options: ['11', '24', '38'],
            correctIndex: 1,
            explanation: 'الإبدال لا يغير ناتج الضرب، فيظل الناتج 24.',
          },
        ],
        thinkBeyondChallenge:
          'كيف يمكنك تقسيم 8 × 9 إلى مسألتين من جدول 4 أو جدول 5 لتجد الناتج ذهنيًا في ثانيتين؟',
        lifeConnection:
          'تُستخدم المصفوفات في ترتيب البلاط في الغرف، وصفوف الزراعات في الحدائق، ورفوف الكتب في المكتبة.',
        understandingDimensionId: 'thinking_analysis',
      },
      {
        id: 'g3-ma-l2',
        unitNumber: 2,
        unitTitleAr: 'الفصل الثاني: قراءة الساعة والوقت المنقضي',
        lessonTitleAr: 'ساعة العقارب بالخمس دقائق: كيف تحسب وقت المذاكرة واللعب بدقة؟',
        lessonTitleEn: 'Telling Time to the Minute & Elapsed Time',
        moeStatusNote: 'متوافق مع وحدة قياس الوقت رياضيات الصف الثالث',
        isOfficialVerified: true,
        letsDiscover:
          'بدأ كريم قراءة قصته عندما كان العقرب الصغير بعد 4، والعقرب الكبير يشير إلى 3، وانتهى عندما وصل العقرب الكبير إلى 9! كم دقيقة استغرق كريم؟',
        thinkFirstQuestion: 'كم دقيقة تفصل بين كل رقم ورقم متتاليين على وجه الساعة؟',
        thinkFirstHint: 'عدّ بالقفز بمقدار 5: عند 1 خمس دقائق، عند 2 عشر دقائق، عند 3 ربع ساعة (15 دقيقة).',
        understandCore:
          'الساعة الكاملة تساوي 60 دقيقة. العقرب القصير يشير للساعات، والعقرب الطويل يقرأ الدقائق (نضرب الرقم × 5، ثم نعد الشرطات الصغيرة بين الأرقام). وعند حساب الوقت المنقضي بين بدايتين في الساعة نفسها، نطرح دقائق البداية من دقائق النهاية أو نقفز خمسات على وجه الساعة.',
        keyTerms: [
          { term: 'ربع ساعة / نصف ساعة', meaningAr: 'ربع ساعة = 15 دقيقة، ونصف ساعة = 30 دقيقة.' },
          { term: 'الوقت المنقضي', meaningAr: 'المدة الزمنية بين وقت بداية النشاط ووقت انتهائه.' },
        ],
        exploreActivity:
          'تتبع ساعة حائط في البيت لمدة ساعة: سجّل وقت بداية ترتيب غرفتك ووقت نهايته، واحسب كم دقيقة استغرق العمل.',
        connectIdeas:
          'القفز بمقدار 5 على وجه الساعة (5، 10، 15، 20...) هو نفسه جدول ضرب 5 الذي درسناه في الفصل الأول!',
        practiceQuiz: [
          {
            question: 'إذا أشار العقرب القصير نحو 7 والطويل نحو 4، فكم تكون الساعة؟',
            options: ['7:04', '7:20', '4:35'],
            correctIndex: 1,
            explanation: 'العقرب الطويل عند 4 يعني 4 × 5 = 20 دقيقة، إذن الساعة 7:20.',
          },
          {
            question: 'بدأت حصة الرسم الساعة 10:15 صباحًا وانتهت الساعة 10:50 صباحًا. ما المدة؟',
            options: ['35 دقيقة', '45 دقيقة', '25 دقيقة'],
            correctIndex: 0,
            explanation: '50 − 15 = 35 دقيقة.',
          },
          {
            question: 'كم دقيقة في «ساعة وثلث» تقريبًا؟',
            options: ['65 دقيقة', '80 دقيقة', '75 دقيقة'],
            correctIndex: 1,
            explanation: 'الساعة 60 دقيقة + ثلث ساعة (20 دقيقة) = 80 دقيقة.',
          },
        ],
        thinkBeyondChallenge:
          'إذا بدأ القطار رحلته الساعة 2:45 مساءً واستغرقت الرحلة 30 دقيقة، فمتى يصل؟ (تذكّر أن كل 60 دقيقة تكمل ساعة كاملة!).',
        lifeConnection:
          'معرفة حساب الوقت المنقضي تساعدك على تنظيم وقت المذاكرة وموعد الباص ومراقبة زمن طهي الطعام.',
        understandingDimensionId: 'practical_application',
      },
      {
        id: 'g3-ma-l3',
        unitNumber: 3,
        unitTitleAr: 'الفصل الثالث: القسمة العادلة وعلاقتها بالضرب',
        lessonTitleAr: 'عائلة الحقائق: كيف تحل أي مسألة قسمة باستخدام «الضرب المقلوب»؟',
        lessonTitleEn: 'Fair Division & Fact Families',
        moeStatusNote: 'متوافق مع وحدة القسمة ومحيط المعاني رياضيات الصف الثالث',
        isOfficialVerified: true,
        letsDiscover:
          'أحضرت المعلمة 36 قلمًا ملونًا لتوزعها بالتساوي على 4 مجموعات في الفصل. سألت: «كم قلمًا لكل مجموعة دون أن يتبقى شيء؟».',
        thinkFirstQuestion:
          'بدلاً من عدّ 36 قلمًا واحدًا تلو الآخر، ما السؤال الذي يبدأ بـ «4 × كم = 36»؟',
        thinkFirstHint: 'ابحث في جدول 4 عن العدد الذي يعطي 36.',
        understandCore:
          'القسمة تعني توزيع عدد كلي على مجموعات متساوية بالتساوي. والأرقام الثلاثة (4، 9، 36) تكوّن «عائلة حقائق واحدة»: (4×9=36، 9×4=36، 36÷4=9، 36÷9=4). معرفة جملة ضرب واحدة تمنحك أربع حقائق فورًا!',
        keyTerms: [
          { term: 'المقسوم والمقسوم عليه', meaningAr: 'في (36 ÷ 4 = 9): 36 المقسوم الكلي، 4 المقسوم عليه، 9 ناتج القسمة.' },
          { term: 'عائلة الحقائق', meaningAr: 'أربع جمل ضرب وقسمة تربط بين نفس الأعداد الثلاثة.' },
        ],
        exploreActivity:
          'اختر 20 عملة أو مكعبًا، وجرّب توزيعها بالتساوي على 2، ثم على 4، ثم على 5 أصدقاء، واكتب عائلة الحقائق لكل توزيع.',
        connectIdeas:
          'التوزيع العادل في الرياضيات يطبق نفس قيمة «العدل والمسؤولية» التي نتعلمها في التربية الدينية والتوكاتسو.',
        practiceQuiz: [
          {
            question: 'لدى خباز 45 فطيرة وضعها بالتساوي في 5 صناديق. كم فطيرة في كل صندوق؟',
            options: ['8 فطائر', '9 فطائر', '7 فطائر'],
            correctIndex: 1,
            explanation: 'لأن 5 × 9 = 45، فإن 45 ÷ 5 = 9 فطائر.',
          },
          {
            question: 'أي جملة قسمة تنتمي إلى نفس عائلة الحقائق لجملة (7 × 6 = 42)؟',
            options: ['42 ÷ 6 = 7', '42 ÷ 2 = 21', '6 ÷ 42 = 7'],
            correctIndex: 0,
            explanation: 'عائلة الحقائق تضم نفس الأعداد الثلاثة (6، 7، 42) في القسمة: 42 ÷ 6 = 7.',
          },
          {
            question: 'إذا وزعنا 27 قطعة حلوى على 3 أطفال بالتساوي، ما نصيب كل طفل؟',
            options: ['8 قطع', '9 قطع', '10 قطع'],
            correctIndex: 1,
            explanation: '27 ÷ 3 = 9 لأن 3 × 9 = 27.',
          },
        ],
        thinkBeyondChallenge:
          'ماذا لو كان معك 13 تفاحة وتريد توزيعها بالتساوي على 3 أصدقاء؟ كم يأخذ كل صديق وكم تفاحة «تتبقى»؟',
        lifeConnection:
          'القسمة هي أداة العدل في تقسيم الميزانية، وتوزيع الوقت، وتقسيم الطعام أو المهام في فريق المدرسة.',
        understandingDimensionId: 'thinking_analysis',
      },
      {
        id: 'g3-ma-l4',
        unitNumber: 5,
        unitTitleAr: 'الفصل الخامس والسادس: الكسور والطول والمحيط',
        lessonTitleAr: 'سياج الحديقة وقطعة البيتزا: الفرق بين المحيط والكسور في الواقع',
        lessonTitleEn: 'Fractions, Length & Perimeter',
        moeStatusNote: 'متوافق مع وحدتي الكسور والقياس ومحيط المضلعات للصف الثالث',
        isOfficialVerified: true,
        letsDiscover:
          'قطعت الأم فطيرة إلى 8 شرائح متساوية فأكل سيف شريحتين (2/8)، ثم خرج لقياس طول حديقة مستطيلة (طولها 5 أمتار وعرضها 3 أمتار) ليشتري سياجًا يحيط بها من كل الجهات!',
        thinkFirstQuestion:
          'لشراء السياج المحيط بالحديقة من الخارج، هل نجمع (5 + 3) فقط أم أربعة أضلاع (5 + 3 + 5 + 3)؟',
        thinkFirstHint: 'تخيل أنك تمشي حول الحديقة خطوة بخطوة لتعود لنقطة البداية.',
        understandCore:
          'الكسر يعبّر عن أجزاء متساوية من الواحد الصحيح: البسط فوق (عدد الأجزاء المأخوذة) والمقام تحت (إجمالي الأجزاء المتساوية). وكلما كبر المقام مع بقاء البسط 1 صغر الجزء (1/2 أكبر من 1/4!). أما المحيط فهو مجموع أطوال الأضلاع الخارجية للشكل الهندسي.',
        keyTerms: [
          { term: 'البسط والمقام', meaningAr: 'في الكسر 3/4: البسط 3 (المظلل)، والمقام 4 (كل الأجزاء المتساوية).' },
          { term: 'المحيط (Perimeter)', meaningAr: 'مجموع أطوال جميع أضلاع الشكل من الخارج.' },
          { term: 'المتر والسنتيمتر', meaningAr: '1 متر = 100 سنتيمتر، و1 سم = 10 مليمتر.' },
        ],
        exploreActivity:
          'قِس طول وعرض غلاف كتابك بالمسطرة بالسنتيمتر، واجمع الأضلاع الأربعة لتحصل على محيط الكتاب!',
        connectIdeas:
          'الكسر 1/2 و 1/4 نراه أيضًا في الساعة (نصف ساعة = 30 دقيقة، ربع ساعة = 15 دقيقة)!',
        practiceQuiz: [
          {
            question: 'حديقة مربعة طول ضلعها 6 أمتار. كم مترًا من السياج نحتاج لإحاطتها بالكامل؟',
            options: ['12 مترًا', '24 مترًا', '36 مترًا'],
            correctIndex: 1,
            explanation: 'المربع له 4 أضلاع متساوية: المحيط = 6 + 6 + 6 + 6 = 24 مترًا.',
          },
          {
            question: 'أيهما أكبر في حجم القطعة إذا كانت الفطيرتان بنفس الحجم تمامًا: 1/3 أم 1/6؟',
            options: ['1/3 أكبر من 1/6', '1/6 أكبر من 1/3', 'متساويان'],
            correctIndex: 0,
            explanation: 'تقسيم الفطيرة على 3 أشخاص يعطي قطعة أكبر من تقسيمها على 6 أشخاص.',
          },
          {
            question: 'حبل طوله 3 أمتار، كم يساوي بالسنتيمترات؟',
            options: ['30 سم', '300 سم', '3000 سم'],
            correctIndex: 1,
            explanation: 'بما أن المتر = 100 سم، إذن 3 أمتار = 300 سم.',
          },
        ],
        thinkBeyondChallenge:
          'قُسّمت كعكة إلى 4 أرباع وقُسّمت كعكة أخرى مساوية لها إلى 8 أثمان. كم ثُمنًا يعادل ربعًا واحدًا (1/4 = ?/8)؟',
        lifeConnection:
          'الكسور تساعدنا في تقسيم الطعام والمال والوقت بعدل، والمحيط يساعد النجار والمهندس في حساب طول البراويز والأسوار.',
        understandingDimensionId: 'practical_application',
      },
    ],
  },
  {
    id: 'g3-english',
    code: 'G3-EN',
    titleAr: 'اللغة الإنجليزية — Connect 3 (التواصل بلا رهبة)',
    titleEn: 'English Language — Connect 3',
    weeklyPeriodsNote: '2.5 فترة أسبوعيًا (أو مسار Connect Plus إضافي لمدارس اللغات)',
    trackType: 'general_and_languages',
    trackNoteAr: 'Connect 3 للجميع + مسار Connect Plus للمدارس الرسمية والخاصة للغات',
    overviewAr:
      'منهج Connect 3 عبر الوحدات الست الرسمية ليعبّر الطفل عن صحته وهواياته ومدينته ورياضته ومساعدة أسرته والعالم من حوله بدون حفظ قوائم جامدة.',
    officialStatusAr: 'الوحدات الست (Unit 1–6) مطابقة لمنهج Connect 3 المصري',
    accentColor: 'teal',
    linkedProductId: 'prod-g3-english-pack',
    unitsOutline: [
      {
        unitTitleAr: "Units 1–3: What's the matter? · Celebrating Me! · Where are you going?",
        topicsAr: [
          'Unit 1: التعبير عن الصحة والشعور (I have a cold / Are you okay?)',
          'Unit 2: الحديث عن الهوايات والأنشطة المفضلة (like + V-ing)',
          'Unit 3: الأماكن في المدينة والاتجاهات البسيطة (Where is the...?)',
        ],
        statusNote: 'موثق وفق وحدات Connect 3 الرسمية',
      },
      {
        unitTitleAr: 'Units 4–6: Sports Centre · Helping Out at Home · Around the World',
        topicsAr: [
          'Unit 4: الألعاب الرياضية والعمل الجماعي وأيام الأسبوع والوقت',
          'Unit 5: التعاون في الأعمال المنزلية وطلب المساعدة بأدب',
          'Unit 6: الطقس والحيوانات والبلدان حول العالم',
        ],
        statusNote: 'موثق وفق وحدات Connect 3 الرسمية',
      },
    ],
    lessons: [
      {
        id: 'g3-en-l1',
        unitNumber: 1,
        unitTitleAr: "Unit 1: What's the matter?",
        lessonTitleAr: 'التعبير عن المشاعر والصحة وطلب المساعدة بالإنجليزية',
        lessonTitleEn: "Asking & Caring: What's the matter?",
        moeStatusNote: 'Unit 1 — Connect 3 Grade 3',
        isOfficialVerified: true,
        letsDiscover:
          'في الفناء، جلس صديقك يضع يده على رأسه. لو أردت أن تطمئن عليه بلطف بالإنجليزية، كيف تبدأ؟ بكلمة واحدة أو سؤال بسيط وودود: "What\'s the matter?".',
        thinkFirstQuestion:
          'تخيّل أنك ترد على سؤال "How do you feel?" — ما الفرق بين "I feel happy" و "I have a headache"؟',
        thinkFirstHint: 'نستخدم feel مع المشاعر (happy, tired) ونستخدم have مع العرض الجسدي (a cold, a cough).',
        understandCore:
          'للسؤال باهتمام نقول: "What\'s the matter?" أو "Are you OK?". وللإجابة بوضوح نستخدم جملتين قصيرتين: "I feel + الصفة" (مثل: I feel tired) أو "I have a + اسم العرض" (مثل: I have a cold).',
        keyTerms: [
          { term: "What's the matter?", meaningAr: 'ما الأمر؟ / مِمَّ تشكو؟ (سؤال لطيف للاطمئنان)' },
          { term: 'I feel ...', meaningAr: 'أشعر بـ ... (happy / thirsty / tired)' },
          { term: 'I have a ...', meaningAr: 'عندي ... (cold / fever / stomachache)' },
        ],
        exploreActivity:
          'مثّل المشهد مع أحد أفراد أسرتك: شخص يمثل أنه عطشان أو متعب، والآخر يسأل "What\'s the matter?" ويقترح حلاً بسيطًا مثل "Drink some water!" أو "Take a rest!".',
        connectIdeas:
          'كما نتعلم في التوكاتسو والعربي آداب الاهتمام بالآخر، نتعلم بالإنجليزية كيف نطمئن على زميلنا بكلمات رقيقة.',
        practiceQuiz: [
          {
            question: 'صديقك يبدو متعبًا وتريد أن تسأله عمّا يضايقه بلطف، ماذا تقول؟',
            options: ["What's the matter?", 'Where is the bus?', 'How old is the tree?'],
            correctIndex: 0,
            explanation: '"What\'s the matter?" هو التعبير الدقيق والمهذب للاطمئنان على شخص يبدو منزعجًا أو مريضًا.',
          },
          {
            question: 'اختر الجملة الصحيحة لوصف الشعور بالعطش:',
            options: ['I feel thirsty.', 'I have thirsty.', 'I am a thirsty.'],
            correctIndex: 0,
            explanation: 'مع الصفات الشعورية نستخدم "I feel + adjective".',
          },
          {
            question: 'إذا قال صديقك "I have a headache"، ما النصيحة المناسبة؟',
            options: ['Take some rest and tell an adult.', 'Run fast in the sun.', 'Play loud music.'],
            correctIndex: 0,
            explanation: 'عند الصداع يحتاج الشخص للراحة وإبلاغ شخص بالغ للاطمئنان.',
          },
        ],
        thinkBeyondChallenge:
          'كيف يمكنك استخدام نبرة صوتك وتعبيرات وجهك لتجعل الإنجليزية لغة دافئة لا مجرد كلمات محفوظة؟',
        lifeConnection:
          'معرفة التعبير عن شعورك وصحتك بلغة ثانية تساعدك في السفر، في العيادة، ومع أصدقاء جدد من ثقافات مختلفة.',
        understandingDimensionId: 'collaboration',
      },
      {
        id: 'g3-en-l2',
        unitNumber: 2,
        unitTitleAr: 'Units 2–3: Hobbies & Places in Town',
        lessonTitleAr: 'التحدث عن هواياتنا المفضلة ووصف الأماكن والاتجاهات',
        lessonTitleEn: 'Likes, Hobbies & Giving Simple Directions',
        moeStatusNote: 'Units 2 & 3 — Connect 3 Grade 3',
        isOfficialVerified: true,
        letsDiscover:
          'في نهاية الأسبوع، كل طفل يحب نشاطًا مختلفًا: لينة تحب الرسم (I like drawing)، وعمر يحب القراءة في المكتبة (library). وعندما سأل ضيفٌ جديد عن طريق المكتبة، احتاجا لكلمات الاتجاه!',
        thinkFirstQuestion:
          'لماذا نقول "I like reading" بإضافة (-ing) للفعل بعد كلمة like، وليس "I like read"؟',
        thinkFirstHint: 'بعد like و love نحول الفعل إلى اسم نشاط بإضافة -ing.',
        understandCore:
          'للتعبير عن الهوايات نستخدم: "I like + V-ing" (مثل: I like drawing / playing football). وللسؤال عن مكان في المدينة نقول: "Where is the library?" ونُجيب بكلمات الاتجاه الواضحة: Go straight on (سر للأمام)، Turn right (انعطف يمينًا)، Turn left (انعطف يسارًا)، next to (بجانب).',
        keyTerms: [
          { term: 'I like + V-ing', meaningAr: 'أحب ممارسة ... (I like swimming / reading).' },
          { term: 'Go straight on / Turn left', meaningAr: 'اتجه للأمام مباشرة / انعطف يسارًا.' },
          { term: 'next to / between', meaningAr: 'بجانب / بين مكانين (The school is next to the park).' },
        ],
        exploreActivity:
          'ارسم خريطة مصغرة لثلاثة أماكن (school, park, library)، ووجّه صديقك بالكلمات الإنجليزية للوصول من المدرسة إلى المكتبة.',
        connectIdeas:
          'وصف الاتجاهات بالإنجليزية يرتبط مباشرة بدرس الخرائط والاتجاهات والرموز!',
        practiceQuiz: [
          {
            question: 'أكمل الجملة الصحيحة: "My sister likes _____ pictures of flowers."',
            options: ['draw', 'drawing', 'drew'],
            correctIndex: 1,
            explanation: 'بعد likes يأتي الفعل مضافًا إليه -ing للتعبير عن الهواية.',
          },
          {
            question: 'ماذا تعني جملة "The bakery is next to the bank"؟',
            options: [
              'المخبز بجانب البنك',
              'المخبز بعيد جدًا عن البنك',
              'البنك فوق المخبز',
            ],
            correctIndex: 0,
            explanation: '"next to" تعني بجانب أو مجاور لـ.',
          },
          {
            question: 'كيف توجه شخصًا ليمشي للأمام مباشرة في الشارع؟',
            options: ['Turn around.', 'Go straight on.', 'Look behind you.'],
            correctIndex: 1,
            explanation: '"Go straight on" هي العبارة الصحيحة للسير للأمام مباشرة.',
          },
        ],
        thinkBeyondChallenge:
          'تخيل أن صديقك يحب الرسم وأنت تحب القراءة؛ كيف تصنعان مشروعًا مشتركًا يجمع الهوايتين؟',
        lifeConnection:
          'وصف الأماكن والهوايات يجعلك مرشدًا لطيفًا لضيوف مدينتك وقادرًا على تكوين صداقات بسرعة.',
        understandingDimensionId: 'practical_application',
      },
      {
        id: 'g3-en-l3',
        unitNumber: 4,
        unitTitleAr: 'Units 4–5: Sports & Helping Out at Home',
        lessonTitleAr: 'الرياضة والتعاون المنزلي: ماذا تفعل الآن؟ (Present Continuous)',
        lessonTitleEn: 'Actions Happening Now & Helping at Home',
        moeStatusNote: 'Units 4 & 5 — Connect 3 Grade 3',
        isOfficialVerified: true,
        letsDiscover:
          'داخل المنزل يوم الجمعة: الأب يطبخ (is cooking)، والأخت ترتب الطاولة (is setting the table)، وأنت تغسل الفاكهة (I am washing the fruit)! كل ذلك يحدث الآن!',
        thinkFirstQuestion:
          'ما الفرق بين قولنا "I wash my hands every day" وقولنا "I am washing my hands now"؟',
        thinkFirstHint: 'وجود (am / is / are + V-ing) يعني أن الحدث مستمر الآن أمام أعيننا.',
        understandCore:
          'لوصف عمل يحدث في هذه اللحظة نستخدم المضارع المستمر: (I am / He-She is / We-They are + الفعل-ing). مثلاً: "She is sweeping the floor" (إنها تكنس الأرض الآن). وفي الرياضة نقول: "I can play basketball" ونتدرب على طلب المساعدة بلطف: "Can I help you?".',
        keyTerms: [
          { term: 'am / is / are + V-ing', meaningAr: 'زمن المضارع المستمر للتعبير عن حدث يقع الآن.' },
          { term: 'Set the table / Tidy up', meaningAr: 'يُعدّ المائدة / يرتب الغرفة.' },
          { term: 'Can I help you?', meaningAr: 'هل يمكنني مساعدتك؟ (مبادرة لطيفة للتعاون).' },
        ],
        exploreActivity:
          'في البيت اليوم، اختر عملاً تعاونيًا واحدًا (مثل ترتيب الأحذية أو سقي الزرع) وقل بصوت واضح بالإنجليزية: "I am helping my family now!"',
        connectIdeas:
          'المضارع المستمر (is doing) يقابل «الفعل المضارع الآن» الذي درسناه في الدرس الأول باللغة العربية!',
        practiceQuiz: [
          {
            question: 'اختر الجملة الصحيحة لوصف ما يفعله طارق في هذه اللحظة:',
            options: [
              'Tarek is playing tennis now.',
              'Tarek play tennis now.',
              'Tarek are playing tennis now.',
            ],
            correctIndex: 0,
            explanation: 'المفرد طارق (He) يأخذ is ثم الفعل + ing.',
          },
          {
            question: 'أي عبارة تُظهر المبادرة لمساعدة والدتك في المطبخ؟',
            options: ['Can I help you set the table?', 'I want to sleep.', 'Where is the TV?'],
            correctIndex: 0,
            explanation: '"Can I help you..." تعبر عن التعاون واللطف الأسري.',
          },
          {
            question: 'أكمل: "They _____ feeding the cat right now."',
            options: ['is', 'am', 'are'],
            correctIndex: 2,
            explanation: 'الضمير للجمع They يأخذ are مع الفعل + ing.',
          },
        ],
        thinkBeyondChallenge:
          'لماذا تصبح أعمال البيت أسرع وأكثر متعة عندما يشارك كل فرد بمهمة صغيرة واحدة؟',
        lifeConnection:
          'المشاركة في المنزل بالقول والفعل تبني أسرة سعيدة وتُرسّخ معنى التعاون بلغة عالمية.',
        understandingDimensionId: 'collaboration',
      },
      {
        id: 'g3-en-l4',
        unitNumber: 6,
        unitTitleAr: 'Unit 6: Around the World — Weather & Countries',
        lessonTitleAr: 'حول العالم: كيف نصف الطقس والفصول والحيوانات في القارات؟',
        lessonTitleEn: 'Weather, Seasons & Countries Around the World',
        moeStatusNote: 'Unit 6 — Connect 3 Grade 3',
        isOfficialVerified: true,
        letsDiscover:
          'تخيل مكالمة بين صديقين: سلمى في أسوان تقول: "It is sunny and warm in Egypt!"، وصديقها في مدينة شمالية يرد: "It is snowy and cold here!".',
        thinkFirstQuestion:
          'لماذا يبدأ وصف الطقس غالبًا بكلمة "It is ..." ولا نقول "I am rainy"؟',
        thinkFirstHint: 'الطقس ليس شخصًا؛ لذلك نشير للجو بكلمة It.',
        understandCore:
          'لوصف الطقس نقول: "What is the weather like?" ونجيب: "It is + الصفة" (sunny مشمس، rainy ممطر، windy عاصف، cloudy غائم، hot حار، cold بارد). كما نربط الطقس بالملابس والفصول الأربعة (spring, summer, fall/autumn, winter) وبمواطن الحيوانات كالجمل والبطريق.',
        keyTerms: [
          { term: "What's the weather like?", meaningAr: 'كيف يبدو الطقس اليوم؟' },
          { term: 'sunny / rainy / windy', meaningAr: 'مشمس / ممطر / عاصف (صفات الطقس).' },
          { term: 'spring / summer / winter', meaningAr: 'الربيع / الصيف / الشتاء.' },
        ],
        exploreActivity:
          'سجّل حالة الطقس في مدينتك اليوم باللغة الإنجليزية واختر قطعة ملابس مناسبة لها (مثل: Today it is sunny. I wear a T-shirt and a cap).',
        connectIdeas:
          'هذا الدرس يتكامل تمامًا مع مسار «مستكشف العالم G» حيث تراقب السماء والشمس 3 أيام متتالية.',
        practiceQuiz: [
          {
            question: 'ماذا ترتدي وتقول عندما ترى المطر يهطل بشدة من النافذة؟',
            options: [
              'It is rainy. I need an umbrella.',
              'It is sunny. Let us swim in the desert.',
              'It is hot. Wear a heavy coat.',
            ],
            correctIndex: 0,
            explanation: 'في الجو الممطر نقول "It is rainy" ونحتاج مظلة.',
          },
          {
            question: 'أي حيوان يعيش في البيئة الجليدية الباردة جدًا؟',
            options: ['Camel', 'Penguin', 'Fennec fox'],
            correctIndex: 1,
            explanation: 'البطريق (Penguin) متكيف للعيش في المناطق القطبية الباردة.',
          },
          {
            question: 'أكمل السؤال: "_____ is the weather like in Alexandria today?"',
            options: ['Who', 'What', 'How many'],
            correctIndex: 1,
            explanation: 'السؤال الثابت لوصف الطقس هو: "What is the weather like...?"',
          },
        ],
        thinkBeyondChallenge:
          'كيف تختلف نوعية البيوت والملابس في مصر صيفًا مقارنة بمدينة يتساقط فيها الثلج شتاءً؟',
        lifeConnection:
          'متابعة نشرة الطقس صباحًا بالإنجليزية والعربية تعلمنا التخطيط لملابسنا ورحلاتنا بأمان.',
        understandingDimensionId: 'curiosity',
      },
    ],
  },
  {
    id: 'g3-connect-plus',
    code: 'G3-CP',
    titleAr: 'Connect Plus — مسار مدارس اللغات والخاصة',
    titleEn: 'Connect Plus 3 (Languages Schools Track)',
    weeklyPeriodsNote: 'فترتان إضافيتان أسبوعيًا لمدارس اللغات والخاصة فقط',
    trackType: 'languages_only',
    trackNoteAr: 'خاص بمدارس اللغات الرسمية والخاصة ولا يُفرض على مدارس التعليم العربي العام',
    overviewAr:
      'تعميق مهارات القراءة السردية والحوار وبناء الفقرة والأزمنة (Past Simple & Sequencing) باللغة الإنجليزية لطلاب المدارس الرسمية للغات والمدارس الخاصة.',
    officialStatusAr: 'مخصص حسب القرار الوزاري لمدارس اللغات · التفاصيل قابلة للتخصيص بالمدرسة',
    accentColor: 'indigo',
    linkedProductId: 'prod-g3-english-pack',
    unitsOutline: [
      {
        unitTitleAr: 'توسيع القراءة الفاهمة وبناء الفقرة والسرد الزمني بالإنجليزية',
        topicsAr: [
          'سرد أحداث يومية باستخدام First / Next / Then / Finally',
          'الحديث عن العادات والمهن والبيئات بجمل مترابطة (4–5 جمل)',
          'استخدام الماضي البسيط (Past Simple) لسرد قصة أو رحلة مدرسية',
        ],
        statusNote: 'فترتان إضافيتان رسميتان لمدارس اللغات',
      },
    ],
    lessons: [
      {
        id: 'g3-cp-l1',
        unitNumber: 1,
        unitTitleAr: 'Sequencing & Reading Fluency',
        lessonTitleAr: 'كيف نربط القصة بـ First, Next, Then, Finally؟',
        lessonTitleEn: 'Story Sequencing Connectors',
        moeStatusNote: 'مخصص لمسار Connect Plus (مدارس اللغات والخاصة)',
        isOfficialVerified: true,
        letsDiscover:
          'إذا حكيت لصديقك عن زرع بذرة فقلت كل الخطوات بلا ترتيب، سيتوه! نحتاج إشارات مرور زمنية ترتب الحكاية.',
        thinkFirstQuestion: 'أي كلمة تأتي في بداية القصة وأي كلمة تأتي في نهايتها: Finally أم First؟',
        thinkFirstHint: 'First = أولاً، Finally = أخيرًا.',
        understandCore:
          'نستخدم أدوات الترتيب الزمني (First ← Next ← Then ← Finally) لنجعل القصة أو خطوات النشاط واضحة وممتعة للقارئ مع وضع فاصلة (,) بعد كل أداة في بداية الجملة.',
        keyTerms: [
          { term: 'First', meaningAr: 'أولاً — بداية الخطوات.' },
          { term: 'Next / Then', meaningAr: 'بعد ذلك / ثم — الخطوات الوسطى.' },
          { term: 'Finally', meaningAr: 'أخيرًا — النتيجة الختامية.' },
        ],
        exploreActivity:
          'اكتب 4 خطوات قصيرة عن كيفية تحضير حقيبتك المدرسية باستخدام الكلمات الأربع بالترتيب.',
        connectIdeas:
          'هذه الكلمات هي نفسها فكرة «الخطوات المتسلسلة» التي نراها في البرمجة البسيطة (Algorithms) وفي التجارب العلمية!',
        practiceQuiz: [
          {
            question: 'أي كلمة تناسب الخطوة الأخيرة في زراعة البذرة؟ "_____, water the soil gently and watch it grow."',
            options: ['First', 'Finally', 'Yesterday'],
            correctIndex: 1,
            explanation: 'Finally تشير إلى الخطوة الختامية في التسلسل.',
          },
          {
            question: 'أي ترتيب يوضح التسلسل المنطقي السليم؟',
            options: [
              'First → Next → Then → Finally',
              'Finally → First → Next → Then',
              'Then → Finally → First',
            ],
            correctIndex: 0,
            explanation: 'يبدأ السرد دائمًا بـ First وينتهي بـ Finally.',
          },
          {
            question: 'ماذا نضع غالبًا بعد كلمة "First" في بداية الجملة؟',
            options: ['علامة استفهام (؟)', 'فاصلة (,)', 'لا شيء أبدًا'],
            correctIndex: 1,
            explanation: 'تُكتب الفاصلة بعد أدوات الترتيب الزمني عند بدء الجملة: First, put the seeds...',
          },
        ],
        thinkBeyondChallenge:
          'ماذا يحدث في خطوات وصفة أو كود حاسوب إذا بدلنا مكان First ومكان Finally؟',
        lifeConnection:
          'ترتيب الخطوات يجعل حديثنا وكتابتنا واضحة للآخرين في المدرسة والبيت.',
        understandingDimensionId: 'independence',
      },
      {
        id: 'g3-cp-l2',
        unitNumber: 2,
        unitTitleAr: 'Habitats, Jobs & Descriptive Paragraphs',
        lessonTitleAr: 'بناء فقرة متكاملة: وصف بيئة طبيعية أو مهنة مجتمعية (4 جمل متماسكة)',
        lessonTitleEn: 'Building Cohesive Paragraphs',
        moeStatusNote: 'Connect Plus 3 — Writing Fluency',
        isOfficialVerified: true,
        letsDiscover:
          'كتب طالب جملة واحدة: "I like farmers." ثم توقف! لكن الكاتب المتقن يبني فقرة تشرح لماذا وأين وكيف يساعد المزارع مجتمعه.',
        thinkFirstQuestion:
          'ما الأسئلة الثلاثة التي لو أجبنا عليها تتحول الجملة الواحدة إلى فقرة ممتعة؟',
        thinkFirstHint: 'ماذا يعمل؟ أين يعمل؟ ولماذا عمله مهم للناس؟',
        understandCore:
          'الفقرة القوية بالإنجليزية تبدأ بجملة موضوعية واضحة (Topic Sentence) ثم جملتين للتفاصيل باستخدام الضمائر الصحيحة (He / She / They) وربط السبب بـ because، وتنتهي بجملة ختامية بسيطة.',
        keyTerms: [
          { term: 'Topic Sentence', meaningAr: 'الجملة الأولى التي تقدم فكرة الفقرة الرئيسية.' },
          { term: 'because', meaningAr: 'أداة ربط تشرح السبب (I respect farmers because they grow our food).' },
        ],
        exploreActivity:
          'اكتب فقرة من 4 جمل عن مكان تحبه في مصر أو مهنة تحترمها، واستخدم كلمة because مرة واحدة على الأقل.',
        connectIdeas:
          'تربط هذه المهارة كتابة الفقرة بالإنجليزية ببناء الفقرة في اللغة العربية والفكرة الرئيسية في مسار C.',
        practiceQuiz: [
          {
            question: 'اختر أداة الربط الصحيحة لتوضيح السبب: "We protect the Nile _____ it gives us fresh water."',
            options: ['because', 'but', 'finally'],
            correctIndex: 0,
            explanation: 'because تربط النتيجة بالسبب المنطقي.',
          },
          {
            question: 'ما وظيفة الجملة الافتتاحية (Topic Sentence) في الفقرة؟',
            options: [
              'توضيح موضوع الفقرة الرئيسي من البداية',
              'إخفاء الفكرة حتى النهاية',
              'تكرار نفس الكلمة 10 مرات',
            ],
            correctIndex: 0,
            explanation: 'الجملة الموضوعية توجه القارئ لفكرة الفقرة منذ السطر الأول.',
          },
          {
            question: 'أكمل الضمير الصحيح: "Doctors work hard. _____ help sick people get better."',
            options: ['He', 'It', 'They'],
            correctIndex: 2,
            explanation: 'الجمع Doctors يُستبدل بضمير الجمع They.',
          },
        ],
        thinkBeyondChallenge:
          'كيف تكتب جملة تجمع بين «التناقض» باستخدام كلمة but (مثل: Desert nights are cold, but days are hot)؟',
        lifeConnection:
          'القدرة على كتابة فقرة قصيرة مرتبة بالإنجليزية مهارة أساسية للمشروعات المدرسية والتعريف بوطنك للعالم.',
        understandingDimensionId: 'comprehension',
      },
      {
        id: 'g3-cp-l3',
        unitNumber: 3,
        unitTitleAr: 'Past Simple Storytelling',
        lessonTitleAr: 'حكاية رحلة أمس بالماضي البسيط: المنتظم والشاذ بدون حفظ أعمى',
        lessonTitleEn: 'Past Simple: Regular & Irregular Verbs in Stories',
        moeStatusNote: 'Connect Plus 3 — Narrative Past',
        isOfficialVerified: true,
        letsDiscover:
          'عاد طلاب الفصل من زيارة المتحف، فحكى يوسف: "We visited the museum yesterday. We saw ancient statues and had a great time!". لاحظ أن visited أخذت -ed بينما saw تغير شكلها!',
        thinkFirstQuestion:
          'ما الكلمة الزمنية في جملة يوسف التي جعلتنا نختار visited و saw بدلاً من visit و see؟',
        thinkFirstHint: 'ابحث عن كلمة أمس (yesterday) أو الأسبوع الماضي (last week).',
        understandCore:
          'للحكي عن أحداث انتهت في الماضي نستخدم زمن Past Simple مع كلمات مثل yesterday أو last week: الأفعال المنتظمة نضيف لها -ed (visited, played, helped)، وبعض الأفعال الشائعة لها شكل خاص نحفظه بالاستخدام في القصص (go→went, see→saw, have→had). وفي السؤال أو النفي نستخدم did / didn\'t مع الفعل الأصلي!',
        keyTerms: [
          { term: 'Regular Verbs (+ed)', meaningAr: 'أفعال منتظمة نضيف لها -ed في الماضي (walked, cleaned).' },
          { term: 'Irregular Verbs', meaningAr: 'أفعال يتغير شكلها في الماضي (went, saw, ate, made).' },
          { term: 'didn\'t + base verb', meaningAr: 'نفي الماضي يرجع الفعل لأصله (I didn\'t go — لا نقول didn\'t went).' },
        ],
        exploreActivity:
          'احكِ 3 جمل قصيرة عما فعلته أمس في البيت مستخدمًا فعلين منتظمين وفعلًا واحدًا من (went / saw / had).',
        connectIdeas:
          'زمن Past Simple هنا هو النظير الإنجليزي المباشر لدرس «الفعل الماضي» في اللغة العربية!',
        practiceQuiz: [
          {
            question: 'اختر الجملة الصحيحة عن رحلة الأسبوع الماضي:',
            options: [
              'We went to Alexandria last Friday.',
              'We go to Alexandria last Friday.',
              'We goed to Alexandria last Friday.',
            ],
            correctIndex: 0,
            explanation: 'الماضي من الفعل الشاذ go هو went.',
          },
          {
            question: 'أكمل النفي السليم: "Nour _____ watch TV yesterday; she read a story."',
            options: ["didn't", "don't", "isn't"],
            correctIndex: 0,
            explanation: 'ننفي الجملة الفعلية في الماضي بكلمة didn\'t متبوعة بالفعل في المصدر (watch).',
          },
          {
            question: 'ما صيغة الماضي من الفعل المنتظم help؟',
            options: ['helped', 'helping', 'helps'],
            correctIndex: 0,
            explanation: 'نضيف -ed للفعل المنتظم ليصبح helped.',
          },
        ],
        thinkBeyondChallenge:
          'لماذا نُعيد الفعل لأصله بعد did في السؤال ("Did you see the Nile?") ولا نقول "Did you saw"?',
        lifeConnection:
          'سرد ذكرياتك ورحلاتك ومواقفك اليومية بالماضي البسيط هو سر كتابة المذكرات والرسائل الممتعة.',
        understandingDimensionId: 'thinking_analysis',
      },
    ],
  },
  {
    id: 'g3-religion',
    code: 'G3-REL',
    titleAr: 'التربية الدينية والقيم الأخلاقية (حسب المسار)',
    titleEn: 'Religious Education (Track-Aware)',
    weeklyPeriodsNote: '2.5 فترة أسبوعيًا',
    trackType: 'religious_track',
    trackNoteAr: 'تُدرّس التربية الدينية الإسلامية أو المسيحية كلٌّ وفق مساره المعتمد بوضوح دون خلط',
    overviewAr:
      'بناء الوعي الإيماني والقيمي عبر فهم معنى الصدق والأمانة والرحمة واحترام الكبير والجار والمحافظة على نعم الله.',
    officialStatusAr: 'هيكل القيم العامة موثق · نصوص السور والآيات المحددة تُراجع مع الطبعة الوزارية',
    accentColor: 'emerald',
    linkedProductId: 'prod-g3-full-bundle',
    unitsOutline: [
      {
        unitTitleAr: 'المحور القيمي الأول: الأمانة والصدق وحفظ النعم',
        topicsAr: [
          'تمييز السلوك الأمين والصادق في المواقف اليومية داخل الفصل والبيت',
          'الاعتناء بالنبات والماء والبيئة كمسؤولية وأمانة من الله',
        ],
        statusNote: 'عرض قيمي مشترك مع فصل واضح بين مسار التربية الإسلامية ومسار التربية المسيحية',
      },
      {
        unitTitleAr: 'المحور القيمي الثاني: بر الوالدين واحترام الجار وآداب المعاملة',
        topicsAr: [
          'الكلمة الطيبة، الاستئذان، ومساعدة الأسرة وكبار السن',
          'الرفق بالحيوان والجار والتسامح عند الاختلاف',
        ],
        statusNote: 'موافق لقيم المجتمع المصري ومسار التربية الدينية المعتمد',
      },
    ],
    lessons: [
      {
        id: 'g3-rel-l1',
        unitNumber: 1,
        unitTitleAr: 'القيم والأمانة في الحياة اليومية',
        lessonTitleAr: 'الأمانة ليست حفظ المال فقط: أمانة الكلمة والماء والوعد',
        lessonTitleEn: 'Trustworthiness in Daily Life',
        moeStatusNote: 'متوافق مع المبادئ العامة لمنهج القيم والتربية الدينية',
        isOfficialVerified: true,
        letsDiscover:
          'استعار زميلك قلمك المفضل، وأعاده لك آخر اليوم في مكانه وهو يبتسم. وفي اليوم نفسه، أغلق عمر صنبور المياه الذي تركه أحدهم مفتوحًا في الحمام.',
        thinkFirstQuestion: 'لماذا يُعدّ إغلاق صنبور المياه المفتوح صورة من صور الأمانة أيضًا؟',
        thinkFirstHint: 'الماء نعمة ومِلْك لجميع الناس، والحفاظ عليه حفظ لحق الجميع.',
        understandCore:
          'الأمانة قيمة شاملة في التربية الدينية: هي صدق اللسان، وإعادة الأشياء لأصحابها، وحفظ الأسرار الطيبة، وإتقان العمل، وعدم إهدار الماء أو الطعام أو الممتلكات العامة.',
        keyTerms: [
          { term: 'الأمانة', meaningAr: 'أداء الحقوق وحفظ ما نُؤتَمَن عليه من أشياء وأقوال ونعم.' },
          { term: 'المسؤولية', meaningAr: 'إتقان ما نفعله حتى عندما لا يرانا أحد.' },
        ],
        exploreActivity:
          'اختَر اليوم أمانة واحدة صغيرة تطبقها في البيت (ترتيب ألعابك، إطفاء نور الغرفة الفارغة، أو إعادة شيء استعرته) واحكِ عنها في المساء.',
        connectIdeas:
          'الأمانة في الدين تتكامل مع «أنشطة التوكاتسو» في الحفاظ على الفصل والبيئة ومع «المال الذكي» في احترام حقوق الآخرين.',
        practiceQuiz: [
          {
            question: 'وجدتَ أداةً مدرسيةً مفقودةً في الفناء ولا تعرف صاحبها، ما التصرف الأمين؟',
            options: [
              'أخذها في حقيبتي فورًا',
              'تسليمها لمعلم الفصل أو مشرف الدور للبحث عن صاحبها',
              'تركها على الأرض دون اهتمام',
            ],
            correctIndex: 1,
            explanation: 'تسليمها للمشرف يحفظ حق زميلك ويساعده على استرجاع حاجته.',
          },
          {
            question: 'من صور الأمانة في الفصل أثناء غياب المعلم لحظة:',
            options: [
              'الحفاظ على هدوء الفصل وممتلكاته كأن المعلم حاضر',
              'الرسم على مقعد الزميل',
              'فتح حقيبة زميل دون إذن',
            ],
            correctIndex: 0,
            explanation: 'الأمانة مراقبة داخلية لضميرنا لا ترتبط بوجود مراقب فقط.',
          },
          {
            question: 'إذا أسرّ إليك صديقك بأمرٍ طيب وطلب ألا تنشره، فالأمانة أن:',
            options: ['تحفظ السر ولا تفشيه', 'تحكيه في الطابور', 'تكتبه على السبورة'],
            correctIndex: 0,
            explanation: 'حفظ الأسرار غير الضارة من أبرز صور الأمانة الأخلاقية.',
          },
        ],
        thinkBeyondChallenge:
          'كيف تشعر إذا كنت في مكان زميلك وضاع منك شيء ثم أعاده لك زميل أمين؟',
        lifeConnection:
          'المجتمع الذي يثق أفراده ببعضهم يعيش في طمأنينة وسلام.',
        understandingDimensionId: 'collaboration',
      },
      {
        id: 'g3-rel-l2',
        unitNumber: 2,
        unitTitleAr: 'الصدق والشجاعة الأخلاقية',
        lessonTitleAr: 'الصدق ينجّي صاحبه: كيف نعتذر بشجاعة إذا أخطأنا؟',
        lessonTitleEn: 'Honesty & Courageous Apology',
        moeStatusNote: 'متوافق مع منظومة القيم والأخلاق في التربية الدينية',
        isOfficialVerified: true,
        letsDiscover:
          'انكسر كوب زجاجي في المطبخ دون قصد. خاف سيف للحظة أن يغضب والده، ثم تنفس بهدوء وقال الحقيقة: «أنا أعتذر يا أبي، وقع مني دون قصد وسأساعدك في التنظيف من بعيد».',
        thinkFirstQuestion:
          'لماذا شعر والد سيف بالاطمئنان والفخر بصدق ابنه رغم حزنه على انكسار الكوب؟',
        thinkFirstHint: 'الزجاج يمكن تعويضه، أما الثقة في الكلام فهي أثمن بكثير.',
        understandCore:
          'الصدق هو مطابقة القول للحقيقة في الجد والمزاح، والوفاء بالوعد متى استطعنا. والإنسان الشجاع يقول الحقيقة ولا يلقي باللوم كذبًا على غيره، ويعلم أن الاعتراف بالخطأ بداية إصلاحه وأن الكذب يصنع مشكلات أكبر.',
        keyTerms: [
          { term: 'الصدق', meaningAr: 'قول الحقيقة والوفاء بالوعود والابتعاد عن الغش والخداع.' },
          { term: 'الاعتذار المسؤول', meaningAr: 'الاعتراف بالخطأ بصدق والبحث عن طريقة لإصلاح أثره.' },
        ],
        exploreActivity:
          'فكّر في موقف شعرت فيه بالتردد بين قول الحقيقة أو إخفائها؛ ماذا حدث أو ماذا ستختار في المرة القادمة لتكون شجاعًا؟',
        connectIdeas:
          'الصدق في القول يتطابق مع «النزاهة» في الاختبارات ومع تمييز «الحقيقة عن الرأي» في اللغة العربية.',
        practiceQuiz: [
          {
            question: 'نسي زميلك كتابه في البيت، ما القول الصادق والمهذب؟',
            options: [
              'أن يقول للمعلم بصراحة: نسيت الكتاب اليوم وسأستعير من زميل بجانبي',
              'أن يدعي أن أخاه الصغير مزّقه وهو لم يفعل',
              'أن يأخذ كتاب زميله دون إذن',
            ],
            correctIndex: 0,
            explanation: 'قول الحقيقة بوضوح مع اقتراح حل يحفظ احترام الطالب لنفسه.',
          },
          {
            question: 'لماذا نتحرى الدقة قبل نقل أي خبر سمعناه في الفناء؟',
            options: [
              'حتى لا ننشر إشاعة غير صادقة تضر أحدًا',
              'لنكون أسرع من ينشر الأخبار غير المؤكدة',
              'لأن الكذب غير مهم',
            ],
            correctIndex: 0,
            explanation: 'التثبت قبل نقل الكلام يحفظ الصدق ويجنب ظلم الزملاء.',
          },
          {
            question: 'أي سلوك يعبر عن الوفاء بالوعد؟',
            options: [
              'إعادة اللعبة لصديقك في الموعد الذي اتفقتما عليه',
              'تجاهل الوعد عند اللعب',
              'تقديم أعذار غير حقيقية',
            ],
            correctIndex: 0,
            explanation: 'إنجاز ما وعدت به في وقته دليل صدق وأمانة.',
          },
        ],
        thinkBeyondChallenge:
          'كيف ترد بأدب على صديق يحكي لك نكتة أو معلومة غير حقيقية لتذكّره بلطف بجمال الصدق؟',
        lifeConnection:
          'الطالب المعروف بالصدق يثق به أهله ومعلموه وأصدقاؤه دائمًا وتُصدق كلمته.',
        understandingDimensionId: 'independence',
      },
      {
        id: 'g3-rel-l3',
        unitNumber: 3,
        unitTitleAr: 'الرحمة، بر الوالدين، والجار',
        lessonTitleAr: 'آداب التعامل: احترام الوالدين والجار والرفق بالحيوان والنبات',
        lessonTitleEn: 'Kindness to Parents, Neighbors & Creation',
        moeStatusNote: 'متوافق مع قيم الأسرة والمجتمع في مساري التربية الدينية',
        isOfficialVerified: true,
        letsDiscover:
          'سمعت ليلى طرقًا خفيفًا على باب جارتها المسنة، فساعدت والدتها في حمل الأكياس لها، وفي طريق العودة وضعت طبق ماء صغيرًا لعصفورٍ عطشان في الشرفة.',
        thinkFirstQuestion: 'كيف تترك المساعدة البسيطة للجار والعطف على الطيور أثرًا جميلًا في يومك؟',
        thinkFirstHint: 'الرحمة تسعد مَن حولنا وتملأ قلوبنا بالسكينة.',
        understandCore:
          'توصي القيم الدينية ببرّ الوالدين بالكلمة الطيبة وخفض الصوت والاستماع لهما ومساعدتهما، كما توصي بالإحسان إلى الجار (عدم إزعاجه بالضوضاء، والاطمئنان عليه، وتبادل السلام)، وبالرفق بالمخلوقات فلا نؤذي حيوانًا ولا نقطع شجرة بلا حاجة.',
        keyTerms: [
          { term: 'بر الوالدين', meaningAr: 'طاعتهما في المعروف، احترامهما، والتحدث معهما بأدب ورحمة.' },
          { term: 'حق الجار', meaningAr: 'معاملته بود، حفظ هدوء المبنى، ومساعدته وقت الحاجة.' },
          { term: 'الرفق بالمخلوقات', meaningAr: 'العطف على الحيوانات والطيور ورعاية النباتات.' },
        ],
        exploreActivity:
          'قدّم اليوم خدمة صغيرة لوالديك دون أن يطلباها، أو جهّز وعاء ماء نظيفًا للطيور في مكان آمن بالشرفة بإشراف أسرتك.',
        connectIdeas:
          'الرفق بالنبات والحيوان في الدين يرتبط مباشرة بوعي الحفاظ على البيئة في العلوم والدراسات!',
        practiceQuiz: [
          {
            question: 'إذا كان جاركم مريضًا أو يذاكر في المساء، ما التصرف الصحيح؟',
            options: [
              'خفض صوت اللعب والتلفاز احترامًا لراحته',
              'اللعب بالكرة في الممر بصوت مرتفع',
              'ترك القمامة أمام بابه',
            ],
            correctIndex: 0,
            explanation: 'حفظ هدوء الجار وكف الأذى عنه من أسمى حقوق الجوار.',
          },
          {
            question: 'عندما تتحدث مع والديك وهما متعبان من العمل، كيف تكون بارًّا بهما؟',
            options: [
              'أخفض صوتي وأعرض مساعدتهما بكوب ماء أو ترتيب المكان',
              'أرفع صوتي لأطلب اللعب فورًا',
              'أتجاهل حديثهما',
            ],
            correctIndex: 0,
            explanation: 'التلطف في الكلام ومراعاة تعبهما من أجمل صور البر.',
          },
          {
            question: 'ماذا تفعل إذا رأيت طفلًا يرمي الحجارة على قطة في الشارع؟',
            options: [
              'أنصحه برفق أن نرحمها لأنها مخلوق يشعر بالألم مثلنا',
              'أشاركه في مطاردتها',
              'أضحك وأشجعه',
            ],
            correctIndex: 0,
            explanation: 'النصيحة اللطيفة تحمي المخلوقات وتنشر ثقافة الرحمة.',
          },
        ],
        thinkBeyondChallenge:
          'كيف نجعل مدينتنا وشارعنا مكانًا أجمل إذا التزم كل طفل برحمة الجار والحيوان والنبات؟',
        lifeConnection:
          'الأخلاق الرحيمة هي الجسر الحقيقي الذي يجعل البيت والمدرسة والحي أسرة واحدة متعاونة.',
        understandingDimensionId: 'collaboration',
      },
    ],
  },
  {
    id: 'g3-pe-tokkatsu',
    code: 'G3-PE-TOK',
    titleAr: 'التربية البدنية والصحية + أنشطة التوكاتسو',
    titleEn: 'Physical & Health Education + Tokkatsu Activities',
    weeklyPeriodsNote: 'فترة واحدة للبدنية والصحية + نصف فترة لأنشطة التوكاتسو أسبوعيًا',
    trackType: 'general_and_languages',
    trackNoteAr: 'أنشطة مدرجة رسميًا في الجدول المدرسي 2026–2027',
    overviewAr:
      'رعاية صحة الجسم، التوازن الحركي، وبناء شخصية الطفل عبر التوكاتسو: الريادة الدورية، مجلس الفصل، نظافة المكان، والعمل الجماعي باحترام.',
    officialStatusAr: 'موثق وفق الخطة الوزارية للفترات الدراسية 2026–2027',
    accentColor: 'rose',
    linkedProductId: 'prod-g3-full-bundle',
    unitsOutline: [
      {
        unitTitleAr: 'التوكاتسو وبناء الفصل المتعاون (مجلس الفصل والنيتشوكو)',
        topicsAr: [
          'الريادة اليومية (النيتشوكو) وتبادل الأدوار القيادية بين جميع الأطفال',
          'حل مشكلات الفصل بالحوار والاستماع ومناقشة قواعد اللعب العادل',
        ],
        statusNote: 'موثق وفق نظام الفترات الرسمي 2026–2027',
      },
      {
        unitTitleAr: 'التربية البدنية والصحية والرياضة النظيفة',
        topicsAr: [
          'عادات الجلوس السليم، حمل الحقيبة المتوازن، وشرب الماء',
          'الإحماء قبل اللعب، احترام قواعد المنافسة الشريفة، وتبريد الجسم بعد النشاط',
        ],
        statusNote: 'موثق وفق خطة التربية الصحية والبدنية للصف الثالث',
      },
    ],
    lessons: [
      {
        id: 'g3-tok-l1',
        unitNumber: 1,
        unitTitleAr: 'أنشطة التوكاتسو: مجلس الفصل',
        lessonTitleAr: 'مجلس الفصل الصغير: كيف نختلف في الرأي ونبقى أصدقاء؟',
        lessonTitleEn: 'Respectful Dialogue & Shared Responsibility',
        moeStatusNote: 'متوافق مع أنشطة التوكاتسو المعتمدة في المدارس المصرية',
        isOfficialVerified: true,
        letsDiscover:
          'في وقت النشاط، أراد فريق أن يلعب كرة قدم، وأراد فريق آخر رسم جدارية عن نهر النيل. بدأ الصوت يرتفع، فتوقف رائد اليوم وقال: «تعالوا نجلس دقيقتين ونسمع بعضنا بهدوء».',
        thinkFirstQuestion:
          'كيف يمكننا حل اختلاف الرغبات في الفصل بحيث لا يشعر أي فريق أنه مكسور أو منسيّ؟',
        thinkFirstHint: 'فكر في تقسيم الوقت، أو التصويت العادل، أو التناوب بين الأسبوعين.',
        understandCore:
          'التوكاتسو يعلمنا أن الفصل بيتنا المشترك: كل طالب له دور وفرصة للقيادة والخدمة، والاختلاف طبيعي لكن حله يكون بالاستماع للمتحدث حتى يكمل فكرته ثم اختيار حل وسط يحترم الجميع.',
        keyTerms: [
          { term: 'التوكاتسو (Tokkatsu)', meaningAr: 'أنشطة تربوية تنمي التعاون والانضباط الذاتي والشعور بالانتماء للمجموعة.' },
          { term: 'الحل العادل', meaningAr: 'اتفاق يراعي رغبات الجميع بالدور أو التصويت الهادئ.' },
        ],
        exploreActivity:
          'طبّق في البيت «دقيقة استماع»: يتحدث أحد أفراد الأسرة 60 ثانية عن يومه دون أن يقاطعه أحد، ثم يعيد المستمعون تلخيص أهم جملة قالها.',
        connectIdeas:
          'احترام الدور في اللعب هو نفسه أساس الرياضة النظيفة في التربية البدنية وأدب الحوار في اللغة العربية.',
        practiceQuiz: [
          {
            question: 'عندما يتكلم زميلك ليعرض فكرته في الفصل، ما أفضل تصرف؟',
            options: [
              'الاستماع له حتى ينهي جملته ثم رفع اليد للمشاركة',
              'مقاطعته فورًا إذا لم تعجبني الفكرة',
              'الضحك على صوته',
            ],
            correctIndex: 0,
            explanation: 'الاستماع الكامل يحفظ كرامة الزميل ويجعل الحوار مثمرًا.',
          },
          {
            question: 'إذا تساوت الأصوات بين فكرتين جميلتين في الفصل، ما الحل التعاوني؟',
            options: [
              'تنفيذ الفكرة الأولى هذا الأسبوع والثانية الأسبوع القادم بالتناوب',
              'إلغاء النشاطين والغضب',
              'تنفيذ فكرة الصديق الأقرب فقط',
            ],
            correctIndex: 0,
            explanation: 'التناوب العادل يحقق مشاركة الجميع دون إقصاء.',
          },
          {
            question: 'ما الهدف الرئيسي من انعقاد «مجلس الفصل» الصغير؟',
            options: [
              'حل مشكلاتنا اليومية وتطوير فصلنا معًا كفريق',
              'البحث عن أخطاء الزملاء لمعاقبتهم',
              'تضييع وقت الحصة',
            ],
            correctIndex: 0,
            explanation: 'مجلس الفصل يدرب الأطفال على اقتراح حلول عملية تحسّن حياتهم الجماعية.',
          },
        ],
        thinkBeyondChallenge:
          'لماذا يصبح اللعب أكثر متعة عندما يلتزم كل اللاعبين بقواعد واحدة حتى لو خسر فريقنا؟',
        lifeConnection:
          'الإنسان الذي يتدرب على الحوار والتعاون في الصف الثالث يصبح زميلًا وصديقًا وقائدًا محبوبًا طوال حياته.',
        understandingDimensionId: 'collaboration',
      },
      {
        id: 'g3-tok-l2',
        unitNumber: 2,
        unitTitleAr: 'أنشطة التوكاتسو: الريادة الدورية (النيتشوكو) ونظافة البيئة',
        lessonTitleAr: 'قائد اليوم (النيتشوكو): كيف يأخذ كل طالب فرصته في القيادة والخدمة؟',
        lessonTitleEn: 'Rotating Daily Leadership & Classroom Stewardship',
        moeStatusNote: 'متوافق مع نظام النيتشوكو والتوكاتسو بالمدارس المصرية',
        isOfficialVerified: true,
        letsDiscover:
          'في الفصل التقليدي، يظل «رئيس الفصل» نفس التلميذ طوال العام! أما في التوكاتسو، فيتولى طفلان القيادة كل يوم بالتناوب: يرحبان بالزملاء صباحًا، ينظمان الطابور، ويختمان اليوم بكلمة تشجيع!',
        thinkFirstQuestion:
          'كيف تتغير ثقة الطفل الخجول بنفسه عندما يحين دوره ليكون «رائد اليوم» لمدة يوم واحد؟',
        thinkFirstHint: 'القيادة هنا خدمة وتنظيم للزملاء وليس إصدار أوامر فوقية.',
        understandCore:
          'الريادة الدورية (النيتشوكو) تعلم كل طالب أن القيادة مسؤولية لخدمة المجموعة وتنظيمها، وأن التعاون في ترك الفصل نظيفًا آخر اليوم يوفر جهدًا على الجميع ويعزز احترام عمال المدرسة.',
        keyTerms: [
          { term: 'الريادة الدورية (النيتشوكو)', meaningAr: 'تبادل مهام تنظيم الفصل والصباح والختام بين جميع التلاميذ بالدور.' },
          { term: 'تأمل نهاية اليوم', meaningAr: 'دقيقة في ختام اليوم يشكر فيها الرائد زملاءه على إنجاز إيجابي.' },
        ],
        exploreActivity:
          'اقترح في البيت دور «منظم اليوم» بالتناوب بين الإخوة أو مع الأسرة: يتولى أحدكم مساءً التأكد من إطفاء الأنوار غير المستخدمة ووضع الأحذية في مكانها.',
        connectIdeas:
          'تبادل الأدوار هنا يرسّخ مبدأ «العدل والمساواة» الذي تعلمناه في الدين والمهارات.',
        practiceQuiz: [
          {
            question: 'ماذا يفعل «رائد اليوم» الناجح في التوكاتسو؟',
            options: [
              'يشجع زملاءه، ينظم الدور بلطف، ويشاركهم ترتيب الفصل',
              'يصرخ في وجه الزملاء دون عمل',
              'يرفض التخلي عن الدور لزميله في اليوم التالي',
            ],
            correctIndex: 0,
            explanation: 'القيادة في التوكاتسو تعني الخدمة والقدوة والتشجيع بالدور.',
          },
          {
            question: 'لماذا نهتم بترتيب مقاعدنا وجمع الأوراق قبل الخروج من الفصل؟',
            options: [
              'لأن الفصل مسؤوليتنا المشتركة ونحترم جهد عمال المدرسة',
              'لأن التلاميذ الكسالى لا يرتبون',
              'حتى لا نلعب في الفناء',
            ],
            correctIndex: 0,
            explanation: 'النظافة والنظام التزام حضاري ومسؤولية مشتركة.',
          },
          {
            question: 'من يستحق أن يكون رائد اليوم في التوكاتسو؟',
            options: [
              'جميع تلاميذ الفصل بالتناوب العادل واحدًا بعد الآخر',
              'الأقوى بدنيًا فقط',
              'الأطول قامة فقط',
            ],
            correctIndex: 0,
            explanation: 'لكل طالب الحق في التدرب على القيادة والتعاون.',
          },
        ],
        thinkBeyondChallenge:
          'اكتب 3 جمل تشجيعية لطيفة يمكن أن تقولها لزملائك في «وقفة ختام اليوم» لو كنت رائد اليوم غدًا.',
        lifeConnection:
          'من يجرب القيادة بالخدمة والتعاون في طفولته يقدّر عمل الفريق حين يكبر في أي وظيفة أو أسرة.',
        understandingDimensionId: 'independence',
      },
      {
        id: 'g3-tok-l3',
        unitNumber: 3,
        unitTitleAr: 'التربية البدنية والصحية والروح الرياضية',
        lessonTitleAr: 'الجسم النشيط والعقل السليم: الإحماء، الجلوس المتوازن، والروح الرياضية',
        lessonTitleEn: 'Healthy Posture, Warm-up & Fair Play',
        moeStatusNote: 'متوافق مع منهج التربية البدنية والصحية للصف الثالث الابتدائي',
        isOfficialVerified: true,
        letsDiscover:
          'قبل مباراة الجري في فناء المدرسة، وقف زين ليركض بأقصى سرعة فورًا بدون إحماء، بينما قام يوسف وزملاؤه بـ 3 دقائق من شدّ العضلات والمشي الخفيف وشرب رشفة ماء!',
        thinkFirstQuestion:
          'لماذا يحتاج الجسم لـ 3 دقائق إحماء لطيف قبل الجري السريع؟ ولماذا نرتدي الحقيبة على الكتفين معًا؟',
        thinkFirstHint: 'العضلات الباردة قد تتألم إذا فاجأناها بحركة عنيفة، والكتف الواحد يميل بالظهر.',
        understandCore:
          'صحة أجسامنا أمانة: تبدأ بجلوس مستقيم على المقعد، وحمل الحقيبة المدرسية على الكتفين بالتساوي، وشرب الماء بانتظام. وقبل الرياضة نقوم بإحماء بسيط لتجهيز القلب والعضلات، وبعدها بتهدئة لطيفة، مع تحية الفريق المنافس بروح رياضية سواء فزنا أم خسرنا.',
        keyTerms: [
          { term: 'الإحماء (Warm-up)', meaningAr: 'تمارين خفيفة قبل الرياضة لتهيئة العضلات والمفاصل وتجنب الإصابات.' },
          { term: 'القوام السليم', meaningAr: 'حمل الحقيبة على الكتفين معًا والجلوس بظهر مستند ومستقيم.' },
          { term: 'الروح الرياضية', meaningAr: 'اللعب بنزاهة واحترام الحكم ومصافحة المنافس بعد نهاية المباراة.' },
        ],
        exploreActivity:
          'جرّب أمام مرآة الغرفة وضع حقيبتك على كتفيك وضبط الأحزمة لتستقر على منتصف الظهر دون ميلان، ثم قم بـ 5 حركات إطالة لطيفة للذراعين.',
        safetyNote: 'التمارين تكون في مكان آمن خالٍ من العوائق الحادة، وبإشراف المعلم أو الأسرة.',
        connectIdeas:
          'الرياضة النظيفة تضيف حيوية للبدن وتدعم التركيز الذهني في الرياضيات والقراءة!',
        practiceQuiz: [
          {
            question: 'ما الطريقة الصحية لحمل الحقيبة المدرسية الثقيلة يوميًا؟',
            options: [
              'حملها على الكتفين معًا مع توزيع الكتب بانتظام وتخفيف غير الضروري',
              'حملها على كتف واحد دائمًا',
              'جرّها بعنف باليد الواحدة',
            ],
            correctIndex: 0,
            explanation: 'توزيع الوزن على الكتفين يحمي العمود الفقري للطفل أثناء النمو.',
          },
          {
            question: 'انتهت مباراة كرة القدم بخسارة فريقنا بفارق هدف واحد، ما التصرف الرياضي الراقي؟',
            options: [
              'تهنئة الفريق الفائز وشكر فريقنا على المجهود الرائع والتعلم للقادم',
              'الخصام ورفض مصافحة المنافس',
              'إلقاء اللوم على الحكم والغضب',
            ],
            correctIndex: 0,
            explanation: 'المكسب الحقيقي هو الصحة والأخلاق وتحسين المهارة.',
          },
          {
            question: 'لماذا نهتم بتمارين الإحماء البسيطة قبل الجري والقفز؟',
            options: [
              'لتهيئة العضلات والمفاصل وتقليل خطر الشد العضلي',
              'لإنهاء طاقة الجسم قبل البدء',
              'لأنها تبطئ الجري',
            ],
            correctIndex: 0,
            explanation: 'الإحماء يرفع حرارة العضلات تدريجيًا ويهيئ الجسم بأمان.',
          },
        ],
        thinkBeyondChallenge:
          'كيف تخطط لأسبوعك بحيث يجمع بين المذاكرة الهادئة والحركة البدنية وشرب الماء والنوم الكافي؟',
        lifeConnection:
          'عادات القوام السليم والرياضة اليومية في سن التاسعة تحمي صحتك لعشرات السنين القادمة.',
        understandingDimensionId: 'practical_application',
      },
    ],
  },
];

export const GRADE3_ENRICHMENT_TRACKS: Grade3EnrichmentTrack[] = [
  {
    id: 'g3-enr-a',
    letterCode: 'A',
    titleEn: 'MIHWAR Young Scientists',
    titleAr: 'علماء مِحور الصغار',
    taglineAr: 'مختبر ملاحظة آمن بأدوات البيت — نسأل «ماذا لو؟» ونجرّب بأمان',
    separationNoticeAr: 'مسار إثرائي مستقل من مِحور (منفصل عن المواد الوزارية للصف الثالث)',
    ageAppropriateSkills: ['الملاحظة الدقيقة', 'التوقع قبل التجربة', 'تسجيل النتيجة بالرسم والكلمات'],
    handsOnMission: {
      titleAr: 'مهمة: لماذا تطفو البيضة في كوب وتغوص في آخر؟',
      challengePromptAr: 'لديك كوبان بهما ماء. سنذيب 3 ملاعق ملح طعام في أحد الكوبين فقط. ماذا تتوقع للبيضة؟',
      stepsAr: [
        'ضع كوبين شفافين بهما ماء عادي من الصنبور.',
        'أذب 3 ملاعق ملح في الكوب الثاني حتى يصفو.',
        'ضع بيضة سليمة برفق في الكوب الأول ثم انقلها للثاني بملعقة.',
        'سجل ملاحظتك: هل ساعد الملح الماء على حمل البيضة؟',
      ],
      lifeConnectionAr: 'الماء المالح أكثر كثافة؛ ولهذا يطفو الإنسان في البحر أسهل من النهر!',
      safetyRuleAr: 'التجربة بماء المطبخ والملح فقط بإشراف أحد الوالدين، ونغسل اليدين بعدها.',
    },
    miniCheck: {
      question: 'أول خطوة يفعلها العالم الصغير قبل التجربة هي:',
      options: ['التوقع والملاحظة', 'الاستعجال دون سؤال', 'ترك الأدوات مبعثرة'],
      correctIndex: 0,
      explanation: 'التوقع يدرّب العقل على التفكير قبل رؤية النتيجة.',
    },
    linkedProductId: 'prod-g3-enrichment-bundle',
  },
  {
    id: 'g3-enr-b',
    letterCode: 'B',
    titleEn: 'MIHWAR Junior Coding',
    titleAr: 'برمجة مِحور للصغار',
    taglineAr: 'تفكير منطقي وخوارزميات بدون شاشات معقدة',
    separationNoticeAr: 'مسار إثرائي مستقل من مِحور (منفصل عن المواد الوزارية للصف الثالث)',
    ageAppropriateSkills: ['ترتيب الخطوات (Algorithm)', 'التكرار (Loop)', 'اكتشاف الخطأ (Debug)'],
    handsOnMission: {
      titleAr: 'مهمة: وجّه الروبوت الصغير بالأسهم للوصول للكنز',
      challengePromptAr: 'اكتب 4 أوامر مرتبة ليمشي أخوك في الغرفة من الباب إلى المكتب دون أن يصطدم بكرسي.',
      stepsAr: [
        'اختَر نقطة بداية ونقطة هدف واضحة.',
        'اكتب أوامر واضحة: (تقدم خطوتين ← اتجه يمينًا ← تقدم 3 خطوات).',
        'جرّب تنفيذها حرفيًا: إذا أخطأ الروبوت صحح الخطوة (Debugging).',
      ],
      lifeConnectionAr: 'الحاسوب لا يخمن؛ هو ينفذ التعليمات التي نرتبها بدقة خطوة بخطوة.',
      safetyRuleAr: 'اختر مسارًا خاليًا من أي عوائق حادة أثناء اللعب.',
    },
    miniCheck: {
      question: 'إذا نسينا خطوة «افتح الحقيبة» قبل «أخرج الكتاب»، ماذا نسمي تصحيح الترتيب؟',
      options: ['Debugging — اكتشاف وإصلاح الخطأ', 'مشكلة لا تُحل', 'إغلاق الحاسوب'],
      correctIndex: 0,
      explanation: 'مراجعة الخطوات وإصلاح الخطأ في الترتيب يسمى في البرمجة Debugging.',
    },
    linkedProductId: 'prod-g3-enrichment-bundle',
  },
  {
    id: 'g3-enr-c',
    letterCode: 'C',
    titleEn: 'MIHWAR Reading Adventure',
    titleAr: 'مغامرة القراءة والفهم',
    taglineAr: 'نقرأ لنفهم المعنى الخفي لا لنُسابق في السرعة',
    separationNoticeAr: 'مسار إثرائي مستقل من مِحور (منفصل عن المواد الوزارية للصف الثالث)',
    ageAppropriateSkills: ['استخراج الفكرة الرئيسية', 'التمييز بين الحقيقة والرأي', 'تلخيص القصة في 3 جمل'],
    handsOnMission: {
      titleAr: 'مهمة: المحقق القرائي — حقيقة أم رأي؟',
      challengePromptAr: 'اقرأ الجملتين: (1) للقاهرة نهرٌ عظيم هو النيل. (2) المانجو ألذ فاكهة في العالم. أي جملة يمكن إثباتها للجميع وأيها ذوق شخصي؟',
      stepsAr: [
        'ضع خطًا تحت الجملة التي يمكن التحقق منها في الخريطة أو الواقع (حقيقة).',
        'ضع نجمة عند الجملة التي تعبر عن شعور أو تفضيل شخصي (رأي).',
        'اكتب حقيقة واحدة ورأيًا واحدًا عن مدرستك أو حيّك.',
      ],
      lifeConnectionAr: 'التمييز بين الحقيقة والرأي يحمينا من تصديق أي خبر قبل التحقق.',
      safetyRuleAr: 'احترم رأي غيرك حتى لو اختلف تفضيله عنك.',
    },
    miniCheck: {
      question: 'أي العبارات التالية تُعد «حقيقة» يمكن التأكد منها؟',
      options: ['الأسبوع يتكون من 7 أيام', 'اللون الأزرق أجمل من الأخضر', 'الشتاء أفضل الفصول'],
      correctIndex: 0,
      explanation: 'عدد أيام الأسبوع حقيقة ثابتة، أما الجمال والأفضلية فآراء شخصية.',
    },
    linkedProductId: 'prod-g3-enrichment-bundle',
  },
  {
    id: 'g3-enr-d',
    letterCode: 'D',
    titleEn: 'MIHWAR Creative Studio',
    titleAr: 'استوديو مِحور للإبداع',
    taglineAr: 'رسم وتفكير بصري وطيّ ورق وتأليف قصص مصورة',
    separationNoticeAr: 'مسار إثرائي مستقل من مِحور (منفصل عن المواد الوزارية للصف الثالث)',
    ageAppropriateSkills: ['التعبير البصري', 'تصميم قصة من 4 مربعات', 'تحويل الفكرة لرسم واضح'],
    handsOnMission: {
      titleAr: 'مهمة: قصة «قطرة الماء المسافرة» في 4 مشاهد',
      challengePromptAr: 'ارسم 4 مربعات مرقمة تحكي رحلة قطرة ماء من السحابة إلى زهرة في الشرفة.',
      stepsAr: [
        'المربع 1: السحابة والمطر.',
        'المربع 2: النهر والترعة النظيفة.',
        'المربع 3: يد الطفل تسقي الزهرة بكوب.',
        'المربع 4: الزهرة تتفتح وتتبسم للشمس.',
      ],
      lifeConnectionAr: 'الصورة المرسومة بعناية توصل رسالة قوية أحيانًا قبل الكلمات.',
      safetyRuleAr: 'استخدم مقص الورق الدائري الآمن فقط أو اطوِ الورق باليد.',
    },
    miniCheck: {
      question: 'ما أهم شيء عند رسم قصة مصورة من 4 مشاهد؟',
      options: ['تسلسل الأحداث بوضوح من بداية لنهاية', 'كثرة الألوان العشوائية بلا فكرة', 'الانتهاء بسرعة دون تخطيط'],
      correctIndex: 0,
      explanation: 'التسلسل يجعل القصة مفهومة وممتعة لمن يشاهدها.',
    },
    linkedProductId: 'prod-g3-enrichment-bundle',
  },
  {
    id: 'g3-enr-e',
    letterCode: 'E',
    titleEn: 'MIHWAR Life Skills',
    titleAr: 'مهارات الحياة والاستقلال',
    taglineAr: 'ترتيب اليوم، السلامة اليومية، والاعتماد على النفس بهدوء',
    separationNoticeAr: 'مسار إثرائي مستقل من مِحور (منفصل عن المواد الوزارية للصف الثالث)',
    ageAppropriateSkills: ['تجهيز الحقيبة المدرسية ليلاً', 'قواعد السلامة والأمان', 'طلب المساعدة بوضوح'],
    handsOnMission: {
      titleAr: 'مهمة: خطة الـ 5 دقائق قبل النوم',
      challengePromptAr: 'رتّب حقيبتك وملابسك قبل النوم بـ 5 دقائق، واكتشف كيف يصبح صباحك أهدأ!',
      stepsAr: [
        'راجع جدول الحصص للغد.',
        'أعد الأقلام والكراسات والزجاجة في مكانها.',
        'ضع الحقيبة عند الباب.',
      ],
      lifeConnectionAr: 'التنظيم المسبق يقلل التوتر الصباحي ويعطي الطفل شعورًا بالقوة والقدرة.',
      safetyRuleAr: 'تعرّف على رقم الطوارئ وأرقام والديك واحفظها في مكان آمن بالبيت.',
    },
    miniCheck: {
      question: 'تجهيز الحقيبة المدرسية في المساء يساعدنا على:',
      options: ['صباح هادئ وعدم نسيان الأدوات', 'التأخر عن المدرسة', 'ضياع الكراسات'],
      correctIndex: 0,
      explanation: 'التجهيز المسائي عادة منظمة توفر الوقت وتقلل القلق في الصباح.',
    },
    linkedProductId: 'prod-g3-enrichment-bundle',
  },
  {
    id: 'g3-enr-f',
    letterCode: 'F',
    titleEn: 'MIHWAR Money Smart',
    titleAr: 'الذكاء المالي للصغار',
    taglineAr: 'الفرق بين الحاجة والرغبة + حصالة الإنفاق والادخار والمشاركة',
    separationNoticeAr: 'مسار إثرائي مستقل من مِحور (منفصل عن المواد الوزارية للصف الثالث)',
    ageAppropriateSkills: ['التمييز بين الحاجة والرغبة', 'صبر الادخار لهدف', 'روح المشاركة والعطاء'],
    handsOnMission: {
      titleAr: 'مهمة: قاعدة البرطمانات الثلاثة (أنفق · أدّخر · أشارك)',
      challengePromptAr: 'إذا حصلت على 30 جنيهًا مصروفًا أسبوعيًا، كيف توزّعها بين شيء تحتاجه الآن وهدف تحلم به ومساعدة لطيفة؟',
      stepsAr: [
        'ميّز أولاً: هل ما أريد شراءه «حاجة أساسية» أم «رغبة مؤقتة»؟',
        'ضع جزءًا للإنفاق الحكيم، وجزءًا في صندوق الادخار، وجزءًا للمشاركة الطيبة.',
        'احسب كم أسبوعًا تحتاج لتصل لهدفك الصغير (مثل شراء كتاب أو لعبة مفيدة).',
      ],
      lifeConnectionAr: 'الوعي المالي المبكر يحول المال من إنفاق سريع إلى قرار ذكي وهادئ.',
      safetyRuleAr: 'احفظ نقودك داخل المنزل بمشاركة والديك.',
    },
    miniCheck: {
      question: 'أي الاختيارات يُعد «حاجة أساسية» وليس مجرد «رغبة»؟',
      options: ['ماء شرب وكراسة للمدرسة', 'ملصق زينة عاشر وأنت لديك تسعة', 'حلوى إضافية كل ساعة'],
      correctIndex: 0,
      explanation: 'الماء وأدوات التعلم الأساسية احتياجات حقيقية.',
    },
    linkedProductId: 'prod-g3-enrichment-bundle',
  },
  {
    id: 'g3-enr-g',
    letterCode: 'G',
    titleEn: 'MIHWAR World Explorer',
    titleAr: 'مستكشف العالم',
    taglineAr: 'النيل ومصر والطبيعة وتنوع الثقافات حول كوكبنا',
    separationNoticeAr: 'مسار إثرائي مستقل من مِحور (منفصل عن المواد الوزارية للصف الثالث)',
    ageAppropriateSkills: ['الوعي الجغرافي المبسط', 'احترام الطبيعة والمياه', 'فهم تنوع البيئات'],
    handsOnMission: {
      titleAr: 'مهمة: خريطة مناخ بيتك وبلدك',
      challengePromptAr: 'راقب الطقس 3 أيام: حرارة الصباح، واتجاه الشمس عند الظهر، وماذا يرتدي الناس.',
      stepsAr: [
        'سجّل حالة السماء (صافية / غائمة / رياح).',
        'لاحظ كيف تتأثر النباتات والطيور بحرارة اليوم.',
        'ارسم رمزًا بسيطًا لكل يوم.',
      ],
      lifeConnectionAr: 'الإنسان حول العالم يكيّف بيته وطعامه وملابسه بذكاء ليناسب مناخ مكانه.',
      safetyRuleAr: 'تجنب النظر المباشر للشمس وحافظ على شرب الماء في الأيام الحارة.',
    },
    miniCheck: {
      question: 'لماذا تبني بعض البلدان الثلجية أسقف بيوتها مائلة؟',
      options: ['لينزلق الثلج ولا يتراكم فوق السقف', 'لمجرد الزينة فقط', 'لتخزين الرمل'],
      correctIndex: 0,
      explanation: 'التصميم الذكي للبيت يراعي مناخ المكان وطبيعته.',
    },
    linkedProductId: 'prod-g3-enrichment-bundle',
  },
  {
    id: 'g3-enr-h',
    letterCode: 'H',
    titleEn: 'MIHWAR Character & Teamwork Academy',
    titleAr: 'أكاديمية الشخصية والعمل الجماعي',
    taglineAr: 'روح التوكاتسو في القيادة الدورية والاحترام وإصلاح الخطأ بشجاعة',
    separationNoticeAr: 'مسار إثرائي مستقل مستلهم من التوكاتسو (منفصل عن المواد الوزارية)',
    ageAppropriateSkills: ['الاعتذار الصادق وإصلاح الخطأ', 'توزيع الأدوار بعدل', 'تشجيع الزميل الخجول'],
    handsOnMission: {
      titleAr: 'مهمة: كلمة طيبة + قاعدة «نجرب تاني بهدوء»',
      challengePromptAr: 'عندما يخطئ زميلك أثناء القراءة بصوت مرتفع، ما الكلمة التي تشجعه بدل الضحك عليه؟',
      stepsAr: [
        'تذكّر أن كل إنسان يتعلم بالمحاولة.',
        'قل له: «محاولة جميلة، جربها مرة تانية وبنسمعك».',
        'احرص على ألا يتولى شخص واحد العمل كله في الفريق.',
      ],
      lifeConnectionAr: 'الشخصية القوية لا تسخر من أحد، بل تبني فريقًا يشعر فيه الجميع بالأمان.',
      safetyRuleAr: 'التشجيع والإصغاء قواعد ذهبية في كل فريق ناجح.',
    },
    miniCheck: {
      question: 'في مشروع جماعي من 3 أطفال، ما الأفضل؟',
      options: [
        'توزيع المهام حسب مهارة كل طفل والتعاون معًا',
        'أن يقوم طفل واحد بكل شيء والباقون يشاهدون',
        'التوقف عن العمل عند أول خلاف',
      ],
      correctIndex: 0,
      explanation: 'العمل الجماعي الناجح يوزع الأدوار ويجمع جهود الجميع.',
    },
    linkedProductId: 'prod-g3-enrichment-bundle',
  },
];
