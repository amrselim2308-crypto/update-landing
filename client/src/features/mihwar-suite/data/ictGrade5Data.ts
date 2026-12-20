export type IctTermId = 'term1' | 'term2';

export type IctSimType = 'folders' | 'network' | 'phishing' | 'binary' | 'html';

export interface IctQuizQuestion {
  id: string;
  axisId: string;
  questionType: 'troubleshooting' | 'logic_order' | 'safety' | 'mcq';
  levelLabel: string;
  question: string;
  options: string[];
  correctIndex: number;
  practicalReason: string;
  safetyTip: string;
}

export interface IctAxisLesson {
  id: string;
  axisCode: string;
  term: IctTermId;
  termLabel: string;
  explorerIcon: string;
  explorerRole: string;
  title: string;
  englishTitle: string;
  simType: IctSimType;
  lessonsIncluded: string[];
  stageAMission: string;
  stageBDiscoverTool: {
    toolName: string;
    englishTerm: string;
    whatItDoes: string;
    keyComponents: { name: string; functionDesc: string }[];
  };
  stageCWatchUnderstand: string[];
  stageDTryItYourself: {
    labPrompt: string;
    expectedResult: string;
  };
  stageEProblemSolving: {
    problemTitle: string;
    symptom: string;
    diagnosisSteps: string[];
  };
  stageFThinkLogically: {
    taskName: string;
    orderedSteps: string[];
  };
  stageGDigitalSafety: string;
  questions: IctQuizQuestion[];
}

export interface PhishingDrillCase {
  id: string;
  senderDisplay: string;
  sampleUrl: string;
  messageHeadline: string;
  isSuspicious: boolean;
  redFlags: string[];
  safeAction: string;
}

export interface IctMockExam {
  id: string;
  title: string;
  termLabel: string;
  durationMinutes: number;
  questionIds: string[];
}

export interface IctCoverageRow {
  term: string;
  axisCode: string;
  officialAxisTitle: string;
  explorerPersona: string;
  coreLessons: string;
  interactiveSimIncluded: string;
  practiceCount: number;
  reviewStatus: string;
}

export interface IctDownloadItem {
  id: string;
  title: string;
  fileName: string;
  format: 'PDF' | 'PPTX' | 'XLSX';
  url: string;
  localArchivePath: string;
  description: string;
  targetAudience: string;
}

export const ICT_G5_IMAGES = {
  cover: '/images/ict_g5_cover_1796093128476.jpg',
  peripherals: '/images/ict_g5_peripherals_1796093129037.jpg',
};

