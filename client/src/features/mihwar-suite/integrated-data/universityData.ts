import type { MihwarUnderstandingDimension } from './mihwarCoreIdentity';

export type FacultyId =
  | 'engineering'
  | 'science'
  | 'computers_ai'
  | 'business_econ'
  | 'media_law';

export interface PrivateUniversityBrand {
  code: string;
  nameAr: string;
  cityAr: string;
  flagshipFacultiesAr: string;
  creditSystemNoteAr: string;
}

export const TOP_PRIVATE_UNIVERSITIES: PrivateUniversityBrand[] = [
  {
    code: 'AUC',
    nameAr: 'الجامعة الأمريكية بالقاهرة',
    cityAr: 'القاهرة الجديدة',
    flagshipFacultiesAr: 'إدارة الأعمال والاقتصاد · الهندسة · الحاسبات · الإعلام',
    creditSystemNoteAr: 'Liberal Arts Credit System · تركيز على الحالات العملية والتمويل الدولي',
  },
  {
    code: 'GUC',
    nameAr: 'الجامعة الألمانية بالقاهرة',
    cityAr: 'القاهرة الجديدة',
    flagshipFacultiesAr: 'الهندسة · الصيدلة والتكنولوجيا الحيوية · تكنولوجيا الإدارة · الفنون',
    creditSystemNoteAr: 'German GPA Scale (0.7–5.0) · اختبارات معيارية ومشاريع تطبيقية مكثفة',
  },
  {
    code: 'BUE',
    nameAr: 'الجامعة البريطانية في مصر',
    cityAr: 'الشروق',
    flagshipFacultiesAr: 'الهندسة · الصيدلة · طب الأسنان · التمريض · الاقتصاد والإدارة · القانون',
    creditSystemNoteAr: 'UK Dual-Validation (LSBU) · تقارير بحثية وتقييم مرحلي متوازن',
  },
  {
    code: 'MUST',
    nameAr: 'جامعة مصر للعلوم والتكنولوجيا',
    cityAr: '6 أكتوبر',
    flagshipFacultiesAr: 'الطب البشري · الصيدلة · الأسنان · التمريض · الإدارة والاقتصاد · الهندسة',
    creditSystemNoteAr: 'نظام الساعات المعتمدة + مستشفى تعليمي وبنوك أسئلة OSPE/MCQ',
  },
  {
    code: 'MIU',
    nameAr: 'جامعة مصر الدولية',
    cityAr: 'طريق الإسماعيلية',
    flagshipFacultiesAr: 'طب الأسنان · الصيدلة · إدارة الأعمال · الألسن والإعلام · الحاسبات',
    creditSystemNoteAr: 'تدريب إكلينيكي وتواصلي باللغة الإنجليزية + مشاريع Case Study',
  },
  {
    code: 'FUE',
    nameAr: 'جامعة المستقبل',
    cityAr: 'القاهرة الجديدة',
    flagshipFacultiesAr: 'الصيدلة Pharm-D · طب الفم والأسنان · التجارة وإدارة الأعمال · الهندسة',
    creditSystemNoteAr: 'ساعات معتمدة 4.0 GPA · مسارات Pharm-D و Clinical وتقارير أعمال',
  },
  {
    code: 'NGU',
    nameAr: 'جامعة نيو جيزة',
    cityAr: 'الجيزة / 6 أكتوبر',
    flagshipFacultiesAr: 'الطب البشري · طب الأسنان · الصيدلة · إدارة الأعمال والتمويل · المعلوماتية',
    creditSystemNoteAr: 'شراكات UCL / King’s · مناهج متكاملة System-Based ومهارات تحليل مالي',
  },
  {
    code: 'BUC',
    nameAr: 'جامعة بدر بالقاهرة (والدلتا/فاروس)',
    cityAr: 'بدر · الدلتا · الإسكندرية',
    flagshipFacultiesAr: 'القطاع الطبي الكامل · الهندسة · التجارة وإدارة الأعمال · التكنولوجيا الحيوية',
    creditSystemNoteAr: 'شبكة الساعات المعتمدة 60% أعمال سنة/عملي + 40% امتحانات نهائية',
  },
];

export interface FacultyLawOrConcept {
  nameAr: string;
  nameEn: string;
  formulaOrSyntax: string;
  meaningAr: string;
  commonPitfallAr: string;
}

export interface FacultyWorkedLab {
  titleAr: string;
  scenarioAr: string;
  stepsAr: string[];
  verificationRuleAr: string;
}

export interface FacultyQuizItem {
  id: string;
  questionAr: string;
  options: string[];
  correctIndex: number;
  explanationAr: string;
}

export interface UniversityModule {
  id: string;
  code: string;
  yearScopeAr: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  understandingDimensionId: MihwarUnderstandingDimension['id'];
  lawsAndConcepts: FacultyLawOrConcept[];
  workedLab: FacultyWorkedLab;
  graduationIdeaAr: string;
  deliverablesAr: string[];
  quiz: FacultyQuizItem[];
}

export interface FacultyConfig {
  id: FacultyId;
  titleAr: string;
  titleEn: string;
  shortLabelAr: string;
  taglineAr: string;
  philosophyAr: string;
  coverImage: string;
  imageAlt: string;
  accentHex: string;
  pdfFileName: string;
  departmentsAr: string[];
  aiSafetyPolicyAr: string;
  modules: UniversityModule[];
}