export const ICT_AXES: IctAxisLesson[] = [
  {
    id: 'ict-ax1',
    axisCode: 'المحور الأول',
    term: 'term1',
    termLabel: 'الفصل الدراسي الأول',
    explorerIcon: 'د. فريد هيبرت (Fred Hiebert)',
    explorerRole: 'عالم آثار ومستكشف مقيم في ناشيونال جيوجرافيك',
    title: 'دور تكنولوجيا المعلومات والاتصالات في حياتنا (الملحقات والشبكات والملفات)',
    englishTitle: 'ICT Tools, Peripherals, Networks & File Management',
    simType: 'network',
    lessonsIncluded: [
      'المستكشف النشط: فريد هيبرت (Word / Excel / PowerPoint)',
      'الأدوات الملحقة بالكمبيوتر ووحدات القياس (Bit, Byte, KB, MB, GB, TB)',
      'الشبكات (LAN, WAN, Wi-Fi, Ethernet, Internet vs Intranet)',
      'أدوات التواصل الرقمي وحل مشكلات الاتصال بالإنترنت',
      'إدارة الملفات والمجلدات (Folders) ومشاركة المعلومات الرقمية',
    ],
    stageAMission:
      'تخيل أن معلمك طلب إرسال ملف عرض مشروع الفصل بسرعة من خلال شبكة المدرسة، لكن الإنترنت انقطع فجأة ولم تجد الملف وسط 200 ملف مبعثر على سطح المكتب!',
    stageBDiscoverTool: {
      toolName: 'ملحقات الكمبيوتر والشبكات وإدارة المجلدات',
      englishTerm: 'Peripherals, LAN/WAN Networks & File Explorer',
      whatItDoes:
        'تنقل الملحقات البيانات (كالكابل Ethernet وUSB والذاكرة الفلاش)، وتربط الشبكات الأجهزة معاً محلياً (LAN) أو عالمياً (WAN)، وتنظم المجلدات الملفات في شجرة واضحة.',
      keyComponents: [
        { name: 'Ethernet Cable & Port', functionDesc: 'كابل ومنفذ يربط الكمبيوتر بالراوتر لاتصال سلكي أسرع وأكثر استقراراً من Wi-Fi.' },
        { name: 'Flash Memory & External HDD', functionDesc: 'وحدات تخزين لنقل الملفات والنسخ الاحتياطي السريع.' },
        { name: 'HDMI Cable', functionDesc: 'كابل ينقل الصوت والصورة عالية الدقة للشاشات وأجهزة العرض.' },
        { name: 'Router (الموجه)', functionDesc: 'جهاز يربط شبكة المنزل/المدرسة بالإنترنت لتوصيل الأجهزة سلكياً أو لاسلكياً.' },
      ],
    },
    stageCWatchUnderstand: [
      'وحدة قياس البيانات: 1 Byte = 8 Bits (حرف واحد مثل A)، و1 KB = 1024 Byte، ثم MB ثم GB ثم TB.',
      'الإنترنت (Internet) شبكة عامة مفتوحة للعالم كله، أما الإنترانت (Intranet) فشبكة مغلقة داخل مؤسسة أو مدرسة فقط.',
      'تنظيم مجلد رئيسي باسم المادة ثم مجلدات فرعية بالداخل يمنع ضياع الواجبات.',
    ],
    stageDTryItYourself: {
      labPrompt: 'جرّب في معمل المحاكاة: افحص شبكة LAN والراوتر، وجرّب تنظيم ملفات مدرسة في شجرة مجلدات نظيفة.',
      expectedResult: 'تكتشف أن سلك Ethernet يحل مشكلة بطء Wi-Fi وأن تنظيم المجلدات يوفر وقت البحث.',
    },
    stageEProblemSolving: {
      problemTitle: 'مشكلة: صفحة الويب لا تفتح والإنترنت بطيء جداً',
      symptom: 'ظهور علامة تعجب على أيقونة Wi-Fi أو توقف تحميل البحث.',
      diagnosisSteps: [
        '1. تأكد أن كابل Ethernet موصل بإحكام أو أن زر Wi-Fi مفعّل.',
        '2. تواصل مع الراوتر وتأكد من توصيل الكهرباء وأعد تشغيله (Restart) مدة 10 ثوانٍ.',
        '3. جرّب تطبيقاً أو موقعاً آخر للتأكد هل العطل من جهازك أم من موقع محدد فقط.',
        '4. إذا استمرت المشكلة، اتصل بولي الأمر أو مسؤول الدعم أو مزود الخدمة.',
      ],
    },
    stageFThinkLogically: {
      taskName: 'خطوات إنشاء مجلد منظم لمشروع العلوم والصور',
      orderedSteps: [
        '1. انقر بزر الفأرة الأيمن (Right-Click) في مكان فارغ على القرص أو سطح المكتب.',
        '2. اختر «جديد» (New) ثم «مجلد» (Folder).',
        '3. سمِّ المجلد الرئيسي اسماً واضحاً مثل: Grade5_Science_Project.',
        '4. افتح المجلد الرئيسي وأنشئ بداخله مجلدين فرعيين: Images وReports.',
        '5. انقل كل ملف إلى المجلد الفرعي المناسب له.',
      ],
    },
    stageGDigitalSafety:
      'لا تفتح ملفات مجهولة المصدر قبل فحصها، واحتفظ بنسخة احتياطية (Backup) من مشاريعك المدرسية المهمة على ذاكرة فلاش أو سحابة موثوقة بإشراف ولي الأمر.',
    questions: [
      {
        id: 'ict-q-1-1',
        axisId: 'ict-ax1',
        questionType: 'mcq',
        levelLabel: 'وحدات القياس',
        question: 'كم بت (Bit) يتكون منها البايت الواحد (1 Byte) اللازم لتمثيل حرف واحد؟',
        options: ['4 bits', '8 bits', '100 bits', '1024 bits'],
        correctIndex: 1,
        practicalReason: 'البايت يساوي 8 بتات، ويمثل حرفاً واحداً أو رمزاً، بينما الكيلوبايت يساوي 1024 بايت.',
        safetyTip: 'مراجعة سعة التخزين المتاحة تحمي جهازك من البطء والامتلاء المفاجئ.',
      },
      {
        id: 'ict-q-1-2',
        axisId: 'ict-ax1',
        questionType: 'troubleshooting',
        levelLabel: 'حل المشكلات',
        question: 'إذا كان نقل ملف فيديو كبير لاسلكياً بطيئاً جداً، ما الكابل الذي يوفر اتصالاً أسرع وأكثر استقراراً بالراوتر؟',
        options: ['HDMI', 'Ethernet Cable', 'سماعة الرأس', 'كابل الطابعة'],
        correctIndex: 1,
        practicalReason: 'كابل Ethernet يربط الكمبيوتر بالراوتر مباشرة لاتصال شبكي سلكي أسرع وأكثر ثباتاً من Wi-Fi.',
        safetyTip: 'استخدم الشبكات الموثوقة في البيت والمدرسة فقط.',
      },
      {
        id: 'ict-q-1-3',
        axisId: 'ict-ax1',
        questionType: 'logic_order',
        levelLabel: 'التفكير المنطقي',
        question: 'ما اسم الشبكة المغلقة الخاصة بمدرسة أو شركة ولا يدخلها إلا العاملون والطلاب المسجلون بها؟',
        options: ['الإنترنت (Internet)', 'الإنترانت (Intranet)', 'البلوتوث', 'محرك البحث العام'],
        correctIndex: 1,
        practicalReason: 'الإنترانت شبكة داخلية خاصة مغلقة، بينما الإنترنت شبكة عالمية مفتوحة.',
        safetyTip: 'البيانات داخل شبكات المدرسة محمية ولا يجب مشاركتها على الإنترنت العام.',
      },
      {
        id: 'ict-q-1-4',
        axisId: 'ict-ax1',
        questionType: 'mcq',
        levelLabel: 'ترتيب السعات',
        question: 'أيّ الترتيبات التالية يوضح وحدات قياس البيانات من الأصغر إلى الأكبر؟',
        options: [
          'GB ← MB ← KB ← Byte ← Bit',
          'Bit ← Byte ← KB ← MB ← GB ← TB',
          'Byte ← Bit ← TB ← KB',
          'MB ← GB ← KB ← Byte',
        ],
        correctIndex: 1,
        practicalReason: 'أصغر وحدة هي البت (Bit)، تليها Byte ثم الكيلوبايت (KB) فالميجابايت (MB) فالجيجابايت (GB) فالتيرابايت (TB).',
        safetyTip: 'معرفة حجم الملفات يساعدك على التأكد من المساحة قبل تنزيل أي مرفق.',
      },
      {
        id: 'ict-q-1-5',
        axisId: 'ict-ax1',
        questionType: 'troubleshooting',
        levelLabel: 'تشخيص الأعطال',
        question: 'انقطع الإنترنت فجأة في المنزل، ما الخطوة الأولى المنطقية للفحص قبل الاتصال بالدعم؟',
        options: [
          'حذف نظام التشغيل بالكامل',
          'التحقق من توصيل كابل الكهرباء للراوتر وكابل Ethernet وإعادة تشغيله 10 ثوانٍ',
          'شراء شاشة جديدة فوراً',
          'تغيير كلمة مرور البريد فقط',
        ],
        correctIndex: 1,
        practicalReason: 'فحص التوصيلات وإعادة تشغيل الراوتر يحلان النسبة الأكبر من أعطال الاتصال المنزلية.',
        safetyTip: 'استعن بولي الأمر عند فصل أو توصيل كابلات الكهرباء بالراوتر.',
      },
    ],
  },
  {
    id: 'ict-ax2',
    axisCode: 'المحور الثاني',
    term: 'term1',
    termLabel: 'الفصل الدراسي الأول',
    explorerIcon: 'جيف كيربي (Jeff Kerby)',
    explorerRole: 'مصور وعالم بيئة استكشافي',
    title: 'احتياطات السلامة الرقمية والأمن السيبراني وحماية البيانات',
    englishTitle: 'Digital Security, Passwords, Phishing & Copyright',
    simType: 'phishing',
    lessonsIncluded: [
      'المستكشف النشط: جيف كيربي وتأمين الصور والبيانات في الرحلات',
      'حماية أنفسنا ومعلوماتنا الرقمية (PII) والنسخ الاحتياطي',
      'أمان كلمات المرور والمصادقة متعددة العوامل (MFA)',
      'التعرف على المواقع الاحتيالية (Phishing & Scareware)',
      'حقوق الملكية الفكرية (Copyright & Creative Commons) وتوثيق المصادر',
    ],
    stageAMission:
      'وصلتك رسالة تقول: "مبروك ربحت تابلت مجاناً! أدخل كلمة مرور حسابك واسم مدرستك وعنوانك فوراً!" — كيف تكشف الخدعة في ثوانٍ قبل أن تضغط أي رابط؟',
    stageBDiscoverTool: {
      toolName: 'رادار كشف التصيد وقوة كلمة المرور النموذجية',
      englishTerm: 'Phishing Detector & Strong Passwords + MFA',
      whatItDoes:
        'يحمي هويتك الرقمية ومعلومات التعريف الشخصية (PII: الاسم الكامل، العنوان، الهاتف، كلمة السر) من الاختراق والسرقة الاحتيالية.',
      keyComponents: [
        { name: 'Strong Password Rule', functionDesc: 'كلمة مرور تخيلية طويلة (8+ أحرف) تجمع حروفاً كبيرة وصغيرة وأرقاماً ورموزاً وتختلف لكل حساب.' },
        { name: 'MFA (Multi-Factor Auth)', functionDesc: 'طبقة أمان ثانية تطلب رمزاً مؤقتاً للهاتف أو موافقة بجانب كلمة المرور.' },
        { name: 'Copyright & Public Domain', functionDesc: 'احترام ملكية المؤلف والمصور بعدم نسب عمله لنفسك واستخدام المصادر المرخصة.' },
      ],
    },
    stageCWatchUnderstand: [
      'العلامات الحمراء للمواقع الاحتيالية (Phishing): وعود بجوائز خيالية، استعجال وخوف ("سيُحذف حسابك خلال ساعة")، وأخطاء إملائية غريبة في العنوان أو الرابط.',
      'برامج التخويف (Scareware): نافذة كاذبة تزعم أن جهازك أصيب بفيروس وتطلب الضغط لتحميل برنامج ضار.',
      'الأعمال التي يمر على وفاة مؤلفها 50 عاماً (وفق القانون) تدخل الملكية العامة (Public Domain)، أو تُستخدم برخصة المشاع الإبداعي (Creative Commons) مع ذكر المصدر.',
    ],
    stageDTryItYourself: {
      labPrompt: 'ادخل إلى معمل الأمان الرقمي (Phishing Inspector) وافحص نماذج الرسائل التدريبية الوهمية لتحديد العلامات الحمراء.',
      expectedResult: 'تكتشف أن الفحص الهادئ للرابط والنص يكشف الاحتيال قبل الضغط.',
    },
    stageEProblemSolving: {
      problemTitle: 'مشكلة: فتح موقع غير موثوق بالخطأ أو الشك في اختراق كلمة مرور',
      symptom: 'ظهور نافذة منبثقة مريبة تطلب بيانات الدخول أو تحديثاً غريباً.',
      diagnosisSteps: [
        '1. لا تضغط على أي زر داخل النافذة المريبة وأغلق علامة التبويب فوراً.',
        '2. أخبر ولي أمرك أو معلمك فوراً دون خوف أو إخفاء.',
        '3. غيّر كلمة المرور من الموقع الرسمي الأصلي بمشاركة ولي الأمر وفعل MFA.',
        '4. شغّل برنامج مكافحة الفيروسات المعتمد على الجهاز.',
      ],
    },
    stageFThinkLogically: {
      taskName: 'خطوات كتابة بحث آمن وموثَّق من مصادر موثوقة',
      orderedSteps: [
        '1. حدد كلمات بحثية دقيقة في محرك موثوق مثل بنك المعرفة المصري (EKB).',
        '2. افحص تاريخ المقال واسم المؤلف والمؤسسة العلمية (.edu أو .gov).',
        '3. أعد صياغة المعلومة بأسلوبك الخاص بدلاً من النسخ الحرفي.',
        '4. اكتب اسم المؤلف والرابط في قائمة المصادر (Citation).',
      ],
    },
    stageGDigitalSafety:
      'تحذير صارم ومهم: لا تكتب كلمة مرورك الحقيقية أو عنوان منزلك أو رقم هاتفك في أي تطبيق أو اختبار أو محادثة أبداً! استخدم نماذج تدريبية خيالية فقط وتحت إشراف ولي الأمر.',
    questions: [
      {
        id: 'ict-q-2-1',
        axisId: 'ict-ax2',
        questionType: 'safety',
        levelLabel: 'الأمان السيبراني',
        question: 'أي من العلامات التالية تكشف غالباً أن الرسالة الإلكترونية محاولة تصيد احتيالي (Phishing)؟',
        options: [
          'رسالة من معلمك على منصة المدرسة الرسمية بشأن الواجب',
          'وعد بجائزة ضخمة مع أخطاء إملائية وطلب عاجل لبياناتك الشخصية',
          'دخولك لموقع بنك المعرفة المصري ekb.eg',
          'ملف PDF نزّلته من موقع وزارة التربية والتعليم',
        ],
        correctIndex: 1,
        practicalReason: 'الرسائل الاحتيالية تعتمد على الإغراء أو التخويف المستعجل والأخطاء الإملائية وروابط مزيفة.',
        safetyTip: 'استشر والديك دائماً عند الشك في أي رابط ولا تشارك PII.',
      },
      {
        id: 'ict-q-2-2',
        axisId: 'ict-ax2',
        questionType: 'safety',
        levelLabel: 'الملكية الفكرية',
        question: 'ما الذي يجب فعله عند استخدام صورة التقطها مصور آخر داخل بحثك المدرسي؟',
        options: [
          'مسح اسم المصور وكتابة اسمك',
          'التأكد من سماح الرخصة وذكر اسم المصور والمصدر في توثيق البحث',
          'نشرها للبيع عبر الإنترنت',
          'إخفاء رابط الموقع',
        ],
        correctIndex: 1,
        practicalReason: 'حقوق الملكية الفكرية تمنح صاحب العمل حقه في النسب وتمنع السرقة الأدبية.',
        safetyTip: 'الأمانة الرقمية تبدأ بذكر مصدر الصور والمعلومات.',
      },
      {
        id: 'ict-q-2-3',
        axisId: 'ict-ax2',
        questionType: 'safety',
        levelLabel: 'كلمات المرور وMFA',
        question: 'ما المقصود بالمصادقة متعددة العوامل (MFA) التي نفعّلها لحماية الحسابات المهمة؟',
        options: [
          'استخدام كلمة 1234 لكل المواقع',
          'إضافة طبقة تحقق ثانية (مثل رمز مؤقت على هاتف ولي الأمر) بجانب كلمة المرور',
          'كتابة كلمة المرور على ورقة فوق المكتب',
          'مشاركة الحساب مع جميع الأصدقاء',
        ],
        correctIndex: 1,
        practicalReason: 'حتى لو تسربت كلمة المرور، تمنع المصادقة متعددة العوامل الدخول دون الرمز الثاني.',
        safetyTip: 'فعّل المصادقة الثنائية في الحسابات المدرسية المهمة بمشاركة ولي الأمر.',
      },
      {
        id: 'ict-q-2-4',
        axisId: 'ict-ax2',
        questionType: 'mcq',
        levelLabel: 'معلومات التعريف PII',
        question: 'أي مما يلي يُعد من معلومات التعريف الشخصية (PII) التي يُحظر نشرها للغرباء؟',
        options: [
          'لونك المفضل',
          'اسمك الكامل وعنوان منزلك ورقم هاتفك وكلمة مرورك',
          'اسم كوكب المريخ',
          'مساحة المربع في الرياضيات',
        ],
        correctIndex: 1,
        practicalReason: 'الاسم الكامل والعنوان ورقم الهاتف وكلمات المرور بيانات حساسة تحدد هويتك بدقة ويجب حمايتها.',
        safetyTip: 'استخدم أسماء مستعارة تعليمية في المختبرات ولا تشارك PII أبداً.',
      },
      {
        id: 'ict-q-2-5',
        axisId: 'ict-ax2',
        questionType: 'troubleshooting',
        levelLabel: 'برامج التخويف Scareware',
        question: 'ظهرت نافذة منبثقة فجائية تصرخ: «جهازك به 25 فيروساً! حمّل هذا البرنامج الآن!» — ماذا تفعل؟',
        options: [
          'أضغط فوراً على تنزيل الملف لحماية الجهاز',
          'أغلق علامة التبويب دون ضغط أي رابط وأخبر ولي الأمر لفحص الجهاز ببرنامج الحماية الرسمي',
          'أدخل كلمة مرور البريد الإلكتروني',
          'أرسل الرابط لأصدقائي',
        ],
        correctIndex: 1,
        practicalReason: 'هذه حيلة Scareware لإجبارك على تحميل ملفات ضارة على جهازك.',
        safetyTip: 'المواقع الموثوقة وبرامج الحماية الحقيقية لا تصرخ بنوافذ إعلانية مخيفة في المتصفح.',
      },
    ],
  },
  {
    id: 'ict-ax3',
    axisCode: 'المحور الثالث',
    term: 'term2',
    termLabel: 'الفصل الدراسي الثاني',
    explorerIcon: 'د. بيجي كيد (Peggy Kid)',
    explorerRole: 'عالمة نبات وباحثة تفاعلات علمية',
    title: 'المواطنة الرقمية والتواصل الإيجابي والبحث المسؤول',
    englishTitle: 'Digital Citizenship, EKB & Digital Communication',
    simType: 'folders',
    lessonsIncluded: [
      'المستكشف النشط: بيجي كيد والبحث التعاوني عبر الإنترنت',
      'المواطنة الرقمية والمسؤولية الاجتماعية',
      'التواصل عبر الإنترنت (متزامن Synchronous vs غير متزامن Asynchronous)',
      'مواقع المعلومات الموثوقة وبنك المعرفة المصري (EKB)',
      'الفرق بين المواقع التجارية (.com) وغير التجارية (.org / .edu / .gov)',
    ],
    stageAMission:
      'صديقك أرسل رسالة سلبية محبطة لأحد الزملاء في مجموعة الفصل، كما يعتمد على تعليقات غير معروفة المصدر في بحثه عن نهر النيل بدلاً من بنك المعرفة المصري!',
    stageBDiscoverTool: {
      toolName: 'منظومة بنك المعرفة المصري وأدوات التواصل المتوازن',
      englishTerm: 'Egyptian Knowledge Bank (EKB) & Netiquette',
      whatItDoes:
        'تمنحك مصادر علمية مراجعة وموثوقة مجاناً، وتساعدك على اختيار وسيلة التواصل المناسبة (فورية أو مؤجلة) بأسلوب محترم وإيجابي.',
      keyComponents: [
        { name: 'Synchronous Communication', functionDesc: 'تواصل متزامن يحدث في نفس اللحظة: مكالمة فيديو، محادثة حية (Live Chat).' },
        { name: 'Asynchronous Communication', functionDesc: 'تواصل غير متزامن لا يشترط الرد الفوري: البريد الإلكتروني (Email)، رسائل مسجلة.' },
        { name: 'Commercial vs Non-Commercial', functionDesc: 'التجارية تهدف لبيع منتج ونشر تقييمات تسويقية، بينما غير التجارية تقدم معرفة وخدمات تعليمية.' },
      ],
    },
    stageCWatchUnderstand: [
      'المواطن الرقمي الصالح يحترم آراء الآخرين، لا ينشر شائعات، ويتجنب الكلمات القاسية، ويحمي خصوصيته وخصوصية زملائه.',
      'بنك المعرفة المصري (EKB) يضم محتوى مراجعاً من متخصصين ويوفر موسوعات وكتباً ومصادر فيديو موثوقة مجاناً لكل المصريين.',
      'لا تعتمد أبداً في تقييم منتج أو معلومة طبية/علمية على تعليق واحد مجهول؛ قارن بين أكثر من مصدر موثوق.',
    ],
    stageDTryItYourself: {
      labPrompt: 'في معمل التنظيم والتصنيف: صنّف ملفات مصادر البحث بين الموثوقة والمشبوهة ونظمها في مجلدات البحث العلمي.',
      expectedResult: 'تجمع مكتبة رقمية نظيفة من مصادر رسمية وموثقة.',
    },
    stageEProblemSolving: {
      problemTitle: 'مشكلة: تعارض المعلومات بين موقعين على الإنترنت أثناء إعداد البحث',
      symptom: 'موقع تجاري يعطي رقماً مختلفاً تماماً عن كتاب المدرسة وبنك المعرفة المصري.',
      diagnosisSteps: [
        '1. قارن نطاق الموقع (هل هو .gov/.edu أم موقع إعلاني عشوائي؟).',
        '2. تحقق من تاريخ تحديث الصفحة واسم المؤلف.',
        '3. ارجع للمرجع الموثوق مثل بنك المعرفة المصري EKB أو الكتاب الرسمي.',
        '4. استبعد الصفحات التي تحوي نوافذ إعلانية مبالغ فيها دون أدلة.',
      ],
    },
    stageFThinkLogically: {
      taskName: 'اختيار أداة التواصل الرقمي الأنسب حسب الموقف',
      orderedSteps: [
        '1. هل الموضوع عاجل ويتطلب مناقشة مباشرة الآن؟ ← اختر تواصل متزامن (مكالمة فيديو).',
        '2. هل الموضوع تقرير طويل أو واجب لا يحتاج رداً في الثانية نفسها؟ ← اختر تواصل غير متزامن (Email).',
        '3. ابدأ دائماً بالتحية المهذبة ووضّح فكرتك باختصار واحترام.',
        '4. راجع الرسالة من أي خطأ قبل الضغط على إرسال (Send).',
      ],
    },
    stageGDigitalSafety:
      'لا تنشر صور أصدقائك أو معلميك أو أسرتك على الإنترنت أبداً دون استئذانهم الصريح أولاً، وتذكر أن كل ما تنشره يترك بصمة رقمية.',
    questions: [
      {
        id: 'ict-q-3-1',
        axisId: 'ict-ax3',
        questionType: 'mcq',
        levelLabel: 'أنواع التواصل',
        question: 'أي من الآتي يمثل مثالاً على التواصل «غير المتزامن» (Asynchronous)؟',
        options: [
          'مكالمة فيديو جماعية مباشرة',
          'إرسال رسالة بريد إلكتروني (Email) لمعلمك لتسليم مشروع',
          'غرفة دردشة حية فورية',
          'مكالمة صوتية مباشرة',
        ],
        correctIndex: 1,
        practicalReason: 'البريد الإلكتروني لا يشترط وجود الطرفين متصلين في اللحظة نفسها للرد.',
        safetyTip: 'خاطب معلميك بأدب ووضوح عنوان الرسالة في البريد الإلكتروني.',
      },
      {
        id: 'ict-q-3-2',
        axisId: 'ict-ax3',
        questionType: 'safety',
        levelLabel: 'المصادر الموثوقة',
        question: 'ما الهدف الرئيسي من المواقع التجارية مثل أمازون أو المتاجر مقارنة بمواقع .edu و EKB؟',
        options: [
          'بيع المنتجات والخدمات',
          'تقديم الأبحاث الأكاديمية مجاناً فقط',
          'منع استخدام الإنترنت',
          'تخزين صور المدرسة',
        ],
        correctIndex: 0,
        practicalReason: 'المواقع التجارية تهدف للربح والبيع، لذا قد تكون تقييماتها متحيزة تسويقياً، بينما EKB و .edu مصادر معرفية.',
        safetyTip: 'لا تشترِ أي شيء عبر الإنترنت إلا بموافقة وإشراف ولي الأمر.',
      },
      {
        id: 'ict-q-3-3',
        axisId: 'ict-ax3',
        questionType: 'mcq',
        levelLabel: 'التواصل المتزامن',
        question: 'متى يُفضّل اختيار «التواصل المتزامن» (مثل مكالمة فيديو) بدلاً من البريد الإلكتروني؟',
        options: [
          'عندما يكون الأمر عاجلاً ويتطلب مناقشة حية ورداً فورياً بين الطرفين',
          'عند إرسال ملف واجب للمراجعة بعد يومين',
          'عندما يكون الطرف الآخر نائماً',
          'عند حفظ نسخة احتياطية على الفلاشة',
        ],
        correctIndex: 0,
        practicalReason: 'التواصل المتزامن مناسب للنقاشات المباشرة والحالات العاجلة التي تحتاج تفاعلاً لحظياً.',
        safetyTip: 'استأذن قبل بدء مكالمات الفيديو والتزم بآداب الحديث الرقمي.',
      },
      {
        id: 'ict-q-3-4',
        axisId: 'ict-ax3',
        questionType: 'logic_order',
        levelLabel: 'البحث العلمي',
        question: 'ما المصدر المصري المجاني الأكثر موثوقية لجمع معلومات مراجعة لبحث الصف الخامس؟',
        options: [
          'تعليق عشوائي على صفحة إعلانات',
          'بنك المعرفة المصري (EKB) والمواقع التعليمية الرسمية',
          'موقع ألعاب غير معروف',
          'رسالة مجهولة المصدر',
        ],
        correctIndex: 1,
        practicalReason: 'بنك المعرفة المصري EKB يضم موسوعات ودروساً مراجعة علمياً من مؤسسات متخصصة.',
        safetyTip: 'تحقق دائماً من وجود نطاق موثوق مثل .eg أو .edu أو .gov.',
      },
      {
        id: 'ict-q-3-5',
        axisId: 'ict-ax3',
        questionType: 'safety',
        levelLabel: 'المواطنة الرقمية',
        question: 'عند نشر صورة جماعية مع زملاء الفصل في نشاط مدرسي على منصة الفصل الآمنة، يجب عليك أولاً:',
        options: [
          'نشرها بدون علم أحد',
          'استئذان الزملاء والمعلم/ولي الأمر وعدم نشر أسماء أو عناوين خاصة',
          'إضافة أرقام هواتف الجميع على الصورة',
          'تغيير أسماء أصحابك لسخرية',
        ],
        correctIndex: 1,
        practicalReason: 'المواطن الرقمي يحترم خصوصية الآخرين ويطلب الإذن قبل مشاركة صورهم.',
        safetyTip: 'فكّر قبل النشر: هل هذه المشاركة محترمة وآمنة للجميع؟',
      },
    ],
  },
  {
    id: 'ict-ax4',
    axisCode: 'المحور الرابع',
    term: 'term2',
    termLabel: 'الفصل الدراسي الثاني',
    explorerIcon: 'دييجو بونس دي ليون (Diego Ponce de Leon)',
    explorerRole: 'باحث ومطور تقنيات الطاقة والبرمجة',
    title: 'مشروعات برمجية: الأعداد الثنائية والبيانات والعروض وHTML',
    englishTitle: 'Binary 0/1, Spreadsheets, Presentations & HTML Web Basics',
    simType: 'binary',
    lessonsIncluded: [
      'المستكشف النشط: دييجو بونس وأجهزة استشعار الطاقة وRaspberry Pi',
      'كيف يعمل الكمبيوتر: النظام الثنائي (Binary 0 / 1) والبيانات',
      'جمع البيانات وتنظيمها في جداول إكسل (SUM, MIN, MAX)',
      'تخطيط المشروع وعرض المعلومات بوضوح (قاعدة 10-20-30 في PowerPoint)',
      'مبادئ تصميم صفحات الويب بلغة HTML (وسوم <h1> و<h2> و<p>)',
    ],
    stageAMission:
      'أجهزتنا الذكية تفهم فقط نبضتين: تشغيل (1) وإيقاف (0)! فكيف يحول الكمبيوتر اسمك وألوان صورتك ودرجاتك في Excel ثم يعرضها في صفحة ويب جميلة مكتوبة بـ HTML؟',
    stageBDiscoverTool: {
      toolName: 'النظام الثنائي Binary وجداول Excel ولغة HTML',
      englishTerm: 'Binary System (0/1), Spreadsheets & HTML Tags',
      whatItDoes:
        'النظام الثنائي يترجم الأرقام والنصوص لإشارات إلكترونية (0/1)، وجداول البيانات تجمع الأرقام بالصيغ التلقائية، ولغة HTML تبني هيكل صفحات الويب.',
      keyComponents: [
        { name: 'Binary (0 / 1)', functionDesc: 'لغة الآلة الأساسية بمضاعفات 2: (1, 2, 4, 8, 16, 32, 64, 128).' },
        { name: 'Excel Formulas', functionDesc: 'تبدأ دائماً بعلامة يساوي (=) مثل =SUM(A1:A5) للجمع التلقائي.' },
        { name: 'PowerPoint 10-20-30 Rule', functionDesc: 'لا تزيد عن 10 شرائح، خلال 20 دقيقة، وحجم خط لا يقل عن 30 لسهولة القراءة.' },
        { name: 'HTML Tags', functionDesc: 'وسوم تصف بنية الصفحة: <h1> عنوان رئيسي كبير، <h2> عنوان فرعي، <p> فقرة نصية.' },
      ],
    },
    stageCWatchUnderstand: [
      'لتمثيل الرقم العشري 5 بالنظام الثنائي (4 بت): 0101 لأن (0×8 + 1×4 + 0×2 + 1×1 = 5).',
      'الوسم <h1> هو أكبر عنوان في صفحة الويب، و<p> لكتابة فقرة نصية واضحة للقراءة، ومعظم الوسوم لها وسم فتح <tag> وإغلاق </tag>.',
      'عند استخدام جهاز حاسوب مصغر مثل Raspberry Pi يمكن للأطفال برمجة مشاريع علمية ذكية.',
    ],
    stageDTryItYourself: {
      labPrompt: 'انتقل لمعمل المحاكاة النشط: حوّل الأرقام إلى ثنائي (0 و1) لحظياً ثم اكتب وسوم HTML وشاهد النتيجة الحية في المتصفح!',
      expectedResult: 'تتحكم عملياً بالبتات 0/1 وببنية صفحة الويب بوسوم HTML.',
    },
    stageEProblemSolving: {
      problemTitle: 'مشكلة: معادلة الجمع في Excel لا تحسب المجموع أو تظهر كنص عادي',
      symptom: 'كتبت SUM(B2:B6) فظهرت الكلمات داخل الخلية ولم يظهر الرقم الناتج!',
      diagnosisSteps: [
        '1. تأكد أن الصيغة تبدأ دائماً بعلامة (=) أولاً: =SUM(B2:B6).',
        '2. تأكد من كتابة أسماء الأعمدة والأرقام بشكل صحيح دون مسافات إضافية.',
        '3. تأكد أن الخلايا تحتوي على أرقام حقيقية وليس نصوصاً.',
        '4. اضغط Enter للتأكيد ومشاهدة الناتج التلقائي.',
      ],
    },
    stageFThinkLogically: {
      taskName: 'خطوات بناء صفحة ويب بسيطة وسليمة بلغة HTML',
      orderedSteps: [
        '1. افتح وسم العنوان الرئيسي <h1> واكتب عنوان مشروعك ثم أغلقه </h1>.',
        '2. أضف عنواناً فرعياً <h2 > لتوضيح القسم ثم </h2>.',
        '3. اكتب شرحاً موجزاً ومفيداً داخل وسم الفقرة <p> ... </p>.',
        '4. راجع إغلاق جميع الوسوم ثم افتح الصفحة في المتصفح للمعاينة.',
      ],
    },
    stageGDigitalSafety:
      'عند تجربة كتابة صفحات HTML أو مشاركة العروض التقديمية، تأكد أن الصفحات لا تحوي بياناتك الشخصية (هاتف أو عنوان) واقتصر على اسم المشروع والمعلومات التعليمية الآمنة.',
    questions: [
      {
        id: 'ict-q-4-1',
        axisId: 'ict-ax4',
        questionType: 'logic_order',
        levelLabel: 'النظام الثنائي Binary',
        question: 'ما القيمة العشرية للرقم الثنائي (0101) بناءً على قيم الخانات (8 - 4 - 2 - 1)؟',
        options: ['3', '5', '6', '10'],
        correctIndex: 1,
        practicalReason: 'الواحد موجود في خانة 4 وفي خانة 1، إذن المجموع = 4 + 1 = 5.',
        safetyTip: 'الكمبيوتر يترجم كل ضغطة مفتاح إلى سلاسل أصفار وآحاد بدقة تامة.',
      },
      {
        id: 'ict-q-4-2',
        axisId: 'ict-ax4',
        questionType: 'mcq',
        levelLabel: 'تصميم صفحات الويب HTML',
        question: 'أي وسم في لغة HTML يُستخدم لإظهار أكبر عنوان رئيسي في صفحة الويب؟',
        options: ['<p>', '<h1>', '<h6>', '<br>'],
        correctIndex: 1,
        practicalReason: 'الوسم <h1> يعبر عن Heading 1 وهو العنوان الأهم والأكبر في صفحة HTML، بينما <p> للفقرة.',
        safetyTip: 'لا تنسَ وسم الإغلاق </h1> لضمان تنسيق الصفحة بشكل سليم.',
      },
      {
        id: 'ict-q-4-3',
        axisId: 'ict-ax4',
        questionType: 'troubleshooting',
        levelLabel: 'جداول البيانات Excel',
        question: 'ما العلامة التي يجب وضعها في بداية أي صيغة حسابية داخل خلية Excel حتى يحسبها البرنامج؟',
        options: ['#', '=', '@', '$'],
        correctIndex: 1,
        practicalReason: 'تبدأ جميع الصيغ في Excel بعلامة المساواة (=)، مثل =A1+B1 أو =SUM(A1:A4).',
        safetyTip: 'تأكد من حفظ ملف Excel بصيغة .xlsx في مجلد مشروعك.',
      },
      {
        id: 'ict-q-4-4',
        axisId: 'ict-ax4',
        questionType: 'mcq',
        levelLabel: 'قاعدة العروض التقديمية',
        question: 'في قاعدة (10-20-30) لتصميم عرض PowerPoint ناجح وواضح للقراءة، إلى ماذا يشير الرقم 30؟',
        options: [
          'ألا يقل حجم الخط في الشريحة عن 30 نقطة لسهولة القراءة',
          'كتابة 30 فقرة طويلة في كل شريحة',
          'وضع 30 صورة متحركة في الشريحة الواحدة',
          'تقديم العرض خلال 30 ساعة',
        ],
        correctIndex: 0,
        practicalReason: 'القاعدة تعني: لا أكثر من 10 شرائح، خلال مدة لا تتجاوز 20 دقيقة، وبخط واضح لا يقل عن 30.',
        safetyTip: 'الشريحة المزدحمة بالنصوص تشتت المستمع؛ اختصر الفكرة في نقاط واضحة.',
      },
      {
        id: 'ict-q-4-5',
        axisId: 'ict-ax4',
        questionType: 'logic_order',
        levelLabel: 'تحويل الثنائي إلى عشري',
        question: 'كيف يُكتب العدد العشري (10) بنظام العد الثنائي ذي الخانات (8 - 4 - 2 - 1)؟',
        options: ['1010', '0110', '1100', '0101'],
        correctIndex: 0,
        practicalReason: 'نحتاج 8 + 2 = 10، إذن نضع 1 في خانة 8، و0 في خانة 4، و1 في خانة 2، و0 في خانة 1 ← 1010.',
        safetyTip: 'استخدم محاكي النظام الثنائي التفاعلي في المعمل لتجربة المزيد من الأرقام.',
      },
    ],
  },
];

export const ALL_ICT_QUESTIONS: IctQuizQuestion[] = ICT_AXES.flatMap((a) => a.questions);

export const PHISHING_INSPECTOR_CASES: PhishingDrillCase[] = [
  {
    id: 'phish-1',
    senderDisplay: 'prize-winner-eg@free-gift-123.xyz',
    sampleUrl: 'http://claim-free-tablet-now.xyz/login',
    messageHeadline: 'عااجل!! ربحت هدية غالية، اضغط الآن وأدخل كلمة السر خلال 10 دقائق قبل الحذف!',
    isSuspicious: true,
    redFlags: [
      'ضغط نفسي واستعجال مزيف ("خلال 10 دقائق") لمنعك من التفكير.',
      'رابط ونطاق غير معروف (.xyz) لا يتبع أي مؤسسة رسمية أو تعليمية.',
      'طلب إدخال كلمة السر لاستلام هدية — أي جهة موثوقة لا تطلب كلمة مرورك!',
    ],
    safeAction: 'تجاهل الرسالة واحذفها ولا تضغط الرابط، وأخبر ولي أمرك فوراً.',
  },
  {
    id: 'phish-2',
    senderDisplay: 'Egyptian Knowledge Bank (ekb.eg)',
    sampleUrl: 'https://www.ekb.eg',
    messageHeadline: 'محتوى رقمي مجاني في العلوم والدراسات لطلاب الصف الخامس الابتدائي عبر بنك المعرفة المصري.',
    isSuspicious: false,
    redFlags: [
      'الموقع رسمي وآمن (https) وينتهي بـ .eg معروف ومعتمد في مصر.',
      'لا يطلب هدايا وهمية أو معلومات مالية أو كلمة سر برسائل تخويف.',
    ],
    safeAction: 'مصدر آمن وموثوق للبحث والمذاكرة تحت إشراف ولي الأمر.',
  },
  {
    id: 'phish-3',
    senderDisplay: 'system-alert@win-security-update.cc',
    sampleUrl: 'http://fix-virus-click-fast.cc/download.exe',
    messageHeadline: 'تحذير! جهازك مصاب بـ 19 فيروساً!! حمّل هذا الملف فوراً وإلا ستتلف ملفاتك!',
    isSuspicious: true,
    redFlags: [
      'أسلوب التخويف الكاذب (Scareware) عبر نوافذ منبثقة مبالغ فيها.',
      'يطلب تنزيل ملف تنفيذي (.exe) من موقع غريب غير معتمد.',
    ],
    safeAction: 'أغلق التبويب مباشرة وافحص الجهاز فقط ببرنامج الحماية الرسمي بمعرفة ولي الأمر.',
  },
];