export const UNIVERSITY_FACULTIES: FacultyConfig[] = [
  // =========================================================
  // 1. FACULTY OF ENGINEERING (كلية الهندسة)
  // =========================================================
  {
    id: 'engineering',
    titleAr: 'كلية الهندسة — من المعادلة إلى التصميم والتنفيذ',
    titleEn: 'Faculty of Engineering',
    shortLabelAr: 'كلية الهندسة',
    taglineAr: 'مدني · ميكانيكا · كهرباء وتحكم · عمارة ومكتب فني BIM',
    philosophyAr:
      'الهندسة ليست تعويضاً أعمى في القوانين؛ المهندس الحقيقي يفهم سلوك الإجهاد والحمل والطاقة والمائع، ويتحقق من الوحدات ومعامل الأمان والكود قبل توقيع أي لوحة أو تقرير.',
    coverImage: '/images/prod_eng_laser_scale_1795996807707.jpg',
    imageAlt: 'كلية الهندسة والتصميم الفني في منصة محور',
    accentHex: '#0284C7',
    pdfFileName: 'MIHWAR_University_Engineering_Handbook.pdf',
    departmentsAr: [
      'الهندسة المدنية والإنشائية',
      'الهندسة الميكانيكية والطاقة',
      'الهندسة الكهربائية والتحكم',
      'العمارة والمكتب الفني BIM',
    ],
    aiSafetyPolicyAr:
      'يُحظر اعتماد أي رقم أو معامل أو بند كود هندسي (ECP / ASCE / IEEE / NFPA) يولّده الذكاء الاصطناعي دون مراجعته مباشرة في النسخة الرسمية للكود والتحقق اليدوي من الوحدات.',
    modules: [
      {
        id: 'eng-math-de',
        code: 'ENG-101',
        yearScopeAr: 'إعدادي وأولى هندسة',
        titleAr: 'الرياضيات الهندسية والمعادلات التفاضلية والتحليل العددي',
        titleEn: 'Engineering Math, Differential Equations & Numerical Methods',
        summaryAr:
          'تحويل الظاهرة الهندسية (اهتزاز مبنى، شحن مكثف، انتقال حرارة) إلى معادلة تفاضلية وحلها تحليلياً عبر لابلاس أو عددياً بطريقة نيوتن-رافسون ورانج-كوتا.',
        understandingDimensionId: 'thinking_analysis',
        lawsAndConcepts: [
          {
            nameAr: 'معادلة التخميد الاهتزازي من الرتبة الثانية',
            nameEn: 'Damped Harmonic Oscillator',
            formulaOrSyntax: "m·x'' + c·x' + k·x = F(t)",
            meaningAr: 'تصف توازن القصور الذاتي (m) والاحتكاك المخمّد (c) وصلابة العنصر (k) تحت تأثير قوة خارجية.',
            commonPitfallAr: 'الخلط بين التردد الطبيعي ωn = √(k/m) ونسبة التخميد ζ في أنظمة تحت أو فوق المخمّدة.',
          },
          {
            nameAr: 'تحويل لابلاس للمشتقات',
            nameEn: 'Laplace Transform of Derivative',
            formulaOrSyntax: "L{f'(t)} = s·F(s) - f(0)",
            meaningAr: 'يحول التفاضل في الزمن إلى ضرب جبري في نطاق التردد (s-domain) لتبسيط دوائر التحكم.',
            commonPitfallAr: 'إهمال الشروط الابتدائية f(0) عند دراسة استجابة النظام العابرة.',
          },
          {
            nameAr: 'تكرار نيوتن-رافسون العددي',
            nameEn: 'Newton-Raphson Root Finding',
            formulaOrSyntax: "x_{n+1} = x_n - f(x_n) / f'(x_n)",
            meaningAr: 'تقريب جذور المعادلات غير الخطية في الهيدروليكا والدوائر بسرعة تقارب تربيعية.',
            commonPitfallAr: "بدء التكرار عند نقطة يكون فيها المشتق f'(x_n) قريباً من الصفر فيتشتت الحل.",
          },
        ],
        workedLab: {
          titleAr: 'مختبر استجابة نظام تعليق ميكانيكي',
          scenarioAr:
            'لدينا كتلة m = 10 kg مثبّتة بنابض صلابته k = 1000 N/m ومخمّد c = 200 N·s/m. نريد معرفة هل النظام سيهتز أم يعود بهدوء عند إزاحته؟',
          stepsAr: [
            'احسب التردد الطبيعي: ωn = √(k / m) = √(1000 / 10) = 10 rad/s.',
            'احسب معامل التخميد الحرج: c_cr = 2·√(m·k) = 2·√(10 × 1000) = 200 N·s/m.',
            'بما أن ζ = c / c_cr = 200 / 200 = 1.0، فالنظام مخمّد حرجياً (Critically Damped) ويعود للاتزان في أسرع وقت دون تذبذب.',
          ],
          verificationRuleAr:
            'تحقق من الوحدات دائماً: N·s/m هي نفسها kg/s، إذن حاصل ضرب m·k له وحدة kg²/s² وجذره يعطي kg/s متطابقاً مع c.',
        },
        graduationIdeaAr: 'بناء محاكي MATLAB/Python رقمي لاستجابة الإطارات الخرسانية للزلازل ومقارنته بالحل التحليلي.',
        deliverablesAr: ['نموذج معادلات موثق الوحدات', 'مخطط تقارب الحل العددي', 'تقرير فحص حساسية المعاملات'],
        quiz: [
          {
            id: 'eng-q1',
            questionAr: 'في نظام اهتزازي ميكانيكي، متى نقول إن النظام مخمّد حرجياً (Critically Damped)؟',
            options: ['عندما تكون ζ = 0', 'عندما تكون ζ = 1', 'عندما تكون ζ > 1 بكثير', 'عندما ينعدم معامل الصلابة k'],
            correctIndex: 1,
            explanationAr: 'عندما تساوي نسبة التخميد ζ الواحد الصحيح (c = 2√(mk)) يعود النظام لأقل زمن استقرار دون تجاوز أو تذبذب.',
          },
          {
            id: 'eng-q2',
            questionAr: 'ما الفائدة الهندسية الأساسية لتحويل لابلاس في دوائر الكهرباء والتحكم؟',
            options: [
              'زيادة الجهد الكهربائي',
              'تحويل المعادلات التفاضلية إلى معادلات جبرية بسيطة',
              'إلغاء الحاجة للمقاومات',
              'تحويل التيار المتردد لمستمر مادياً',
            ],
            correctIndex: 1,
            explanationAr: 'يحوّل لابلاس عمليات التفاضل والتكامل إلى عمليات ضرب وقسمة جبرية في نطاق s.',
          },
        ],
      },
      {
        id: 'eng-mechanics-structures',
        code: 'ENG-204',
        yearScopeAr: 'الفرقة الأولى والثانية مدني وميكانيكا',
        titleAr: 'ميكانيكا المواد وتحليل الإجهادات والإنشاءات',
        titleEn: 'Strength of Materials & Structural Analysis',
        summaryAr:
          'فهم سلوك الكمرات والأعمدة تحت العزوم والقص والالتواء، ورسم مخططات SFD وBMD، وضبط معامل الأمان طبقاً لحد الخضوع.',
        understandingDimensionId: 'practical_application',
        lawsAndConcepts: [
          {
            nameAr: 'إجهاد الانحناء في الكمرات',
            nameEn: 'Flexural Bending Stress',
            formulaOrSyntax: 'σ = (M · y) / I',
            meaningAr: 'الإجهاد الأقصى يظهر عند أبعد ليف عن محور التعادل (Neutral Axis) ويتناسب عكسياً مع عزم القصور الذاتي I.',
            commonPitfallAr: 'التعويض بعزم I لمستطيل مقلوب (b·h³/12 vs h·b³/12) أو الخلط بين N·mm وkN·m.',
          },
          {
            nameAr: 'التشوه المحوري وقانون هوك',
            nameEn: 'Axial Deformation',
            formulaOrSyntax: 'δ = (P · L) / (A · E)',
            meaningAr: 'يربط الاستطالة بالقوة والطول ومعامل مرونة المادة E (حوالي 200 GPa للصلب).',
            commonPitfallAr: 'تطبيق القانون بعد تجاوز حد المرونة (Yield Point) حيث يصبح التشوه لدناً دائماً.',
          },
          {
            nameAr: 'العلاقة التفاضلية بين الحمل والقص والعزم',
            nameEn: 'Load-Shear-Moment Relations',
            formulaOrSyntax: 'dV/dx = -w(x)  |  dM/dx = V(x)',
            meaningAr: 'أقصى عزم انحناء يحدث حتماً عند النقطة التي يقطع فيها مخطط القص محور الصفر.',
            commonPitfallAr: 'نسيان قفزة العزم المفاجئة عند وجود عزم مركز (Concentrated Moment) على الكمرة.',
          },
        ],
        workedLab: {
          titleAr: 'التحقق السريع من قطاع كمرة مستطيلة تحت حمل موزع',
          scenarioAr:
            'كمرة بسيطة البحر L = 4 m عليها حمل موزع منتظم w = 12 kN/m. نريد حساب أقصى عزم انحناء وقوة قص للتحقق من أمان القطاع.',
          stepsAr: [
            'ردود الأفعال عند الركيزتين متماثلة: R_A = R_B = (w · L)/2 = (12 × 4)/2 = 24 kN.',
            'أقصى قوة قص عند الركائز: V_max = 24 kN، وينعدم القص في المنتصف عند x = 2 m.',
            'أقصى عزم انحناء في المنتصف: M_max = (w · L²)/8 = (12 × 16)/8 = 24 kN·m.',
          ],
          verificationRuleAr:
            'مساحة مثلث القص الموجب من 0 إلى 2m تساوي (0.5 × 2 × 24) = 24 kN·m وهي مطابقة تماماً لقيمة العزم الأقصى!',
        },
        graduationIdeaAr: 'دراسة مقارنة لتصميم سقف خرساني Flat Slab مقابل Hollow Block بتكلفة الحديد والخرسانة.',
        deliverablesAr: ['مخططات SFD وBMD معتمدة', 'ملف حساب قطاعات آمن', 'مذكرة تحقق من الترخيم Deflection'],
        quiz: [
          {
            id: 'eng-q3',
            questionAr: 'أين يقع أقصى عزم انحناء على كمرة بسيطة عليها حمل موزع منتظم؟',
            options: ['عند الركيزة اليسرى', 'عند منتصف البحر حيث ينعدم القص', 'عند ربع البحر', 'عند طرف الكابولي دائماً'],
            correctIndex: 1,
            explanationAr: 'لأن dM/dx = V، فعندما يساوي القص V صفراً نصل لنقطة النهاية العظمى للعزم.',
          },
          {
            id: 'eng-q4',
            questionAr: 'إذا تضاعف ارتفاع قطاع كمرة مستطيلة h مع ثبات العرض b، كيف يتغير عزم القصور الذاتي I = b·h³/12؟',
            options: ['يتضاعف مرتين', 'يتضاعف 4 مرات', 'يتضاعف 8 مرات', 'يقل للنصف'],
            correctIndex: 2,
            explanationAr: 'بما أن الارتفاع h مرفوع للأس التكعيبي (2³ = 8)، فإن زيادة عمق الكمرة ترفع مقاومتها للانحناء 8 أضعاف.',
          },
        ],
      },
      {
        id: 'eng-circuits-control',
        code: 'ENG-212',
        yearScopeAr: 'الفرقة الثانية والثالثة كهرباء وميكاترونكس',
        titleAr: 'الدوائر الكهربائية، القوى، وأنظمة التحكم الآلي (PID)',
        titleEn: 'Circuits, Power Systems & PID Control',
        summaryAr:
          'تحليل الشبكات الكهربائية بالتيار المستمر والمتردد، تحسين معامل القدرة Power Factor، وضبط متحكم PID للوصول لاستقرار سريع.',
        understandingDimensionId: 'comprehension',
        lawsAndConcepts: [
          {
            nameAr: 'القدرة الفعالة والظاهرية ومعامل القدرة',
            nameEn: 'AC Power Triangle',
            formulaOrSyntax: 'S = V·I  |  P = V·I·cos(φ)  |  Q = V·I·sin(φ)',
            meaningAr: 'القدرة الفعالة P بالواط تؤدي شغلاً حقيقياً، بينما غير الفعالة Q بالـ VAR تبني المجالات المغناطيسية.',
            commonPitfallAr: 'جمع P وQ جمعاً جبرياً بدلاً من الجمع الاتجاهي: S = √(P² + Q²).',
          },
          {
            nameAr: 'معادلة متحكم PID في الزمن',
            nameEn: 'PID Controller Output',
            formulaOrSyntax: 'u(t) = Kp·e(t) + Ki·∫e(τ)dτ + Kd·(de/dt)',
            meaningAr: 'Kp يسرع الاستجابة، Ki يصفر خطأ الحالة المستقرة، وKd يكبح التجاوز Overshoot.',
            commonPitfallAr: 'رفع قيمة Kp أو Ki بشكل مفرط يؤدي لتذبذب غير مستقر (Instability) في المحرك.',
          },
        ],
        workedLab: {
          titleAr: 'تحسين معامل القدرة في ورشة محركات',
          scenarioAr:
            'ورشة تسحب قدرة فعالة P = 80 kW عند معامل قدرة متأخر cos(φ1) = 0.8 على جهد 400V 3-phase. نريد رفع معامل القدرة إلى 0.95 لتجنب غرامة شركة الكهرباء.',
          stepsAr: [
            'الزاوية الحالية: φ1 = arccos(0.8) ≈ 36.87° ⇒ tan(φ1) = 0.75.',
            'الزاوية المستهدفة: φ2 = arccos(0.95) ≈ 18.19° ⇒ tan(φ2) ≈ 0.3287.',
            'سعة بنك المكثفات المطلوب: Q_c = P · (tan φ1 - tan φ2) = 80 × (0.75 - 0.3287) ≈ 33.7 kVAR.',
          ],
          verificationRuleAr:
            'القدرة الظاهرية تنخفض من 100 kVA إلى ~84.2 kVA مما يقلل تيار الكابل الرئيسي وفواقد النحاس I²R.',
        },
        graduationIdeaAr: 'تصميم لوحة تحكم ذكية لمحطة ضخ مياه بمتحكم PLC ومحاكاة خفض استهلاك الكهرباء عبر VFD.',
        deliverablesAr: ['مخطط دائرة القوى والتحكم', 'جدول ضبط معاملات Kp, Ki, Kd', 'حسابات تيار القصر والحماية'],
        quiz: [
          {
            id: 'eng-q5',
            questionAr: 'ما وظيفة الجزء التكاملي (Integral - Ki) في متحكم PID؟',
            options: [
              'تجاهل الإشارة المرجعية',
              'إزالة خطأ الحالة المستقرة (Steady-State Error)',
              'إبطاء سرعة المعالج فقط',
              'تحويل الإشارة التماثلية لرقمية',
            ],
            correctIndex: 1,
            explanationAr: 'الجزء التكاملي يراكم الخطأ الصغير المتبقي مع الزمن حتى يصبح الصفر هو نقطة الاستقرار الوحيدة.',
          },
        ],
      },
      {
        id: 'eng-thermo-fluids',
        code: 'ENG-305',
        yearScopeAr: 'الفرقة الثانية والثالثة ميكانيكا وري',
        titleAr: 'الديناميكا الحرارية وميكانيكا الموائع والهيدروليكا',
        titleEn: 'Thermodynamics, Fluid Mechanics & Hydraulics',
        summaryAr:
          'تطبيق قانوني الديناميكا الحرارية، ومعادلة برنولي وحساب الفواقد الاحتكاكية في خطوط المواسير لاختيار المضخات بدون تكهف (Cavitation).',
        understandingDimensionId: 'thinking_analysis',
        lawsAndConcepts: [
          {
            nameAr: 'معادلة برنولي مع طاقة المضخة والفواقد',
            nameEn: 'Extended Bernoulli Equation',
            formulaOrSyntax: 'P1/γ + V1²/2g + z1 + H_pump = P2/γ + V2²/2g + z2 + h_f',
            meaningAr: 'تتبع تحولات طاقة الضغط والسرعة والارتفاع والاحتكاك عبر شبكة الأنابيب.',
            commonPitfallAr: 'الخلط بين الضغط المقاس (Gauge) والضغط المطلق (Absolute) عند فحص التكهف NPSHa.',
          },
          {
            nameAr: 'معادلة دارسي-فايسباخ للفواقد الاحتكاكية',
            nameEn: 'Darcy-Weisbach Head Loss',
            formulaOrSyntax: 'h_f = f · (L / D) · (V² / 2g)',
            meaningAr: 'تتناسب فواقد الاحتكاك طردياً مع مربع السرعة؛ أي مضاعفة السرعة تضاعف الفواقد 4 مرات.',
            commonPitfallAr: 'استخدام معامل احتكاك الجريان الخطي (64/Re) في أنبوب جريانه مضطرب (Re > 4000).',
          },
        ],
        workedLab: {
          titleAr: 'حساب قدرة مضخة شبكة ري رئيسية',
          scenarioAr:
            'نضخ ماءً بمعدل تدفق Q = 0.05 m³/s لرفع الماء مسافة رأسية 20 m مع فواقد احتكاك كلية h_f = 6 m وكفاءة مضخة η = 75%.',
          stepsAr: [
            'الضاغط الكلي المطلوب من المضخة: H_total = Δz + h_f = 20 + 6 = 26 m.',
            'القدرة الهيدروليكية الصافية: P_hyd = ρ · g · Q · H_total = 1000 × 9.81 × 0.05 × 26 ≈ 12.75 kW.',
            'قدرة العمود المطلوبة (Shaft Power): P_shaft = P_hyd / η = 12.75 / 0.75 ≈ 17.0 kW.',
          ],
          verificationRuleAr:
            'أضف هامش أمان لمحرك الكهرباء (+15%) واختر محركاً قياسياً 22 kW بعد مراجعة منحنى المضخة (Pump Curve).',
        },
        graduationIdeaAr: 'نمذجة شبكة مياه أو ري بالتنقيط ببرنامج EPANET مع تحليل الضغط في كل عقدة.',
        deliverablesAr: ['جدول حسابات الفواقد والسرعات', 'منحنى النظام مقابل منحنى المضخة', 'تقرير فحص NPSH'],
        quiz: [
          {
            id: 'eng-q6',
            questionAr: 'إذا زادت سرعة المياه داخل ماسورة إلى الضعف (2V)، فماذا يحدث لفاقد الاحتكاك h_f؟',
            options: ['يبقى ثابتاً', 'يتضاعف مرتين', 'يزداد 4 أضعاف تقريباً', 'يقل للنصف'],
            correctIndex: 2,
            explanationAr: 'وفق معادلة دارسي-فايسباخ يتناسب الفاقد مع مربع السرعة V²، لذا تضاعف السرعة يضاعف الفاقد 4 مرات.',
          },
        ],
      },
      {
        id: 'eng-tech-office-bim',
        code: 'ENG-410',
        yearScopeAr: 'الفرقة الرابعة ومشروع التخرج',
        titleAr: 'المكتب الفني، حصر الكميات BOQ، وإدارة المشروعات BIM',
        titleEn: 'Technical Office, BOQ & BIM Project Controls',
        summaryAr:
          'منهجية العمل الواقعية داخل المكتب الفني: التفريق بين لوحات العطاء والتنفيذ Shop Drawings، إعداد حصر الكميات الدقيق، واستلامات QA/QC.',
        understandingDimensionId: 'independence',
        lawsAndConcepts: [
          {
            nameAr: 'مؤشر أداء التكلفة والجدول (EVM)',
            nameEn: 'Earned Value Management',
            formulaOrSyntax: 'CPI = EV / AC  |  SPI = EV / PV',
            meaningAr: 'إذا كان CPI < 1 فالمشروع يتجاوز الميزانية، وإذا كان SPI < 1 فالمشروع متأخر عن الجدول.',
            commonPitfallAr: 'الاعتماد على نسبة الصرف المالي كدليل على نسبة الإنجاز الفعلي في الموقع.',
          },
          {
            nameAr: 'تسلسل الاعتماد الفني الصحيح',
            nameEn: 'Technical Submittal Workflow',
            formulaOrSyntax: 'IFC Specs → Material Submittal → Shop Drawing → MIR/WIR',
            meaningAr: 'لا تُنفذ أي أعمال في الموقع قبل اعتماد الخامة (MAR) ولوحة التشغيل (Shop Drawing).',
            commonPitfallAr: 'الخلط بين لوحات التصميم التعاقدية (IFC) ولوحات التنفيذ التفصيلية (Shop Drawings).',
          },
        ],
        workedLab: {
          titleAr: 'تدقيق حصر كميات مواسير وتفادي أخطاء التكرار',
          scenarioAr:
            'قاعدة بيانات BIM أخرجت طول مواسير حريق 420 m دون خصم تداخل الوصلات أو محطة الطلمبات المجمّعة.',
          stepsAr: [
            'طابق اللوحات المعمارية والميكانيكية للتأكد من المناسيب (Clash Detection).',
            'تأكد من شروط قياس بند المقايسة (BOQ Preamble): هل الوصلات والهالك محمّلان على المتر أم منفصلان؟',
            'أرفق كشف حصر موقع برقم اللوحة والمراجعة (Revision) لسهولة المراجعة مع الاستشاري.',
          ],
          verificationRuleAr:
            'اربط كل رقم في شيت الحصر بمرجع اللوحة والشبكة (Grid Reference) لضمان عدم ضياع الحقوق في المستخلص.',
        },
        graduationIdeaAr: 'ملف مكتب فني متكامل لمشروع مستشفى أو مصنع: حصر كميات + جدول زمني Primavera + منظومة QA/QC.',
        deliverablesAr: ['مقايسة BOQ مراجعة', 'مصفوفة اعتمادات MAR/SD', 'تقرير قيمة مكتسبة EVM'],
        quiz: [
          {
            id: 'eng-q7',
            questionAr: 'ماذا يعني أن مؤشر أداء التكلفة CPI = 0.82 ومؤشر الجدول SPI = 1.05 في تقرير المشروع؟',
            options: [
              'المشروع متأخر وموفر للميزانية',
              'المشروع متقدم زمنياً لكنه يصرف تكلفة أعلى من المخطط له',
              'المشروع منتهٍ تماماً',
              'لا توجد أي مشكلة مالية',
            ],
            correctIndex: 1,
            explanationAr: 'SPI > 1 تعني التقدم عن الخطة الزمنية، بينما CPI < 1 تعني أن القيمة المكتسبة أقل من التكلفة الفعلية.',
          },
        ],
      },
    ],
  },

  // =========================================================
  // 2. FACULTY OF SCIENCE (كلية العلوم)
  // =========================================================
  {
    id: 'science',
    titleAr: 'كلية العلوم — المنهج التجريبي والرياضيات والبحث العلمي',
    titleEn: 'Faculty of Science',
    shortLabelAr: 'كلية العلوم',
    taglineAr: 'رياضيات وإحصاء · فيزياء حديثة · كيمياء تحليلية · بيولوجيا وجيولوجيا',
    philosophyAr:
      'طالب كلية العلوم هو حارس المنهج التجريبي الدقيق: يفهم التفسير الكمي والذري والبيولوجي للظاهرة، ولا يقبل نتيجة معملية بلا هامش خطأ (Error Bar) وعينة ضابطة.',
    coverImage: '/images/science_g5_cover_1796093126658.jpg',
    imageAlt: 'كلية العلوم والمختبرات العلمية في منصة محور',
    accentHex: '#047857',
    pdfFileName: 'MIHWAR_University_Science_Handbook.pdf',
    departmentsAr: [
      'الرياضيات والإحصاء التطبيقي',
      'الفيزياء والبصريات والمواد',
      'الكيمياء البحتة والتحليلية والحيوية',
      'البيولوجيا الجزيئية والجيولوجيا',
    ],
    aiSafetyPolicyAr:
      'في الأبحاث العلمية وأطروحات التخرج: يُمنع توليد بيانات معملية مصطنعة أو قبول مراجع علمية (DOI) دون التحقق من وجود الورقة الأصلية فعلياً.',
    modules: [
      {
        id: 'sci-math-stats',
        code: 'SCI-102',
        yearScopeAr: 'الفرقة الأولى والثانية (كل الشعب)',
        titleAr: 'الرياضيات البحتة والإحصاء الحيوي وتحليل الأخطاء المعملية',
        titleEn: 'Pure Math, Biostatistics & Experimental Error Analysis',
        summaryAr:
          'الجبر الخطي والقيم الذاتية، اختبارات الفروض الإحصائية (t-test, ANOVA, p-value)، وانتشار الخطأ في القياسات العلمية.',
        understandingDimensionId: 'thinking_analysis',
        lawsAndConcepts: [
          {
            nameAr: 'انتشار الخطأ لقياسات مستقلة',
            nameEn: 'Gaussian Error Propagation',
            formulaOrSyntax: 'σ_f = √((∂f/∂x · σ_x)² + (∂f/∂y · σ_y)²)',
            meaningAr: 'يحدد دقة النتيجة النهائية المحسوبة من قياسات متعددة لكل منها نسبة عدم يقين.',
            commonPitfallAr: 'تجاهل وحدات عدم اليقين أو نقل 8 أرقام عشرية من الآلة الحاسبة رغم أن الجهاز يقيس بدقة ±0.1.',
          },
          {
            nameAr: 'القيمة الاحتمالية (p-value) واختبار الفروض',
            nameEn: 'Hypothesis Testing',
            formulaOrSyntax: 'H0 (Null) vs H1 (Alt) | Reject H0 if p < α (0.05)',
            meaningAr: 'يقيس احتمال ظهور الفرق بالصدفة البحتة إذا كان الفرض الصفري صحيحاً.',
            commonPitfallAr: 'الاعتقاد أن p < 0.05 تعني أن الأثر العلمي ضخم؛ الدلالة الإحصائية تختلف عن الأهمية العملية.',
          },
        ],
        workedLab: {
          titleAr: 'حساب عدم اليقين في تعيين كثافة عينة صخرية',
          scenarioAr:
            'قِسنا كتلة عينة m = 50.0 ± 0.1 g وحجمها بالإزاحة V = 20.0 ± 0.5 cm³. ما الكثافة مع هامش الخطأ الصحيح؟',
          stepsAr: [
            'الكثافة الاسمية: ρ = m / V = 50.0 / 20.0 = 2.50 g/cm³.',
            'الخطأ النسبي للكتلة = 0.1 / 50.0 = 0.002، وللحجم = 0.5 / 20.0 = 0.025.',
            'الخطأ النسبي الكلي: √(0.002² + 0.025²) ≈ 0.0251 ⇒ σ_ρ = 2.50 × 0.0251 ≈ 0.06 g/cm³ ⇒ ρ = 2.50 ± 0.06 g/cm³.',
          ],
          verificationRuleAr:
            'لاحظ أن خطأ قياس الحجم يسيطر على دقة التجربة؛ لتحسين النتيجة يجب تحسين أداة قياس الحجم وليس الميزان.',
        },
        graduationIdeaAr: 'تحليل إحصائي متكامل لبيانات تجارب كلية العلوم بلغة R أو Python مع رسوم توزيع واضحة.',
        deliverablesAr: ['اختبار توزيع طبيعي للبيانات', 'جداول ANOVA وp-value', 'رسوم بيانية بأشرطة الخطأ Error Bars'],
        quiz: [
          {
            id: 'sci-q1',
            questionAr: 'في تجربة مقارنة بين دوائين، ظهر أن p = 0.008 عند مستوى دلالة α = 0.05. ما الاستنتاج الصحيح؟',
            options: [
              'نقبل الفرض الصفري ولا يوجد فرق',
              'نرفض الفرض الصفري لوجود فرق ذي دلالة إحصائية بين المجموعتين',
              'التجربة فاشلة ويجب إعادتها',
              'الدواء فعال بنسبة 99.2% يقيناً',
            ],
            correctIndex: 1,
            explanationAr: 'لأن p = 0.008 أصغر من عتبة α = 0.05، نرفض فرضية انعدام الأثر H0.',
          },
        ],
      },
      {
        id: 'sci-quantum-optics',
        code: 'SCI-205',
        yearScopeAr: 'الفرقة الثانية والثالثة فيزياء وعلوم مواد',
        titleAr: 'الفيزياء الحديثة والكمية والبصريات وفيزياء الجوامد',
        titleEn: 'Quantum Physics, Optics & Solid-State Materials',
        summaryAr:
          'ازدواجية الموجة والجسيم، الظاهرة الكهروضوئية، تكميم مستويات الطاقة، ونظرية الحزم (Band Gap) في أشباه الموصلات والخلايا الشمسية.',
        understandingDimensionId: 'comprehension',
        lawsAndConcepts: [
          {
            nameAr: 'معادلة أينشتاين للظاهرة الكهروضوئية',
            nameEn: 'Photoelectric Effect',
            formulaOrSyntax: 'K_max = h·ν - Φ  (h = 6.626 × 10⁻³⁴ J·s)',
            meaningAr: 'انبعاث الإلكترون يتطلب تجاوز تردد الفوتون لعتبة دالة الشغل Φ بغض النظر عن شدة الضوء.',
            commonPitfallAr: 'الاعتقاد أن زيادة شدة ضوء أحمر ضعيف التردد ستحرر إلكترونات من معدن عتبته في البنفسجي.',
          },
          {
            nameAr: 'طول موجة دي برولي للمادة',
            nameEn: 'de Broglie Wavelength',
            formulaOrSyntax: 'λ = h / p = h / (m·v)',
            meaningAr: 'كل جسم متحرك له موجة مصاحبة، وتظهر خصائصها الميكروية بوضوح في المجهر الإلكتروني.',
            commonPitfallAr: 'إهمال التحويل للوحدات القياسية SI (eV إلى Joules بالضرب في 1.602×10⁻¹⁹).',
          },
        ],
        workedLab: {
          titleAr: 'حساب فجوة الطاقة البصرية (Band Gap) لخلية شمسية من السيليكون',
          scenarioAr:
            'السيليكون له فجوة طاقة E_g = 1.12 eV. ما أطول طول موجي للضوء يستطيع إثارة إلكترون وتوليد تيار في الخلية؟',
          stepsAr: [
            'حوّل الطاقة للجول أو استخدم الثابت المختصر: h·c ≈ 1240 eV·nm.',
            'λ_max = (h·c) / E_g = 1240 / 1.12 ≈ 1107 nm (في نطاق الأشعة تحت الحمراء القريبة).',
            'أي فوتون طوله الموجي أطول من 1107 nm سيمر دون توليد أزواج إلكترون-فجوة.',
          ],
          verificationRuleAr:
            'استخدام ثابت 1240 eV·nm يجنّبك أخطاء الأسس العشرية، مع مراجعة التحويل بالوحدات الدولية للتأكد.',
        },
        graduationIdeaAr: 'توصيف أغشية رقيقة من أشباه الموصلات بقياس طيف الامتصاص UV-Vis ورسم Tauc Plot.',
        deliverablesAr: ['منحنى الامتصاص الطيفي', 'حساب Tauc Band Gap', 'مقارنة أداء المادة مع المرجع المنشور'],
        quiz: [
          {
            id: 'sci-q2',
            questionAr: 'في الظاهرة الكهروضوئية، إذا زادت شدة الضوء الساقط مع ثبات تردده فوق تردد العتبة، فماذا يزيد؟',
            options: [
              'طاقة حركة الإلكترون الواحد',
              'عدد الإلكترونات المنبعثة في الثانية (شدة التيار الكهروضوئي)',
              'دالة الشغل للمعدن',
              'تردد العتبة للمعدن',
            ],
            correctIndex: 1,
            explanationAr: 'زيادة الشدة تعني زيادة عدد الفوتونات الساقطة، ما يحرر عدداً أكبر من الإلكترونات دون تغيير طاقة الفوتون الواحد.',
          },
        ],
      },
      {
        id: 'sci-chem-analytical',
        code: 'SCI-215',
        yearScopeAr: 'الفرقة الثانية والثالثة كيمياء',
        titleAr: 'الكيمياء الفيزيائية والتحليلية وطرق الفصل الآلي',
        titleEn: 'Physical, Analytical & Instrumental Chemistry',
        summaryAr:
          'طاقة جيبس الحرة وتلقائية التفاعلات، حسابات المحاليل المنظمة Buffers، المعايرة الجهدية، والكروماتوجرافيا والأطياف.',
        understandingDimensionId: 'practical_application',
        lawsAndConcepts: [
          {
            nameAr: 'معادلة طاقة جيبس الحرة',
            nameEn: 'Gibbs Free Energy',
            formulaOrSyntax: 'ΔG = ΔH - T·ΔS',
            meaningAr: 'تحدد تلقائية التفاعل كيميائياً (ΔG < 0 تلقائي، ΔG = 0 اتزان).',
            commonPitfallAr: 'طرح ΔS بوحدة J/(mol·K) من ΔH بوحدة kJ/mol دون توحيد الوحدات أو نسيان تحويل °C إلى K.',
          },
          {
            nameAr: 'معادلة هندرسون-هاسلبالخ للمحاليل المنظمة',
            nameEn: 'Henderson-Hasselbalch Equation',
            formulaOrSyntax: 'pH = pKa + log([A⁻] / [HA])',
            meaningAr: 'تضبط قيمة pH بدقة في التفاعلات الحيوية والمعملية وتوضح أن أقصى قدرة تنظيمية عند pH = pKa.',
            commonPitfallAr: 'قلب البسط والمقام بين الملح القاعدي والحمض الضعيف.',
          },
        ],
        workedLab: {
          titleAr: 'تحضير محلول منظم (Acetate Buffer) عند pH = 5.0',
          scenarioAr:
            'حمض الخليك له pKa = 4.76. ما النسبة المطلوبة بين أيون الأسيتات [A⁻] وحمض الخليك [HA]؟',
          stepsAr: [
            'طبّق المعادلة: 5.00 = 4.76 + log([A⁻]/[HA]).',
            'اطرح 4.76 من الطرفين: log([A⁻]/[HA]) = 0.24.',
            'خذ معكوس اللوغاريتم: [A⁻]/[HA] = 10^(0.24) ≈ 1.74 أي نحتاج 1.74 مول أسيتات لكل 1 مول حمض.',
          ],
          verificationRuleAr:
            'منطقياً: لأن pH (5.0) أكبر من pKa (4.76)، يجب أن يكون تركيز القاعدة المرافقة [A⁻] أكبر من تركيز الحمض [HA].',
        },
        graduationIdeaAr: 'تقدير العناصر الثقيلة في عينات مياه طبيعية باستخدام ICP-OES أو الامتصاص الذري AAS ومعايرته بمحاليل قياسية.',
        deliverablesAr: ['منحنى المعايرة القياسي R² ≥ 0.995', 'حساب حد الكشف LOD/LOQ', 'تقرير التحقق من العينة الضابطة Blank'],
        quiz: [
          {
            id: 'sci-q3',
            questionAr: 'متى يكون التفاعل الكيميائي تلقائياً عند جميع درجات الحرارة؟',
            options: [
              'عندما تكون ΔH > 0 وΔS < 0',
              'عندما تكون ΔH < 0 (طارد للحرارة) وΔS > 0 (زيادة عشوائية)',
              'عندما تساوي ΔG صفراً',
              'عندما تنخفض درجة الحرارة فقط لأي تفاعل',
            ],
            correctIndex: 1,
            explanationAr: 'إذا كان ΔH سالباً وΔS موجباً فسيكون المقدار ΔH - TΔS سالباً دائماً مهما تغيرت درجة الحرارة المطلقة T.',
          },
        ],
      },
      {
        id: 'sci-biochem-molecular',
        code: 'SCI-310',
        yearScopeAr: 'الفرقة الثالثة والرابعة كيمياء حيوية وبيولوجيا',
        titleAr: 'الكيمياء الحيوية، حركية الإنزيمات، والبيولوجيا الجزيئية',
        titleEn: 'Biochemistry, Enzyme Kinetics & Molecular Biology',
        summaryAr:
          'معادلة ميكايليس-مينتن وتثبيط الإنزيمات، تضاعف الـ DNA والنسخ والترجمة، وتقنيات PCR والفصل الكهربائي للجينات.',
        understandingDimensionId: 'comprehension',
        lawsAndConcepts: [
          {
            nameAr: 'معادلة ميكايليس-مينتن للإنزيمات',
            nameEn: 'Michaelis-Menten Kinetics',
            formulaOrSyntax: 'V0 = (V_max · [S]) / (K_m + [S])',
            meaningAr: 'ثابت K_m يساوي تركيز المادة المتفاعلة الذي يحقق نصف السرعة القصوى ويقيس ألفة الإنزيم لها.',
            commonPitfallAr: 'الاعتقاد أن زيادة K_m تعني ألفة أعلى؛ العكس صحيح: K_m الأصغر يعني ارتباطاً أقوى.',
          },
          {
            nameAr: 'التمييز بين التثبيط التنافسي وغير التنافسي',
            nameEn: 'Enzyme Inhibition Types',
            formulaOrSyntax: 'Competitive: V_max ثابت, K_m يرتفع | Non-comp: V_max ينخفض, K_m ثابت',
            meaningAr: 'التثبيط التنافسي يمكن التغلب عليه بزيادة تركيز الركيزة [S]، بعكس غير التنافسي.',
            commonPitfallAr: 'الخلط بين أثر المثبطين على المحورين في رسم Lineweaver-Burk.',
          },
        ],
        workedLab: {
          titleAr: 'تخطيط تجربة PCR وضبط درجات الحرارة الثلاث',
          scenarioAr:
            'نريد تضخيم مقطع جيني طوله 600 زوج قواعد باستخدام بادئات (Primers) درجة انصهارها Tm = 60°C.',
          stepsAr: [
            'التفكك (Denaturation): 94–95°C لفصل سلسلتي الـ DNA.',
            'الارتباط (Annealing): عادة أقل من Tm بـ 3–5 درجات (حوالي 55–57°C) لضمان ارتباط دقيق للبادئات.',
            'الاستطالة (Extension): 72°C بمعدل ~1000 زوج قواعد في الدقيقة لإنزيم Taq Polymerase (حوالي 40 ثانية هنا).',
          ],
          verificationRuleAr:
            'لا تنسَ إدراج عينة تحكم سلبية (No-Template Control) خالية من الـ DNA للتأكد من عدم تلوث المحاليل.',
        },
        graduationIdeaAr: 'تقييم النشاط المضاد للأكسدة والإنزيمات لمستخلصات نباتية طبيعية مع ربط النتائج بالتركيب الكيميائي.',
        deliverablesAr: ['حساب قيم IC50 وK_m', 'صور الهلام الكهربائي بالـ Ladder', 'تحليل إحصائي للعينات'],
        quiz: [
          {
            id: 'sci-q4',
            questionAr: 'في التثبيط الإنزيمي التنافسي (Competitive Inhibition)، ماذا يحدث لـ V_max وK_m الظاهري؟',
            options: [
              'ينخفض V_max ويبقى K_m ثابتاً',
              'يبقى V_max ثابتاً ويرتفع K_m الظاهري',
              'ينخفض كلاهما',
              'يرتفع كلاهما',
            ],
            correctIndex: 1,
            explanationAr: 'المثبط يتنافس على الموقع النشط؛ لذا عند تركيز عالٍ جداً من الركيزة نصل لنفس V_max لكن نحتاج تركيزاً أعلى للوصول لنصفها (K_m أكبر).',
          },
        ],
      },
      {
        id: 'sci-geo-env-gis',
        code: 'SCI-320',
        yearScopeAr: 'جيولوجيا وبيئة واستشعار عن بُعد',
        titleAr: 'الجيولوجيا الاستكشافية، الهيدروجيولوجيا، والاستشعار عن بُعد GIS',
        titleEn: 'Geology, Hydrogeology & Remote Sensing',
        summaryAr:
          'قانون دارسي للمياه الجوفية، تحليل الطبقات والمعادن، ومؤشرات الأقمار الصناعية (NDVI) لتقييم الغطاء النباتي والتأثير البيئي.',
        understandingDimensionId: 'curiosity',
        lawsAndConcepts: [
          {
            nameAr: 'قانون دارسي لتدفق المياه الجوفية',
            nameEn: "Darcy's Law",
            formulaOrSyntax: 'Q = -K · A · (dh / dl)',
            meaningAr: 'يربط معدل تدفق المياه الجوفية بمعامل النفاذية الهيدروليكية K والميل الهيدروليكي.',
            commonPitfallAr: 'الخلط بين السرعة الدارسية الظاهرية (v = Q/A) والسرعة الفعلية للمياه داخل المسام (v_actual = v / n).',
          },
          {
            nameAr: 'مؤشر الغطاء النباتي القياسي من صور الأقمار الصناعية',
            nameEn: 'NDVI Index',
            formulaOrSyntax: 'NDVI = (NIR - Red) / (NIR + Red)',
            meaningAr: 'يتراوح بين -1 و+1؛ القيم الموجبة العالية (0.4–0.8) تدل على غطاء نباتي سليم كثيف.',
            commonPitfallAr: 'استخدام نطاقات صور غير معايرة إشعاعياً (TOA Reflectance) عند مقارنة سنوات مختلفة.',
          },
        ],
        workedLab: {
          titleAr: 'متابعة صحة محصول زراعي أو محمية عبر مؤشر NDVI',
          scenarioAr:
            'في صورة فضائية Sentinel-2 لبقعة زراعية كانت قيمة انعكاس الأشعة تحت الحمراء القريبة NIR = 0.52 والأحمر Red = 0.08.',
          stepsAr: [
            'احسب البسط: NIR - Red = 0.52 - 0.08 = 0.44.',
            'احسب المقام: NIR + Red = 0.52 + 0.08 = 0.60.',
            'الناتج: NDVI = 0.44 / 0.60 ≈ 0.733 وهي قيمة ممتازة تدل على نبات صحي غني بالكلوروفيل.',
          ],
          verificationRuleAr:
            'قارن نتيجة القمر الصناعي دائماً بعينات تحقق أرضية (Ground Truthing) وقيم ملوحة ورطوبة التربة.',
        },
        graduationIdeaAr: 'خريطة استشعار عن بُعد ونظم معلومات جغرافية لتتبع تملح التربة أو استكشاف خزانات المياه الجوفية.',
        deliverablesAr: ['خرائط GIS متعددة الطبقات', 'تحليل زمني لمؤشر NDVI', 'تقرير تقييم الأثر البيئي EIA'],
        quiz: [
          {
            id: 'sci-q5',
            questionAr: 'ما وظيفة القسمة على المسامية الفعالة (n) عند حساب السرعة الحقيقية للمياه الجوفية من قانون دارسي؟',
            options: [
              'لأن المياه تجري في الفراغات المسامية فقط وليس في كامل مساحة الصخر المصمت',
              'لزيادة عمق البئر',
              'لتقليل درجة حرارة الماء',
              'لا توجد علاقة بالمسامية',
            ],
            correctIndex: 0,
            explanationAr: 'بما أن المياه تتحرك عبر المسام المتصلة فقط، فإن المساحة الفعلية للعبور هي n·A؛ لذا تصبح السرعة الحقيقية أكبر: v_seepage = q / n.',
          },
        ],
      },
    ],
  },

  // =========================================================
  // 3. FACULTY OF COMPUTERS & INFORMATION (كلية حاسبات ومعلومات)
  // =========================================================
  {
    id: 'computers_ai',
    titleAr: 'كلية حاسبات ومعلومات — الخوارزميات وهندسة البرمجيات والذكاء الاصطناعي',
    titleEn: 'Faculty of Computers & Information (CS / IS / AI)',
    shortLabelAr: 'حاسبات ومعلومات',
    taglineAr: 'هياكل بيانات · نظم تشغيل وشبكات · قواعد بيانات · أمن برمجيات · تعلم الآلة',
    philosophyAr:
      'البرمجة الحقيقية ليست مجرد كتابة كود يعمل على مثال صغير؛ مهندس البرمجيات وعلوم الحاسب يصمم خوارزمية بكفاءة O(n log n)، وقواعد بيانات متزنة، ونظاماً آمناً قابلاً للتوسع.',
    coverImage: '/images/ict_g5_cover_1796093128476.jpg',
    imageAlt: 'كلية حاسبات ومعلومات وعلوم البيانات في منصة محور',
    accentHex: '#0B6E7A',
    pdfFileName: 'MIHWAR_University_CS_AI_Handbook.pdf',
    departmentsAr: [
      'علوم الحاسب (CS)',
      'نظم المعلومات (IS)',
      'الذكاء الاصطناعي وعلوم البيانات (AI & DS)',
      'تكنولوجيا المعلومات والأمن السيبراني (IT & Security)',
    ],
    aiSafetyPolicyAr:
      'لا تنسخ كوداً يولّده الذكاء الاصطناعي إلى مشروع إنتاجي قبل مراجعته أمنياً (SQL Injection / XSS / تسريب المفاتيح)، وكتابة اختبارات وحدة Unit Tests وقياس تعقيد الزمن.',
    modules: [
      {
        id: 'cs-dsa-complexity',
        code: 'CS-201',
        yearScopeAr: 'الفرقة الأولى والثانية (أساس كل التخصصات)',
        titleAr: 'هياكل البيانات والخوارزميات وتحليل التعقيد الزمني',
        titleEn: 'Data Structures, Algorithms & Big-O Analysis',
        summaryAr:
          'تحليل Big-O، الأشجار والرسوم البيانية (BFS/DFS/Dijkstra)، البرمجة الديناميكية Dynamic Programming، وموازنة الوقت بالذاكرة عبر Hashing.',
        understandingDimensionId: 'thinking_analysis',
        lawsAndConcepts: [
          {
            nameAr: 'مقياس التعقيد الزمني Big-O',
            nameEn: 'Asymptotic Time Complexity',
            formulaOrSyntax: 'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)',
            meaningAr: 'يصف كيف ينمو زمن تنفيذ الخوارزمية كلما كبر حجم المدخلات n إلى ملايين السجلات.',
            commonPitfallAr: 'اختيار حلقتين متداخلتين O(n²) على مليون سجل (~10¹² عملية) بدلاً من Hash Map O(n).',
          },
          {
            nameAr: 'خوارزمية ديكسترا لأقصر مسار',
            nameEn: "Dijkstra's Shortest Path",
            formulaOrSyntax: 'O((V + E) log V) using Min-Heap',
            meaningAr: 'تحسب أقصر مسار في شبكة طرق أو شبكات حاسب بأوزان موجبة.',
            commonPitfallAr: 'تطبيق ديكسترا على رسم بياني يحتوي أوزاناً سالبة (هنا نستخدم Bellman-Ford).',
          },
        ],
        workedLab: {
          titleAr: 'تحويل بحث عن أرقام أزواج مجموعها يساوي هدفاً من O(n²) إلى O(n)',
          scenarioAr:
            'لدينا مصفوفة فيها مليون رقم ونريد إيجاد زوجين مجموعهما target = 100 بسرعة لحظية.',
          stepsAr: [
            'الحل الساذج بحلقتين متداخلتين يستغرق نصف تريليون مقارنة O(n²) ويتجمد النظام.',
            'الحل الهندسي: أنشئ Hash Set / Map للمرور على المصفوفة مرة واحدة.',
            'لكل عنصر x، تحقق في زمن O(1) هل (target - x) موجود في الـ Set؛ وإلا أضف x للـ Set. الزمن الكلي يصبح O(n).',
          ],
          verificationRuleAr:
            'اختبر الحالات الحدية دائماً (Edge Cases): مصفوفة فارغة، تكرار نفس الرقم (مثل 50 + 50)، وأرقام سالبة.',
        },
        graduationIdeaAr: 'محرك توجيه طرق ومواصلات بالزمن الحقيقي يعتمد على A* Search وبيانات OpenStreetMap.',
        deliverablesAr: ['تحليل زمن وذاكرة مقارن (Benchmarks)', 'اختبارات وحدة للحالات الحدية', 'كود نظيف موثق'],
        quiz: [
          {
            id: 'cs-q1',
            questionAr: 'لديك قائمة مرتبة تضم 1,000,000 طالب. كم خطوة مقارنة تقريباً يحتاج البحث الثنائي Binary Search في أسوأ حالة؟',
            options: ['500,000 خطوة', '1,000,000 خطوة', 'حوالي 20 خطوة فقط (log₂ n)', '100,000 خطوة'],
            correctIndex: 2,
            explanationAr: 'لأن 2²⁰ ≈ 1,048,576، يقسّم البحث الثنائي المجال للنصف في كل خطوة ليصل للهدف في ~20 مقارنة فقط O(log n).',
          },
          {
            id: 'cs-q2',
            questionAr: 'متى تفشل خوارزمية Dijkstra في إعطاء المسار الأقصر الصحيح؟',
            options: [
              'عندما يكون الرسم غير موجه',
              'عند وجود حواف ذات أوزان سالبة (Negative Edge Weights)',
              'عندما يزيد عدد العقد عن 100',
              'عند استخدام Min-Heap',
            ],
            correctIndex: 1,
            explanationAr: 'ديكسترا تفترض أن إضافة حافة جديدة لا تقلل التكلفة التراكمية؛ وجود أوزان سالبة يكسر هذا الافتراض.',
          },
        ],
      },
      {
        id: 'cs-os-networks',
        code: 'CS-301',
        yearScopeAr: 'الفرقة الثانية والثالثة',
        titleAr: 'نظم التشغيل، التزامن، ومعمارية الشبكات الحديثة',
        titleEn: 'Operating Systems, Concurrency & Computer Networks',
        summaryAr:
          'الفرق بين Process وThread، شروط الجمود Deadlock الأربعة، الذاكرة الافتراضية، ومصافحة TCP/TLS وبروتوكولات الويب.',
        understandingDimensionId: 'comprehension',
        lawsAndConcepts: [
          {
            nameAr: 'شروط الجمود الأربعة (Coffman Conditions)',
            nameEn: '4 Deadlock Conditions',
            formulaOrSyntax: 'Mutual Exclusion + Hold & Wait + No Preemption + Circular Wait',
            meaningAr: 'لا يحدث الجمود أبداً إلا إذا اجتمعت الشروط الأربعة معاً؛ كسر شرط واحد يمنع الجمود تماماً.',
            commonPitfallAr: 'طلب الأقفال (Locks) بترتيب عشوائي بين الخيوط مما يخلق دورة انتظار مغلقة.',
          },
          {
            nameAr: 'مصافحة TCP الثلاثية',
            nameEn: 'TCP 3-Way Handshake',
            formulaOrSyntax: 'Client: SYN → Server: SYN-ACK → Client: ACK',
            meaningAr: 'تأسيس اتصال موثوق ومرتب الحزم قبل نقل بيانات HTTP/TLS.',
            commonPitfallAr: 'الخلط بين TCP المضمون الترتيب وUDP الأسرع للبث المباشر والألعاب بدون ضمان وصول.',
          },
        ],
        workedLab: {
          titleAr: 'منع الجمود (Deadlock Prevention) في نظام تحويل بنكي متزامن',
          scenarioAr:
            'خيط A يحول من حساب 1 إلى 2، وفي نفس اللحظة خيط B يحول من حساب 2 إلى 1؛ لو حجز كل منهما الحساب الأول فسيقف النظام.',
          stepsAr: [
            'تحديد السبب: تحقق شرط Circular Wait لأن الترتيب مختلف بين الخيطين.',
            'الحل: فرض ترتيب عالمي للأقفال (Lock Ordering): اقفل دائماً الحساب ذا الرقم الأصغر أولاً (min(id1, id2)).',
            'النتيجة: كلا الخيطين يحاول قفل حساب 1 أولاً، فينجح أحدهما ويكمل ثم يمر الآخر دون تجمد.',
          ],
          verificationRuleAr:
            'اختبر التزامن بأدوات Race Detector وأضف Timeouts للأقفال الموزعة.',
        },
        graduationIdeaAr: 'بناء موازن أحمال (Reverse Proxy / Load Balancer) غير متزامن مع مراقبة الصحة Health Checks.',
        deliverablesAr: ['مخطط حالة الخيوط والذاكرة', 'قياس زمن الاستجابة Latency P95', 'محاكاة قطع الاتصال وإعادته'],
        quiz: [
          {
            id: 'cs-q3',
            questionAr: 'ما الشرط الذي نكسره عند إجبار كل الخيوط على حجز الموارد بترتيب تصاعدي ثابت لأرقامها؟',
            options: ['الاستبعاد المتبادل', 'الانتظار الدائري (Circular Wait)', 'عدم القابلية للمقاطعة', 'التزامن الموزع'],
            correctIndex: 1,
            explanationAr: 'فرض ترتيب موحد يستحيل معه تشكل حلقة انتظار مغلقة بين الخيوط.',
          },
        ],
      },
      {
        id: 'cs-databases-system-design',
        code: 'IS-305',
        yearScopeAr: 'الفرقة الثانية والثالثة (CS وIS)',
        titleAr: 'قواعد البيانات، الفهرسة، وتصميم النظم الموزعة',
        titleEn: 'Databases, Indexing & Scalable System Design',
        summaryAr:
          'التطبيع من 1NF إلى BCNF، معاملات ACID، الفهرسة عبر B-Tree، وتقليل الحمل بالكاش والتقسيم (Caching & Sharding).',
        understandingDimensionId: 'practical_application',
        lawsAndConcepts: [
          {
            nameAr: 'خصائص معاملات قواعد البيانات ACID',
            nameEn: 'ACID Guarantees',
            formulaOrSyntax: 'Atomicity · Consistency · Isolation · Durability',
            meaningAr: 'تضمن أن العملية المالية إما تنفذ بالكامل أو تتراجع Rollback دون ترك نصف عملية مكسورة.',
            commonPitfallAr: 'تنفيذ خصم وإضافة الرصيد في استعلامين منفصلين بدون Transaction.',
          },
          {
            nameAr: 'الفهرسة وتكلفة القراءة مقابل الكتابة',
            nameEn: 'B-Tree Indexing Tradeoff',
            formulaOrSyntax: 'SELECT O(log n) vs INSERT/UPDATE overhead',
            meaningAr: 'الفهرس يسرّع الاستعلامات آلاف المرات لكنه يبطئ الإضافة والتعديل لأن الشجرة تُحدَّث مع كل سطر.',
            commonPitfallAr: 'إنشاء فهارس على كل الأعمدة دون فحص خطة التنفيذ EXPLAIN ANALYZE.',
          },
        ],
        workedLab: {
          titleAr: 'تسريع استعلام طلبات بطيء من 2.4 ثانية إلى 4 مللي ثانية',
          scenarioAr:
            'جدول orders فيه 5 ملايين سجل، والاستعلام `WHERE user_id = ? AND status = ? ORDER BY created_at DESC` يستغرق 2.4 ثانية.',
          stepsAr: [
            'شغّل `EXPLAIN ANALYZE` فتجد Sequential Scan يقرأ الجدول كله.',
            'أنشئ فهرساً مركباً (Composite Index) بترتيب المساواة ثم الترتيب: `(user_id, status, created_at DESC)`.',
            'أعد تشغيل `EXPLAIN ANALYZE` لتتحقق من تحول الخطة إلى Index Scan في أقل من 5ms.',
          ],
          verificationRuleAr:
            'تذكر قاعدة اختيار الأعمدة في الفهرس المركب: أعمدة المساواة (=) أولاً ثم النطاق/الترتيب.',
        },
        graduationIdeaAr: 'منصة تجارة إلكترونية أو طبية عالية التحمل تدعم الكاش Redis والبحث المفهرس والنسخ الاحتياطي.',
        deliverablesAr: ['مخطط ERD مطبّع حتى 3NF', 'تقرير خطط EXPLAIN قبل وبعد الفهرسة', 'اختبار ضغط Load Test'],
        quiz: [
          {
            id: 'cs-q4',
            questionAr: 'في عملية تحويل رصيد بين حسابين، ما الخاصية في ACID التي تمنع خصم المال من المرسل دون إضافته للمستلم عند انقطاع الكهرباء؟',
            options: ['Isolation', 'Atomicity (الذرية)', 'Normalization', 'Sharding'],
            correctIndex: 1,
            explanationAr: 'الذرية Atomicity تعني الكل أو لا شيء؛ إذا فشل أي جزء من المعاملة يتراجع النظام للحالة الأصلية.',
          },
        ],
      },
      {
        id: 'cs-swe-security',
        code: 'CS-315',
        yearScopeAr: 'الفرقة الثالثة والرابعة',
        titleAr: 'هندسة البرمجيات الآمنة، واجهات APIs، وأمن التطبيقات OWASP',
        titleEn: 'Software Engineering, APIs & OWASP Security',
        summaryAr:
          'بناء معمارية نظيفة قابلة للاختبار، تصميم REST APIs، تأمين المصادقة، ومنع ثغرات حقن SQL وXSS وتسريب المفاتيح.',
        understandingDimensionId: 'independence',
        lawsAndConcepts: [
          {
            nameAr: 'منع ثغرة حقن قواعد البيانات (SQL Injection)',
            nameEn: 'Parameterized Queries',
            formulaOrSyntax: 'SELECT * FROM users WHERE email = $1  (NOT string concat)',
            meaningAr: 'يفصل بنية أمر SQL عن بيانات المستخدم تماماً فلا يستطيع المهاجم تغيير منطق الاستعلام.',
            commonPitfallAr: 'دمج مدخلات المستخدم نصياً داخل SQL أو raw HTML (`dangerouslySetInnerHTML`).',
          },
          {
            nameAr: 'تحديد الصلاحيات على الخادم (Server-Side AuthZ)',
            nameEn: 'Access Control Enforcement',
            formulaOrSyntax: 'req.user.id === resource.ownerId (Server Verified)',
            meaningAr: 'لا تثق أبداً في أزرار الواجهة أو معرفات ID مرسلة من المتصفح دون فحص الملكية في الخادم.',
            commonPitfallAr: 'الاكتفاء بإخفاء زر الإدارة في React وترك مسار الـ API مفتوحاً بدون توكن.',
          },
        ],
        workedLab: {
          titleAr: 'مراجعة أمنية لمسار REST API قبل النشر',
          scenarioAr:
            'تطبيق يعرض تفاصيل فاتورة العميل عبر الرابط `/api/orders/:id` بمجرد تمرير رقم الفاتورة.',
          stepsAr: [
            'ثغرة IDOR محتملة: أي مستخدم يمكنه تغيير رقم الفاتورة لرؤية فواتير غيره.',
            'أضف وسيط تحقق من التوكن (Auth Middleware) واستخرج معرف المستخدم الحقيقي من الخادم.',
            'قيّد الاستعلام بشرط `WHERE id = $1 AND user_id = $2` أو تحقق من كونه Admin.',
          ],
          verificationRuleAr:
            'نفّذ اختبارات آلية تتأكد من رجوع 401/403 عند محاولة الوصول لمورد غير مملوك للمستخدم.',
        },
        graduationIdeaAr: 'تطبيق متكامل بمعمارية نظيفة مع اختبارات آلية CI/CD ومراجعة أمنية شاملة ضد OWASP Top 10.',
        deliverablesAr: ['توثيق OpenAPI للواجهات', 'مصفوفة اختبارات الوحدة والتكامل', 'تقرير فحص الثغرات الأمنية'],
        quiz: [
          {
            id: 'cs-q5',
            questionAr: 'ما الطريقة القياسية الجذرية لمنع ثغرة حقن قواعد البيانات SQL Injection؟',
            options: [
              'تلوين حقل الإدخال بالأحمر',
              'استخدام الاستعلامات ذات المعاملات (Parameterized Queries / Prepared Statements)',
              'منع المسافات في الواجهة فقط',
              'إخفاء رسالة الخطأ من المتصفح فقط',
            ],
            correctIndex: 1,
            explanationAr: 'الاستعلامات ذات المعاملات تعامل المدخلات كبيانات صرفة لا يمكن تفسيرها كأوامر SQL تنفيذية.',
          },
        ],
      },
      {
        id: 'cs-ml-ai',
        code: 'AI-401',
        yearScopeAr: 'الفرقة الثالثة والرابعة (تخصص AI وDS)',
        titleAr: 'تعلم الآلة، التعلم العميق، وبناء أنظمة الذكاء الاصطناعي وتقييمها',
        titleEn: 'Machine Learning, Deep Learning & AI Evaluation',
        summaryAr:
          'موازنة الانحياز والتباين Bias-Variance، الانحدار التدريجي Gradient Descent، مقاييس التقييم الدقيقة (F1 / ROC-AUC)، وتصميم أنظمة RAG.',
        understandingDimensionId: 'curiosity',
        lawsAndConcepts: [
          {
            nameAr: 'دقة التنبؤ مقابل الاستدعاء (Precision & Recall)',
            nameEn: 'Classification Metrics Beyond Accuracy',
            formulaOrSyntax: 'Precision = TP/(TP+FP) | Recall = TP/(TP+FN) | F1 = 2PR/(P+R)',
            meaningAr: 'في الفئات غير المتوازنة (مثل كشف السرطان أو الاحتيال 1%)، الدقة Accuracy خادعة ومقياس F1/Recall هو الحاسم.',
            commonPitfallAr: 'الاحتفال بدقة 99% على بيانات فيها 99% حالات سليمة ونموذج يتنبأ دائماً بـ "سليم"!',
          },
          {
            nameAr: 'قاعدة تقسيم البيانات ومنع تسربها',
            nameEn: 'Data Leakage Prevention',
            formulaOrSyntax: 'Split (Train/Val/Test) BEFORE Scaling/Imputing',
            meaningAr: 'حساب المتوسط أو التطبيع على كل البيانات قبل التقسيم يسرّب معلومات الاختبار إلى التدريب.',
            commonPitfallAr: 'رؤية نتائج ممتازة في التدريب وانهيار النموذج تماماً في الإنتاج.',
          },
        ],
        workedLab: {
          titleAr: 'تشخيص ظاهرة Overfitting في نموذج تصنيف صور طبية',
          scenarioAr:
            'نموذج شبكة عصبية حقق دقة 98% على بيانات التدريب لكنه لم يتجاوز 67% على بيانات التحقق Validation.',
          stepsAr: [
            'التشخيص: التباين عالٍ (High Variance / Overfitting)؛ النموذج حفظ ضوضاء بيانات التدريب.',
            'العلاج الهندسي: أضف Data Augmentation، وزد Regularization (Dropout / Weight Decay)، واستخدم Early Stopping.',
            'تحقق من توزان الفئات وراجع مصفوفة الالتباس Confusion Matrix وF1-Score.',
          ],
          verificationRuleAr:
            'لا تعتمد أبداً على رقم Accuracy وحده؛ افحص Recall للفئة الحرجة ومنحنى Loss بين التدريب والتحقق.',
        },
        graduationIdeaAr: 'نظام RAG محكم موثق المصادر لبيانات طبية أو هندسية عربية مع تقييم آلي لمعدل الهلوسة Hallucination Rate.',
        deliverablesAr: ['خط أنابيب تدريب خالٍ من التسرب', 'مصفوفة الالتباس وتقرير F1', 'تقرير تقييم الموثوقية والأمان'],
        quiz: [
          {
            id: 'cs-q6',
            questionAr: 'في نظام طبي لفحص مرض نادر يصيب 1% فقط من الناس، أي مقياس أكثر خطورة أن يتدنى؟',
            options: [
              'Accuracy الإجمالية',
              'Recall (الحساسية لاكتشاف الحالات المصابة فعلاً دون تفويتها)',
              'حجم ملف الصورة',
              'عدد الأعمدة',
            ],
            correctIndex: 1,
            explanationAr: 'تدني Recall يعني تصنيف مرضى حقيقيين خطأً على أنهم أصحاء (False Negatives)، وهو أخطر خطأ طبياً.',
          },
        ],
      },
    ],
  },

  // =========================================================
  // 4. BUSINESS, FINANCE & ECONOMICS (إدارة الأعمال والاقتصاد والتمويل)
  // =========================================================
  {
    id: 'business_econ',
    titleAr: 'كلية إدارة الأعمال والاقتصاد والتمويل (Credit-Hour Business)',
    titleEn: 'Faculty of Business, Finance & Economics',
    shortLabelAr: 'إدارة الأعمال والاقتصاد',
    taglineAr: 'المحاسبة المالية · التمويل المؤسسي NPV/WACC · الاقتصاد · التسويق وسلاسل الإمداد',
    philosophyAr:
      'أكثر من 70% من أسئلة إدارة الأعمال والاقتصاد في الجامعات الخاصة والحكومية (أقسام اللغة الإنجليزية) تقيس قدرتك على قراءة القوائم المالية، حساب جدوى الاستثمار NPV/IRR، وفهم حساسية السوق؛ وليس حفظ التعريفات.',
    coverImage: '/images/university_business_finance.jpg',
    imageAlt: 'قاعة إدارة الأعمال والتمويل والاقتصاد في منصة مِحور الجامعية',
    accentHex: '#B45309',
    pdfFileName: 'MIHWAR_University_Business_Management_Handbook.pdf',
    departmentsAr: [
      'إدارة الأعمال والتمويل (Finance & Investment)',
      'المحاسبة والمراجعة (Accounting & IFRS)',
      'الاقتصاد والسياسات المالية (Economics)',
      'التسويق وسلاسل الإمداد (Marketing & SCM)',
    ],
    aiSafetyPolicyAr:
      'يُحظر اعتماد أي توقع مالي أو تقييم شركة يولده الذكاء الاصطناعي دون مراجعة افتراضات التدفقات النقدية الحرة (FCF)، ومعدل الخصم (WACC)، والمستندات المحاسبية المدققة.',
    modules: [
      {
        id: 'bus-financial-accounting',
        code: 'ACC-101',
        yearScopeAr: 'الفرقة الأولى والثانية (إدارة / تجارة إنجليزي)',
        titleAr: 'المحاسبة المالية، القوائم الثلاث، ونسب السيولة والربحية',
        titleEn: 'Financial Accounting, Statements & Ratio Diagnostics',
        summaryAr:
          'فهم الربط الدقيق بين قائمة الدخل (Income Statement) والميزانية (Balance Sheet) والتدفقات النقدية (Cash Flow)، وكشف الشركات التي تحقق ربحاً ورقياً لكنها تعاني أزمة سيولة.',
        understandingDimensionId: 'thinking_analysis',
        lawsAndConcepts: [
          {
            nameAr: 'المعادلة المحاسبية الأساسية والفرق بين الربح والكاش',
            nameEn: 'Accounting Equation & Working Capital Cycle',
            formulaOrSyntax:
              'Assets = Liabilities + Equity  |  OCF = Net Income + Depreciation − ΔNWC',
            meaningAr:
              'الربح المحاسبي يعتمد على الاستحقاق (Accrual)، بينما التدفق النقدي التشغيلي يقيس السيولة الحقيقية بعد خصم الزيادة في المخزون وحسابات العملاء.',
            commonPitfallAr:
              'تجاهل تأثير زيادة المبيعات الآجلة (Accounts Receivable) على التدفق النقدي، مما يؤدي لإفلاس شركات "رابحة دفترياً".',
          },
          {
            nameAr: 'مؤشرات السيولة والرفع المالي والعائد على حقوق الملكية',
            nameEn: 'Current Ratio, ROE & DuPont Identity',
            formulaOrSyntax:
              'Current Ratio = CA / CL  |  ROE = Net Margin × Asset Turnover × Equity Multiplier',
            meaningAr:
              'تحليل دوبونت (DuPont) يكشف هل جاء العائد المرتفع من كفاءة التشغيل والربحية أم من الاقتراض المفرط (الرفع المالي).',
            commonPitfallAr:
              'اعتبار ارتفاع ROE دائماً علامة صحة، رغم أنه قد ينتج عن ديون خطيرة تخفض حقوق الملكية في المقام.',
          },
        ],
        workedLab: {
          titleAr: 'تحليل شركة رابحة دفترياً تواجه أزمة نقدية (Working Capital Trap)',
          scenarioAr:
            'حققت شركة صافي ربح 500,000 جنيه مع إهلاك 100,000 جنيه، لكن المخزون زاد بـ 350,000 جنيه ومستحقات العملاء الآجلة زادت بـ 400,000 جنيه، بينما زادت مستحقات الموردين بـ 80,000 جنيه فقط. ما صافي التدفق النقدي التشغيلي OCF؟',
          stepsAr: [
            '1. احسب التغير في رأس المال العامل (ΔNWC) = (350,000 + 400,000) − 80,000 = +670,000 جنيه.',
            '2. احسب التدفق النقدي التشغيلي: OCF = 500,000 + 100,000 − 670,000 = −70,000 جنيه.',
            '3. الاستنتاج: رغم الربح الدفتري نصف مليون جنيه، خسرت الشركة 70 ألف جنيه نقداً بسبب تجميد السيولة في المخزون والآجل.',
          ],
          verificationRuleAr:
            'أضف المصروفات غير النقدية (الإهلاك) واطرح أي زيادة في الأصول المتداولة غير النقدية ثم أضف الزيادة في الالتزامات المتداولة.',
        },
        graduationIdeaAr: 'بناء لوحة تشخيص مالي تفاعلية لشركات مقيدة بالبورصة باستخدام نسب DuPont و Altman Z-Score.',
        deliverablesAr: ['دفتر قوائم متوازن المعادلات', 'تقرير تحليل فجوة السيولة', 'توصية ائتمانية مدعومة بالأرقام'],
        quiz: [
          {
            id: 'bus-q1',
            questionAr:
              'إذا اشترت شركة بضاعة للمخزون بمبلغ 200 ألف جنيه نقداً، ما الأثر الفوري على إجمالي الأصول؟',
            options: [
              'يزداد بمقدار 200 ألف جنيه',
              'يقل بمقدار 200 ألف جنيه',
              'لا يتغير إجمالي الأصول (تحويل أصل نقدي إلى أصل مخزون)',
              'ترتفع الالتزامات المتداولة',
            ],
            correctIndex: 2,
            explanationAr: 'زادت قيمة المخزون (+200 ألف) ونقصت النقدية بنفس القيمة (-200 ألف) داخل جانب الأصول نفسه.',
          },
          {
            id: 'bus-q2',
            questionAr:
              'في تحليل DuPont، ما المكونات الثلاثة التي تفسر العائد على حقوق الملكية ROE؟',
            options: [
              'سعر الفائدة والتضخم والضرائب فقط',
              'هامش صافي الربح × معدل دوران الأصول × مضاعف حقوق الملكية',
              'النقدية ÷ الديون قصيرة الأجل',
              'الإهلاك + الأرباح المحتجزة',
            ],
            correctIndex: 1,
            explanationAr: 'تفكيك DuPont يفصل بين الربحية (Net Margin) والكفاءة (Asset Turnover) والتمويل بالديون (Leverage).',
          },
        ],
      },
      {
        id: 'bus-corporate-finance',
        code: 'FIN-202',
        yearScopeAr: 'الفرقة الثانية والثالثة (Finance / Case Studies)',
        titleAr: 'التمويل المؤسسي، القيمة الزمنية للنقود، وNPV وWACC',
        titleEn: 'Corporate Finance: TVM, NPV, IRR & Capital Budgeting',
        summaryAr:
          'إتقان تقييم المشروعات الاستثمارية بخصم التدفقات النقدية، وحساب تكلفة رأس المال المرجحة WACC، ونقطة التعادل التشغيلية.',
        understandingDimensionId: 'practical_application',
        lawsAndConcepts: [
          {
            nameAr: 'صافي القيمة الحالية ومتوسط تكلفة رأس المال المرجح',
            nameEn: 'NPV Rule & WACC Tax Shield',
            formulaOrSyntax:
              'NPV = Σ [CF_t / (1 + r)^t] − C0  |  WACC = (E/V)Ke + (D/V)Kd(1 − T)',
            meaningAr:
              'المشروع يُقبل اقتصادياً فقط إذا حقق NPV موجباً بعد خصم عوائده بمعدل WACC، مع خصم الوفر الضريبي للفوائد (1−T).',
            commonPitfallAr:
              'الاعتماد على IRR وحده في المشروعات المتعارضة (Mutually Exclusive) مختلفة الحجم أو التي تتغير إشارات تدفقاتها مرتين.',
          },
          {
            nameAr: 'نقطة التعادل بالوحدات والمبيعات',
            nameEn: 'Contribution Margin & Break-Even Point',
            formulaOrSyntax: 'BEP (Units) = Fixed Costs / (Price − Variable Cost per Unit)',
            meaningAr:
              'تحدد الحد الأدنى للمبيعات اللازم لتغطية التكاليف الثابتة قبل بدء تحقيق أي ربح تشغيلي.',
            commonPitfallAr: 'الخلط بين هامش المساهمة (Contribution Margin) وإجمالي الإيراد في المقام.',
          },
        ],
        workedLab: {
          titleAr: 'حساب NPV وقرار القبول الاستثماري لمشروع خط تعبئة',
          scenarioAr:
            'خط إنتاج تكلفته الأولية C0 = 100,000 جنيه، ويحقق تدفقاً نقدياً سنوياً 45,000 جنيه لمدة 3 سنوات بمعدل خصم r = 10%. هل نقبل المشروع؟',
          stepsAr: [
            '1. القيمة الحالية للسنة الأولى = 45,000 / 1.1 = 40,909 جنيه.',
            '2. السنة الثانية = 45,000 / 1.21 = 37,190 جنيه، والثالثة = 45,000 / 1.331 = 33,809 جنيه.',
            '3. مجموع القيم الحالية PV = 111,908 جنيه ← إذن NPV = 111,908 − 100,000 = +11,908 جنيه (> 0، المشروع مقبول).',
          ],
          verificationRuleAr:
            'تأكد دائماً من خصم كل تدفق نقدي مستقبلي قبل الجمع؛ الجنيه في السنة الثالثة يساوي أقل من الجنيه اليوم.',
        },
        graduationIdeaAr: 'نموذج تقييم مالي كامل DCF لشركة تكنولوجيا ناشئة مع تحليل حساسية معدل الخصم والنمو.',
        deliverablesAr: ['جدول تدفقات نقدية مخصومة DCF', 'حساب WACC موثق الضرائب', 'مصفوفة حساسية 3×3'],
        quiz: [
          {
            id: 'bus-q3',
            questionAr:
              'إذا تعارض تصنيف مشروعين متنافيين (Mutually Exclusive) بين مؤشر NPV ومؤشر IRR، أيّهما المعيار العلمي الأدق لتعظيم ثروة المساهمين؟',
            options: ['IRR دائماً', 'NPV لأنه يقيس القيمة المضافة المطلقة بالجنيه', 'فترة الاسترداد فقط', 'إجمالي المبيعات'],
            correctIndex: 1,
            explanationAr: 'مؤشر NPV يفترض إعادة الاستثمار عند تكلفة رأس المال الحقيقية WACC ويقيس حجم الثروة المضافة مباشرة.',
          },
        ],
      },
      {
        id: 'bus-economics',
        code: 'ECO-204',
        yearScopeAr: 'الفرقة الأولى والثانية (Micro & Macro)',
        titleAr: 'الاقتصاد الجزئي والكلي: المرونة، التوازن، والتضخم وأسعار الفائدة',
        titleEn: 'Micro & Macroeconomics: Elasticity, Market Structure & Policy',
        summaryAr:
          'تحليل سلوك المستهلك والمنتج، مرونة الطلب السعرية وعلاقتها بإيراد الشركة، ودور السياسة النقدية والمالية في ضبط التضخم والنمو.',
        understandingDimensionId: 'comprehension',
        lawsAndConcepts: [
          {
            nameAr: 'مرونة الطلب السعرية وقرار رفع السعر',
            nameEn: 'Price Elasticity of Demand (PED)',
            formulaOrSyntax: 'PED = (% ΔQuantity) / (% ΔPrice)  |  Profit Max: MR = MC',
            meaningAr:
              'إذا كان الطلب غير مرن (|PED| < 1)، فإن رفع السعر يزيد إجمالي الإيرادات؛ وإذا كان مرناً (|PED| > 1)، فإن رفع السعر يخفض الإيرادات.',
            commonPitfallAr: 'الظن بأن رفع السعر يرفع المبيعات أو الإيراد دائماً دون قياس حساسية العملاء.',
          },
          {
            nameAr: 'معدل الفائدة الحقيقي ومعادلة فيشر',
            nameEn: 'Fisher Equation & Monetary Transmission',
            formulaOrSyntax: 'Real Interest Rate ≈ Nominal Rate − Inflation Rate',
            meaningAr: 'تحدد القوة الشرائية الفعلية للعوائد والقروض في فترات التضخم المرتفع.',
            commonPitfallAr: 'تجاهل التضخم عند مقارنة عوائد الشهادات البنكية أو الاستثمارات طويلة الأجل.',
          },
        ],
        workedLab: {
          titleAr: 'قرار تسعير منتج استهلاكي بناءً على مرونة الطلب',
          scenarioAr:
            'تبيع شركة قهوة مختصة 1,000 عبوة بسعر 200 جنيه. تشير بيانات المرونة إلى |PED| = 1.8. إذا رفعت الشركة السعر 10% إلى 220 جنيهاً، هل يرتفع إجمالي الإيراد أم ينخفض؟',
          stepsAr: [
            '1. الإيراد قبل الزيادة = 1,000 × 200 = 200,000 جنيه.',
            '2. تغير الكمية = −1.8 × 10% = −18% ← تنخفض الكمية إلى 820 عبوة.',
            '3. الإيراد الجديد = 820 × 220 = 180,400 جنيه ← خسرَت الشركة 19,600 جنيه إيراداً لأن الطلب مرن!',
          ],
          verificationRuleAr:
            'تذكر القاعدة الذهبية: للطلب المرن (|PED| > 1) تتحرك القيمة السعرية وإجمالي الإيراد في اتجاهين متعاكسين.',
        },
        graduationIdeaAr: 'دراسة أثر تغيرات سعر الصرف والفائدة على تكلفة مدخلات قطاع صناعي مصري.',
        deliverablesAr: ['منحنيات عرض وطلب رقمية', 'قياس معامل المرونة التجريبي', 'تقرير توصية السياسة السعرية'],
        quiz: [
          {
            id: 'bus-q4',
            questionAr: 'عند أي شرط تحقق المنشأة أقصى ربح ممكن (Profit Maximization) في اقتصاديات الإنتاج؟',
            options: [
              'عندما يساوي السعر صفراً',
              'عندما يتساوى الإيراد الحدي مع التكلفة الحدية (MR = MC)',
              'عندما تبلغ التكلفة الثابتة أقصاها',
              'عندما ينعدم الطلب',
            ],
            correctIndex: 1,
            explanationAr: 'كل وحدة إضافية إيرادها أكبر من تكلفتها الحدية تضيف ربحاً، ويتوقف التوسع الأمثل بالضبط عند MR = MC.',
          },
        ],
      },
      {
        id: 'bus-marketing-scm',
        code: 'MKT-301',
        yearScopeAr: 'الفرقة الثالثة والرابعة (Marketing & Operations)',
        titleAr: 'التسويق الاستراتيجي STP وإدارة سلاسل الإمداد والمخزون EOQ',
        titleEn: 'Strategic Marketing (STP / Porter) & Operations EOQ',
        summaryAr:
          'تحديد الشرائح المستهدفة والميزة التنافسية، وبناء جداول طلبات المخزون الاقتصادية لتقليل تكلفة التخزين والطلب.',
        understandingDimensionId: 'practical_application',
        lawsAndConcepts: [
          {
            nameAr: 'نموذج الكمية الاقتصادية للطلب',
            nameEn: 'Economic Order Quantity (EOQ)',
            formulaOrSyntax: 'EOQ = √(2 · D · S / H)  |  ROP = Daily Demand × Lead Time + Safety Stock',
            meaningAr:
              'يوازن بين تكلفة إصدار أمر الشراء (S) وتكلفة الاحتفاظ بالمخزون في المخزن (H) للوصول لأقل تكلفة سنوية كلية.',
            commonPitfallAr: 'عدم توحيد الوحدة الزمنية بين الطلب السنوي (D) وتكلفة التخزين السنوية للوحدة (H).',
          },
          {
            nameAr: 'ثلاثية الاستراتيجية التسويقية وقوى بورتر الخمس',
            nameEn: 'STP & Porter’s Five Forces',
            formulaOrSyntax: 'Segmentation → Targeting → Positioning (Value Proposition)',
            meaningAr: 'تمنع تشتت ميزانية التسويق قبل تحديد الشريحة المربحة والوعد التنافسي المميز.',
            commonPitfallAr: 'استهداف "الجميع" بحملة واحدة ضعيفة الرسالة فتتضاعف تكلفة الاستحواذ CPA.',
          },
        ],
        workedLab: {
          titleAr: 'حساب كمية الطلب المثالية EOQ لموزع مستلزمات طبية',
          scenarioAr:
            'الطلب السنوي D = 10,000 وحدة، تكلفة أمر الشراء S = 200 جنيه، وتكلفة تخزين الوحدة سنوياً H = 40 جنيهاً. احسب الكمية الاقتصادية EOQ.',
          stepsAr: [
            '1. احسب البسط: 2 × 10,000 × 200 = 4,000,000.',
            '2. اقسم على H = 40 ← 100,000.',
            '3. خذ الجذر التربيعي: EOQ = √100,000 ≈ 316 وحدة لكل طلبية (بمتوسط 31–32 طلبية سنوياً).',
          ],
          verificationRuleAr:
            'عند نقطة EOQ تتساوى تكلفة الطلب السنوية مع تكلفة الاحتفاظ بالمخزون السنوية بالضبط.',
        },
        graduationIdeaAr: 'خطة تسويق رقمي وسلسلة إمداد متكاملة لعلامة تجارية مصرية مع تتبع CAC و LTV.',
        deliverablesAr: ['مصفوفة قوى بورتر الخمس', 'حساب EOQ ونقطة إعادة الطلب', 'خطة إطلاق STP بقياس العائد'],
        quiz: [
          {
            id: 'bus-q5',
            questionAr: 'في إدارة المخزون، عند نقطة الكمية الاقتصادية للطلب EOQ ماذا يحدث لتكلفة إصدار الطلبات وتكلفة التخزين؟',
            options: [
              'تساوي إحداهما الأخرى بالضبط، ويصل مجموع التكاليف لأدنى مستوى ممكن',
              'ترتفع تكلفة التخزين إلى المالا نهاية',
              'تنعدم الحاجة للمخزون',
              'يتضاعف زمن التوريد Lead Time',
            ],
            correctIndex: 0,
            explanationAr: 'منحنى تكلفة الطلب يتناقص ومنحنى التخزين يتزايد مع كبر الكمية، وأقل مجموع تكلفة يقع عند تقاطعهما (EOQ).',
          },
        ],
      },
    ],
  },

  // =========================================================
  // 5. MEDIA, MASS COMM & INTERNATIONAL BUSINESS LAW
  // =========================================================
  {
    id: 'media_law',
    titleAr: 'كلية الإعلام والاتصال والقانون التجاري والسياسات العامة',
    titleEn: 'Faculty of Mass Communication, Law & Policy',
    shortLabelAr: 'الإعلام والقانون والسياسات',
    taglineAr: 'الإعلام والاتصال المتكامل IMC · القانون التجاري والعقود · تحليل السياسات والحوكمة',
    philosophyAr:
      'خريج الجامعات الخاصة والأهلية في الإعلام والقانون والعلوم السياسية لا يتميز بالحفظ؛ بل بقدرته على صياغة رسالة إعلامية قابلة للقياس، صياغة بند تعاقدي يحمي الأطراف من النزاعات، وقراءة أثر السياسات العامة بالأدلة.',
    coverImage: '/images/book4_cover_art_1795994825393.jpg',
    imageAlt: 'كلية الإعلام والقانون الدولي وتحليل السياسات في منصة مِحور',
    accentHex: '#0F766E',
    pdfFileName: 'MIHWAR_University_Media_Law_Handbook.pdf',
    departmentsAr: [
      'الإعلام والاتصال التسويقي المتكامل (IMC & PR)',
      'الإنتاج الرقمي والسرد البصري',
      'القانون التجاري والعقود والتحكيم الدولي',
      'العلوم السياسية والحوكمة ESG',
    ],
    aiSafetyPolicyAr:
      'يُمنع الاستشهاد بمواد قانونية أو أحكام محاكم أو تصريحات إعلامية ينتجها الذكاء الاصطناعي دون الرجوع لنص القانون الرسمي (القانون المدني/التجاري) والتحقق من المصدر الصحفي الأصلي.',
    modules: [
      {
        id: 'med-imc-pr',
        code: 'MED-105',
        yearScopeAr: 'الفرقة الأولى حتى الرابعة (Mass Comm & PR)',
        titleAr: 'الاتصال التسويقي المتكامل IMC، نموذج PESO، وإدارة الأزمات الإعلامية',
        titleEn: 'Integrated Marketing Communication, PESO & Crisis PR',
        summaryAr:
          'توحيد الرسالة عبر الإعلام المدفوع والمكتسب والمشترك والمملوك (PESO)، وقياس كفاءة الإنفاق الإعلامي عبر CPM وCTR وROAS.',
        understandingDimensionId: 'collaboration',
        lawsAndConcepts: [
          {
            nameAr: 'مؤشرات الأداء الإعلامي والعائد على الإعلان',
            nameEn: 'CPM, CTR, CPA & ROAS Formulas',
            formulaOrSyntax:
              'CPM = (Spend / Impressions) × 1000  |  ROAS = Attributed Revenue / Ad Spend',
            meaningAr:
              'تربط الإبداع التحريري بالنتائج القابلة للمحاسبة بدلاً من الاكتفاء بعدد المشاهدات الوهمي (Vanity Metrics).',
            commonPitfallAr: 'الخلط بين الـ Reach (الأفراد الفريدون) والـ Impressions (إجمالي مرات الظهور).',
          },
          {
            nameAr: 'مثلث إدارة الأزمة الإعلامية السريع',
            nameEn: 'Golden Hour Crisis Response',
            formulaOrSyntax: 'Acknowledge (60m) + Verified Action Plan + Empathetic Accountability',
            meaningAr: 'تأخر الرد أو الإنكار يملأ الفراغ بالشائعات؛ الرد الموثق في الساعة الذهبية يحفظ السمعة.',
            commonPitfallAr: 'إصدار بيان قانوني بارد ينفي المشكلة دون تقديم خطوة تصحيحية ملموسة.',
          },
        ],
        workedLab: {
          titleAr: 'قياس فعالية حملة إطلاق رقمية بميزانية 50,000 جنيه',
          scenarioAr:
            'حققت الحملة 2,000,000 ظهور بنسبة نقر CTR = 1.5% ومعدل تحويل للطلب 4%، بمتوسط قيمة طلب 400 جنيه. احسب CPM وCPA وROAS.',
          stepsAr: [
            '1. تكلفة الألف ظهور: CPM = (50,000 / 2,000,000) × 1,000 = 25 جنيهاً.',
            '2. عدد النقرات = 2,000,000 × 1.5% = 30,000 نقرة؛ والطلبات = 30,000 × 4% = 1,200 طلب.',
            '3. الإيراد = 1,200 × 400 = 480,000 جنيه ← إذن ROAS = 480,000 / 50,000 = 9.6x، وتكلفة الطلب CPA = 41.67 جنيهاً.',
          ],
          verificationRuleAr:
            'افصل دائماً بين ROAS الإجمالي (إيراد ÷ إنفاق إعلاني) وصافي هامش الربح بعد خصم تكلفة المنتج والشحن.',
        },
        graduationIdeaAr: 'حملة اتصال متكاملة PESO لقضية مجتمعية أو علامة ناشئة مدعومة بلوحة قياس أثر وتقرير أزمة محاكى.',
        deliverablesAr: ['خطة قنوات PESO متكاملة', 'دليل استجابة للأزمات 24 ساعة', 'تقرير قياس CPM/CPA/ROAS'],
        quiz: [
          {
            id: 'med-q1',
            questionAr: 'في تخطيط الحملات الإعلامية، ماذا يعني مصطلح Earned Media في نموذج PESO؟',
            options: [
              'المساحات الإعلانية المشتراة بالمال',
              'التغطية الصحفية والتوصيات الطبيعية التي يكسبها المحتوى دون دفع مقابل مباشر',
              'موقع الشركة الرسمي',
              'مطبوعات الموظفين الداخلية',
            ],
            correctIndex: 1,
            explanationAr: 'الإعلام المكتسب (Earned) هو ثمرة العلاقات العامة وجودة الفكرة عندما يتحدث الآخرون عنك طوعاً.',
          },
        ],
      },
      {
        id: 'law-commercial-contracts',
        code: 'LAW-201',
        yearScopeAr: 'الفرقة الثانية والثالثة (Law & Business Ethics)',
        titleAr: 'صياغة العقود التجارية، القوة القاهرة، والملكية الفكرية والتحكيم',
        titleEn: 'Commercial Contracts, Liability Caps, IP & Arbitration',
        summaryAr:
          'تفكيك بنود العقد التجاري الحاسمة: نطاق العمل SLA، شروط السرية NDA، القوة القاهرة مقابل الظروف الطارئة، وتسوية المنازعات.',
        understandingDimensionId: 'thinking_analysis',
        lawsAndConcepts: [
          {
            nameAr: 'الفرق القانوني بين القوة القاهرة والظروف الطارئة',
            nameEn: 'Force Majeure vs. Exceptional Hardship',
            formulaOrSyntax:
              'Force Majeure (Impossible) → Contract Suspension/Termination | Hardship (Onerous) → Equitable Rebalance',
            meaningAr:
              'في القانون المصري والتجاري، القوة القاهرة تجعل التنفيذ مستحيلاً وتنهي الالتزام، أما الظروف الاستثنائية العامة فتجعله مرهقاً وتبيح للقاضي ردّه للحد المعقول.',
            commonPitfallAr: 'الخلط في الامتحان بين استحالة التنفيذ المطلقة وارتفاع التكلفة الاقتصادية.',
          },
          {
            nameAr: 'أركان العقد الصحيح وبند تسوية المنازعات',
            nameEn: 'Contract Validity & Arbitration Clause',
            formulaOrSyntax: 'Consent (تراضي) + Object (محل مشروع) + Cause (سبب مشروع)',
            meaningAr: 'بند التحكيم المستقل يمنح سرعة وسرية وخبرة فنية مقارنة بالتقاضي التقليدي في العقود الدولية.',
            commonPitfallAr: 'كتابة شرط تحكيم غامض (Pathological Clause) دون تحديد جهة التحكيم أو مقرّه وقانونه.',
          },
        ],
        workedLab: {
          titleAr: 'مراجعة عقد تطوير برمجيات به 3 مخاطر صياغة قاتلة',
          scenarioAr:
            'عقد بقيمة 300,000 جنيه ينص على: (1) مسؤولية غير محدودة عن أي خسائر مستقبلية، (2) ملكية الكود تنتقل فور التوقيع قبل السداد، (3) تسليم "حسب رضا العميل التام" بدون معايير قبول.',
          stepsAr: [
            '1. قيد المسؤولية (Liability Cap): اربط الحد الأقصى للتعويض بقيمة المبالغ المدفوعة فعلاً بموجب العقد مع استثناء الإضرار العمدية.',
            '2. نقل الملكية الفكرية (IP Assignment): علّق انتقال الملكية على سداد 100% من الدفعة الختامية المستحقة.',
            '3. معايير القبول (Acceptance Criteria): استبدل العبارة الفضفاضة باختبارات UAT مكتوبة ومهلة مراجعة 10 أيام عمل.',
          ],
          verificationRuleAr:
            'كل التزام في العقد التجاري يحتاج: معيار قياس موضوعي + مهلة زمنية محددة + أثر الإخلال بوضوح.',
        },
        graduationIdeaAr: 'دليل مراجعة عقود الشركات الناشئة والتجارة الإلكترونية وحماية حقوق الملكية الفكرية في مصر.',
        deliverablesAr: ['نموذج عقد خدمات محكم البنود', 'مقارنة التحكيم مقابل القضاء', 'قائمة فحص حماية العلامات التجارية'],
        quiz: [
          {
            id: 'law-q1',
            questionAr:
              'ما الأثر القانوني الأساسي عند ثبوت وجود "ظرف استثنائي عام غير متوقع" يجعل تنفيذ الالتزام التعاقدي مرهقاً جداً وليس مستحيلاً؟',
            options: [
              'ينفسخ العقد تلقائياً دون تفاوض',
              'يجوز للقاضي موازنة الالتزام المرهق وردّه إلى الحد المعقول بعد الموازنة بين المصلحتين',
              'يتضاعف الشرط الجزائي تلقائياً',
              'يُسجن المدين فوراً',
            ],
            correctIndex: 1,
            explanationAr: 'الظروف الطارئة (نظرية الحوادث الاستثنائية) تختلف عن القوة القاهرة في أنها تجعل التنفيذ مرهقاً لا مستحيلاً، فيُعاد التوازن العادل.',
          },
        ],
      },
      {
        id: 'pol-policy-esg',
        code: 'POL-205',
        yearScopeAr: 'الفرقة الثالثة والرابعة (Policy & Governance)',
        titleAr: 'تحليل السياسات العامة، مصفوفة أصحاب المصلحة، وحوكمة ESG',
        titleEn: 'Public Policy Analysis, Stakeholder Mapping & ESG Governance',
        summaryAr:
          'تقييم البدائل التنظيمية والاقتصادية، رسم شبكة القوة والتأثير لأصحاب المصلحة، وربط معايير الاستدامة البيئية والاجتماعية والحوكمة بالمؤسسات.',
        understandingDimensionId: 'practical_application',
        lawsAndConcepts: [
          {
            nameAr: 'مصفوفة القوة والاهتمام لأصحاب المصلحة',
            nameEn: 'Power-Interest Stakeholder Grid',
            formulaOrSyntax:
              'High Power + High Interest → Manage Closely | High Power + Low Interest → Keep Satisfied',
            meaningAr: 'توجيه طاقة التفاوض والاتصال نحو الجهات القادرة فعلياً على تعطيل المشروع أو إنجاحه.',
            commonPitfallAr: 'إهمال الأطراف ذات القوة التشريعية العالية لمجرد أن اهتمامها الظاهري بالمشروع منخفض.',
          },
        ],
        workedLab: {
          titleAr: 'تقييم سياسة تحفيز التحول للطاقة الشمسية في المجمعات الصناعية',
          scenarioAr:
            'مطلوب الاختيار بين إعفاء جمركي فوري للمكونات أو منح قروض بفائدة مخفضة خلال 5 سنوات.',
          stepsAr: [
            '1. قارن الكلفة المالية المباشرة على الموازنة مقابل سرعة الاستجابة من المصانع في السنة الأولى.',
            '2. طبق مصفوفة أصحاب المصلحة على وزارة المالية، المصانع المتوسطة، والبنوك الممولة.',
            '3. اخرج ببديل هجين يربط الحافز بتحقق خفض فعلي في استهلاك الشبكة القومية.',
          ],
          verificationRuleAr:
            'الورقة السياسية المحترفة تعرض 3 بدائل متوازنة ولا تفرض توصية دون ذكر كلفتها ومخاطر تنفيذها.',
        },
        graduationIdeaAr: 'ورقة سياسات عامة لتوطين معايير الاستدامة ESG في الشركات المصرية المتوسطة.',
        deliverablesAr: ['مصفوفة مقارنة البدائل الـ 3', 'خريطة أصحاب المصلحة', 'مؤشرات قياس الأثر KPI'],
        quiz: [
          {
            id: 'pol-q1',
            questionAr: 'في مصفوفة أصحاب المصلحة (Stakeholder Matrix)، كيف نتعامل مع طرف يمتلك قوة عالية واهتماماً عالياً بالمشروع؟',
            options: [
              'نتجاهله تماماً',
              'نديره عن كثب ونُشركه بانتظام في القرارات الحاسمة (Manage Closely)',
              'نكتفي بإرسال نشرة بريدية سنوية له',
              'نؤجل التواصل معه لما بعد التسليم',
            ],
            correctIndex: 1,
            explanationAr: 'أصحاب القوة العالية والاهتمام العالي هم اللاعبون الرئيسيون الذين يتطلبون تواصلاً وثيقاً وإشراكاً مستمراً.',
          },
        ],
      },
    ],
  },
];

export const UNIVERSITY_STATS = {
  facultiesCount: UNIVERSITY_FACULTIES.length,
  totalModules: UNIVERSITY_FACULTIES.reduce((acc, f) => acc + f.modules.length, 0),
  totalQuizzes: UNIVERSITY_FACULTIES.reduce(
    (acc, f) => acc + f.modules.reduce((mAcc, m) => mAcc + m.quiz.length, 0),
    0
  ),
};