export const ICT_MOCK_EXAMS: IctMockExam[] = [
  {
    id: 'ict-exam-term1',
    title: 'الاختبار التجريبي الشامل — الفصل الدراسي الأول',
    termLabel: 'الترم الأول (المحور الأول والثاني · الملحقات والشبكات والأمن الرقمي)',
    durationMinutes: 35,
    questionIds: ICT_AXES.filter((a) => a.term === 'term1').flatMap((a) =>
      a.questions.map((q) => q.id)
    ),
  },
  {
    id: 'ict-exam-term2',
    title: 'الاختبار التجريبي الشامل — الفصل الدراسي الثاني',
    termLabel: 'الترم الثاني (المحور الثالث والرابع · المواطنة وبنك المعرفة والبرمجة)',
    durationMinutes: 35,
    questionIds: ICT_AXES.filter((a) => a.term === 'term2').flatMap((a) =>
      a.questions.map((q) => q.id)
    ),
  },
  {
    id: 'ict-exam-cumulative',
    title: 'تحدي مهارات التكنولوجيا العملي (تراكمي)',
    termLabel: 'اختبار حل المشكلات والمنطق البرمجي والأمان الرقمي',
    durationMinutes: 40,
    questionIds: ALL_ICT_QUESTIONS.map((q) => q.id),
  },
];

export const ICT_COVERAGE_MATRIX: IctCoverageRow[] = ICT_AXES.map((a) => ({
  term: a.termLabel,
  axisCode: a.axisCode,
  officialAxisTitle: `${a.title} (${a.englishTitle})`,
  explorerPersona: a.explorerIcon,
  coreLessons: a.lessonsIncluded.join(' · '),
  interactiveSimIncluded:
    a.simType === 'network'
      ? 'محاكي الشبكات وحل الأعطال + مخطط LAN/WAN'
      : a.simType === 'phishing'
        ? 'مختبر كشف الروابط الاحتيالية وقوة كلمات المرور التخيلية'
        : a.simType === 'folders'
          ? 'منظم شجرة المجلدات الرقمية التفاعلي'
          : 'محول النظام الثنائي 0/1 الفوري + محرر HTML المباشر',
  practiceCount: a.questions.length,
  reviewStatus: 'مؤكد وفق المنهج المصري — يحتاج مطابقة مع نسخة كتاب الوزارة 2026–2027 عند رفعها',
}));

export const ICT_G5_DOWNLOADS: IctDownloadItem[] = [
  {
    id: 'ict-dl-masterbook',
    title: 'الكتاب الشامل — MIHWAR ICT Grade 5 Masterbook',
    fileName: 'MIHWAR_ICT_Grade5_Masterbook.pdf',
    format: 'PDF',
    url: '/downloads/ict-g5/MIHWAR_ICT_Grade5_Masterbook.pdf',
    localArchivePath: 'MIHWAR_GRADE5/ICT/MIHWAR_ICT_Grade5_Masterbook.pdf',
    description: 'المحاور الأربعة الكاملة بالمنهجية العملية الثمانية (المهمة الرقمية ← جرب بنفسك ← فكر منطقياً ← الأمان).',
    targetAudience: 'الطالب والمعلم وولي الأمر',
  },
  {
    id: 'ict-dl-practical',
    title: 'دليل المعمل التطبيقي — Practical Lab',
    fileName: 'MIHWAR_ICT_Grade5_Practical_Lab.pdf',
    format: 'PDF',
    url: '/downloads/ict-g5/MIHWAR_ICT_Grade5_Practical_Lab.pdf',
    localArchivePath: 'MIHWAR_GRADE5/ICT/MIHWAR_ICT_Grade5_Practical_Lab.pdf',
    description: 'تطبيقات خطوة بخطوة: إدارة المجلدات، صيغ Excel، تحويل الأعداد الثنائية 0/1، وأول صفحة HTML.',
    targetAudience: 'معمل الحاسب والتطبيق المنزلي',
  },
  {
    id: 'ict-dl-safety',
    title: 'كتيب الأمان والمواطنة الرقمية — Digital Safety',
    fileName: 'MIHWAR_ICT_Grade5_Digital_Safety.pdf',
    format: 'PDF',
    url: '/downloads/ict-g5/MIHWAR_ICT_Grade5_Digital_Safety.pdf',
    localArchivePath: 'MIHWAR_GRADE5/ICT/MIHWAR_ICT_Grade5_Digital_Safety.pdf',
    description: 'مبادئ الأمان السيبراني للأطفال: كشف التصيد Phishing، المصادقة الثنائية، وحماية PII.',
    targetAudience: 'الطالب والأسرة للوقاية الرقمية',
  },
  {
    id: 'ict-dl-pptx',
    title: 'العرض التقديمي للحصص — Lessons PPTX',
    fileName: 'MIHWAR_ICT_Grade5_Lessons.pptx',
    format: 'PPTX',
    url: '/downloads/ict-g5/MIHWAR_ICT_Grade5_Lessons.pptx',
    localArchivePath: 'MIHWAR_GRADE5/ICT/MIHWAR_ICT_Grade5_Lessons.pptx',
    description: 'عرض PowerPoint عملي مطابق لقاعدة 10-20-30 مع ملاحظات المعلم في Speaker Notes.',
    targetAudience: 'معلمو مادة ICT ومعامل المدارس',
  },
  {
    id: 'ict-dl-practice',
    title: 'كراسة التدريبات والمهام الأدائية — Practice Workbook',
    fileName: 'MIHWAR_ICT_Grade5_Practice.pdf',
    format: 'PDF',
    url: '/downloads/ict-g5/MIHWAR_ICT_Grade5_Practice.pdf',
    localArchivePath: 'MIHWAR_GRADE5/ICT/MIHWAR_ICT_Grade5_Practice.pdf',
    description: 'تدريبات تشخيص الأعطال والترتيب المنطقي للخطوات وأسئلة المهام الأدائية.',
    targetAudience: 'التدريب والواجبات الأسبوعية',
  },
  {
    id: 'ict-dl-key',
    title: 'دليل الإجابات المفسرة — Answer Key',
    fileName: 'MIHWAR_ICT_Grade5_Answer_Key.pdf',
    format: 'PDF',
    url: '/api/library/files/ict-g5/MIHWAR_ICT_Grade5_Answer_Key.pdf',
    localArchivePath: 'MIHWAR_GRADE5/ICT/MIHWAR_ICT_Grade5_Answer_Key.pdf',
    description: 'الحلول المفسرة لكل تدريب وسؤال منطقي وأمني.',
    targetAudience: 'المراجعة الذاتية والتصحيح',
  },
  {
    id: 'ict-dl-exams',
    title: 'نماذج الاختبارات الشهرية والنهائية — Exams Pack',
    fileName: 'MIHWAR_ICT_Grade5_Exams.pdf',
    format: 'PDF',
    url: '/downloads/ict-g5/MIHWAR_ICT_Grade5_Exams.pdf',
    localArchivePath: 'MIHWAR_GRADE5/ICT/MIHWAR_ICT_Grade5_Exams.pdf',
    description: 'نماذج اختبارات الترمين الأول والثاني وتحدي المهارات العملية.',
    targetAudience: 'التقييم النهائي والشهري',
  },
  {
    id: 'ict-dl-xlsx',
    title: 'مصفوفة التغطية المنهجية — Coverage XLSX',
    fileName: 'MIHWAR_ICT_Grade5_Coverage.xlsx',
    format: 'XLSX',
    url: '/downloads/ict-g5/MIHWAR_ICT_Grade5_Coverage.xlsx',
    localArchivePath: 'MIHWAR_GRADE5/ICT/MIHWAR_ICT_Grade5_Coverage.xlsx',
    description: 'ملف إكسل شامل للمحاور والمهارات الرقمية وعمود حالة المراجعة الرسمية.',
    targetAudience: 'الإشراف الأكاديمي والتدريس',
  },
];
