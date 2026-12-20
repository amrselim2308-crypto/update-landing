import type { MihwarUnderstandingDimension } from './mihwarCoreIdentity';

export type MedicalFacultyId = 'pharmacy' | 'medicine' | 'dentistry' | 'nursing';

export interface MedicalCheatKey {
  labelAr: string;
  codeOrMnemonic: string;
  twoSecondRuleAr: string;
}

export interface MedicalCompareTable {
  titleAr: string;
  headers: [string, string, string, string];
  rows: [string, string, string, string][];
}

export interface MedicalExamTrap {
  trapTitleAr: string;
  howProfTricksYouAr: string;
  instantCounterAr: string;
}

export interface MedicalWorkedExamCase {
  caseTitleAr: string;
  promptAr: string;
  stepsAr: string[];
  finalVerdictAr: string;
}

export interface MedicalQuizItem {
  id: string;
  questionAr: string;
  options: string[];
  correctIndex: number;
  explanationAr: string;
}

export interface MedicalCrashModule {
  id: string;
  code: string;
  semesterTagAr: string;
  titleAr: string;
  titleEn: string;
  hookAr: string;
  streetUnderstandingAr: string;
  understandingDimensionId: MihwarUnderstandingDimension['id'];
  cheatKeys: MedicalCheatKey[];
  comparisonTable: MedicalCompareTable;
  examTraps: MedicalExamTrap[];
  workedExamCases: MedicalWorkedExamCase[];
  quiz: MedicalQuizItem[];
}

export interface MedicalFacultyConfig {
  id: MedicalFacultyId;
  titleAr: string;
  titleEn: string;
  shortLabelAr: string;
  taglineAr: string;
  targetUniversitiesAr: string[];
  crashPromiseAr: string;
  coverImage: string;
  imageAlt: string;
  accentHex: string;
  pdfFileName: string;
  labTitleAr: string;
  labSubtitleAr: string;
  modules: MedicalCrashModule[];
}

export interface PrivateUniRuleCard {
  titleAr: string;
  metricBadge: string;
  summaryAr: string;
  actionTipAr: string;
}

export const PRIVATE_UNI_PLAYBOOK: PrivateUniRuleCard[] = [
  {
    titleAr: 'تقسيمة الساعات المعتمدة بأشهر الجامعات الخاصة والأهلية (GUC · BUE · MUST · FUE · MIU · NGU · BUC)',
    metricBadge: '60% أعمال سنة + 40% فاينال',
    summaryAr:
      'النجاح بالدرجات العالية في الجامعات الخاصة مش مستني الفاينال: 20% Midterm + 20% OSPE/عملي + 10% Quizzes & Assignments + 10% غياب ومناقشات. اللي بيقفل العملي والميدتيرم بيدخل الفاينال ضامن A أو A-.',
    actionTipAr: 'اجمع أول 50 درجة من 60 قبل ما تدخل قاعة الفاينال.',
  },
  {
    titleAr: 'شفرة الـ Spot Exam والـ OSPE (صيدلة · أسنان · طب)',
    metricBadge: '45–60 ثانية للمحطة',
    summaryAr:
      'في امتحان المحطات (Spot / OSPE)، الدكتور مش عايز تعبير! بيديك 60 ثانية تكتب 3 حاجات محددة: اسم العينة أو التحليل + السبب العلمي بكلمة واحدة + الدواء أو الإجراء الصحيح.',
    actionTipAr: 'احفظ كل اختبار ألوان أو إشارة ECG أو سِنة بكلمة "بصمة مميزة" واحدة.',
  },
  {
    titleAr: 'لعبة الـ GPA وتجنّب فخ الـ F والـ Probation',
    metricBadge: 'GPA ≥ 2.00 (C) للاستمرار',
    summaryAr:
      'مادة بـ 3 ساعات معتمدة تقديرها A+ (4.0) ترفع معدلك قد مادتين بـ 1.5 ساعة، ومادة عملي سهلتها إنك تتدرب على الحسابات والـ MCQs قبل الكويز بـ 48 ساعة.',
    actionTipAr: 'ركز مجهودك الأكبر في المواد ذات 3 و4 ساعات معتمدة لأنها المحرك الرئيسي للـ GPA.',
  },
  {
    titleAr: 'منهجية تفكيك الـ MCQ الطبي في 15 ثانية',
    metricBadge: 'Exclude 2 · Compare 2',
    summaryAr:
      'أول كلمة تبحث عنها في رأس السؤال هي الكلمة الحاكمة: EXCEPT / LEAST / FIRST / NEXT / CONTRAINDICATED. شيل اختيارين غلط واضحين وقارن بين الاتنين الباقيين بالكلمة المفتاحية.',
    actionTipAr: '90% من ضياع الدرجات سببه تجاهل كلمة EXCEPT أو التسرع في أول سطر.',
  },
];

export const MEDICAL_GLOBAL_STATS = [
  { label: '4 كليات طبية', value: 'صيدلة · طب · أسنان · تمريض' },
  { label: '16 وحدة هبد مركّز', value: 'من الصفر لورقة الامتحان' },
  { label: '4 معامل وحاسبات حية', value: 'PK · ABG · FDI · ICU' },
  { label: '5 ملازم PDF مطبوعة', value: 'مجانية + 32 MCQ محلولاً' },
];

export const MEDICAL_FACULTIES: MedicalFacultyConfig[] = [
  // =========================================================================
  // 1. FACULTY OF PHARMACY (الدلتا · فيوتشر · Pharm-D Credit Hour)
  // =========================================================================
  {
    id: 'pharmacy',
    titleAr: 'كلية الصيدلة والـ Pharm-D — الجامعات الخاصة والأهلية',
    titleEn: 'Faculty of Pharmacy · Credit-Hour Crash Hub',
    shortLabelAr: 'كلية الصيدلة',
    taglineAr: 'نظام الساعات المعتمدة الموحد · GUC · BUE · MUST · FUE · MIU · NGU · BUC والأهلية',
    targetUniversitiesAr: [
      'الجامعة الألمانية بالقاهرة (GUC) والجامعة البريطانية (BUE)',
      'جامعة مصر للعلوم والتكنولوجيا (MUST) ومصر الدولية (MIU)',
      'جامعة المستقبل (FUE) وجامعة نيو جيزة (NGU) وجامعة بدر (BUC)',
      'جامعات الدلتا وفاروس وبرامج Pharm-D & Clinical بالجامعات الأهلية والحكومية',
    ],
    crashPromiseAr:
      'كورس متفصّل على نظام الساعات المعتمدة وامتحانات الميدتيرم والـ OSPE والفاينال في أشهر الجامعات الخاصة والأهلية: تفهم فكرة الميكانيزم والـ SAR والـ PK بالبلدي، وتلاقي فخاخ الدكاترة وحاسبة الجرعات قدامك جاهزة.',
    coverImage: '/images/medical_pharmacy.jpg',
    imageAlt: 'معمل الصيدلة الإكلينيكية والكيمياء الدوائية لطلبة الجامعات الخاصة',
    accentHex: '#0B6E7A',
    pdfFileName: 'MIHWAR_Pharmacy_Private_Uni_CrashCourse.pdf',
    labTitleAr: 'حاسبة ومحاكِي الـ Pharmacokinetics وحبس الأيونات (Ion Trapping)',
    labSubtitleAr:
      'احسب t1/2 وكمية الدواء المطلوبة Loading Dose و Maintenance Dose وحدد مكان الامتصاص بالـ pKa لحظياً:',
    modules: [
      {
        id: 'ph-org-medchem',
        code: 'PHC-202',
        semesterTagAr: 'أولى وتانية وتالتة صيدلة (الساعات المعتمدة / Pharm-D)',
        titleAr: 'الكيمياء العضوية والدوائية SAR — تفكيك التفاعلات والـ Structure في دقيقتين',
        titleEn: 'Organic & Medicinal Chemistry SAR Decoder',
        hookAr:
          'الدكتور بيحطلك مركب طوله شبرين في الورقة ويقولك: ده SN1 ولا SN2؟ وليه الدواء ده بيعدي الـ BBB وده لأ؟ السر في 3 حتت بس في المركب!',
        streetUnderstandingAr:
          'الكيمياء الدوائية والعضوية في امتحانات الصيدلة بالجامعات الخاصة والأهلية مش رسم وخلاص؛ هي قصة "خناقة إلكترونات ومية ودهون". أي مجموعة بتسحب إلكترونات (EWG زي F, Cl, NO2) بتقوّي الحمض وتقلل الـ pKa وتحمي الحلقة من التكسير في حمض المعدة (زي Amoxicillin اللي حطينا فيه NH2 عشان يقاوم حمض المعدة!). وأي حلقة Beta-lactam هي "سوسته مشدودة" لو اتفتحت بحمض أو إنزيم بيتا لاكتاماز، المضاد الحيوي مات. في العضوية، التفاعل بيكون SN2 لما الكربونة تبقى فاضية من بره (Primary 1°) والنيوكليوفيل قوي وسريع، وSN1 لما الكربونة تبقى زحمة (Tertiary 3°) وتستحمل تعمل Carbocation في مية أو كحول (Protic solvent).',
        understandingDimensionId: 'thinking_analysis',
        cheatKeys: [
          {
            labelAr: 'فك شفرة SN1 vs SN2 vs E1 vs E2',
            codeOrMnemonic: '1° + Strong Nu = SN2 | 3° + Bulky Base (t-BuO⁻) = E2',
            twoSecondRuleAr:
              'كربونة 1° + نيوكليوفيل صغير = SN2 (عكس اتجاه Stereo Inversion). كربونة 3° + مذيب مائي ضعيف + تسخين = E1/SN1 (Racemic mixture). قاعدة ضخمة زي t-butoxide = دايماً E2 مهما كان!',
          },
          {
            labelAr: 'سر الـ β-Lactam Resistance (Penicillins)',
            codeOrMnemonic: 'Amide α-NH2 = Acid Stable | Bulky Ortho Group = β-Lactamase Resistant',
            twoSecondRuleAr:
              'عايز بنسلين يتاخد بالفم؟ حط مجموعة ساحبة عند α زي NH2 (Ampicillin/Amoxicillin). عايز بنسلين يضرب إنزيم البكتيريا (MRSA/Staph)؟ حط مجموعة تخينة Bulky في حلقة الـ Acyl زي Methicillin/Oxacillin تمنع الإنزيم يوصل للحلقة.',
          },
          {
            labelAr: 'قاعدة عبور الدماغ BBB & GI Absorption',
            codeOrMnemonic: 'Ionized = Water Soluble (Renal Out) | Unionized = Lipid Soluble (Crosses BBB)',
            twoSecondRuleAr:
              'أي دواء عليه شحنة (+) أو (-) دايماً بيدوب في المية ولا يعبر الـ BBB (زي Quaternary ammonium neostigmine على عكس Physostigmine اللي بدون شحنة وبيعدي الدماغ!).',
          },
        ],
        comparisonTable: {
          titleAr: 'جدول التفريق الصاروخي: مسكنات وبيتا لاكتام وستاتين (أسئلة الميدتيرم)',
          headers: ['العائلة الدوائية', 'المجموعة الوظيفية الحاكمة', 'لماذا هي ضرورية (SAR)', 'سؤال الامتحان الثابت'],
          rows: [
            [
              'Penicillins / Cephalosporins',
              'حلقة 4-membered β-lactam + حمض كربوكسيلي',
              'الحلقة المشدودة تعمل Acylation لإنزيم PBP في جدار البكتيريا',
              'كسر الحلقة = فقد تام للفعالية؛ C3 Leaving group يطوّل مدة Cephalosporin',
            ],
            [
              'NSAIDs (Arylpropionic)',
              'حمض كربوكسيلي COOH + مركز S-enantiomer',
              'الـ S هو النشط على إنزيم COX؛ والـ COO⁻ يعمل Salt bridge مع Arg120',
              'تحول R إلى S بيحصل داخل الجسم لـ Ibuprofen (Chiral inversion)',
            ],
            [
              'Opioids (Morphine Rule)',
              'حلقة بنزين + كربونة 4° + سلسلة C-C + نيتروجين ثالثي 3° N',
              'قاعدة Morphine Pharmacophore تثبت الدواء على μ-receptor',
              'استبدال ميثيل على N بـ Allyl (CH2-CH=CH2) يحول Agonist لـ Antagonist (Naloxone)',
            ],
            [
              'Statins (HMG-CoA)',
              'جزء Dihydroxyheptanoic acid أو حلقة Lactone (Prodrug)',
              'يشبه HMG-CoA الطبيعي ويعمل Competitive inhibition',
              'Simvastatin و Lovastatin هم Prodrugs لازم يتفتحوا في الكبد؛ الباقي Active',
            ],
          ],
        },
        examTraps: [
          {
            trapTitleAr: 'فخ Physostigmine vs Neostigmine في الميدتيرم',
            howProfTricksYouAr:
              'يجيبلك صورة المركبين ويقولك أي واحد يعالج التسمم المركزي بالأتروبين (Central anticholinergic toxicity)؟ الطالب بيتلغبط بين الـ Carbamates!',
            instantCounterAr:
              'بص على النيتروجين! Physostigmine ده 3° Amine (متعادل عند دم pH 7.4) فيعدي المخ ويعالج التسمم المركزي. Neostigmine ده 4° Quaternary Ammonium (+ شحنة دايمة) ميعرفش يعدي المخ خالص!',
          },
          {
            trapTitleAr: 'فخ قاعدة Zaitsev vs Hofmann في العضوية',
            howProfTricksYouAr:
              'يحطلك قاعدة t-BuOK (Potassium tert-butoxide) ويطلب الألكين الناتج الأساسي، فالطالب يختار الألكين الأكثر استبدالاً (Zaitsev).',
            instantCounterAr:
              'الـ t-BuOK جسمه ضخم (Bulky base) مبيعرفش يدخل جوه، فبيشد بروتون من الطرف ويطلع الألكين الأقل استبدالاً (Hofmann product)!',
          },
          {
            trapTitleAr: 'فخ Sulfa Drugs (PABA Mimic)',
            howProfTricksYouAr:
              'يسأل: ليه إضافة PABA أو مخدر موضعي زي Procaine بتبطّل مفعول الـ Sulfonamides؟',
            instantCounterAr:
              'لأن الـ Procaine بيتكسر في الدم ويدي PABA! والبكتيريا بتستخدم PABA بدل الـ Sulfonamide فيصنع الفوليك عادي ويبوظ العلاج.',
          },
        ],
        workedExamCases: [
          {
            caseTitleAr: 'حالة Midterm صيدلة (الساعات المعتمدة): اختيار بنسلين لمريض مصاب بـ MRSA/MSSA ويشتكي من قرحة بلع',
            promptAr:
              'طُلِب تصميم مضاد حيوي من البنسلينات يُؤخذ عن طريق الفم (Oral Acid-Stable) ويقاوم إنزيم البيتا لاكتاماز في نفس الوقت. ما التركيب المضاف على ذرة الكربون α أو حلقة الـ Acyl؟',
            stepsAr: [
              '1. للثبات ضد حمض المعدة (Oral): نحتاج مجموعة ساحبة للإلكترونات تقلل الكثافة على أكسجين الأمايد وتمنع هجومه على حلقة بيتا-لاكتام (مثل حلقة أيزوكسازول ساحبة أو -NH2).',
              '2. لمقاومة إنزيم β-lactamase: نحتاج إعاقة فراغية كبيرة (Steric Hindrance) عند الـ Acyl side chain.',
              '3. التطابق الدوائي: سلسلة Isoxazolyl penicillins (زي Dicloxacillin / Flucloxacillin) فيها حلقة ضخمة + ذرات Cl و N ساحبة بتحقق الشرطين معاً!',
            ],
            finalVerdictAr: 'الإجابة: Isoxazolyl Penicillin (Dicloxacillin / Cloxacillin) — يجمع بين Acid stability + β-lactamase resistance.',
          },
          {
            caseTitleAr: 'مسألة عضوية: تحديد ميكانيزم تفاعل 2-Bromo-2-methylpropane مع CH3OH بالتسخين',
            promptAr: 'حدد نوع التفاعل (SN1/SN2/E1/E2)، الشكل الفراغي للناتج، وتأثير مضاعفة تركيز الميثانول.',
            stepsAr: [
              '1. الهاليد 3° (Tertiary) ← يستبعد SN2 نهائياً بسبب الزحام الفراغي.',
              '2. الميثانول CH3OH نيوكليوفيل ضعيف ومذيب بروتوني قطبي (Polar protic) ← يثبّت الـ Carbocation، ومع التسخين ينشط مسار E1 مع SN1.',
              '3. السرعة تعتمد فقط على تركيز الهاليد Rate = k[R-Br] ← إذن مضاعفة الميثانول لا تغيّر سرعة التفاعل!',
            ],
            finalVerdictAr: 'التفاعل Unimolecular (SN1 + E1)، الناتج غير نقي فراغياً (Racemization إن كان Chiral)، والسرعة لا تتأثر بتركيز الميثانول.',
          },
        ],
        quiz: [
          {
            id: 'q-ph-org-1',
            questionAr:
              'أياً من الأدوية التالية يُصنّف كـ Quaternary Ammonium (4° N) ولا يعبر حاجز الدماغ Blood-Brain Barrier؟',
            options: ['Physostigmine', 'Neostigmine', 'Atropine', 'Diazepam'],
            correctIndex: 1,
            explanationAr:
              'Neostigmine يحمل شحنة موجبة دائمة على النيتروجين الرباعي (4° Amine) لذا يكون محباً للماء ولا يخترق الـ BBB، عكس Physostigmine و Atropine (أمينات ثالثية).',
          },
          {
            id: 'q-ph-org-2',
            questionAr:
              'لماذا يُعد الـ Simvastatin دواءً غير نشط (Prodrug) عند تناوله مقارنة بـ Atorvastatin؟',
            options: [
              'لأنه يحتوي على حلقة Lactone مغلقة تحتاج تحللاً مائياً في الكبد إلى Dihydroxy acid',
              'لأنه أمين رباعي لا يُمتص',
              'لأنه يتحول إلى S-enantiomer في الكلى',
              'لأنه يحتوي على حلقة β-lactam',
            ],
            correctIndex: 0,
            explanationAr:
              'كل من Simvastatin و Lovastatin يُصنّعان في صورة Lactone مغلقة وتُفتح إنزيمياً إلى الصورة الحمضية المفتوحة (β-hydroxy acid) لترتبط بإنزيم HMG-CoA reductase.',
          },
        ],
      },
      {
        id: 'ph-pharma-therapeutics',
        code: 'PHT-305',
        semesterTagAr: 'تانية وتالتة ورابعة Pharm-D (Pharmacology I–III)',
        titleAr: 'الفارما والسريرية — خريطة الـ Autonomic والضغط والـ CYP450 بالشفرات',
        titleEn: 'Pharmacology & Clinical Therapeutics Crash Map',
        hookAr:
          'بتتوه بين أدوية الألفا والبيتا ومثبطات ومُحفزات الكبد؟ احفظ شفرة CRAP GPS و SICKFACES.COM و ABCD في 4 دقايق وحل أي case!',
        streetUnderstandingAr:
          'الجهاز العصبي الإرادي واللاإرادي في الفارما كله بيتلخص في خناقة فريقين: فريق الخطر والهروب Sympathetic (عنده α1 يقفل الأوعية ويرفع الضغط + β1 يزق القلب + β2 يوسّع الشعب الهوائية للجرْي)، وفريق الراحة والهضم Parasympathetic (M3 يشغل الغدد والأمعاء ويصغّر حدقة العين Miosis + M2 يهدّي القلب). القاعدة الذهبية للوصفة الطبية لأي مريض: شوف عنده مرض إيه تاني! مريض ضغط ومعاه ربو (Asthma) إياك تديله Non-selective β-blocker (زي Propranolol) عشان هيقفل β2 ويخنق المريض؛ تديله β1-selective (زي Bisoprolol أو Metoprolol) وتنجو!',
        understandingDimensionId: 'comprehension',
        cheatKeys: [
          {
            labelAr: 'شفرة مُحفزات الكبد CYP450 Inducers',
            codeOrMnemonic: 'CRAP GPS: Carbamazepine · Rifampin · Alcohol(chronic) · Phenytoin · Griseofulvin · Phenobarbital · St. John’s Wort',
            twoSecondRuleAr:
              'أي دواء من مجموعة CRAP GPS يسرّع تكسير الأدوية التانية (زي حبوب منع الحمل و Warfarin) فالمستوى ينزل ويفشل العلاج!',
          },
          {
            labelAr: 'شفرة مثبطات الكبد CYP450 Inhibitors',
            codeOrMnemonic: 'SICKFACES.COM: Valproate · Isoniazid · Cimetidine · Ketoconazole · Fluconazole · Alcohol(acute) · Ciprofloxacin · Erythromycin · Sulfonamides · Omeprazole · Metronidazole',
            twoSecondRuleAr:
              'أدوية SICKFACES تبطّئ الكبد فترفع تركيز Warfarin أو Theophylline لحد التسمم والنزيف!',
          },
          {
            labelAr: 'شفرة علاج الضغط ABCD حسب المريض',
            codeOrMnemonic: 'A: ACEi/ARB | B: Beta-blocker | C: CCB (Amlodipine) | D: Diuretic (Thiazide)',
            twoSecondRuleAr:
              'مريض سكر + زلال بولي ← A (ACEi) لحماية الكلى (بس يسبب كحة جافة بسبب Bradykinin فتبدّله بـ ARB). حامل ← Labetalol / Methyldopa / Nifedipine فقط (ممنوع ACEi/ARB نهائياً!).',
          },
        ],
        comparisonTable: {
          titleAr: 'جدول الطوارئ والاختيار الفوري للمضادات الحيوية والضغط',
          headers: ['المجموعة / الميكانيزم', 'الأمثلة الأشهر في الامتحان', 'العرض الجانبي القاتل (Prof Favorite)', 'البديل أو الترياق Antidote'],
          rows: [
            [
              'ACE Inhibitors (تفادي الكحة & الحمل)',
              'Captopril · Enalapril · Lisinopril · Ramipril',
              'Dry cough + Angioedema + Hyperkalemia + تشوه الأجنة',
              'تستبدل بـ ARBs (-sartan) عند الكحة، و Labetalol للحامل',
            ],
            [
              'Aminoglycosides (Cidal · Ribosome 30S)',
              'Gentamicin · Amikacin · Tobramycin',
              'Nephrotoxicity + Ototoxicity + Neuromuscular block',
              'جرعة مرة يومياً تقلل سمية الكلى + تراقب التسمم الكلوي مع Vancomycin',
            ],
            [
              'Loop vs Thiazide Diuretics',
              'Furosemide (Loop) vs Hydrochlorothiazide',
              'Loop: تفقد الكالسيوم (Loops Lose Ca²⁺) | Thiazide: تحبس الكالسيوم وترفع اليوريك',
              'مريض هشاشة عظام + حصوات ← Thiazide ممتاز؛ وذمة رئوية حادة ← Furosemide',
            ],
            [
              'Warfarin vs Heparin',
              'Warfarin (PO · Extrinsic PT/INR) vs Heparin (IV/SC · Intrinsic aPTT)',
              'نزيف حاد + Warfarin يسبب Teratogenicity',
              'ترياق Warfarin: Vitamin K + FFP | ترياق Heparin: Protamine sulfate',
            ],
          ],
        },
        examTraps: [
          {
            trapTitleAr: 'فخ الكحة الجافة مع مريض القلب على Enalapril',
            howProfTricksYouAr:
              'المريض كح جامد وجاله كحة ناشفة بالليل بدون حرارة؛ الدكتور يحطلك Cough suppressant زي Codeine أو Antibiotic في الاختيارات!',
            instantCounterAr:
              'الكحة دي سببها تراكم الـ Bradykinin لأن ACE نفسه اسمه Kininase II! الحل مش دواء كحة؛ الحل توقف Enalapril وتبدله بـ Losartan/Valsartan (ARB).',
          },
          {
            trapTitleAr: 'فخ Red Man Syndrome مع Vancomycin',
            howProfTricksYouAr:
              'المريض خد Vancomycin IV سريع ووشه احمر وهرش؛ الطالب بيختار Type I IgE anaphylaxis ويوقف الدواء للأبد!',
            instantCounterAr:
              'دي مش حساسية حقيقية؛ ده Direct mast cell degranulation! الحل تبطّئ التسريب (أكتر من 60 دقيقة) وتدي Antihistamine زي Diphenhydramine وتكمل العلاج عادي.',
          },
          {
            trapTitleAr: 'فخ الجمع بين Digoxin + Furosemide',
            howProfTricksYouAr:
              'يجيبلك مريض فشل قلب بياخد Digoxin و Furosemide، وحصلتله لخبطة ضربات قلب ورؤية صفراء (Xanthopsia). السبب إيه؟',
            instantCounterAr:
              'Furosemide يسبب نقص بوتاسيوم Hypokalemia! والـ Digoxin بيتنافس مع البوتاسيوم على مضخة Na⁺/K⁺ ATPase، فلما البوتاسيوم يقل يمسك Digoxin أكتر وتنفجر سمية الديجوكسين!',
          },
        ],
        workedExamCases: [
          {
            caseTitleAr: 'Clinical Case (Pharm-D): مريض ضغط + ربو شعبي + نقرس',
            promptAr:
              'رجل عمره 58 سنة ضغطه 158/96 ملم زئبق، يعاني من Asthma ونوبات نقرس (Gout) متكررة. ما الدواء الأمثل وما الأدوية الممنوعة عليه ولماذا؟',
            stepsAr: [
              '1. استبعاد Propranolol (Non-selective β-blocker): يقفل β2 ويُدخل المريض في أزمة ربو حادة (Bronchospasm).',
              '2. استبعاد Hydrochlorothiazide (Thiazide diuretic): يتنافس مع Uric acid في الكلى ويرفع حمض البوليك فيفجّر نوبة النقرس.',
              '3. الاختيار الآمن: Amlodipine (DHP CCB) أو ARB زي Losartan (اللي كمان بيساعد في طرد حمض البوليك Uricosuric!).',
            ],
            finalVerdictAr: 'الأفضل: Losartan (أو Amlodipine). الممنوع: Propranolol و Thiazides.',
          },
          {
            caseTitleAr: 'حالة طوارئ تفاعل دوائي: مريض على Warfarin بدأ ياخد Metronidazole للثة',
            promptAr: 'بعد 5 أيام ارتفع الـ INR من 2.5 إلى 6.8 وظهر نزيف باللثة. فسر السبب وحدد التدخل الدوائي.',
            stepsAr: [
              '1. Metronidazole من مثبطات إنزيمات الكبد CYP2C9 (ضمن شفرة SICKFACES.COM).',
              '2. يثبّط تكسير الـ S-warfarin النشط فتتضاعف سيولة الدم ويرتفع INR للخطر.',
              '3. التدخل: إيقاف الـ Warfarin فوراً + إعطاء Vitamin K (Phytonadione) ومراقبة INR حتى يعود للهدف (2–3).',
            ],
            finalVerdictAr: 'التفسير: CYP450 Inhibition بواسطة Metronidazole. الترياق: إيقاف Warfarin + Vitamin K.',
          },
        ],
        quiz: [
          {
            id: 'q-ph-pharma-1',
            questionAr:
              'مريضة حامل في الشهر الرابع تعاني من ارتفاع ضغط الدم المزمن؛ ما الدواء الممنوع تماماً لأنه يسبب تشوهات كلوية للجنين؟',
            options: ['Methyldopa', 'Labetalol', 'Enalapril (ACE inhibitor)', 'Nifedipine'],
            correctIndex: 2,
            explanationAr:
              'أدوية ACE inhibitors (و ARBs) ممنوعة تماماً في الحمل لأنها تسبب نقص السائل الأمنيوسي وفشل كلوي وتشوهات للجنين، بينما Labetalol و Methyldopa و Nifedipine آمنة نسبياً.',
          },
          {
            id: 'q-ph-pharma-2',
            questionAr:
              'أيّ من مضادات البكتيريا التالية يثبّط جدار الخلية وهو Bactericidal ويُعطى بالتسريب الوريدي البطيء لتفادي متلازمة Red Man؟',
            options: ['Azithromycin', 'Vancomycin', 'Doxycycline', 'Clindamycin'],
            correctIndex: 1,
            explanationAr:
              'Vancomycin يرتبط بـ D-Ala-D-Ala في جدار البكتيريا موجبة الجرام (بما فيها MRSA)، والتسريب السريع يحفّز إطلاق الهستامين مسبباً متلازمة Red Man.',
          },
        ],
      },
      {
        id: 'ph-biopharm-pk',
        code: 'PHT-312',
        semesterTagAr: 'تالتة صيدلة (Biopharmaceutics & Clinical PK)',
        titleAr: 'الـ Pharmacokinetics & Biopharmaceutics — قوانين المسائل المضمونة 100%',
        titleEn: 'Pharmacokinetics Equations & Ion Trapping Mastery',
        hookAr:
          'مسائل الـ PK هي أضمن درجات في امتحان الصيدلة بالجامعات الخاصة والأهلية: 5 معادلات بس لو اتقنت وحداتهم بتقفل 100% من مسائل الحسبة!',
        streetUnderstandingAr:
          'تخيل الجسم كأنه خزان مية بحنفية صرف! حجم الخزان هو حجم التوزيع Vd (لما الدواء يروح الأنسجة والدهون كتير الـ Vd يبقى ضخم، فمحتاجين جرعة صدمة Loading Dose كبيرة تملاه الأول!). وحنفية الصرف هي الكلية/الكبد Cl (Clearance)؛ وده اللي بيحدد جرعة الصيانة Maintenance Dose عشان نحافظ على المنسوب ثابت (Css). أما عمر النصف t1/2 فهو الوقت اللازم عشان تركيز الدواء ينزل للنص. وبعد أي تغيير في الجرعة، الجسم بياخد من 4 إلى 5 أضعاف t1/2 عشان يوصل للـ Steady State!',
        understandingDimensionId: 'practical_application',
        cheatKeys: [
          {
            labelAr: 'المعادلات الذهبية الخمسة لـ PK',
            codeOrMnemonic: 't1/2 = (0.693 × Vd) / Cl | LD = (Vd × Css) / F | MD = (Cl × Css × τ) / F',
            twoSecondRuleAr:
              'تظبيط الوحدات هو نص الإجابة: لو Cl بوحدة L/hr و Css بوحدة mg/L يبقى الضرب يطلع mg/hr فوراً (لو Cl بالـ mL/min اضرب في 0.06 عشان تحوله L/hr!).',
          },
          {
            labelAr: 'قاعدة الـ 5 Half-Lives للـ Steady State',
            codeOrMnemonic: '1 t1/2 = 50% | 3.32 t1/2 = 90% | 4–5 t1/2 ≈ 94–97% (Steady State)',
            twoSecondRuleAr:
              'الوقت للوصول لـ Steady State بيعتمد ONLY على t1/2 (لا يتغير بزيادة الجرعة أو التبديل لجرعة مضاعفة؛ الجرعة بتغير ارتفاع الـ Css بس!).',
          },
          {
            labelAr: 'قانون Ion Trapping في التسمم (Henderson-Hasselbalch)',
            codeOrMnemonic: 'Like Dissolves/Stays in Like · Opposite Traps in Opposite!',
            twoSecondRuleAr:
              'مريض مبلوع بأسبرين (حمض ضعيف)؟ اعمل للبول قلوية (Sodium Bicarbonate) عشان يتحبس في صورة متأينة (-) وينزل في البول! مريض مبلوع بأمفيتامين (قاعدة ضعيفة)؟ حمّض البول (NH4Cl / Vit C) يتحبس وينزل!',
          },
        ],
        comparisonTable: {
          titleAr: 'مقارنة First-Order vs Zero-Order Kinetics (أسئلة الامتحان الثابتة)',
          headers: ['وجـه المقارنة', 'First-Order (أغلب الأدوية)', 'Zero-Order (الإشباع Saturable)', 'تطبيق عملي بالامتحان'],
          rows: [
            [
              'معدل الإخراج من الجسم',
              'نسبة مئوية ثابتة في الساعة (% constant)',
              'كمية ثابتة بالمليجرام في الساعة (mg/hr constant)',
              'First-Order خطي على الرسم نصف اللوغاريتمي؛ Zero-Order خطي عادي',
            ],
            [
              'عمر النصف t1/2',
              'ثابت لا يتغير مع زيادة الجرعة',
              'غير ثابت (يزيد كل ما الجرعة تزيد!)',
              'مضاعفة الجرعة في Zero-order ترفع التركيز قفزة غير متوقعة',
            ],
            [
              'الأمثلة الشهيرة',
              'أغلب المضادات والضغط في الجرعة العادية',
              'Phenytoin · Ethanol · Aspirin (High dose)',
              'احفظ كلمة PEA: Phenytoin, Ethanol, Aspirin (Toxic)',
            ],
            [
              'التوافر الحيوي Bioavailability (F)',
              'F = (AUC_oral / AUC_IV) × (Dose_IV / Dose_oral)',
              'F للوريد IV = 1 (100%) دائماً',
              'لو First-pass metabolism عالي (زي Propranolol/Nitroglycerin) ينخفض F جداً',
            ],
          ],
        },
        examTraps: [
          {
            trapTitleAr: 'فخ "متى نصل للـ Steady State لو ضاعفنا الجرعة؟"',
            howProfTricksYouAr:
              'يقولك مريض بياخد 500 ملغ كل 8 ساعات و t1/2 = 6 ساعات، الدكتور قرر يضاعف الجرعة لـ 1000 ملغ. هل وقت الوصول للـ Steady State هيقل للنص ولا هيزيد للضعف؟',
            instantCounterAr:
              'ولا ده ولا ده! الوقت هيفضل ثابت (4.5 × 6 ≈ 27 ساعة). مضاعفة الجرعة ترفع قيمة التركيز Css للضعف، لكن زمن الوصول لا يعتمد إلا على t1/2!',
          },
          {
            trapTitleAr: 'فخ نسيان قسمة الفموي على التوافر الحيوي F',
            howProfTricksYouAr:
              'في المسألة يكتبلك الفاعلية بالفم Oral F = 0.7 ويحسب اختيار تاني كأن F = 1 عشان يصيد المتسرعين.',
            instantCounterAr:
              'في أي مسألة Oral Dose لازم تقسم على F في المقام (LD أو MD = المحسوب / F) لأن الجسم خسر جزء في الكبد والامتصاص!',
          },
          {
            trapTitleAr: 'فخ نسبة التأيّن عند فرق 2 درجة pH',
            howProfTricksYouAr:
              'يطلب نسبة الشكل غير المتأين إلى المتأين لدواء حمضي pKa = 4 في المعدة pH = 2 بدون آلة حاسبة.',
            instantCounterAr:
              'فرق 1 درجة = نسبة 10:1؛ فرق 2 درجة = 100:1! وبما إن الحمض في وسط حمضي (pH < pKa)، فالشكل الغالب 100 مرة هو غير المتأين (Unionized) ← يُمتص بصاروخ من المعدة!',
          },
        ],
        workedExamCases: [
          {
            caseTitleAr: 'مسألة Final Clinical PK (نظام الساعات المعتمدة): حساب LD و MD لمريض غيبوبة',
            promptAr:
              'مضاد حيوي حجم توزيعه Vd = 40 L، معدل تصفيته Cl = 4 L/hr، التوافر الحيوي الوريدي F = 1. الهدف الوصول لتركيز علاجي Css = 15 mg/L بأقراص فموية لاحقاً F_oral = 0.8 كل 8 ساعات. احسب Loading Dose (IV) و Maintenance Dose (Oral) و t1/2.',
            stepsAr: [
              '1. t1/2 = (0.693 × 40) / 4 = 6.93 ساعات.',
              '2. جرعة الصدمة وريدي (F = 1): LD = Vd × Css = 40 × 15 = 600 mg IV.',
              '3. جرعة الصيانة فموي كل 8 ساعات (F = 0.8): MD = (Cl × Css × τ) / F = (4 × 15 × 8) / 0.8 = 480 / 0.8 = 600 mg Oral every 8 hrs.',
            ],
            finalVerdictAr: 'النتائج: t1/2 = 6.93 hr · LD = 600 mg IV · MD = 600 mg PO q8h.',
          },
          {
            caseTitleAr: 'مسألة Bioavailability: حساب F_oral من منحنيات AUC',
            promptAr: 'أُعطي متطوع 100 mg IV فأعطت AUC = 40 mg·hr/L، ثم أُعطي 250 mg Oral فأعطت AUC = 50 mg·hr/L. احسب التوافر الحيوي المطلق F.',
            stepsAr: [
              '1. F = (AUC_oral / AUC_IV) × (Dose_IV / Dose_oral).',
              '2. F = (50 / 40) × (100 / 250) = 1.25 × 0.4 = 0.50 (أي 50%).',
            ],
            finalVerdictAr: 'التوافر الحيوي المطلق F = 50%.',
          },
        ],
        quiz: [
          {
            id: 'q-ph-pk-1',
            questionAr:
              'دواء عمر نصفه t1/2 = 8 ساعات؛ كم ساعة يحتاج المريض بالجرعة المنتظمة للوصول إلى ~94% من التركيز الثابت (Steady State)؟',
            options: ['8 ساعات', '16 ساعة', '32 ساعة (4 × t1/2)', '64 ساعة'],
            correctIndex: 2,
            explanationAr:
              'عند 4 أضعاف عمر النصف (4 × 8 = 32 ساعة) يصل تركيز الدواء في البلازما إلى 93.75% من الـ Steady State (وبعد 5 t1/2 يصل 96.9%).',
          },
          {
            id: 'q-ph-pk-2',
            questionAr:
              'وصل طفل للطوارئ بتسمم حاد من أقراص Aspirin (حمض ضعيف pKa = 3.5). ما الإجراء الأفضل لتسريع طرد الأسبرين عبر الكلى؟',
            options: [
              'تحميض البول بفيتامين C',
              'قلونة البول بـ Sodium Bicarbonate (NaHCO3) لعمل Ion Trapping',
              'إعطاء مدرات تحبس الصوديوم',
              'إعطاء Propranolol',
            ],
            correctIndex: 1,
            explanationAr:
              'في البول القلوي يتحول الأسبرين (الحمض الضعيف) إلى شكله الأيوني السالب المحب للماء (A⁻) فلا يُعاد امتصاصه عبر الأنابيب الكلوية ويُطرد بسرعة.',
          },
        ],
      },
      {
        id: 'ph-cog-ospe',
        code: 'PHG-310',
        semesterTagAr: 'عملي + OSPE (عقاقير، فايتو، وصرف وصفات)',
        titleAr: 'العقاقير والـ OSPE وفخاخ الوصفات الطبية — تقفيل العملي مضمون',
        titleEn: 'Pharmacognosy Spot Tests & Prescription OSPE Traps',
        hookAr:
          'في عملي العقاقير والـ Clinical OSPE: لون الأنبوبة وغلطات الروشتة هما سر الـ A+. الجدول ده بيلملك كل Spot في صفحة!',
        streetUnderstandingAr:
          'امتحان الـ Spot في العقاقير (Pharmacognosy / Phytochemistry) عبارة عن لغز من كلمتين: "العينة ادت لون إيه مع الكاشف الفلاني؟". القلويدات (Alkaloids) فيها نيتروجين ومشهورة بـ 3 كواشف ترسيب (Mayer يدي أبيض، Dragendorff برتقالي، Wagner بني). التانينات بتسود الحديد (FeCl3 يدي أزرق مسود أو أخضر حسب النوع). أما الجليكوزيدات القلبية (Cardiac glycosides زي الديجيتاليس) بتعمل Keller-Kiliani حلقة بنية محمرة بين الطبقتين! وفي الجزء الإكلينيكي للـ OSPE، الدكتور بيرميلك روشتة فيها فخ واحد مقصود: إما دوايين شبه بعض في الاسم (LASA)، أو جرعة طفل مش محسوبة بالوزن، أو تفاعل قاتل زي السيلدينافيل (فياجرا) مع النيترات!',
        understandingDimensionId: 'practical_application',
        cheatKeys: [
          {
            labelAr: 'شفرة ألوان كواشف القلويدات Alkaloids',
            codeOrMnemonic: 'Mayer = White/Creamy (ماير مبيض) · Dragendorff = Orange · Wagner = Reddish-Brown',
            twoSecondRuleAr:
              'خلي بالك من Caffeine/Purine alkaloids: ما بتترسبش بـ Mayer! كاشفها الخاص هو Murexide test (يدي لون بنفسجي).',
          },
          {
            labelAr: 'فخاخ الجليكوزيدات والصابونين والتانين',
            codeOrMnemonic: 'Saponin = Persistent Foam | Anthraquinone = Borntrager (Pink/Red in NH3) | Cardiac = Keller-Kiliani',
            twoSecondRuleAr:
              'لو شفت في السلايد رغاوي ثابته 15 دقيقة بعد الرج ← Saponin (Liquorice). حلقة حمرا-بنية مع الحديد والخل ← Keller-Kiliani للـ Deoxy sugar في الديجوكسين.',
          },
          {
            labelAr: 'أخطر 4 فخاخ في روشتات الـ OSPE',
            codeOrMnemonic: 'Sildenafil + Nitrates | Statin + Clarithromycin | Pregnancy + Isotretinoin | Pediatric KCl Bolus',
            twoSecondRuleAr:
              'لو لقيت في روشتة مريض القلب ISDN (نيترات) ومعاه Sildenafil ← هبوط ضغط قاتل (Shock)! ولو روشتة فيها Pregabalin وبيتشكي من خط الطبيب (LASA) راجع الجرعة فوراً.',
          },
        ],
        comparisonTable: {
          titleAr: 'أطلس اختبارات Spot & Phytochemistry السريع ليلة العملي',
          headers: ['العائلة الفايتوكيميائية', 'الكاشف الرسمي (Reagent)', 'النتيجة الإيجابية بالضبط', 'الفخ الشهير بالامتحان'],
          rows: [
            [
              'True Alkaloids (Atropine/Morphine)',
              'Dragendorff / Mayer / Wagner',
              'راسب برتقالي / كريمي أبيض / بني محمر',
              'Vitali-Morin يدي بنفسجي مخصوص لـ Tropane (Atropine/Hyoscyamine)',
            ],
            [
              'Anthraquinone Glycosides (Senna)',
              'Modified / Regular Borntrager',
              'طبقة الأمونيا بتحمرّ أو تبين وردي (Rose pink)',
              'C-glycosides (Aloin) مش بتتفتح بالحمض العادي ← تحتاج FeCl3 (Modified)!',
            ],
            [
              'Cardiac Glycosides (Digitalis)',
              'Keller-Kiliani / Legal’s / Baljet',
              'Keller-Kiliani: طبقة عليا خضراء وحلقة بنية بين الطبقتين',
              'Keller-Kiliani يكشف عن السكر (Digitoxose)، بينما Legal/Kedde يكشف عن Lactone ring!',
            ],
            [
              'Hydrolyzable vs Condensed Tannins',
              'FeCl3 + Bromine water',
              'Hydrolyzable: أزرق مسود ولا يترسب بالبروم | Condensed: أخضر ويترسب بالبروم',
              'Matchstick test (لون وردي/بنفسجي مع HCl وخشب الكبريت) مخصوص للـ Catechin/Condensed',
            ],
          ],
        },
        examTraps: [
          {
            trapTitleAr: 'فخ Murexide Test مع الكافيين',
            howProfTricksYouAr:
              'يحطلك مستخلص شاي أو قهوة في أنبوبة ويسألك: ليه مأداش راسب أبيض مع Mayer reagent؟',
            instantCounterAr:
              'لأن الـ Caffeine والـ Theophylline عبارة عن Pseudo-alkaloids (Purines) قاعدة ضعيفة جداً لا ترسب مع ماير، والاختبار الصحيح لها هو Murexide test (بنفسجي مع الأمونيا).',
          },
          {
            trapTitleAr: 'فخ Keller-Kiliani vs Kedde في الديجيتاليس',
            howProfTricksYouAr:
              'يسأل: لو الديجوكسين فقد السكر (بقي Aglycone بس)، أي اختبار يظل إيجابياً؟',
            instantCounterAr:
              'Kedde / Legal / Baljet يفضلوا إيجابيين لأنهم بيكشفوا عن الـ Unsaturated 5-membered Lactone ring؛ إنما Keller-Kiliani يبقى سلبي لأنه بيكشف عن السكر (Digitoxose)!',
          },
          {
            trapTitleAr: 'فخ جمع Amoxicillin + Probenecid أو Tetracycline + Milk',
            howProfTricksYouAr:
              'يرميلك روشتة فيها Doxycycline أو Ciprofloxacin ومكتوب "يؤخذ بعد كوب لبن أو مضاد حموضة مباشرة".',
            instantCounterAr:
              'الكالسيوم والألومنيوم بيعملوا Chelation (مخلبات غير ذائبة) وتطرد المضاد الحيوي في البراز! لازم فاصل ساعتين قبل أو 4–6 ساعات بعد.',
          },
        ],
        workedExamCases: [
          {
            caseTitleAr: 'محطة OSPE روشتة طبية: راجع الروشتة واكتشف الخطأين القاتلين',
            promptAr:
              'مريض 64 سنة عنده ذبحة صدرية مستقرة، موصوف له: (1) Isosorbide mononitrate 20mg BID، (2) Sildenafil 50mg PRN، (3) Ciprofloxacin 500mg BID + Maalox (Al/Mg hydroxide) بعد الأكل معاً.',
            stepsAr: [
              '1. الفخ الأول (قاتل): جمع Sildenafil (PDE5 inhibitor) مع Isosorbide (Nitrate) يضاعف الـ cGMP ويسبب Vasodilation عنيف وهبوط ضغط حاد قد يؤدي للوفاة ← يمنع الجمع تماماً.',
              '2. الفخ الثاني (فشل علاجي): تناول Ciprofloxacin مع Maalox يجعل كاتيونات Al³⁺/Mg²⁺ تعمل Chelation للـ Fluoroquinolone فتمنع امتصاصه ← يفصل الدواء بفاصل ≥ ساعتين قبل أو 6 ساعات بعد Maalox.',
            ],
            finalVerdictAr: 'التصحيح الصيدلي: إلغاء Sildenafil فوراً وتنبيه الطبيب + الفصل الزمني الصارم بين Ciprofloxacin و Maalox.',
          },
          {
            caseTitleAr: 'محطة Spot العقاقير: عينة نباتية أدّت نتيجة إيجابية مع Borntrager + طبقة وردية',
            promptAr: 'اذكر اسم الفصيلة الفعالة، الاستخدام الإكلينيكي الأشهر، ولماذا تمنع في حالات انسداد الأمعاء؟',
            stepsAr: [
              '1. النتيجة الوردية في طبقة الأمونيا مع Borntrager تؤكد وجود Anthraquinone glycosides (مثل نبات Senna / Cascara).',
              '2. الاستخدام: Stimulant laxative (ملين محفّز لحركة القولون بعد تحلله بالبكتيريا المعوية).',
              '3. المنع: في التهاب الزائدة الدودية أو انسداد الأمعاء قد يسبب تمزق الأمعاء بسبب زيادة التقلصات.',
            ],
            finalVerdictAr: 'الفئة: Anthraquinone Glycosides | الاستخدام: ملين منبه للقولون (يُمنع في Acute abdomen).',
          },
        ],
        quiz: [
          {
            id: 'q-ph-cog-1',
            questionAr:
              'ما الاختبار الكيميائي المخصص للكشف عن الـ Tropane alkaloids (مثل Atropine و Hyoscyamine) ويعطي لوناً بنفسجياً مميزاً؟',
            options: ['Murexide test', 'Vitali-Morin test', 'Keller-Kiliani test', 'Borntrager test'],
            correctIndex: 1,
            explanationAr:
              'اختبار Vitali-Morin (حمض نيتريك مدخن + KOH كحولي) هو البصمة المميزة لقلويدات التروبان ويعطي لوناً بنفسجياً لامعاً، بينما Murexide للبيورينات.',
          },
          {
            id: 'q-ph-cog-2',
            questionAr:
              'مريض قلب يتناول Isosorbide dinitrate لعلاج الذبحة الصدرية؛ أيّ من الأدوية التالية يُمنع صرفه معه نهائياً لتجنب هبوط الضغط الصادم؟',
            options: ['Aspirin 81mg', 'Atorvastatin 20mg', 'Sildenafil (PDE-5 inhibitor)', 'Metoprolol'],
            correctIndex: 2,
            explanationAr:
              'الجمع بين النيترات ومثبطات PDE-5 (Sildenafil / Tadalafil) يؤدي لتراكم هائل في cGMP وهبوط حاد ومميت في ضغط الدم.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. FACULTY OF HUMAN MEDICINE (الطب البشري 5+2 · OSCE · Clinical)
  // =========================================================================
  {
    id: 'medicine',
    titleAr: 'كلية الطب البشري — الكارديو وغازات الدم والأعصاب والـ OSCE',
    titleEn: 'Faculty of Human Medicine · Clinical & Pre-Clinical Crash Hub',
    shortLabelAr: 'كلية الطب البشري',
    taglineAr: 'تخطيط القلب ECG في 60 ثانية · ABG وحموضة الدم · الجلطات · العدوى وCSF',
    targetUniversitiesAr: [
      'قصر العيني · عين شمس · الإسكندرية · المنصورة (نظام 5+2)',
      'طب جامعة مصر MUST · طب 6 أكتوبر · طب الجلالة والملك سلمان وبدر',
      'التحضير لأوسكي الباطنة والطوارئ والجراحة',
    ],
    crashPromiseAr:
      'الطب مش حفظ سطور مرصوصة؛ الطب نظام ربط (Pattern Recognition): تبص على ورقة ECG أو تحليل ABG أو نتيجة CSF تعرف التشخيص وأول حقنة تتاخد في الطوارئ قبل ما تقرأ بقية الصفحة!',
    coverImage: '/images/medical_medicine.jpg',
    imageAlt: 'كلية الطب البشري وتحليل تخطيط القلب والطوارئ الإكلينيكية',
    accentHex: '#0284C7',
    pdfFileName: 'MIHWAR_Human_Medicine_OSCE_CrashCourse.pdf',
    labTitleAr: 'محاكِي تحليل غازات الدم الشرياني (ABG) وقانون Winter’s الفوري',
    labSubtitleAr:
      'ادخل قيم pH و PaCO2 و HCO3⁻ وشوف التشخيص الأولي، وهل التعويض التنفسي مناسب ولا فيه اضطراب مزدوج؟',
    modules: [
      {
        id: 'med-cardio-ecg',
        code: 'MED-301',
        semesterTagAr: 'كارديولوجي · سنة تالتة ورابعة وخامسة طب + OSCE',
        titleAr: 'الـ ECG والكارديولوجي — اقرأ أي رسم قلب واكتشف الجلطة في 60 ثانية',
        titleEn: '60-Second ECG & Cardiology Mastery',
        hookAr:
          'ورقة الـ ECG اللي بتخوّف الدفعة كلها عبارة عن 4 أسئلة بالترتيب: Rate، Rhythm، Axis، وبص على حتة الـ ST والجلطات!',
        streetUnderstandingAr:
          'عشان تقرأ أي رسم قلب قدام الممتحِن في الـ OSCE وماتتهزش، امشي بترتيب 4 محطات: (1) السرعة Rate: اقسم 300 على عدد المربعات الكبيرة بين R و R؛ لو تحت 60 يبقى بطء Bradycardia، فوق 100 يبقى تسارع Tachycardia. (2) الانتظام Rhythm: هل قبل كل QRS فيه موجة P والمسافة ثابتة؟ لو غابت P والنبض مش منتظم ← ده الرجفان الأذيني AF! (3) المحور Axis بقاعدة الإبهام: بص على Lead I و Lead aVF؛ الاتنين لفوق = طبيعي؛ بعيدين عن بعض (Lead I فوق و aVF تحت) = انحراف شمال LAD! (4) الجلطة STEMI: أي ارتفاع ST ≥ 1mm في اتنين Leads متجاورين يحددلك مكان الشريان المسدود بالظبط!',
        understandingDimensionId: 'thinking_analysis',
        cheatKeys: [
          {
            labelAr: 'خريطة توطين الجلطة بالـ Leads (STEMI Localization)',
            codeOrMnemonic: 'II, III, aVF = Inferior (RCA) | V1–V4 = Anterior (LAD) | I, aVL, V5–V6 = Lateral (LCx)',
            twoSecondRuleAr:
              'شفت ST مرتفع في II و III و aVF؟ دي Inferior MI (الشريان RCA)! إياك تديله نيتروجليسرين قبل ما تتأكد مفيش Right Ventricular MI عشان ميهبطش ضغطه للصفر!',
          },
          {
            labelAr: 'تفريق أنواع الـ Heart Block في 3 ثواني',
            codeOrMnemonic: '1st: PR ثابت طويل > 200ms | Mobitz I: تزيد تزيد وتقع (Wenckebach) | Mobitz II: فجأة تقع | 3rd: كل واحد في وادي (AV Dissociation)',
            twoSecondRuleAr:
              'Mobitz II و 3rd degree (Complete Heart Block) علاجهم الفوري منظم نبض Pacemaker، بينما 1st و Mobitz I غالباً متابعة أو Atropine لو فيه أعراض.',
          },
          {
            labelAr: 'نفخات القلب Heart Murmurs (انقباضية vs انبساطية)',
            codeOrMnemonic: 'Systolic: AS (Crescendo) & MR (Pansystolic) | Diastolic: AR (Early) & MS (Mid-diastolic)',
            twoSecondRuleAr:
              'قاعدة التنفس RILE: نفخات الجهة اليمنى تزيد بالشهيق (Right = Inspiration)، ونفخات الجهة اليسرى تزيد بالزفير (Left = Expiration)!',
          },
        ],
        comparisonTable: {
          titleAr: 'جدول فرز الـ Arrhythmias والذبحات في الطوارئ والامتحان',
          headers: ['الحالة في الورقة', 'البصمة المميزة على الـ ECG', 'الخطر الأعظم', 'العلاج الأوّل في الطوارئ'],
          rows: [
            [
              'Atrial Fibrillation (AF)',
              'غياب P waves + إيقاع Irregularly Irregular',
              'جلطة مخية (Stroke) بسبب ركود الدم في الأذين',
              'غير مستقر ← صدمة كهربائية | مستقر ← Rate control (β-blocker/Diltiazem) + Anticoagulant',
            ],
            [
              'Ventricular Tachycardia (VT)',
              'QRS عريض (>120ms) منتظم وسريع',
              'يتحول لرجفان بطيني وتوقف قلب (VF)',
              'لو مفيش نبض ← CPR + Defibrillation | لو فيه نبض ومستقر ← Amiodarone',
            ],
            [
              'Inferior STEMI (II, III, aVF)',
              'ST Elevation > 1mm + Reciprocal depression in aVL',
              'هبطة حادة بالبطين الأيمن أو SA/AV block',
              'أسبرين مضغ 300mg + Ticagrelor + PCI (افحص V4R قبل النيترات!)',
            ],
            [
              'Hyperkalemia (بوتاسيوم عالي)',
              'Peaked T-waves → QRS عريض → Sine wave',
              'توقف القلب بالانبساط (Asystole/VF)',
              'أول حقنة في الوريد لحماية القلب: Calcium Gluconate 10% (ثم Insulin + Glucose)',
            ],
          ],
        },
        examTraps: [
          {
            trapTitleAr: 'فخ "ما هو أول دواء تعطيه لمريض بوتاسيوم 7.2 ومعاه Peaked T wave؟"',
            howProfTricksYouAr:
              'الطالب يختار Insulin + Dextrose أو Kayexalate لأنهم بيقللوا البوتاسيوم فعلاً؛ لكن السؤال قايل فيه تغيرات ECG!',
            instantCounterAr:
              'طالما فيه تغير على الـ ECG، أول حقنة حرفياً في الـ 30 ثانية الأولى هي Calcium Gluconate (مش بتقلل البوتاسيوم بس بتحمي غشاء القلب Membrane stabilization من التوقف فوراً)، وبعدها تدي Insulin + Dextrose!',
          },
          {
            trapTitleAr: 'فخ Inferior MI مع انخفاض ضغط شديد وعلامة Kussmaul',
            howProfTricksYouAr:
              'يجيبلك مريض جلطة II, III, aVF ضغطه 80/50 وأوردة الرقبة منفوخة ورئتين نضاف، ويحط في الاختيارات "أعطه Nitroglycerin + Lasix".',
            instantCounterAr:
              'دي Right Ventricular Infarction! البطين الأيمن بيعتمد على الـ Preload. لو اديته نيترات أو لازكس هتموته فوراً؛ علاجه IV Normal Saline (سوائل) + قسطرة!',
          },
          {
            trapTitleAr: 'فخ الـ ST Elevation في كل الـ Leads (Pericarditis vs STEMI)',
            howProfTricksYouAr:
              'الـ ST مرفوع في ورقة الـ ECG، والطالب بيشخصها جلطة STEMI في حين الألم بيقل لما المريض يميل لقدام!',
            instantCounterAr:
              'في التهاب غشاء القلب (Acute Pericarditis)، الـ ST بيبقى مرفوع Diffuse مقعّر (Concave upward) في معظم الليدات ومعاه PR depression، والألم يتحسن لما يميل للأمام (Leaning forward).',
          },
        ],
        workedExamCases: [
          {
            caseTitleAr: 'حالة OSCE الطوارئ: رجل 62 سنة بألم ضاغط في الصدر وتعرّق',
            promptAr:
              'رسم القلب أظهر: المسافة بين R-R ثابتة 4 مربعات كبيرة، موجة P قبل كل QRS، ارتفاع ST قدره 3 ملم في V1, V2, V3, V4. ضغطه 125/80 وصدره سليم. اكتب التقرير الكامل في 3 نقاط.',
            stepsAr: [
              '1. Rate & Rhythm: 300 ÷ 4 = 75 bpm، إيقاع Sinus منتظم.',
              '2. Diagnosis: Anterior Wall STEMI (الجلطة الأمامية — انسداد الشريان النازل الأمامي LAD).',
              '3. Immediate Protocol: Aspirin 300mg + P2Y12 inhibitor (Ticagrelor/Clopidogrel) + Morphine/Nitrates للألم + تحويل عاجل للقسطرة Primary PCI خلال 90 دقيقة (أو Thrombolytic إن لم تتوافر).',
            ],
            finalVerdictAr: 'التشخيص: Anterior STEMI (LAD territory) بمعدل 75 نبضة/دقيقة — التوجيه لقسطرة طارئة.',
          },
          {
            caseTitleAr: 'حالة بطء القلب: مريضة 74 سنة بدوخة وإغماء متكرر',
            promptAr: 'في رسم القلب: موجات P منتظمة بمعدل 80/دقيقة، و QRS عريضة منتظمة بمعدل 35/دقيقة دون أي علاقة ثابتة بين P و QRS.',
            stepsAr: [
              '1. وجود موجات P بسرعة أذينية 80 مستقلة تماماً عن البطين 35 يعني انقطاع كامل للوصلة (AV Dissociation).',
              '2. التشخيص: Complete Heart Block (3rd Degree AV Block).',
              '3. العلاج: تحضير لتركيب منظم نبض (Transcutaneous ثم Permanent Pacemaker)، مع استخدام Atropine/Dopamine مؤقتاً لو المريض غير مستقر.',
            ],
            finalVerdictAr: '3rd Degree AV Block — علاجه الأساسي منظم ضربات القلب (Pacemaker).',
          },
        ],
        quiz: [
          {
            id: 'q-med-ecg-1',
            questionAr:
              'مريض فشل كلوي حضر للطوارئ بمستوى بوتاسيوم 7.4 mEq/L ورسم القلب يُظهر Peaked T waves واتساع QRS. ما الخطوة الدوائية الأولى فوراً؟',
            options: [
              'إعطاء Sodium polystyrene sulfonate بالفم',
              'إعطاء IV Calcium Gluconate 10% ببطء لحماية القلب',
              'إعطاء Furosemide وريدي فقط',
              'الانتظار ساعتين وإعادة التحليل',
            ],
            correctIndex: 1,
            explanationAr:
              'في وجود تغيرات على تخطيط القلب مع فرط البوتاسيوم، الأولوية القصوى هي تثبيت غشاء الخلية العضلية للقلب بواسطة Calcium Gluconate لمنع توقف القلب، ثم خفض البوتاسيوم بالإنسولين والجلوكوز.',
          },
          {
            id: 'q-med-ecg-2',
            questionAr:
              'في أيّ مما يلي يظهر رسم القلب ارتفاعاً متجاوراً لقطعة ST في الـ Leads (II, III, aVF)؟',
            options: ['Anterior STEMI', 'Lateral STEMI', 'Inferior STEMI', 'Acute Pericarditis'],
            correctIndex: 2,
            explanationAr:
              'الليدات السفلية II و III و aVF تنظر إلى الجدار السفلي للقلب الذي يغذيه غالباً الشريان التاجي الأيمن (RCA).',
          },
        ],
      },
      {
        id: 'med-abg-fluids',
        code: 'MED-308',
        semesterTagAr: 'الباطنة والطوارئ والعناية المركزة (ABG & Fluids)',
        titleAr: 'فك شفرة الـ ABG والأملاح والسوائل — قاعدة ROME و Winter في دقيقة',
        titleEn: 'Arterial Blood Gas (ABG) & Electrolytes Decoder',
        hookAr:
          'تحليل الـ ABG هو اللغز اللي الدكاترة بتحب تسقط فيه الطلبة؛ وبقاعدة ROME + Winter هتحل أي ورقة في 20 ثانية بالظبط!',
        streetUnderstandingAr:
          'الدم في جسمك بيحب يفضل متعادل جداً بين pH 7.35 و 7.45 (متوسط 7.40). المتحكمين في الميزان ده اتنين فقط: الرئة بتتحكم في ثاني أكسيد الكربون الحمضي PaCO2 (الطبيعي 35–45)، والكلية بتتحكم في البيكربونات القلوي HCO3⁻ (الطبيعي 22–26). بقاعدة ROME: في التنفس (Respiratory) السهمين عكس بعض (pH ينزل و CO2 يطلع)، أما في الأيضي (Metabolic) السهمين ماشيين مع بعض في نفس الاتجاه! ولو لقيت حُموضة أيضية Metabolic Acidosis لازم تحسب حاجتين: (1) فجوة الأنيون Anion Gap = Na - (Cl + HCO3) عشان تعرف هو حامض زيادة زي DKA/Lactate ولا خسارة بيكربونات زي الإسهال؟ (2) قانون Winter عشان تتأكد الرئة عوّضت مظبوط ولا المريض داخل في فشل تنفسي مع الحُموضة!',
        understandingDimensionId: 'thinking_analysis',
        cheatKeys: [
          {
            labelAr: 'قاعدة ROME في فك الـ ABG',
            codeOrMnemonic: 'Respiratory = Opposite (pH↓ CO2↑) | Metabolic = Equal (pH↓ HCO3↓)',
            twoSecondRuleAr:
              'أولاً: بص على pH (<7.35 حُموضة، >7.45 قلوية). ثانياً: بص على CO2 و HCO3 وشوف مين اللي ماشي مع الـ pH (لو عكس = Respiratory، لو نفس الاتجاه = Metabolic).',
          },
          {
            labelAr: 'شفرة Anion Gap High (MUDPILES)',
            codeOrMnemonic: 'AG = Na⁺ - (Cl⁻ + HCO3⁻) (Normal 8–12) | MUDPILES (DKA, Uremia, Lactate, Salicylates)',
            twoSecondRuleAr:
              'AG طبيعي (Normal AG = Hyperchloremic) يساوي خسارة بيكربونات من الإسهال أو الكلى (RTA). AG عالي (>12) يساوي أحماض جديدة في الدم (DKA/Sepsis/Renal failure)!',
          },
          {
            labelAr: 'قانون Winter للتعويض التنفسي',
            codeOrMnemonic: 'Expected PaCO2 = (1.5 × HCO3⁻) + 8 ± 2',
            twoSecondRuleAr:
              'لو PaCO2 الحقيقي بتاع المريض أعلى من الناتج ده ← يبقى المريض كمان عنده Respiratory Acidosis مزدوج ومحتاج انتباه عاجل للتهوية!',
          },
        ],
        comparisonTable: {
          titleAr: 'مصفوفة الحُموضة والقلوية وتصحيح الصوديوم الآمن',
          headers: ['الاضطراب الأساسي', 'قيم pH / CO2 / HCO3', 'أشهر سبب في الحالات', 'قاعدة الأمان الإكلينيكية'],
          rows: [
            [
              'High-AG Metabolic Acidosis',
              'pH↓ · HCO3↓ · AG > 12',
              'DKA (سكر عالي + أسيتون) · Lactic Acidosis (Sepsis)',
              'صحّح السبب (سوائل + إنسولين في DKA) ولا تعطي NaHCO3 إلا لو pH < 7.0',
            ],
            [
              'Normal-AG Metabolic Acidosis',
              'pH↓ · HCO3↓ · AG 8–12 · Cl↑',
              'إسهال شديد (Diarrhea) · أنابيب الكلى RTA',
              'تعويض السوائل والبيكربونات ومعالجة الإسهال',
            ],
            [
              'Metabolic Alkalosis',
              'pH↑ · HCO3↑ · CO2↑(تعويض)',
              'قيء متكرر (Vomiting) · شفط معدة NG · مدرّات Loop',
              'تصحيح بنقص البوتاسيوم + محلول ملح Normal Saline (Saline-responsive)',
            ],
            [
              'Hyponatremia (Na < 135)',
              'خطر وذمة دماغية أو CPM عند التصحيح السريع',
              'SIADH · مدرات Thiazide · شرب مية مفرط',
              'الحد الأقصى للرفع الآمن: لا تتجاوز 8–10 mEq/L في 24 ساعة لتجنب تحلل الجسر (ODS/CPM)!',
            ],
          ],
        },
        examTraps: [
          {
            trapTitleAr: 'فخ شاب على دراجة أو مريض DKA بيتنفس بسرعة (Kussmaul) و HCO3=10 و CO2=35',
            howProfTricksYouAr:
              'الطالب يشوف PaCO2 = 35 (ضمن الطبيعي 35–45) فيقول خلاص التنفس طبيعي والتشخيص Metabolic Acidosis فقط!',
            instantCounterAr:
              'احسب قانون Winter فوراً! Expected CO2 = (1.5 × 10) + 8 = 23 ± 2. بما إن المريض CO2 بتاعه 35 (أكبر بكتير من 25)، فده معناه الرئة تعبت وده Mixed Metabolic + Respiratory Acidosis!',
          },
          {
            trapTitleAr: 'فخ تصحيح الصوديوم السريع في مريض Hyponatremia مزمنة',
            howProfTricksYouAr:
              'صوديوم 114 mEq/L وعند المريض تشنجات؛ الدكتور يسأل إزاي نرفعه في أول 24 ساعة؟ الطالب يختار رفعه لـ 135 في يوم واحد!',
            instantCounterAr:
              'لو رفعت الصوديوم أكتر من 8–10 mEq/L في أول 24 ساعة هتدمر جذع المخ بمرض Osmotic Demyelination Syndrome (Locked-in)! ادي جرعة صغيرة 3% Saline توقف التشنج (4–6 فقط) وكمّل ببطء.',
          },
          {
            trapTitleAr: 'فخ مستوى الصوديوم الكاذب في DKA (Corrected Sodium)',
            howProfTricksYouAr:
              'مريض DKA سكره 600 والصوديوم في التحليل طالع 128، الطالب يشخصه Hyponatremia حقيقية.',
            instantCounterAr:
              'لكل 100 ملغ/ديسيلتر سكر فوق الطبيعي، زود 1.6 إلى 2 في الصوديوم! (600-100 = 5 × 1.6 = +8) إذن الصوديوم الحقيقي = 136 طبيعي!',
          },
        ],
        workedExamCases: [
          {
            caseTitleAr: 'حالة ICU/OSCE: فتاة 19 سنة مصابة بسكر النوع الأول وتتنفس بعمق',
            promptAr:
              'التحاليل: pH = 7.18 · PaCO2 = 23 mmHg · HCO3⁻ = 10 mEq/L · Na⁺ = 134 · Cl⁻ = 98. فسر الحالة كاملة.',
            stepsAr: [
              '1. pH = 7.18 (Acidemia) و HCO3⁻ نازل (10) بنفس الاتجاه ← Metabolic Acidosis.',
              '2. حساب Anion Gap = 134 - (98 + 10) = 26 (مرتفع جداً > 12) ← High-AG Metabolic Acidosis (بسبب DKA Ketones).',
              '3. حساب قانون Winter: Expected PaCO2 = (1.5 × 10) + 8 = 23 ± 2. وقياس المريض = 23 بالظبط ← Pure Compensated (التنفس عوّض بكفاءة).',
            ],
            finalVerdictAr: 'التشخيص الدقيق: Pure High-Anion-Gap Metabolic Acidosis with full respiratory compensation (DKA).',
          },
          {
            caseTitleAr: 'حالة جراحة: شاب بقيء مستمر لمدة 5 أيام بسبب انسداد مخرج المعدة',
            promptAr: 'pH = 7.53 · PaCO2 = 49 mmHg · HCO3⁻ = 40 mEq/L · K⁺ = 2.9. ما التشخيص الأساسي وما سر استمرار القلوية؟',
            stepsAr: [
              '1. pH مرتفع (Alkalemia) و HCO3⁻ مرتفع (40) ← Metabolic Alkalosis.',
              '2. السبب: فقدان حمض الهيدروكلوريك HCl من المعدة + تفعيل الألدوستيرون بسبب الجفاف + نقص البوتاسيوم.',
              '3. العلاج: محلول ملح Normal Saline + تعويض البوتاسيوم KCl (بدون الكلورايد والبوتاسيوم الكلية مش هتعرف تتخلص من البيكربونات الزيادة!).',
            ],
            finalVerdictAr: 'التشخيص: Metabolic Alkalosis (Saline-responsive) — العلاج بـ Normal Saline + KCl.',
          },
        ],
        quiz: [
          {
            id: 'q-med-abg-1',
            questionAr:
              'في تحليل ABG مريض: pH = 7.22، HCO3⁻ = 12، PaCO2 = 26، Na⁺ = 136، Cl⁻ = 100. ما قيمة Anion Gap وما التفسير؟',
            options: [
              'AG = 24 — High Anion Gap Metabolic Acidosis',
              'AG = 10 — Normal Anion Gap Metabolic Acidosis',
              'AG = 24 — Respiratory Alkalosis',
              'AG = 36 — Metabolic Alkalosis',
            ],
            correctIndex: 0,
            explanationAr:
              'Anion Gap = 136 - (100 + 12) = 24 (> 12). مع انخفاض pH و HCO3⁻ يكون High-AG Metabolic Acidosis، و Winter = 1.5(12)+8 = 26 يطابق PaCO2.',
          },
          {
            id: 'q-med-abg-2',
            questionAr:
              'عند علاج مريض لديه Hyponatremia مزمنة (Na = 115)، لماذا يُمنع رفع الصوديوم بأكثر من 8–10 mEq/L خلال أول 24 ساعة؟',
            options: [
              'لتجنب نزيف المعدة',
              'لتجنب متلازمة Osmotic Demyelination (تلف جذع المخ)',
              'لأنه يسبب توقف الكبد',
              'لأنه يخفض البوتاسيوم فجأة',
            ],
            correctIndex: 1,
            explanationAr:
              'التصحيح السريع للصوديوم المزمن يسحب الماء فجأة من خلايا جذع المخ (Pons) فيسبب Osmotic Demyelination Syndrome (ODS/CPM).',
          },
        ],
      },
      {
        id: 'med-neuro-stroke',
        code: 'MED-402',
        semesterTagAr: 'الأعصاب Neuroanatomy & Stroke (طوارئ وباطنة)',
        titleAr: 'الأعصاب وتوطين الجلطة المخية — قاعدة الـ 4 وشلل الوجه وشريان الجلطة',
        titleEn: 'Neuroanatomy Rule of 4 & Stroke Localization',
        hookAr:
          'الدكتور بيحكيلك شكوى العيان: "نص وشّه بايظ"، أو "رجله مشلولة أكتر من إيده" — في 10 ثواني تعرف فين الجلطة بالمللي!',
        streetUnderstandingAr:
          'المخ متقسم في توزيع الأعراض على خريطة ذكية جداً! لو شفت الوجه مقسوم نصين: لو الجبهة (Forehead) كمان وقعت ومش عارف يرفع حاجبه ولا يقفل عينه ← دي إصابة عصب سابع طرفي LMN (Bell’s palsy)! أما لو الجبهة سليمة وبيرفع حاجبه بس بوقه هو اللي مال تحت ← دي جلطة مخية UMN في النص العكسي! وبالنسبة للشرايين الثلاثة في المخ: الشريان الأمامي ACA بيغذي الجزء اللي جوه اللي فيه الرجلين (Leg > Arm + تبول لا إرادي)؛ الشريان الأوسط MCA بيغذي الوجه والإيدين والكلام (Face & Arm > Leg + Aphasia)؛ والشريان الخلفي PCA بيغذي النظر (Homonymous hemianopia)!',
        understandingDimensionId: 'comprehension',
        cheatKeys: [
          {
            labelAr: 'توطين جلطة شرايين المخ (Circle of Willis)',
            codeOrMnemonic: 'ACA = Leg > Arm | MCA = Face & Arm > Leg (+ Broca/Wernicke) | PCA = Vision (Occipital)',
            twoSecondRuleAr:
              'لو المريض عنده Aphasia (مش عارف يتكلم أو يفهم) + شلل في إيده اليمين ووشه اليمين ← الجلطة 100% في Left MCA!',
          },
          {
            labelAr: 'تفريق شلل العصب السابع UMN vs LMN',
            codeOrMnemonic: 'Forehead Spared = Brain (UMN) | Whole Half-Face Paralyzed (Incl. Forehead) = CN VII Bell’s Palsy (LMN)',
            twoSecondRuleAr:
              'العضلة اللي بتغذي الجبهة بتاخد كهربا من فصّين المخ (Bilateral) فبتتنجّى في الجلطة المخية، لكن بتتقطع في التهاب العصب الطرفي (Bell’s).',
          },
          {
            labelAr: 'خوارزمية الـ Stroke في أول دقائق الطوارئ',
            codeOrMnemonic: '1st Non-Contrast Head CT ALWAYS → Rule out Hemorrhage → tPA within 4.5 hrs',
            twoSecondRuleAr:
              'أول فحص في تاريخ البشرية لأي مريض اشتباه جلطة مخية: Non-Contrast CT Brain عشان نتأكد إنه مش نزيف قبل ما ندي أسبرين أو مذيب جلطات tPA!',
          },
        ],
        comparisonTable: {
          titleAr: 'مقارنة الإصابات العصبية الحاسمة في الـ MCQ والـ OSCE',
          headers: ['المكان / العصب', 'الأعراض الحاكمة (Key Signs)', 'الاتجاه (Ipsilateral vs Contra)', 'سؤال الفخ في الامتحان'],
          rows: [
            [
              'Upper Motor Neuron (UMN)',
              'تيبّس Spasticity · ردود فعل عالية Hyperreflexia · Babinski (+) · لا يوجد ضمور شديد',
              'عكس جهة المخ (Contralateral)',
              'يستبعد الجبهة في العصب السابع؛ واللسان ينحرف عكس الإصابة',
            ],
            [
              'Lower Motor Neuron (LMN)',
              'ارتخاء Flaccidity · غياب المنعكسات Hyporeflexia · ضمور Atrophy · رفة عضلات Fasciculations',
              'نفس جهة الإصابة (Ipsilateral)',
              'يشمل نصف الوجه كاملاً في Bell’s palsy؛ وعلاجه Prednisolone مبكراً',
            ],
            [
              'Broca vs Wernicke Aphasia',
              'Broca (Frontal): فاهم بس كلامه مكسر متقطع | Wernicke (Temporal): كلام سلس بس هرتلة غير مفهوم ولا يفهمك',
              'النصف السائد (غالباً Left MCA)',
              'Broca = Broken speech (Frontal) | Wernicke = Word salad (Temporal)',
            ],
            [
              'Subarachnoid vs Epidural Hematoma',
              'Subarachnoid: صداع مفاجئ أسوأ صداع في حياتي (Berry aneurysm) | Epidural: ضربة صدغ + ساعة فايق Lucid interval ثم غيبوبة',
              'أحادي/منتشر حسب النزف',
              'Epidural شكلها عدسة Biconvex على الأشعة (شريان MMA)؛ Subdural هلال Crescent (Bridging veins)',
            ],
          ],
        },
        examTraps: [
          {
            trapTitleAr: 'فخ إعطاء الأسبرين أو tPA قبل أشعة الـ CT',
            howProfTricksYouAr:
              'مريض اتشل نصه من ساعة واحدة؛ الدكتور يحطلك في أول اختيار: "Start IV Alteplase (tPA) immediately because time is brain!"',
            instantCounterAr:
              'مصيدة كلاسيكية! النزيف المخي (Hemorrhagic stroke) بيدي نفس الأعراض بالظبط! لو اديت tPA قبل Non-contrast CT والمريض بينزف، المريض هيموت فوراً. الإجابة الأولى: Non-contrast Head CT!',
          },
          {
            trapTitleAr: 'فخ عدسة vs هلال في نزيف الرأس (Epidural vs Subdural)',
            howProfTricksYouAr:
              'يحطلك صورة أشعة مقطعية بعد خبطة على الرأس؛ المسن أو مدمن الكحول وقع ومبقاش فاكر بعد أسبوع، والشاب اتخبط بمضرب وفات ساعة كويس وبعدين وقع.',
            instantCounterAr:
              'Lucid interval + شاب + عدسة محدبة Biconvex لا تعدي خطوط الجمجمة (Sutures) ← Epidural (تمزق شريان Middle meningeal). مسن/كحولي + هلال Crescent يعدي الـ Sutures ← Subdural (تمزق Bridging veins).',
          },
          {
            trapTitleAr: 'فخ انحراف اللسان (CN XII Hypoglossal)',
            howProfTricksYouAr:
              'المريض طلع لسانه فانحرف ناحية اليمين؛ فين إصابة العصب التحت لساني الـ LMN؟',
            instantCounterAr:
              'Lick your lesion! اللسان دايماً بيشاور (ينحرف) ناحية العصب الطرفي المضروب الـ Ipsilateral (ينحرف يمين ← إصابة LMN في اليمين).',
          },
        ],
        workedExamCases: [
          {
            caseTitleAr: 'حالة OSCE الباطنة: مريض ضغط وقلب حضر بعدم قدرة مفاجئة على نطق الكلمات',
            promptAr:
              'ينفذ المريض الأوامر المعقدة بسلاسة (فهمه سليم 100%)، لكن كلامه متقطع وبمجهود كبير ("أ.. آ.. م.. ماء") مع ثقل في الذراع الأيمن ونصف الوجه السفلي الأيمن بينما جبهته ترتفع جيداً. حدد موقع الجلطة.',
            stepsAr: [
              '1. فهم سليم + كلام متقطع ← Non-fluent Broca’s Aphasia (الفص الجبهي السائد الأيسر).',
              '2. شلل ذراع أيمن + نصف وجه سفلي أيمن مع سلامة الجبهة ← إصابة UMN في القشرة الحركية اليسرى.',
              '3. الوجه واليد والكلام ← الشريان المغذي للسطح الجانبي هو الشريان المخي الأوسط الأيسر (Left MCA).',
            ],
            finalVerdictAr: 'التوطين: Left Middle Cerebral Artery (Superior division) Ischemic Stroke.',
          },
          {
            caseTitleAr: 'حالة شاب 28 سنة صحي الصبح لقى بوقه ملوّح وعينه اليمين مابتتقفلش',
            promptAr: 'الجبهة اليمين ملساء لا تتجعد عند رفع الحاجب، مع طعم معدني وفقدان تذوق الثلثين الأماميين للسان يميناً. التشخيص والعلاج؟',
            stepsAr: [
              '1. إصابة النصف العلوي (الجبهة + العين) والسفلي من نفس الجانب ← LMN Facial Nerve (CN VII) Bell’s palsy.',
              '2. فقدان التذوق للثلثين الأماميين يؤكد تأثر فرع Chorda tympani.',
              '3. العلاج: كورس كورتيزون فموي مبكراً (Prednisolone خلال 72 ساعة) + قطرات ومرهم لترطيب العين وحمايتها من الجفاف.',
            ],
            finalVerdictAr: 'التشخيص: Right Bell’s Palsy (LMN CN VII) — العلاج بـ Oral Prednisolone + Eye protection.',
          },
        ],
        quiz: [
          {
            id: 'q-med-neuro-1',
            questionAr:
              'حضر مريض لطوارئ المخ والأعصاب خلال 45 دقيقة بشلل نصفي حاد؛ ما الفحص الأول والأهم الذي يُطلب فوراً قبل أي دواء مسيل؟',
            options: [
              'رنين مغناطيسي MRI بالصبغة',
              'أشعة مقطعية على المخ بدون صبغة (Non-contrast Head CT)',
              'بزل نخاعي Lumbar Puncture',
              'رسم مخ EEG',
            ],
            correctIndex: 1,
            explanationAr:
              'الـ Non-contrast Head CT أسرع وأدق وسيلة لاستبعاد النزيف المخي الحاد، وبمجرد نفي النزيف يمكن إعطاء tPA خلال النافذة الزمنية (4.5 ساعات).',
          },
          {
            id: 'q-med-neuro-2',
            questionAr:
              'مريض يعاني من ضعف شديد في الساق اليسرى وسلس بولي بينما يده ووجهه شبه سليمين؛ أي شريان مخي غالباً ما تعرّض للانسداد؟',
            options: [
              'Right Anterior Cerebral Artery (ACA)',
              'Right Middle Cerebral Artery (MCA)',
              'Left Posterior Cerebral Artery (PCA)',
              'Basilar Artery',
            ],
            correctIndex: 0,
            explanationAr:
              'الشريان الأمامي ACA يغذي الجزء الإنسي للقشرة المخية المسؤول عن الساق المقابلة ومراكز التحكم في التبول.',
          },
        ],
      },
      {
        id: 'med-micro-csf',
        code: 'MED-204',
        semesterTagAr: 'الميكروبيولوجي والعدوى (Gram · CSF · Antibiotics)',
        titleAr: 'الميكروبيولوجي وتحليل السائل النخاعي CSF — شجرة البكتيريا والالتهاب السحائي',
        titleEn: 'Microbiology Lab Tree & CSF Meningitis Matrix',
        hookAr:
          'جدول البكتيريا الموجبة والسالبة وتحليل الـ CSF هما أسئلة مضمونة في كل امتحان تانية وتالتة طب؛ احفظهم بجدول 3 سطور!',
        streetUnderstandingAr:
          'في معمل الميكرو، الدكتور بيديك عينة تحت الميكروسكوب ويقولك دي Staph ولا Strep؟ لو بتفقع مع H2O2 (Catalase +) ← دي Staph (زي العنقود)! لو لأ (Catalase -) ← دي Strep (سبحة)! وبعدها Staph اللي بتجلّط الدم (Coagulase +) هي المرعبة Staph aureus، أما الـ Strep بنقسمها بالتحلل على أطباق الدم (Hemolysis). وفي بزل السائل النخاعي CSF بتاع الحمى الشوكية (Meningitis): البكتيريا بتاكل السكر وتنتج صديد ← فالسكر بيقع تحت 40 والبروتين بيعلى والعدلات Neutrophils بتهجم؛ أما الفيروسات ما بتاكلش سكر فالسكر بيفضل طبيعي واللي بيزيد الـ Lymphocytes!',
        understandingDimensionId: 'comprehension',
        cheatKeys: [
          {
            labelAr: 'شجرة الـ Gram-Positive Cocci في 3 خطوات',
            codeOrMnemonic: 'Catalase (+): Staph [Coagulase (+) = S. aureus] | Catalase (-): Strep [Optochin Sens = S. pneumo | Bacitracin Sens = S. pyogenes]',
            twoSecondRuleAr:
              'اتنين في تحلل الدم الكامل Beta-hemolysis: S. pyogenes حساسة للـ Bacitracin (A)، و S. agalactiae تقاوم وتعمل CAMP (+) (B — خطيرة في حديثي الولادة)!',
          },
          {
            labelAr: 'فك تحليل بزل النخاع CSF Meningitis',
            codeOrMnemonic: 'Bacterial: Glucose↓↓ · Protein↑↑ · PMNs (Neutrophils) | Viral: Glucose Normal · Lymphocytes | TB: Low Glucose · High Protein · Cobweb clot + Lymphocytes',
            twoSecondRuleAr:
              'السكر واطي أوي + خلايا Neutrophils ← بكتيريا فورية! سكر واطي + بروتين خرافي + خلية Lymphocytes ← درن TB أو فطريات!',
          },
          {
            labelAr: 'علاج الالتهاب السحائي البكتيري الإمبيريقي',
            codeOrMnemonic: 'Adult: Ceftriaxone + Vancomycin (+ Dexamethasone) | >50 yrs / Immunocompromised: ADD Ampicillin (for Listeria!)',
            twoSecondRuleAr:
              'فوق سن 50 أو رضيع أو حامل أو مناعته ضعيفة؟ لازم تضيف Ampicillin في الاختيارات عشان تغطي Listeria monocytogenes لأن Ceftriaxone لوحده مبيجيبش ليستريا!',
          },
        ],
        comparisonTable: {
          titleAr: 'مصفوفة تفريق السائل النخاعي CSF (سؤال ثابت في الباطنة والأطفال والميكرو)',
          headers: ['النوع', 'الضغط والمظهر', 'الجلوكوز (طبيعي ≥ 2/3 الدم)', 'البروتين والخلايا الغالبة'],
          rows: [
            [
              'Bacterial (الأخطر والأعجل)',
              'عالي جداً · عكر وصديدي (Turbid)',
              'منخفض جداً (< 40 mg/dL)',
              'بروتين عالي جداً (> 150) + Neutrophils (PMNs)',
            ],
            [
              'Viral (Aseptic)',
              'طبيعي أو مرتفع قليلاً · صافي (Clear)',
              'طبيعي (Normal)',
              'بروتين طبيعي أو قليل الارتفاع + Lymphocytes',
            ],
            [
              'Tuberculous (TB Meningitis)',
              'عالي · أصفر يترك خيط عنكبوت Cobweb',
              'منخفض (< 40)',
              'بروتين شاهق (200–500+) + Lymphocytes',
            ],
            [
              'Fungal (Cryptococcus - AIDS)',
              'عالي جداً · صافي + Indian Ink (+) Halo',
              'منخفض',
              'بروتين مرتفع + Lymphocytes · العلاج Amphotericin B + Flucytosine',
            ],
          ],
        },
        examTraps: [
          {
            trapTitleAr: 'فخ إغفال Ampicillin لمريض فوق 50 سنة أو رضيع',
            howProfTricksYouAr:
              'راجل 65 سنة بصداع وتيبس رقبة وسخونية؛ الاختيارات كلها Ceftriaxone + Vancomycin، وواحد بس مزود Ampicillin.',
            instantCounterAr:
              'تحت شهر وفوق 50 سنة: Ceftriaxone و Vancomycin مش بيقتلوا Listeria monocytogenes! الإجابة الصح هي إضافة Ampicillin فوراً.',
          },
          {
            trapTitleAr: 'فخ Staph saprophyticus في التهاب مجرى البول عند الشابات',
            howProfTricksYouAr:
              'يجيبلك مزرعة بول لشابة متزوجة حديثاً طلعت Gram+ Catalase+ Coagulase- (Staph)، ويسأل عن حساسيتها للـ Novobiocin.',
            instantCounterAr:
              'اتنين Catalase+ Coagulase-: S. epidermidis بتكون Novobiocin Sensitive (تبع القساطر الصناعية)، بينما S. saprophyticus بتكون Novobiocin Resistant (تبع التهاب بول الشابات)!',
          },
          {
            trapTitleAr: 'فخ أخذ CSF لمريض عنده Papilledema (ارتفاع ضغط المخ)',
            howProfTricksYouAr:
              'مريض حرارة وتيبس رقبة مع حول وضعف بؤبؤ، الدكتور يسأل: هل نعمل Lumbar Puncture فوراً؟',
            instantCounterAr:
              'لو فيه علامات ارتفاع ضغط المخ (Papilledema, Focal neuro deficit, Seizure)، الـ LP المباشر ممكن يسقط جذع المخ (Brain herniation)! تدي المضادات + أشعة CT الأول!',
          },
        ],
        workedExamCases: [
          {
            caseTitleAr: 'حالة طوارئ أطفال/باطنة: طالب جامعي في سكن مشترك بحرارة 39.5 وتيبس رقبة',
            promptAr:
              'ظهرت بقع حمراء نزفية لا تختفي بالضغط (Non-blanching petechiae) على الساقين. أظهر سحب CSF: جلوكوز 22، بروتين 220، خلايا 1800 (92% Neutrophils)، وتحت الميكروسكوب ثنائيات سالبة الجرام داخل الخلايا.',
            stepsAr: [
              '1. بقع نزفية لا تختفي + طالب في سكن جماعي + Gram-negative diplococci ← Neisseria meningitidis.',
              '2. العلاج العاجل: IV Ceftriaxone + Vancomycin (مع إضافة Dexamethasone).',
              '3. الوقاية للمخالطين (Chemoprophylaxis): Rifampin أو Ciprofloxacin جرعة وقائية.',
            ],
            finalVerdictAr: 'التشخيص: Meningococcal Meningitis (N. meningitidis) — علاج فوري بـ Ceftriaxone + وقاية المخالطين.',
          },
          {
            caseTitleAr: 'تحديد بكتيريا معملية: عينة بلغم لمريض التهاب رئوي حاد',
            promptAr:
              'المستعمرات على طبق الدم محاطة بهالة خضراء (α-hemolysis)، وتنتهي بالنمو تماماً حول قرص Optochin، وموجبة الاختبار مع أملاح الصفراء (Bile soluble). ما الميكروب؟',
            stepsAr: [
              '1. α-hemolysis يحصر الاحتمال في اتنين فقط: S. pneumoniae أو Viridans streptococci.',
              '2. S. pneumoniae = Optochin Sensitive + Bile Soluble + Lancet-shaped diplococci.',
            ],
            finalVerdictAr: 'الميكروب: Streptococcus pneumoniae (علاجه Ceftriaxone / Levofloxacin).',
          },
        ],
        quiz: [
          {
            id: 'q-med-csf-1',
            questionAr:
              'عينة سائل نخاعي CSF لمريض أظهرت: مظهر صافي، جلوكوز طبيعي، بروتين مرتفع قليلاً، وزيادة كبيرة في خلايا Lymphocytes. ما التشخيص الأرجح؟',
            options: [
              'Bacterial meningitis (Pneumococcal)',
              'Viral (Aseptic) meningitis',
              'TB meningitis',
              'Subarachnoid hemorrhage',
            ],
            correctIndex: 1,
            explanationAr:
              'الالتهاب السحائي الفيروسي يترك السائل صافياً مع بقاء الجلوكوز طبيعياً وسيطرة الخلايا الليمفاوية، عكس البكتيري والدرن اللذين يستهلكان الجلوكوز بشدة.',
          },
          {
            id: 'q-med-csf-2',
            questionAr:
              'لماذا يُضاف Ampicillin إلى بروتوكول (Ceftriaxone + Vancomycin) عند علاج التهاب السحايا لمريض عمره 68 سنة؟',
            options: [
              'لتغطية Pseudomonas aeruginosa',
              'لتغطية بكتيريا Listeria monocytogenes',
              'لتقليل الصداع بعد البزل',
              'لتغطية الفطريات',
            ],
            correctIndex: 1,
            explanationAr:
              'السيفالوسبورينات (Ceftriaxone) تفتقد الفعالية ضد Listeria monocytogenes التي تشكل خطراً شائعاً في الرضع وكبار السن (>50 عاماً) وناقصي المناعة.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. FACULTY OF DENTISTRY (طب الأسنان — FUE / Delta / BUE / Cairo BDS)
  // =========================================================================
  {
    id: 'dentistry',
    titleAr: 'كلية طب وجراحة الفم والأسنان — الـ Morphology والإندو والبنج',
    titleEn: 'Faculty of Dentistry · Pre-Clinical & Clinical Crash Hub',
    shortLabelAr: 'كلية طب الأسنان',
    taglineAr: 'تحديد الأسنان FDI في ثانيتين · تشخيص العصب Endo · حساب البنج وخلع الضروس · التركيبات',
    targetUniversitiesAr: [
      'طب أسنان الجامعات الخاصة والأهلية: FUE · BUE · MIU · MUST · NGU · BUC · الدلتا',
      'طب أسنان قصر العيني · عين شمس · المنصورة · الإسكندرية',
      'سنة أولى Morphology لحد خامسة امتياز وإكلينيك',
    ],
    crashPromiseAr:
      'من أول سؤال كارفنج و Spot Morpho في سنة أولى (دي سِنة فوق ولا تحت؟ يمين ولا شمال؟) لحد حساب أمبولات الليدوكائين ومريض السيولة واختبارات الـ Endo في العيادات.',
    coverImage: '/images/medical_dentistry.jpg',
    imageAlt: 'عيادة طب الأسنان وتدريب الكراسي والمورفولوجي والبنج الموضعي',
    accentHex: '#0F766E',
    pdfFileName: 'MIHWAR_Dentistry_Clinical_CrashCourse.pdf',
    labTitleAr: 'مفكّك الأسنان التفاعلي (FDI Odontogram) + حاسبة أمان أمبولات البنج (Carpule Max Dose)',
    labSubtitleAr:
      'اضغط على أي رقم سنة بالنظام العالمي FDI وشوف هويتها ومورفولوجيتها فوراً، أو احسب الحد الأقصى لبنج Lidocaine 2% بالوزن:',
    modules: [
      {
        id: 'den-morph-fdi',
        code: 'DEN-101',
        semesterTagAr: 'سنة أولى وتانية أسنان (Oral Biology & Tooth Morphology)',
        titleAr: 'الـ Tooth Morphology ونظام الـ FDI — افرز أي سنة Spot في 5 ثواني',
        titleEn: 'FDI System & 5-Second Spot Tooth Identification',
        hookAr:
          'في امتحان الـ Spot في أولى وتانية أسنان الدكتور بيديك السِنة 30 ثانية: تعرف هي Upper ولا Lower، Right ولا Left إزاي من غير ما تهبد؟',
        streetUnderstandingAr:
          'لعبة التعرف على أي سِنة في الدنيا في امتحان الـ Morphology ليها 4 بصمات ما بتكدبش أبداً: (1) الجذر: أي جدر لما تيجي نهايته (Root apex) بيتني ناحية الـ Distal! وبكده حددت الجهة يمين/شمال في ثانيتين! (2) ميل الـ Cervical line (CEJ): قريب من طرف السِنة أكتر ناحية الـ Mesial مقارنة بـ Distal. (3) في القواطع العلوية (Upper incisors): الـ Mesioincisal angle حادة قايمة 90°، أما الـ Distoincisal angle مدوّرة Rounded، والحفرة اللسانية (Lingual fossa + Marginal ridges) واضحة أوي في الـ Upper وممسوحة ناعمة في الـ Lower! (4) الأضراس: ضرس فوق عنده 3 جذور (اتنين Buccal وواحد Palatal ضخم)، وضرس تحت عنده جدرين بس (واحد Mesial وواحد Distal).',
        understandingDimensionId: 'thinking_analysis',
        cheatKeys: [
          {
            labelAr: 'فك نظام الترقيم العالمي FDI (رقمين جنب بعض)',
            codeOrMnemonic: 'الخانة الأولى (الربع): [1=Upper R | 2=Upper L | 3=Lower L | 4=Lower R] · الأسنان اللبنية: 5–8',
            twoSecondRuleAr:
              'السِنة رقم 26 مثلاً = ربع 2 (Upper Left) + رقم 6 (First Molar) ← Upper Left 1st Permanent Molar! والضرس 85 = لبني Lower Right 2nd Molar!',
          },
          {
            labelAr: 'تفريق Upper vs Lower Molars في Spot العملي',
            codeOrMnemonic: 'Upper 1st Molar: 3 Roots + Oblique Ridge + Carabelli! | Lower 1st Molar: 2 Roots + 5 Cusps (Y-groove)',
            twoSecondRuleAr:
              'شفت Oblique ridge ماشي بالورب من ML لـ DB + Cusp of Carabelli على السنّ الميزيوبالاتال ← 100% Upper First Molar (#16 أو #26)!',
          },
          {
            labelAr: 'بصمة الـ Universal Curve للـ Premolars',
            codeOrMnemonic: 'Upper 1st Premolar (#14/#24): 2 Roots (Buccal & Palatal) + Mesial Developmental Depression + Long Mesial Cusp Slope!',
            twoSecondRuleAr:
              'الضاحك الأول العلوي هو الوحيد اللي الـ Mesial cusp slope بتاعه أطول من الـ Distal (عكس بقية الأسنان!) وفيه حزّ على الجذر الميزيال (Canine fossa/depression).',
          },
        ],
        comparisonTable: {
          titleAr: 'جدول Spot الأسنان السريع: العلامات اللي الدكاترة بتحلف بيها في الامتحانات',
          headers: ['السنة (FDI)', 'عدد الجذور والقنوات الأشهر', 'العلامة القاطعة المميزة (Pathognomonic)', 'الخطأ الشائع في الامتحان'],
          rows: [
            [
              'Maxillary Central Incisor (11/21)',
              '1 Root · 1 Canal (مثلث من بره)',
              'أعرض تاج أمامي + زاوية Mesioincisal حادة 90° + Cingulum واضح ناحية Distal',
              'يتلخبط الطلبة مع Lateral (22/12) بس اللاترال أضيق ومدوّر جداً وممكن فيه Palatogingival groove',
            ],
            [
              'Maxillary 1st Premolar (14/24)',
              '2 Roots (Buccal & Palatal) بنسبة 60–80%',
              'Mesial Marginal Developmental Groove يعبر الحافة + Mesial cusp slope أطول',
              'يفتكر كل الضواحك ليها جدر واحد؛ لأ 14 و 24 ليهم جدرين وقناتين!',
            ],
            [
              'Mandibular 1st Premolar (34/44)',
              '1 Root · 1 Canal',
              'Lingual cusp صغنطوط جداً غير عامل + Mesiolingual developmental groove + ميلان التاج للداخل 45°',
              'الوحيد اللي الـ Mesial marginal ridge مايل لتحت أكتر من الـ Distal!',
            ],
            [
              'Maxillary vs Mandibular 1st Molar',
              'Upper: 3 Roots (3–4 Canals w/ MB2) | Lower: 2 Roots (3 Canals: 2M, 1D)',
              'Upper: Rhomboidal + Oblique Ridge + Carabelli | Lower: 5 Cusps (3B, 2L) + Pentagon/Rectangle',
              'نسيان قناة MB2 في الـ Upper 1st Molar (تصل نسبتها لـ 60–90% سبب فشل العصب!)',
            ],
          ],
        },
        examTraps: [
          {
            trapTitleAr: 'فخ "الضاحك الأول العلوي مين أطول: Mesial ولا Distal Cusp Ridge؟"',
            howProfTricksYouAr:
              'في كل الأسنان الدائمة تقريباً الـ Distal slope أطول من الـ Mesial عشان كدا بتميل ناحية الديستال؛ الدكتور يجيبلك Upper 1st Premolar ويحطلك إن الـ Mesial أقصر!',
            instantCounterAr:
              'الاستثناء الوحيد في فك الإنسان: Maxillary 1st Premolar (#14/#24) الـ Mesial cusp slope بتاعه أطول من الـ Distal! نفس القاعدة بتساعدك كمان تقلب السِنة صح في اليمين والشمال.',
          },
          {
            trapTitleAr: 'فخ رقم 18 vs 81 في أنظمة الترقيم (FDI vs Universal)',
            howProfTricksYouAr:
              'يكتب Tooth #14 أو Tooth #19 في سؤال كيس إكلينيكي أمريكي (Universal) ويسأل عن عدد جذوره، والطالب يقراها FDI (14 = Upper R 1st Premolar)!',
            instantCounterAr:
              'انتبه للنظام المكتوب في السؤال! Universal 1–32 من الـ Upper Right Wisdom للـ Lower Right Wisdom: رقم #19 هناك هو Lower Left 1st Molar (في FDI رقمه 36)! في نظامنا المصري والـ FDI كل الأرقام عبارة عن [الربع][الترتيب 1–8].',
          },
          {
            trapTitleAr: 'فخ الميزيال من الديستال في Mandibular 1st Premolar',
            howProfTricksYouAr:
              'يجيبلك صورة #44 ويشاور على الجروف اللي نازل تحت الكسب الصغير.',
            instantCounterAr:
              'الـ Mesiolingual developmental groove ده موجود على الجهة الـ Mesial فقط، ومعاه كمان انحدار شديد في الـ Mesial marginal ridge!',
          },
        ],
        workedExamCases: [
          {
            caseTitleAr: 'محطة Spot أولى وتانية أسنان: سِنة بيدك فيها تاج معيّني الشكل و 3 جذور',
            promptAr:
              'استلمت سِنة معزولة: لها 3 جذور (أطولهم وأوسعهم واحد متجه ناحية الحنك بدون ميلان والاتنين التانيين مبططين ناحية الخد)، والسطح الطاحن فيه بروز إضافي خامس على الكسب الكبير والـ Root apices منحنية ناحية اليسار عند نظرك من الـ Buccal. حدد السِنة بالظبط.',
            stepsAr: [
              '1. 3 جذور + بروز خامس (Cusp of Carabelli) + شكل معيني ← Maxillary First Permanent Molar.',
              '2. الكسب الخامس موجود دائماً على السطح اللساني الأمامي (Mesiopalatal cusp).',
              '3. بالنظر من Buccal، انحناء الجذور Distally لجهة اليسار يثبت أن الـ Distal على اليسار والـ Mesial على اليمين ← هذا هو الربع الأيمن العلوي (#16).',
            ],
            finalVerdictAr: 'الهوية الدقيقة: Permanent Maxillary Right First Molar (FDI #16).',
          },
          {
            caseTitleAr: 'تحويل رموز الامتحان: ترجمة #24 و #46 و #75',
            promptAr: 'اكتب الاسم التشريحي الكامل للرموز الثلاثة بنظام FDI.',
            stepsAr: [
              '1. #24 = Quadrant 2 (Upper Left) + 4 (1st Premolar) ← Maxillary Left First Premolar.',
              '2. #46 = Quadrant 4 (Lower Right) + 6 (1st Molar) ← Mandibular Right First Molar.',
              '3. #75 = Quadrant 7 (Primary Lower Left) + 5 (2nd Molar) ← Primary Mandibular Left Second Molar.',
            ],
            finalVerdictAr: 'الترجمة دقيقة 100% بنظام رقمين FDI.',
          },
        ],
        quiz: [
          {
            id: 'q-den-morph-1',
            questionAr:
              'أياً من الأسنان التالية يمتلك جسر ميناء مائلاً (Oblique Ridge) يمتد بين Mesiopalatal و Distobuccal cusps وغالباً Cusp of Carabelli؟',
            options: [
              'Mandibular First Molar (#36/#46)',
              'Maxillary First Molar (#16/#26)',
              'Maxillary First Premolar (#14/#24)',
              'Mandibular Second Molar (#37/#47)',
            ],
            correctIndex: 1,
            explanationAr:
              'الـ Oblique Ridge وبروز كارابيللي (Cusp of Carabelli) هما البصمتان الأشهر للضرس الأول العلوي الدائم (#16/#26).',
          },
          {
            id: 'q-den-morph-2',
            questionAr:
              'في نظام الترقيم العالمي FDI، أي رمز يمثل الضرس الأول الدائم السفلي الأيسر (Mandibular Left 1st Molar)؟',
            options: ['#16', '#26', '#36', '#46'],
            correctIndex: 2,
            explanationAr:
              'أرباع الدائم بالترتيب: 1 (علوي يمين)، 2 (علوي يسار)، 3 (سفلي يسار)، 4 (سفلي يمين). والضرس الأول رقمه 6 ← إذن #36.',
          },
        ],
      },
      {
        id: 'den-endo-patho',
        code: 'DEN-304',
        semesterTagAr: 'تالتة ورابعة وخامسة أسنان (Endodontics & Oral Pathology)',
        titleAr: 'تشخيص العصب (Endodontics) وأكياس الفك (Oral Pathology) — مصفوفة العيادة',
        titleEn: 'Endodontic Triage Matrix & Odontogenic Cysts/Tumors',
        hookAr:
          'المريض جه العيادة بيقول "ضرسي بيوجعني مع الساقع" أو "الوجع بيزيد مع السخن وبصحى من النوم بالليل" — تفتح عصب ولا تحط حشو عادي؟',
        streetUnderstandingAr:
          'تشخيص العصب في الإكلينيك كله واقف على سؤالين بس: (1) هل الوجع بيختفي في ثانيتين بعد ما نشيل التلج (Reversible Pulpitis) يبقى العصب لسه عايش ويتعالج بحشو أو تغطية؟ ولا الوجع بيفضل ينقح لدقايق أو بيصحيه من النوم أو مع السخن ويهدا بالمية الساقعة (Irreversible Pulpitis) ← يبقى لازم تفتح سحب عصب Pulpectomy فوراً! (2) لو شاف الساقع والكهربا ماحسش بحاجة خالص ← العصب مات (Pulp Necrosis) ومفيش حل غير حشو عصب؛ ولو الوجع زاد مع الخبط (Percussion +) ده معناه الالتهاب خرج بره الجدر لرباط السنة (Periapical)!',
        understandingDimensionId: 'practical_application',
        cheatKeys: [
          {
            labelAr: 'مثلث تشخيص الإندو السريع (Cold / Heat / Percussion)',
            codeOrMnemonic: 'Lingering Cold (>10–15s) = Irreversible | Zero Cold + Percussion (+) = Necrosis + Symptomatic Apical Periodontitis',
            twoSecondRuleAr:
              'المريض لو جايلك ماسك إزازة مية ساقعة يبرّد بيها ضرسه اللي بيوجعه من السخن ← 100% Irreversible Pulpitis متأخر!',
          },
          {
            labelAr: 'فك شفرة الأكياس والأورام في الأشعة (Oral Pathology)',
            codeOrMnemonic: 'Radicular Cyst: Non-vital apex | Dentigerous: Around crown of impacted tooth (#38) | Ameloblastoma: Soap-bubble / Multilocular posterior mandible!',
            twoSecondRuleAr:
              'لو جابلك أشعة فيها "Soap bubble" أو "Honeycomb" في فك سفلي خلفي مع تأكل في جذور الأسنان ← Ameloblastoma فوراً (معدل رجوع عالي لو اتعمل Curettage بس!).',
          },
          {
            labelAr: 'ممنوع المضاد الحيوي إلا في حالات محددة (Endo Antibiotic Rule)',
            codeOrMnemonic: 'Irreversible Pulpitis أو Localized Abscess = NO Antibiotics (Drain & RCT Only)!',
            twoSecondRuleAr:
              'المضاد الحيوي لا يُكتب لوجع العصب! يتكتب فقط لو فيه تورم منتشر (Cellulitis) أو سُخونية أو غدد ليمفاوية أو مريض مناعة ضعيفة!',
          },
        ],
        comparisonTable: {
          titleAr: 'جدول فرز حالات عيادة الإندو وأمراض الفم (Clinical Decision Matrix)',
          headers: ['الحالة التشخيصية', 'Cold Test (البرد)', 'Percussion (الخبط)', 'خطة العلاج الصحيحة في العيادة'],
          rows: [
            [
              'Reversible Pulpitis',
              'ألم حاد يختفي فوراً في < 5 ثواني بعد الإزالة',
              'سلبي (-)',
              'إزالة التسوس وحشو عادي (أو Stepwise/Indirect pulp cap)',
            ],
            [
              'Symptomatic Irreversible Pulpitis',
              'ألم حاد ينبض ويستمر > 15–30 ثانية + يصحيه بالليل',
              'سلبي أو موجب خفيف',
              'علاج جذور كامل Pulpectomy (Root Canal Treatment)',
            ],
            [
              'Pulp Necrosis + Symptomatic Apical Periodontitis',
              'لا يشعر بالبرد نهائياً (Negative)',
              'موجب قوي (++) عند العض أو الخبط',
              'تنظيف قنوات + حشو جذور RCT (أو فتح وتفريغ الصديد)',
            ],
            [
              'Acute Apical Abscess',
              'Negative (-)',
              'موجب شديد +++ مع تورم وربما تخلخل',
              'Incision & Drainage + RCT (مضاد حيوي لو فيه تورم منتشر/حرارة)',
            ],
          ],
        },
        examTraps: [
          {
            trapTitleAr: 'فخ كتابة Amoxicillin لوجع عصب شديد بدون تورم أو حرارة',
            howProfTricksYouAr:
              'مريض مصحيه وجع ضرس شديد بالليل وعنده Irreversible pulpitis؛ الدكتور يحطلك في الاختيارات "Prescribe Amoxicillin 500mg + Metronidazole for 5 days".',
            instantCounterAr:
              'خطأ إكلينيكي قاتل! العصب ملتهب داخل حجرة مقفولة مش واصلها دم كافي؛ المضاد الحيوي لن يسكن الألم ولن يعالج التهاب العصب. الحل: Pulpectomy / Pulpotomy + NSAID (Ibuprofen)!',
          },
          {
            trapTitleAr: 'فخ Radicular Cyst vs Periapical Granuloma بالأشعة فقط',
            howProfTricksYouAr:
              'يجيبلك أشعة X-ray فيها دايرة سودا Radiolucency عند جدر ضرس غير حي ويسأل: هل الأشعة بتفرّق بين الجرانيولوما والكيس؟',
            instantCounterAr:
              'لا! الأشعة لا تفرق بشكل قاطع؛ التفريق الحاسم بالباثولوجي Biopsy تحت الميكروسكوب (وجود Epithelial lining في الكيس)، مع إن الحجم > 1.5–2 سم بيزوّد احتمال الكيس.',
          },
          {
            trapTitleAr: 'فخ شق ورم Ameloblastoma وعلاجه بـ Enucleation بسيط',
            howProfTricksYouAr:
              'يسأل: ليه ورم Ameloblastoma الحميد بيتشال بـ Wide surgical resection مع Safety margin رغم إنه Benign؟',
            instantCounterAr:
              'لأنه Locally invasive (يتسلل جوه العظم الإسفنجي) وبيرجع بنسبة تتخطى 60–90% لو اتشال بكحت بسيط!',
          },
        ],
        workedExamCases: [
          {
            caseTitleAr: 'حالة عيادة الإندو (BDS Clinics): مريضة 27 سنة بتشتكي إن القهوة السخنة بتموتها من الألم',
            promptAr:
              'المريضة تقول: "الألم بدأ لما أشرب سخن ويفضل ينقح 5 دقايق، ولما أحط تلج على الضرس يهدى". اختبار البرد أظهر راحة مؤقتة ثم استجابة ضعيفة؛ والأشعة سليمة. التشخيص والعلاج؟',
            stepsAr: [
              '1. التحسن بالبرودة مع ألم نابض عنيف عند الحرارة علامة كلاسيكية لـ Advanced/Late Irreversible Pulpitis.',
              '2. الخطة العلاجية: بَنج موضعي + Rubber dam + سحب عصب وتنظيف وحشو قنوات كامل (RCT).',
              '3. لا حاجة لمضاد حيوي لعدم وجود خراج منتشر أو حرارة.',
            ],
            finalVerdictAr: 'التشخيص: Symptomatic Irreversible Pulpitis — العلاج الفوري: Root Canal Treatment.',
          },
          {
            caseTitleAr: 'حالة Oral Pathology: أشعة بانوراما لشاب 21 سنة بتأخر بزوغ ضرس العقل #48',
            promptAr:
              'الأشعة تُظهر فراغاً أسود دائرياً محيطاً بتاج الضرس المطمور ومتصل بـ CEJ الخاص به بدون أي آلام. ما التشخيص الأساسي وما الاحتياط الجراحي؟',
            stepsAr: [
              '1. Radiolucency أحادية حول تاج سن مطمور متصل بالـ CEJ ← Dentigerous Cyst (Follicular Cyst).',
              '2. يجب إرسال بطانة الكيس للفحص الباثولوجي بعد الاستئصال لاستبعاد تحولها لـ Ameloblastoma أو Squamous cell carcinoma.',
            ],
            finalVerdictAr: 'التشخيص: Dentigerous Cyst — الاستئصال الجراحي مع فحص الأنسجة (Biopsy).',
          },
        ],
        quiz: [
          {
            id: 'q-den-endo-1',
            questionAr:
              'مريض يعاني من ألم حاد بالضرس مع الساخن ويستمر لأكثر من دقيقة بعد إزالة المؤثر، بينما يهدأ مؤقتاً بالماء البارد ولا يوجد تورم أو حمى. ما التدخل العلاجي الصحيح؟',
            options: [
              'صرف مضاد حيوي 7 أيام فقط وتأجيل العلاج',
              'فتح الضرس وإجراء سحب عصب وتنظيف قنوات (Pulpectomy / RCT)',
              'حشو مؤقت Zinc oxide دون مساس بالعصب',
              'استئصال جراحي للعظم',
            ],
            correctIndex: 1,
            explanationAr:
              'تلك الأعراض تشخص Symptomatic Irreversible Pulpitis؛ علاجه الحاسم إزالة النسيج الملتهب بالـ RCT، والمضادات الحيوية لا تفيد ولا توصف بدون علامات انتشار عدوى.',
          },
          {
            id: 'q-den-endo-2',
            questionAr:
              'كيس سني يظهر في الأشعة بشكل متكرر على هيئة فقاعات صابون (Soap-bubble multilocular radiolucency) في المنطقة الخلفية للفك السفلي:',
            options: ['Radicular Cyst', 'Dentigerous Cyst', 'Ameloblastoma', 'Periapical Abscess'],
            correctIndex: 2,
            explanationAr:
              'الـ Ameloblastoma ورم سني حميد لكنه غازٍ موضعياً، وأشهر مظهر شعاعي له في الفك السفلي الخلفي هو Multilocular soap-bubble.',
          },
        ],
      },
      {
        id: 'den-la-surgery',
        code: 'DEN-401',
        semesterTagAr: 'رابعة وخامسة أسنان (Oral Surgery & Local Anesthesia)',
        titleAr: 'البنج الموضعي والخلع والتعامل مع مرضى القلب والسيولة — مسائل الجراحة المضمونة',
        titleEn: 'Local Anesthesia Math, Exodontia & Medically Compromised',
        hookAr:
          'مسألة "كم أمبولة ليدوكائين أقصاها لطفل وزنه 20 كيلو؟" ومريض الـ Warfarin والأسبرين: هتتحل في سطرين بالظبط!',
        streetUnderstandingAr:
          'الأمبولة العادية (Carpule) حجمها في مصر والعالم 1.8 مليلتر. لما تقرا عليها مكتوب "2%" ده معناه 20 ملغ في كل مليلتر (احفظها بالبلدي: أي نسبة مئوية اضربها في 10 تديك mg/mL: فـ 2% = 20 mg/mL، و 4% Articaine = 40 mg/mL!). إذن أمبولة Lidocaine 2% فيها 1.8 × 20 = 36 mg ليدوكائين! أما الأدرينالين فمريض القلب المسموح له أدرينالين أقصاه 0.04 mg في الجلسة، يعني أمبولتين بس من تركيز 1:100,000! وفي الخلع، مريض بياخد Aspirin متوقفش الأسبرين (الخطر من الجلطة أكبر من النزيف وبتوقف النزيف محلياً بـ Surgicel وخياطة)، ومريض Warfarin تشوف الـ INR لو تحت 3.5 تخلع عادي بدون إيقاف!',
        understandingDimensionId: 'practical_application',
        cheatKeys: [
          {
            labelAr: 'تحويل نسبة البنج لأمبولات في 3 ثواني',
            codeOrMnemonic: 'Carpule (1.8 mL) of 2% = 36 mg | 3% = 54 mg | 4% = 72 mg | Lidocaine w/ Epi Max = 7 mg/kg (Abs Max 500 mg)',
            twoSecondRuleAr:
              'عدد الأمبولات الأقصى = (وزن المريض × الجرعة القصوى mg/kg) ÷ mg داخل الأمبولة الواحدة (ونقرب للأقل دائماً للأمان!).',
          },
          {
            labelAr: 'بنج مريض القلب + أدرينالين 1:100,000',
            codeOrMnemonic: 'Normal Patient Epi Max = 0.2 mg (≈ 11 carpules) | Cardiac Patient Epi Max = 0.04 mg (≈ 2 carpules of 1:100,000)!',
            twoSecondRuleAr:
              'الأمبولة 1.8 mL بتركيز 1:100,000 فيها 0.018 mg أدرينالين. فـ 2 أمبولة فيها 0.036 mg ← آمنة لمرضى القلب المستقرين!',
          },
          {
            labelAr: 'قاعدة الـ INR والسيولة قبل الخلع',
            codeOrMnemonic: 'INR < 3.0–3.5 for Simple Extraction → DO NOT STOP Warfarin! Use Local Hemostasis (Gelfoam/Sutures/Tranexamic mouthwash)',
            twoSecondRuleAr:
              'لو المريض مسن على Aspirin 81 أو Warfarin بـ INR=2.7 وعايز يخلع ضرس ← الخلع آمن في العيادة بوسائل وقف النزيف الموضعية؛ إيقاف الدواء يعرض حياته لجلطة!',
          },
        ],
        comparisonTable: {
          titleAr: 'جدول أمان البنج الموضعي والـ Medically Compromised بالعيادة',
          headers: ['البنج الموضعي / الحالة', 'التركيز والجرعة لكل أمبولة (1.8mL)', 'الحد الأقصى للبالغين (MRD)', 'الملاحظة الجراحية القاتلة'],
          rows: [
            [
              'Lidocaine 2% + Epinephrine 1:100,000',
              '36 mg Lido + 0.018 mg Epi',
              '7 mg/kg (بحد أقصى 500 mg ≈ 13.8 أمبولة)',
              'الأشهر عالمياً؛ الطفل (< 20 kg) ركّز على وزنه فوراً!',
            ],
            [
              'Mepivacaine 3% Plain (بدون أدرينالين)',
              '54 mg Mepivacaine',
              '6.6 mg/kg (بحد أقصى 400 mg ≈ 7.4 أمبولات)',
              'ممتاز لمرضى الغدة الدرقية غير المتحكم بها أو حساسية السلفايت',
            ],
            [
              'Articaine 4% + Epi 1:100,000',
              '72 mg Articaine',
              '7 mg/kg (بحد أقصى 500 mg)',
              'اختراق ممتاز في Infiltration الفك السفلي، لكن تجنبه في IANB لتقليل Paresthesia + خطر Methemoglobinemia مع Prilocaine',
            ],
            [
              'مريض سكتة/جلطة قلبية حديثة (MI < 6 شهور)',
              'أجّل الجراحة الاختيارية 6 شهور (أو 4–6 أسابيع بالبروتوكول الحديث واستشارة)',
              'الأدرينالين ممنوع لو Angina غير مستقرة',
              'استشارة طبيب القلب في حالة الطوارئ، وتقليل التوتر ومراقبة الضغط',
            ],
          ],
        },
        examTraps: [
          {
            trapTitleAr: 'فخ أمبولات الطفل: "طفل 20 كجم بياخد 2% ليدوكائين + أدرينالين"',
            howProfTricksYouAr:
              'الطالب حافظ رقم 13 أمبولة للبالغين فيختاره لأي سؤال أو ينسى إن 7 mg/kg بتطبق على وزن الطفل الصغير!',
            instantCounterAr:
              '20 كجم × 7 mg/kg (أو 4.4 mg/kg في البروتوكول المتحفظ) = 140 mg (أو 88 mg) ÷ 36 mg = 3.8 أمبولة كحد مطلق (أو 2.4 أمبولة متحفظة)؛ إياك تتجاوز 3 أمبولات لطفل 20 كيلو!',
          },
          {
            trapTitleAr: 'فخ حقن IANB داخل الغدة النكافية Parotid Gland',
            howProfTricksYouAr:
              'دخلت بالإبرة زيادة لورا في الـ Inferior Alveolar Nerve Block وملمستش العظم، فجأة المريض مش عارف يقفل عينه أو يرفع حاجبه في نفس الجهة!',
            instantCounterAr:
              'أصبت العصب السابع Facial Nerve (CN VII) داخل غدة النكاف! البنج مؤقت وهيرجع بعد 2–3 ساعات، طمئن المريض وغطّي عينه لحد ما يرجع يقفلها (لمنع جفاف القرنية).',
          },
          {
            trapTitleAr: 'فخ الصداع والأملاح vs Prilocaine Methemoglobinemia',
            howProfTricksYouAr:
              'مريض خد جرعة ضخمة من Prilocaine فجأة شفايفه ازرقت والدم لونه بني شوكولاتة والأكسجين منخفض.',
            instantCounterAr:
              'Methemoglobinemia! بيحصل مع Prilocaine و Benzocaine؛ الترياق الفوري هو IV Methylene Blue 1%.',
          },
        ],
        workedExamCases: [
          {
            caseTitleAr: 'مسألة جراحة أسنان (BDS): حساب الحد الأقصى لمريض قلب وزنه 70 كجم',
            promptAr:
              'مريض ضغط مستقر وتاريخ ذبحة صدرية مستقرة وزنه 70 كجم؛ يُراد استخدام Lidocaine 2% مع Epinephrine 1:100,000 (حجم الأمبولة 1.8 mL). ما العامل المحدّد هنا: الليدوكائين أم الأدرينالين؟ وكم أمبولة أقصاه؟',
            stepsAr: [
              '1. حد الليدوكائين: 70 × 7 = 490 mg ÷ 36 mg/أمبولة = 13.6 أمبولة.',
              '2. حد الأدرينالين لمريض القلب: 0.04 mg ÷ 0.018 mg/أمبولة = 2.2 أمبولة.',
              '3. العامل الحاكم هو الأقل = الأدرينالين ← الحد الأقصى للمريض ده أمبولتان (2 Carpules) فقط!',
            ],
            finalVerdictAr: 'العامل الحاكم هو الأدرينالين (0.04 mg limit) والحد الأقصى بالعيادة = أمبولتان (2 Carpules).',
          },
          {
            caseTitleAr: 'حالة طوارئ مريض سكري وجراحات: مريض لم يفطر وأخذ جرعة الإنسولين',
            promptAr:
              'قبل خلع ضرس #36 بدأ المريض يعرق بشدة مع رعشة، دوخة، وتسارع نبض؛ وضغطه 120/75. ما الحالة وما التصرف الفوري؟',
            stepsAr: [
              '1. المريض أخذ إنسولين بدون أكل + تعرّق بارد ورعشة ← نوبة هبوط سكر Hypoglycemia.',
              '2. المريض واعٍ: إعطاء 15g سكريات سريعة الامتصاص بالفم فوراً (عصير أو جلوكوز) وفق قاعدة 15/15، ولو فقد الوعي يُعطى IV Dextrose 50% أو IM Glucagon.',
            ],
            finalVerdictAr: 'التشخيص: Acute Hypoglycemia — التدخل: 15g Fast Oral Sugar (أو IV Dextrose إن غاب عن الوعي).',
          },
        ],
        quiz: [
          {
            id: 'q-den-la-1',
            questionAr:
              'كم مليجرام من الليدوكائين تحتوي عليها أمبولة الأسنان القياسية (1.8 mL) من تركيز Lidocaine 2%؟',
            options: ['18 mg', '36 mg', '54 mg', '72 mg'],
            correctIndex: 1,
            explanationAr:
              '2% تعني 20 mg في كل مليلتر؛ وبضرب 20 mg/mL × 1.8 mL نحصل على 36 mg في الأمبولة الواحدة.',
          },
          {
            id: 'q-den-la-2',
            questionAr:
              'مريض يأخذ Warfarin لتركيب صمام وتقرر خلع ضرس بسيط له، وجاء تحليل INR في نفس اليوم = 2.6. ما القرار الإكلينيكي السليم؟',
            options: [
              'إيقاف الـ Warfarin لمدة 5 أيام قبل الخلع دون استشارة',
              'الخلع الآمن بالعيادة دون إيقاف الـ Warfarin مع تطبيق وسائل وقف النزيف الموضعية (خياطة + Gelfoam)',
              'إعطاء Vitamin K بالوريد قبل الخلع',
              'تحويله لغرفة عمليات تحت تخدير كلي فوراً',
            ],
            correctIndex: 1,
            explanationAr:
              'للخلع البسيط عند مستوى INR أقل من 3.0–3.5 لا نوقف الـ Warfarin لتفادي خطر الجلطات القاتل، ونكتفي بالسيطرة الموضعية على النزيف (Surgicel/Gelfoam + Suturing + Tranexamic).',
          },
        ],
      },
      {
        id: 'den-prosth-rest',
        code: 'DEN-408',
        semesterTagAr: 'التركيبات المتحركة والثابتة والحشو (Prosthodontics & Operative)',
        titleAr: 'تركيبات Kennedy I–IV وحشوات الـ Etch-Bond — قوانين الإكلينيك والمعمل',
        titleEn: 'Kennedy Classification, Applegate Rules & Bonding Protocols',
        hookAr:
          'قاعدة Applegate الثمانية في التركيبات وأي ضرس مفقود بيتحكم في تصنيف Kennedy — مع خطوات حشو الكمبوزيت اللي ما تفشلش!',
        streetUnderstandingAr:
          'تصنيف Kennedy للتركيبات المتحركة الجزئية (RPD) كله مبني على جملة واحدة: "الفراغ اللي ورا خالص هو اللي بيحكم!" (Posterior-most edentulous area governs!). لو الفك فاضي من ورا من الناحيتين بدون ضرس أخير يمسك الطقم ← Class I؛ من ناحية واحدة بس ورا ← Class II؛ فراغ في الجنب بس محصور بين سنتين قدامه وورا ← Class III؛ فراغ واحد قدام في السكة ومعدي خط النص (Midline) ← Class IV (والكلاس الرابع ملهوش Modifications أبداً لأن لو فيه فراغ تاني ورا هيبقى هو الأقدم ويحكم!). أما في الحشوات الـ Composite: في الكافيتي العميق احذر تحط حامض الـ Phosphoric acid 37% أزيد من 15 ثانية على الدنتين عشان مش تفتح الأنابيب وتجيب للمريض وجع الحساسية Post-op sensitivity!',
        understandingDimensionId: 'comprehension',
        cheatKeys: [
          {
            labelAr: 'تصنيف Kennedy بأسهل قاعدة (قاعدة الخلفي أولاً)',
            codeOrMnemonic: 'I = Bilateral Free-End | II = Unilateral Free-End | III = Bounded (سنة ورا وقدام) | IV = Single Anterior Crossing Midline',
            twoSecondRuleAr:
              'عد كل الفراغات الفاضية الإضافية بعد الفراغ الحاكم ← ده رقم الـ Modification! مثلاً: فراغ خلفي من اليمين + فراغين قدام = Class II Modification 2! (Class IV ملهوش Mod!).',
          },
          {
            labelAr: 'أهم قواعد Applegate في فخاخ الامتحان',
            codeOrMnemonic: 'Rule 3: ضرس العقل (8) لا يُحسب لو مفقود ولن يُعوض؛ ويُحسب لو موجود وهيستخدم كـ Abutment! | Rule 4: ضرس 7 لو مش هيتعوض لا يُحسب!',
            twoSecondRuleAr:
              'المريض فاقد 18 و 28 (أضراس العقل) ومعاه بقية الأسنان تمام ← تصنيفه مش Class I! ضرس العقل المفقود اللي مش هيتعوض مبيتعدّش أصلاً في التصنيف!',
          },
          {
            labelAr: 'بروتوكول الـ Total-Etch (4th/5th Gen) لاصق الكمبوزيت',
            codeOrMnemonic: 'Enamel Etch: 15–30s | Dentin Etch: ≤ 15s (No Over-drying! Moist Dentin) | Cure Bond → Incremental ≤ 2mm Composite',
            twoSecondRuleAr:
              'تنشيف الدنتين بزيادة بالهوا بيوقّع ألياف الكولاجين (Collagen collapse) وبيمنع الـ Resin tags وبيجيب ألم مع العض؛ لازم الدنتين يفضل Moist يلمع!',
          },
        ],
        comparisonTable: {
          titleAr: 'مقارنة مواد الطبعات والحشوات والتركيبات في العملي والامتحان',
          headers: ['المادة / الفئة', 'التركيب والخواص', 'الوقت الحرج (Handling Trap)', 'الاستخدام المثالي'],
          rows: [
            [
              'Alginate (Irreversible Hydrocolloid)',
              'يحتوي Sodium/Potassium Alginate + CaSO4 + Trisodium phosphate (Retarder)',
              'يتصب فوراً خلال ≤ 10–15 دقيقة! (بسبب Imbibition و Syneresis)',
              'طبعات أولية Study cast والـ RPD قبل التعديل',
            ],
            [
              'Addition Silicone (PVS)',
              'أدق مطاط طبعاً (Dimensional stability عالية)',
              'ممنوع ملامسة Latex gloves! لأن الكبريت يوقف تفاعله (Sulfur inhibition)',
              'طبعات التاج والجسور Fixed Crowns/Bridges والزراعات',
            ],
            [
              'Amalgam vs Composite',
              'Amalgam: Mechanical retention (90° Cavosurface, Convergent walls) | Composite: Micromechanical Bond',
              'أهم سبب فشل الكمبوزيت: الرطوبة والانكماش (C-factor & Polymerization shrinkage > 2mm)',
              'كمبوزيت بالتدريج Oblique increments ≤ 2mm في ضرس معزول بالـ Rubber Dam',
            ],
            [
              'Kennedy Clasp (RPI System)',
              'Mesial Rest + Distal Proximal Plate + I-bar',
              'يقلل قوة اللف (Torque) على السنّ الحامل في Free-end saddle',
              'الأفضل في حالات Class I و Class II المتحركة',
            ],
          ],
        },
        examTraps: [
          {
            trapTitleAr: 'فخ "الفك مفقود فيه ضروس العقل والضرس السادس يمين بس"',
            howProfTricksYouAr:
              'يجيبلك رسمة فك مفقود فيه 18، 28، و 16 فقط، والطالب يشوف ورا فاضي (18, 28) فيختار Class I Modification 1!',
            instantCounterAr:
              'طبق Applegate Rule 3: ضروس العقل المفقودة التي لن تُستعاض لا تدخل في التصنيف نهائياً! إذن الفراغ الوحيد المحسوب هو #16 محصور بين 15 و 17 ← Class III (بدون Mod)!',
          },
          {
            trapTitleAr: 'فخ لبس جوانتي اللاتكس أثناء عجن Putty Addition Silicone (PVS)',
            howProfTricksYouAr:
              'الدكتور المعيد في العيادة يشوفك لابس جوانتي Latex وبتعجن عجينة البوتي بتاعة التاج، يقولك البنج شغال بس الطبعة مش هتنشف! ليه؟',
            instantCounterAr:
              'الكبريت Sulfur في جوانتي اللاتكس بيسمّم عامل الحفز البلاتيني (Platinum catalyst) بتاع PVS ويمنع تصلب الطبعة! نلبس جوانتي Vinyl أو Nitrile.',
          },
          {
            trapTitleAr: 'فخ Class IV لـ Kennedy لو فيه فراغين قدام وورا',
            howProfTricksYouAr:
              'فراغ في القواطع العلوية 11, 21 (معدي خط المنتصف) + فراغ في #16 محصور. الطالب بيكتب Class IV Modification 1!',
            instantCounterAr:
              'مستحيل! Class IV لا يقبل أي Modifications. لأن الضرس الخلفي المحصور #16 هو الأقدم خلفياً ← الإجابة الصحيحة: Class III Modification 1!',
          },
        ],
        workedExamCases: [
          {
            caseTitleAr: 'مسألة التركيبات الثابتة في كل امتحان: تصنيف فك فاقد لعدة أسنان',
            promptAr:
              'فك علوي يحتوي على الأسنان التالية فقط موجودة وسليمة: 17, 15, 14, 13, 12, 23, 24, 25 (والباقي مفقود، ولن يعوّض 18 و 28). حدد تصنيف Kennedy وعدد الـ Modifications.',
            stepsAr: [
              '1. المفقود الفعال: جهة اليسار مفقود 26 و 27 بدون ضرس خلفي (Free-end) ← إذن يوجد Unilateral Free-end في اليسار!',
              '2. نتحقق من 18 و 28: لا يُحسبان.',
              '3. الفراغات الإضافية الأخرى: فراغ #16 (محصور بين 17 و 15) + فراغ #11, #21, #22 (أمامي بين 12 و 23) = فراغان إضافيان.',
            ],
            finalVerdictAr: 'التصنيف النهائي: Kennedy Class II Modification 2.',
          },
          {
            caseTitleAr: 'حالة عيادة Operative: مريض عاد بعد أسبوع من حشو كمبوزيت ضرس خلفي بألم مع العض فقط',
            promptAr: 'لا يوجد ألم مع البارد أو الساخن أو أثناء الراحة، فقط وجع كهرباء حاد لحظة الضغط على الضرس. ما السبب والحل في دقيقتين؟',
            stepsAr: [
              '1. إما أن الحشو عالي (High spot / Premature occlusal contact) أو حدث انكماش بالكمبوزيت في حشو عميق بدون تبطين/تدريج.',
              '2. نفحص أولاً بورقة العض Articulating paper: لو ظهرت نقطة احتكاك عالية على الحشو نبردها ونلمّع فوراً.',
            ],
            finalVerdictAr: 'الفحص الأول: Articulating Paper Check لظبط الـ High Occlusion (النقطة العالية).',
          },
        ],
        quiz: [
          {
            id: 'q-den-pro-1',
            questionAr:
              'فك سفلي مفقود فيه: الضرس #36 و #37 و #38 (بلا سن خلفي يميناً أو يساراً؟ لا، الجهة اليمنى كلها سليمة تماماً من 41 حتى 47)، ومعه أيضاً فقدان للضرس #46؟ لا؛ نفترض فقدان #36 و #37 بدون سن خلفهما وفقدان القاطعين #31 و #41. ما التصنيف؟',
            options: [
              'Class IV Modification 1',
              'Class II Modification 1',
              'Class III Modification 1',
              'Class I Modification 1',
            ],
            correctIndex: 1,
            explanationAr:
              'الفراغ الأكثر خلفية هو الفراغ الأحادي غير المحصور (Unilateral free-end) في اليسار (#36-#37) ← Class II، والفراغ الأمامي الإضافي يُحسب كـ Modification 1.',
          },
          {
            id: 'q-den-pro-2',
            questionAr:
              'لماذا يُمنع ارتداء القفازات المصنوعة من اللاتكس (Latex gloves) عند خلط طبعة Addition Silicone (PVS) Putty؟',
            options: [
              'لأنها تذيب المادة تماماً',
              'لأن مركبات الكبريت في اللاتكس تثبّط المحفّز البلاتيني وتمنع تصلب الطبعة',
              'لأنها تسبب التصلب خلال 5 ثوانٍ',
              'لأنها تغير لون الجبس فقط',
            ],
            correctIndex: 1,
            explanationAr:
              'الكبريت الموجود في قفازات اللاتكس يُحدث تسمماً كيميائياً لمحفز البلاتين في Addition Silicone مما يترك سطح الطبعة لزجاً غير متجمد.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. FACULTY OF NURSING (كلية التمريض — ICU / OSCE / Emergency / NCLEX)
  // =========================================================================
  {
    id: 'nursing',
    titleAr: 'كلية التمريض والرعاية الحرجة — الـ ICU والـ OSCE وحساب الجرعات',
    titleEn: 'Faculty of Nursing · Critical Care, OSCE & Calculations Hub',
    shortLabelAr: 'كلية التمريض',
    taglineAr: 'حساب التنقيط gtt/min وأولويات ABCDE · الـ 10 Rights وحقن العضلات · الصدمات الأربعة وGCS · APGAR والعزل',
    targetUniversitiesAr: [
      'كليات التمريض بالجامعات المصرية والأهلية والخاصة (BUE · MUST · 6 October · الدلتا · القاهرة · المنصورة · عين شمس)',
      'تدريب الامتياز والعناية المركزة ICU والطوارئ ER',
      'التحضير لاختبارات الترخيص المهني و NCLEX-style Priority',
    ],
    crashPromiseAr:
      'التمريض القوي في العناية والطوارئ والـ OSCE معناه: تحسب معدل المحلول والجرعة بدون غلطة قاتلة، تعرف تفرّق بين أنواع الصدمات الأربعة في دقيقة، وتقول الـ Action الصح أول ما تشوف حالة غير مستقرة!',
    coverImage: '/images/medical_nursing.jpg',
    imageAlt: 'كلية التمريض والعناية المركزة وحساب المحاليل وتقييم المريض',
    accentHex: '#047857',
    pdfFileName: 'MIHWAR_Nursing_ICU_Clinical_CrashCourse.pdf',
    labTitleAr: 'محطة العناية التفاعلية: حاسبة تنقيط المحاليل (IV Drip) + مقياس الغيبوبة الحي (GCS 3–15)',
    labSubtitleAr:
      'احسب عدد النقط في الدقيقة (gtt/min) ومعدل المضخة (mL/hr)، وجرّب حساب درجة الوعي GCS وافهم خطورة الدرجة ≤ 8:',
    modules: [
      {
        id: 'nur-calc-abcde',
        code: 'NUR-201',
        semesterTagAr: 'أساسيات وطوارئ التمريض (Foundations & ER Triage)',
        titleAr: 'حساب المحاليل والجرعات الدقيقة + مثلث الأولويات ABCDE — تقفيل عملي الامتحان',
        titleEn: 'IV Drip Rate, Dosage Math & ABCDE Priority Triage',
        hookAr:
          'في امتحان تمريض الطوارئ والامتياز بيجيبلك 4 مرضى بيشتكوا في نفس الثانية: هتروح لمين الأول؟ وبكام نقطة في الدقيقة يمشي المحلول؟',
        streetUnderstandingAr:
          'مسائل حساب المحاليل في التمريض كلها بتدور في قانونين لو كتبتهم على إيدك في المراجعة هتقفل كل المسائل: (1) للمضخة الإلكترونية (mL/hr) = الحجم الكلي بالمل ÷ عدد الساعات. (2) للتنقيط العادي باليد (Drops/min) = (الحجم بالمل × معامل التنقيط Drop Factor) ÷ عدد الدقائق! ومعامل التنقيط ثابتة لازم تحفظها: جهاز المحلول العادي Macrodrip = 10 أو 15 أو 20، أما جهاز الأطفال الدقيق Microdrip = 60 نقطة/مل (وساعتها gtt/min تساوي بالظبط mL/hr!). وفي فرز الأولويات: قاعدة ABCDE معناها مريض مجرى هواء مسدود أو صوت شخير Stridor (A) يسبق مريض تنفسه تعبان (B) يسبق مريض ضغطه واقع ونزيف (C)! والقاعدة التمريضية الذهبية: لا تجري تنادي الدكتور وتسيب عيان مجرى هوائه مسدود — ارفع دقنه أو افتح الهوا الأول!',
        understandingDimensionId: 'practical_application',
        cheatKeys: [
          {
            labelAr: 'قوانين المحاليل في سطرين (Pump vs Gravity)',
            codeOrMnemonic: 'Pump (mL/hr) = Total mL ÷ Hours | Drip (gtt/min) = (Total mL × Drop Factor) ÷ (Hours × 60)',
            twoSecondRuleAr:
              'بص على Microdrip (60 gtt/mL): الرقم 60 فوق وتحت بيطيروا بعض! يبقى في Microdrip الـ gtt/min = mL/hr مباشرة بدون قسمة!',
          },
          {
            labelAr: 'معادلة جرعة الدواء السائل (Desired over Have)',
            codeOrMnemonic: 'Dose to Give (mL) = (Desired Dose ÷ Dose on Hand) × Volume (mL)',
            twoSecondRuleAr:
              'وحّد الوحدات قبل ما تقسم! لو المطلوب 0.5g والمتاح 250mg/5mL ← حوّل 0.5g لـ 500mg أولاً ← (500 ÷ 250) × 5 = 10 mL!',
          },
          {
            labelAr: 'سُلّم أولويات الطوارئ ABCDE & ADPIE',
            codeOrMnemonic: 'Airway (Stridor/Tongue) > Breathing (SpO2<90%) > Circulation (BP<90/Shock) | Assess FIRST before Acting!',
            twoSecondRuleAr:
              'مريض واقع أو في ضيق نفس ← لو الخيار فيه Assess/Raise head of bed/Apply O2 قبل "Notify physician" ← غالباً التقييم والفتح المباشر للهواء هما الأول!',
          },
        ],
        comparisonTable: {
          titleAr: 'جدول فرز الـ 4 حالات الحرجة في الطوارئ (من يُفحص أولاً؟)',
          headers: ['الأولوية', 'حالة المريض في السؤال', 'العلامة الإنذارية (Red Flag)', 'الإجراء التمريضي المباشر (First Action)'],
          rows: [
            [
              '1. Airway (المجرى الهوائي)',
              'حريق وجه/رقبة + بُحّة صوت أو Stridor',
              'صوت صفير شهيقي + سُخام بالفم (تورم حنجرة وشيك)',
              'تجهيز أنبوبة حنجرية فورية (Intubation) + أكسجين 100%',
            ],
            [
              '2. Breathing (التنفس)',
              'ألم صدر مفاجئ + غياب صوت الرئة + انحراف القصبة الهوائية',
              'Tension Pneumothorax + هبوط SpO2 ونفخ أوردة الرقبة',
              'تجهيز Needle Decompression ثم قسطرة صدر Chest Tube',
            ],
            [
              '3. Circulation (الدورة الدموية)',
              'نزيف حاد أو ضغط 80/50 ونبض 130',
              'جلد بارد معرّق + Capillary refill > 3 ثواني',
              'ضغط مباشر على النزيف + اتنين كانولا واسعة 16–18G + سوائل دافئة',
            ],
            [
              '4. Disability (الوعي)',
              'مريض سكري غائب عن الوعي أو سقوط بـ GCS 7',
              'تشنج أو بؤبؤ غير متساوي أو سكر < 50',
              'حماية المجرى الهوائي + قياس السكر الفوري Capillary Blood Glucose',
            ],
          ],
        },
        examTraps: [
          {
            trapTitleAr: 'فخ "لماذا لا نستخدم أوزان gtt بفواصل عشرية؟"',
            howProfTricksYouAr:
              'في المسألة الناتج طلع 31.7 gtt/min؛ الطالب بيكتب 31.7 نقطة أو يقرّب لـ 31 فقط.',
            instantCounterAr:
              'مفيش حاجة اسمها 0.7 نقطة في العين! عدد النقط في الدقيقة (gtt/min) دائماً بيتقرّب لأقرب رقم صحيح (Round to nearest whole number = 32 gtt/min).',
          },
          {
            trapTitleAr: 'فخ عدم توحيد الوحدة (mg vs mcg أو g vs mg)',
            howProfTricksYouAr:
              'الأمر الطبي: أعطِ Digoxin 0.25 mg؛ والزجاجة المكتوب عليها متوفرة بتركيز 125 mcg/mL!',
            instantCounterAr:
              '0.25 mg × 1000 = 250 mcg! إذن (250 ÷ 125) × 1 = 2 mL! نسيان التحويل بيخلي الجرعة غلط 1000 مرة!',
          },
          {
            trapTitleAr: 'فخ تقييم مريض واقع قبل مناداة الدكتور',
            howProfTricksYouAr:
              'مريض ما بعد عملية بيتنفس بصعوبة وSpO2 نزل لـ 88%؛ أول خيار "Call the physician immediately".',
            instantCounterAr:
              'أرفع رأس السرير (Semi/High Fowler’s) + حط الأكسجين + افحص المريض الأول (Assess/Position/O2) ثم بلّغ الدكتور بالبيانات كاملة (SBAR)!',
          },
        ],
        workedExamCases: [
          {
            caseTitleAr: 'مسألة محاليل OSCE: تعليق 1000 mL Normal Saline على مدار 8 ساعات',
            promptAr:
              'أمر الطبيب بـ 1000 mL 0.9% NaCl عبر جهاز محلول Macrodrip معامل تنقيطه (Drop Factor = 15 gtt/mL) ليُستهلك خلال 8 ساعات. احسب معدل المضخة ومعدل التنقيط اليدوي.',
            stepsAr: [
              '1. معدل المضخة: 1000 ÷ 8 = 125 mL/hr.',
              '2. معدل التنقيط: (1000 × 15) ÷ (8 × 60) = 15000 ÷ 480 = 31.25 نقطة/دقيقة.',
              '3. التقريب القياسي: 31 gtt/min.',
            ],
            finalVerdictAr: 'المعدل: 125 mL/hr أو بالتنقيط اليدوي 31 gtt/min.',
          },
          {
            caseTitleAr: 'مسألة جرعة أطفال (Pediatric Math): شراب Amoxicillin لطفل وزنه 15 كجم',
            promptAr:
              'الجرعة المقررة 40 mg/kg/day مقسمة على 3 جرعات يومياً (q8h). تركيز الزجاجة المتاح: 200 mg / 5 mL. كم مل تأخذ الأم في الجرعة الواحدة؟',
            stepsAr: [
              '1. إجمالي الجرعة اليومية: 15 kg × 40 mg = 600 mg/day.',
              '2. الجرعة الواحدة (قسمة على 3): 600 ÷ 3 = 200 mg per dose.',
              '3. الحجم لكل جرعة: (200 ÷ 200) × 5 mL = 5 mL كل 8 ساعات.',
            ],
            finalVerdictAr: 'الجرعة الواحدة للطفل = 5 mL كل 8 ساعات.',
          },
        ],
        quiz: [
          {
            id: 'q-nur-calc-1',
            questionAr:
              'أمر الطبيب بإعطاء 600 mL من المحلول خلال 5 ساعات باستخدام جهاز تنقيط بمعامل (Drop Factor = 20 gtt/mL). ما معدل التنقيط الصحيح؟',
            options: ['20 gtt/min', '30 gtt/min', '40 gtt/min', '120 gtt/min'],
            correctIndex: 2,
            explanationAr:
              '(600 mL × 20 gtt/mL) ÷ (5 hrs × 60 min) = 12000 ÷ 300 = 40 gtt/min.',
          },
          {
            id: 'q-nur-calc-2',
            questionAr:
              'في قسم الطوارئ استقبلت 4 حالات في نفس اللحظة؛ أي مريض يجب أن يحصل على الأولوية القصوى للتدخل؟',
            options: [
              'مريض لديه كسر مغلق بالذراع وألم 7/10',
              'مريض حروق وجه ورقبة يصدر صوت صفير شهيقي حاد (Stridor)',
              'مريض حرارته 38.5°C وعنده كحة بلغم',
              'مريض سكري صائم وسكره 145 mg/dL',
            ],
            correctIndex: 1,
            explanationAr:
              'الـ Stridor في مريض حروق الوجه والرقبة يدل على انسداد وشيك في المجرى الهوائي (Airway A)، وهي الأولوية المطلقة رقم 1 قبل أي تقييم آخر.',
          },
        ],
      },
      {
        id: 'nur-medsafety-im',
        code: 'NUR-208',
        semesterTagAr: 'أمان الأدوية والحقن والطوارئ (10 Rights · Crash Cart)',
        titleAr: 'أمان الأدوية الـ High-Alert ومواضع الحقن العضلي الآمنة — بدون إصابات أعصاب',
        titleEn: 'High-Alert Medication Safety, 10 Rights & IM Landmarks',
        hookAr:
          'إياك تحقن KCl (بوتاسيوم) وريد مباشر Push! وإياك تحقن عضل في الربع الغلط فتضرب الـ Sciatic nerve — هنا القواعد الذهبية اللي بتتُسأل في كل OSCE!',
        streetUnderstandingAr:
          'الأدوية عالية الخطورة High-Alert Drugs في المستشفى ليها 4 قاتلين لو الممرض سرح: (1) البوتاسيوم KCl الوريدي ممنوع نهائياً يتاخد بالسرنجة مباشرة IV Push لأنه هيوقف قلب المريض في ثواني؛ لازم يتخفف في محلول وينزل على مضخة! (2) الإنسولين والهيبارين: دايماً بيكون ليهم مراجعة مزدوجة من ممرضتين (Double Check) قبل الحقن! أما الحقن العضلي (IM) في امتحان الـ OSCE: أحسن مكان وأأمن مكان للبالغين هو الـ Ventrogluteal (بعيد تماماً عن الأعصاب والأوعية الكبيرة)، والـ Vastus lateralis في الفخذ هو الأفضل للرضع، والـ Deltoid في الكتف للكميات الصغيرة جداً ≤ 1–2 mL زي اللقاحات!',
        understandingDimensionId: 'comprehension',
        cheatKeys: [
          {
            labelAr: 'مثلث High-Alert PITCH-K',
            codeOrMnemonic: 'KCl NEVER IV Push! | Insulin & Heparin = Double-Check (2 Nurses) | Epinephrine Anaphylaxis = 1:1000 IM (Mid-outer thigh)!',
            twoSecondRuleAr:
              'ركز في تركيز الأدرينالين في السيرنجة: في الصدمة التحسسية Anaphylaxis بنحقن Epinephrine 1:1000 عضل (IM) في الفخذ؛ أما في توقف القلب Cardiac Arrest بنحقن 1:10,000 وريدي (IV)!',
          },
          {
            labelAr: 'خريطة مواضع الحقن العضلي (IM Sites)',
            codeOrMnemonic: 'Adult Best: Ventrogluteal | Infant/Toddler (< 3 yrs): Vastus Lateralis | Small Vaccines (≤ 1 mL): Deltoid',
            twoSecondRuleAr:
              'الـ Dorsogluteal (الربع العلوي الخارجي التقليدي) لم يعد مفضلاً في المناهج الحديثة لخطورة إصابة العصب الوركي Sciatic nerve؛ اختار Ventrogluteal دائماً!',
          },
          {
            labelAr: 'تقنية Z-Track لمنع تسرب وتهيج الدواء',
            codeOrMnemonic: 'Pull skin laterally 2.5–3 cm → Inject 90° → Wait 10 sec → Withdraw → Release skin',
            twoSecondRuleAr:
              'بتستخدم مع الحقن المسببة للبقع أو التهيج (زي حقن الحديد Iron Dextran) وتمنع رجوع الدواء تحت الجلد!',
          },
        ],
        comparisonTable: {
          titleAr: 'المرجع السريع لرواد الطوارئ: أدوية الإنعاش والحقن الآمن',
          headers: ['الدواء / الموضع', 'التنبيه الحاسم في الـ OSCE', 'الحد الأقصى للجرعة / الحجم', 'الخطأ القاتل الممنوع'],
          rows: [
            [
              'Potassium Chloride (KCl)',
              'يُخفف في محلول ويُعطى ببطء بمضخة (≤ 10–20 mEq/hr طرفي)',
              'راقب البول (≥ 30 mL/hr) والوريد لتجنب Phlebitis',
              'ممنوع تماماً IV Push مباشرة ← توقف قلب فوري!',
            ],
            [
              'Epinephrine (Anaphylaxis vs Arrest)',
              'حساسية مفرطة: 0.3–0.5 mg (1:1000) IM بالفخذ',
              'توقف قلب: 1 mg (1:10,000) IV كل 3–5 دقائق',
              'خلط 1:1000 بالوريد يرفع الضغط لنزيف مخي أو VF!',
            ],
            [
              'Ventrogluteal IM Site',
              'كعب اليد على Greater Trochanter وصباع السبابة على ASIS؛ الحقن في مثلث V',
              'يستوعب حتى 3 mL بأمان في البالغين',
              'تجنب الحقن خارج المثلث أو استخدام إبرة قصيرة لشخص بدين',
            ],
            [
              'Vastus Lateralis & Deltoid',
              'Vastus: الثلث الأوسط الخارجي للفخذ | Deltoid: 2–3 أصابع تحت Acromion',
              'Vastus: ≤ 2 mL (للرضع 0.5–1 mL) | Deltoid: ≤ 1–2 mL',
              'لا تحقن 4 mL أبداً في عضلة الكتف Deltoid!',
            ],
          ],
        },
        examTraps: [
          {
            trapTitleAr: 'فخ مريض عنده K = 2.6 وموقّف بول (Anuria / Renal Failure) والطبيب طالب KCl',
            howProfTricksYouAr:
              'جالك أمر تعليق محلول فيه 40 mEq KCl، بس المريض مطلّعش بول من 8 ساعات (Urine output = 5 mL/hr). تنفّذ؟',
            instantCounterAr:
              'أوقف الأمر (Hold KCl) فوراً وكلم الطبيب! البوتاسيوم يُطرد عن طريق الكلى؛ لو المريض مش بيطلع بول ≥ 30 mL/hr، البوتاسيوم هيتراكم ويعمل Hyperkalemia قاتلة!',
          },
          {
            trapTitleAr: 'فخ مريض بياخد Morphine IV وتنفسه نزل لـ 8 في الدقيقة',
            howProfTricksYouAr:
              'السؤال: مريض بعد العملية أخد مورفين فتنفسه بقى 8 breaths/min وحدقة عينه Pinpoint؛ ماذا تفعل أولاً؟',
            instantCounterAr:
              'أولاً: أوقف التسريب / اعمل تحفيز وتأكد من المجرى الهوائي؛ والترياق السريع الفوري هو Naloxone (Narcan) بالوريد!',
          },
          {
            trapTitleAr: 'فخ حقن الرضيع 6 شهور تطعيمه أو دواءه العضلي في الإلية (Gluteal)',
            howProfTricksYouAr:
              'أمر بحقن مضاد حيوي IM لرضيع عمره 6 شهور؛ خيار من الاختيارات مكتوب فيه Dorsogluteal.',
            instantCounterAr:
              'عضلات الإلية عند الرضع ضعيفة وغير مكتملة النمو والعصب الوركي قريب جداً للسطح ← الموقع الوحيد المعتمد للرضيع هو Vastus Lateralis في الفخذ!',
          },
        ],
        workedExamCases: [
          {
            caseTitleAr: 'حالة OSCE الطوارئ: مريض دخل في Anaphylaxis بعد حقنة Ceftriaxone',
            promptAr:
              'بعد دقيقة من بدء المحلول اشتكى المريض من ضيق نفس، بحّة صوت، تورم بالشفاه، وطفح جلدي أحمر مع ضغط 82/48. اكتب الخطوات الأربعة الأولى بالترتيب.',
            stepsAr: [
              '1. أوقف التسريب الوريدي للمضاد الحيوي فوراً (مع إبقاء الكانولا بمحلول ملح Normal Saline!).',
              '2. احقن Epinephrine 1:1000 (0.3–0.5 mL) بالعضل IM فوراً في منتصف الفخذ الخارجي (Vastus lateralis).',
              '3. افتح أكسجين عالي التدفق وارفع الساقين مع مراقبة Airway.',
              '4. استدعِ فريق الطوارئ وجهّز محاليل + Antihistamine + Steroid كمساعدات ثانوية.',
            ],
            finalVerdictAr: 'الإجراء المنقذ للحياة رقم 1: إيقاف السبب + Epinephrine 1:1000 IM في الفخذ.',
          },
          {
            caseTitleAr: 'تطبيق Z-Track لحقنة دواء حديد مهيج للأنسجة',
            promptAr: 'لماذا ننتظر 10 ثواني بعد إنهاء دفع المكبس قبل سحب الإبرة؟',
            stepsAr: [
              '1. الانتظار يسمح للعضلة باستيعاب وتوزيع الحجم المحقون وتقليل الضغط الموضعي.',
              '2. عند سحب الإبرة وترك الجلد يعود لموضعه، تتكسر استقامة مسار الحقن ويُحبس الدواء داخل العضلة فلا يصبغ الجلد.',
            ],
            finalVerdictAr: 'Z-Track تمنع تسرّب الدواء وتهيّج أو تصبّغ الطبقة تحت الجلدية.',
          },
        ],
        quiz: [
          {
            id: 'q-nur-safe-1',
            questionAr:
              'ما الموضع العضلي (IM) الآمن والمفضل عالمياً لحقن دواء حجمه 0.8 mL لرضيع عمره 5 أشهر؟',
            options: [
              'Dorsogluteal muscle',
              'Deltoid muscle',
              'Vastus lateralis muscle (عضلة الفخذ الجانبية)',
              'Rectus abdominis',
            ],
            correctIndex: 2,
            explanationAr:
              'عضلة الفخذ الجانبية Vastus lateralis هي الأكبر والأبعد عن الأعصاب الرئيسية لدى الرضع والأطفال دون 3 سنوات.',
          },
          {
            id: 'q-nur-safe-2',
            questionAr:
              'ما الترياق النوعي الفوري (Antidote) الذي يُحضّر عند انخفاض معدل التنفس لـ 7 نفس/دقيقة بعد جرعة Morphine زائدة؟',
            options: ['Flumazenil', 'Naloxone (Narcan)', 'Protamine sulfate', 'N-acetylcysteine'],
            correctIndex: 1,
            explanationAr:
              'Naloxone مضاد أفيوني (Opioid antagonist) يعكس تثبيط التنفس الناتج عن المورفين ومشتقاته فوراً، بينما Flumazenil للبنزوديازيبينات و N-acetylcysteine للباراسيتامول.',
          },
        ],
      },
      {
        id: 'nur-icu-shock-gcs',
        code: 'NUR-305',
        semesterTagAr: 'التمريض الحرج ICU (Shock Classification & Glasgow Coma Scale)',
        titleAr: 'الصدمات الأربعة (Shock) ومقياس غلاسكو للغيبوبة (GCS) — مفاتيح الـ ICU',
        titleEn: 'ICU Critical Care: 4 Shock Profiles & GCS 3–15 Scoring',
        hookAr:
          'قاعدة "GCS 8 = Intubate!" وإزاي تفرّق بين مريض Septic و Neurogenic و Hypovolemic من ضغطه ونبضه وسخونية جلده في 3 ثواني!',
        streetUnderstandingAr:
          'في العناية المركزة، كل أنواع الـ Shock معناها إن الأنسجة مش واصلها دم وأكسجين كفاية، لكن التمريض الشاطر بيفرقهم من إيدين المريض والنبض! (1) Hypovolemic (ناقص سوائل/دم) و Cardiogenic (القلب عطلان): الاتنين الجلد فيهم بارد ومعرق (Cold & Clammy) والنبض سريع ← بس في القلب الرئة مبلولة فيها حشرجة وأوردة الرقبة منفوخة (JVD + Crackles) فممنوع تغرّقه محاليل! (2) Distributive (Septic & Anaphylactic): الأوعية متوسعة فالجلد بيبقى دافي ومحمّر في البداية (Warm & Flushed) والنبض سريع! (3) Neurogenic (إصابة الحبل الشوكي): هو النوع الوحيد في الدنيا اللي ضغطه واطي AND نبضه بطيء (Hypotension + Bradycardia) لأن الجهاز السمبثاوي اتقطع! أما الـ GCS فمن 3 إلى 15 (العين 4 + الكلام 5 + الحركة 6 = 15)، وأي درجة ≤ 8 معناها المريض مش قادر يحمي مجرى هوائه ← يتعمل له Endotracheal Intubation فوراً!',
        understandingDimensionId: 'thinking_analysis',
        cheatKeys: [
          {
            labelAr: 'مقياس غلاسكو للغيبوبة GCS (E4 · V5 · M6)',
            codeOrMnemonic: 'E (4): Spont(4)-Voice(3)-Pain(2)-None(1) | V (5): Orient(5)-Conf(4)-Words(3)-Sounds(2)-None(1) | M (6): Obeys(6)-Local(5)-Withdraw(4)-Flex(3)-Ext(2)-None(1)',
            twoSecondRuleAr:
              'أقل درجة ممكنة لحي أو ميت هي 3 (مش صفر أبداً: E1+V1+M1=3)! وأخطر قاعدة في الامتحان: "Less than 8, Intubate!" (GCS ≤ 8)!',
          },
          {
            labelAr: 'تفريق أنواع الصدمة بنظرة عين على الجلد والنبض',
            codeOrMnemonic: 'Hypovolemic: Cold + Tachy + Dry | Cardiogenic: Cold + Tachy + Wet lungs/JVD | Septic early: Warm + Tachy | Neurogenic: Warm + BRADYCARDIA!',
            twoSecondRuleAr:
              'شفت مريض حادث عمود فقري ضغطه 75/40 ونبضه 48 (بطيء مش سريع) وجلده دافي ← ده Neurogenic Shock 100%!',
          },
          {
            labelAr: 'حزمة الساعة الأولى لصدمة التسمم (Sepsis 1-Hour Bundle)',
            codeOrMnemonic: 'Lactate → Blood Cultures (BEFORE Abx!) → Broad-Spectrum Antibiotics → 30 mL/kg Crystalloids → Vasopressors (Norepinephrine 1st!)',
            twoSecondRuleAr:
              'اسحب مزرعة الدم Blood culture الأول قبل ما تبدأ المضاد الحيوي (بس ما تأخرش المضاد!)؛ وأول رافع ضغط في الـ Septic shock هو Norepinephrine!',
          },
        ],
        comparisonTable: {
          titleAr: 'جدول العناية المركزة: مقارنة الصدمات الأربعة وأجهزتها',
          headers: ['نوع الصدمة (Shock)', 'معدل النبض وحرارة الجلد', 'الـ CVP (ضغط الامتلاء)', 'العلاج الأول في الـ ICU'],
          rows: [
            [
              'Hypovolemic (نزيف/حروق)',
              'سريع (Tachycardia) · بارد معرق (Cold)',
              'منخفض جداً (↓ CVP)',
              'تعويض سريع للسوائل (Isotonic Crystalloids) أو دم PRBCs + وقف النزيف',
            ],
            [
              'Cardiogenic (جلطة قلب/فشل حاد)',
              'سريع · بارد مزرق + خَرخشة رئة (Crackles)',
              'مرتفع جداً (↑↑ CVP & JVD)',
              'ممنوع سوائل كبيرة! مقوّي عضلة قلب (Dobutamine) + قسطرة أو تقليل Preload',
            ],
            [
              'Septic (Distributive)',
              'سريع · دافئ محمّر مبكراً (Warm/Flushed)',
              'منخفض (↓ CVP)',
              'مزرعة دم + مضاد واسع المدى + 30mL/kg سوائل + Norepinephrine',
            ],
            [
              'Neurogenic (إصابة شوكية T6 فأعلى)',
              'بطيء (Bradycardia!) · دافئ وجاف',
              'منخفض (↓ CVP)',
              'سوائل بحذر + Vasopressors + Atropine لو النبض بطيء جداً + تثبيت العمود الفقري',
            ],
          ],
        },
        examTraps: [
          {
            trapTitleAr: 'فخ "أقل مجموع لمقياس غلاسكو GCS هو صفر"',
            howProfTricksYouAr:
              'يجيبلك مريض غيبوبة تامة لا يفتح عينه ولا ينطق ولا يتحرك عند الألم (Pain)، ويكتبلك في الاختيارات GCS = 0.',
            instantCounterAr:
              'مصيدة كلاسيكية! كل قسم بيبدأ من 1 عند الانعدام (E=1, V=1, M=1)، إذن أقل مجموع في تاريخ الـ GCS هو 3 وليس 0!',
          },
          {
            trapTitleAr: 'فخ سحب مزرعة الدم قبل أم بعد المضاد الحيوي في Sepsis؟',
            howProfTricksYouAr:
              'الدكتور بيسألك: عندك 3 خطوات لمريض Sepsis (مضاد حيوي، مزرعة دم، سوائل). تبدأ بـ سحب المزرعة أم تعليق المضاد الحيوي؟',
            instantCounterAr:
              'اسحب Blood Cultures من موقعين قبل إعطاء المضاد الحيوي حتى لا يُعقم الدم ويُخفي نوع البكتيريا، ثم علّق المضاد الحيوي خلال أول ساعة فوراً!',
          },
          {
            trapTitleAr: 'فخ إعطاء 2 لتر محلول لمريض Cardiogenic Shock',
            howProfTricksYouAr:
              'مريض جلطة قلبية ضغطه 75/40 وصدره مليان ميّه (Crackles + SpO2 84%)؛ الخيار الأول: Rapidly infuse 2L Normal Saline.',
            instantCounterAr:
              'كارثة! رئة المريض غرقانة أصلاً والـ CVP طاير! إغراقه بالمحاليل هيموته بـ Acute Pulmonary Edema. يحتاج Vasopressors/Inotropes (Dobutamine/Norepinephrine) ودعم تنفسي.',
          },
        ],
        workedExamCases: [
          {
            caseTitleAr: 'حالة ICU/OSCE: احسب درجة GCS الكاملة وحدد الأولوية',
            promptAr:
              'مريض حادث سير لا يفتح عينه إلا عند الضغط على ظفره (Pain)، ويُصدر أصوات تأوّه غير مفهومة (Incomprehensible sounds)، وعند الألم يثني ذراعيه للأمام بوضعية غير طبيعية (Abnormal Flexion / Decorticate). كم درجته وما الإجراء؟',
            stepsAr: [
              '1. Eye opening (E): يفتح على الألم = 2.',
              '2. Verbal response (V): أصوات/أنين غير مفهوم = 2.',
              '3. Motor response (M): Abnormal Flexion (Decorticate) = 3 (لاحظ: الطبيعي Withdraw = 4، أما Decerebrate Extension = 2).',
              '4. المجموع: 2 + 2 + 3 = 7/15.',
            ],
            finalVerdictAr: 'الدرجة: GCS = 7/15 (Severe Head Injury · ≤ 8) ← الإجراء العاجل: Endotracheal Intubation لحماية مجرى الهواء.',
          },
          {
            caseTitleAr: 'حالة فرز عناية مركزة: ضغط 78/42، نبض 46، حرارة الجلد دافئة وجافة بعد حادث دراجة',
            promptAr: 'شخّص نوع الصدمة وحدد الخطر الجسدي الأهم للوقاية منه أثناء النقل.',
            stepsAr: [
              '1. الضغط منخفض + النبض بطيء (Bradycardia) + جلد دافئ ← فقدان التناغم السمبثاوي بسبب إصابة الحبل الشوكي (Neurogenic Shock).',
              '2. الأولوية القصوى أثناء النقل: تثبيت العمود الفقري كاملاً (C-spine collar & Log-rolling) مع سوائل وأتروبين/رافعات ضغط.',
            ],
            finalVerdictAr: 'Neurogenic Shock (Distributive) — تثبيت العمود الفقري ودعم النبض والضغط.',
          },
        ],
        quiz: [
          {
            id: 'q-nur-icu-1',
            questionAr:
              'مريض حادث وصل الطوارئ: يفتح عينه عند النداء عليه (3)، يجيب بكلمات مشوشة (4)، ويبعد يده عن مصدر الألم بشكل طبيعي (4). كم مجموع GCS وهل يحتاج أنبوبة حنجرية فورية بناءً على الدرجة فقط؟',
            options: [
              'GCS = 11/15 — لا يستدعي أنبوبة بناءً على الدرجة (> 8)',
              'GCS = 8/15 — أنبوبة حنجرية فورية',
              'GCS = 13/15 — طبيعي',
              'GCS = 6/15 — غيبوبة عميقة',
            ],
            correctIndex: 0,
            explanationAr:
              'E=3 (إلى الصوت) + V=4 (مشوش Confused) + M=4 (ينسحب من الألم Withdraws) = 11/15. القاعدة الحاكمة للأنبوبة هي GCS ≤ 8.',
          },
          {
            id: 'q-nur-icu-2',
            questionAr:
              'أيّ نوع من أنواع الصدمات يمتاز بانخفاض ضغط الدم مصحوباً ببطء ضربات القلب (Bradycardia) وجلد دافئ جاف؟',
            options: [
              'Hypovolemic Shock',
              'Cardiogenic Shock',
              'Neurogenic Shock',
              'Anaphylactic Shock',
            ],
            correctIndex: 2,
            explanationAr:
              'في Neurogenic Shock (إصابات الحبل الشوكي أعلى T6) يتعطل التناغم السمبثاوي فيتوسع الوعاء الدموي (ضغط منخفض + جلد دافئ) وتسيطر العصب الحائر (بطء النبض).',
          },
        ],
      },
      {
        id: 'nur-mat-infection',
        code: 'NUR-310',
        semesterTagAr: 'التمريض النسائي والأطفال ومكافحة العدوى (OB/Peds & Isolation)',
        titleAr: 'الولادة ومقياس APGAR للمواليد + مكافحة العدوى والعزل (MTV/Droplet/Contact)',
        titleEn: 'APGAR Newborn Score & Hospital Infection Isolation Rules',
        hookAr:
          'في عملي النسا والأطفال: بتقيّم المولود في الدقيقة 1 و 5 بمقياس APGAR وتعرف تلبس ماسك N95 مع مين وكمام جراحية مع مين!',
        streetUnderstandingAr:
          'أول ما البيبي يتولد، طاقم التمريض بيحسبله درجة APGAR عند الدقيقة الأولى والدقيقة الخامسة من 0 إلى 10! خمس حروف سهلة (Appearance اللون، Pulse النبض، Grimace رد الفعل، Activity الحركة، Respiration التنفس) — كل واحد ياخد 0 أو 1 أو 2. لو النتيجة 7–10 فالبيبي ممتاز (Routine care)؛ لو 4–6 محتاج تحفيز وأكسجين؛ لو 0–3 إنعاش فوري! وفي مكافحة العدوى (Infection Control)، اعرف شفرة العزل الهوائي Airborne: كلمة MTV (Measles الحصبة · Tuberculosis الدرن · Varicella الجديري المائي + N95 + غرفة ضغط سالب). أما الإنفلونزا والمنينجوكوكس فـ Droplet (كمامة جراحية عادية ومسافة متر)، والـ MRSA والـ C.diff فـ Contact (جوانتي وجاون — ومع C.diff اغسل بالمية والصابون لأن الكحول مبيموتش الأبواغ!).',
        understandingDimensionId: 'practical_application',
        cheatKeys: [
          {
            labelAr: 'فك حروف APGAR عند الدقيقة 1 و 5 (0–10)',
            codeOrMnemonic: 'Appearance(لون) · Pulse(≥100=2) · Grimace(بكاء/تأفف) · Activity(ثني أطراف) · Respiration(صراخ قوي=2)',
            twoSecondRuleAr:
              'البيبي جسمه وردي بس إيديه ورجليه زرق شوية (Acrocyanosis) ← ياخد 1 في اللون (ودي طبيعية أول الولادة) وباقي الحروف 2/2 لو صحته تمام = 9/10!',
          },
          {
            labelAr: 'شفرة العزل الهوائي الصارم Airborne (N95 + Negative Pressure)',
            codeOrMnemonic: 'MTV: Measles (حصبة) · Tuberculosis (درن/سل) · Varicella / Disseminated Shingles (جديري)',
            twoSecondRuleAr:
              'اي مريض MTV ← باب الغرفة مقفول + ضغط سالب (6–12 دورة هواء) + تلبس N95 Respirator قبل ما تدخل الغرفة!',
          },
          {
            labelAr: 'فخ الكحول vs الصابون في مكافحة العدوى (WHO 5 Moments)',
            codeOrMnemonic: 'C. difficile & Norovirus Spores = Soap & Water ONLY! (الكحول لا يقتل Spores)',
            twoSecondRuleAr:
              'أي مريض إسهال مستشفيات بسبب Clostridioides difficile: ممنوع تطهر إيدك بالجل الكحولي بعده! تغسل إيدك بالماء والصابون جوه وتخلع الـ PPE وتغير المريلة!',
          },
        ],
        comparisonTable: {
          titleAr: 'مصفوفة العزل الوقائي (Isolation Precautions) ومقياس المولود',
          headers: ['نوع العزل (Precaution)', 'الأمراض الأشهر في الامتحان', 'معدات الوقاية المطلوبة (PPE)', 'القاعدة الذهبية / الفخ'],
          rows: [
            [
              'Airborne Precautions',
              'Measles · TB · Varicella (Chickenpox)',
              'N95 Mask + Negative-pressure room (AIIR)',
              'الباب يظل مغلقاً دائماً؛ المريض يلبس Surgical mask لو خرج للأشعة!',
            ],
            [
              'Droplet Precautions',
              'Influenza · Pertussis · Mumps · N. meningitidis',
              'Surgical Mask (خلال 1–2 متر) + عزل بالغرفة',
              'النقل لا يحتاج ضغط سالب ولا N95 لأن الرذاذ ثقيل يقع خلال متر',
            ],
            [
              'Contact Precautions',
              'MRSA · VRE · C. difficile · Scabies · RSV',
              'Gloves + Gown (أول ما تدخل، وتقلعه قبل ما تخرج)',
              'مع C.diff استخدم مية وصابون + مطهر كلور للأسطح؛ الكحول يفشل!',
            ],
            [
              'تقييم APGAR (دقيقة 1 و 5)',
              '7–10 طبيعي | 4–6 تحفيز خفيف وأكسجين | 0–3 إنعاش فوري',
              'نبض > 100 = 2 | < 100 = 1 | 0 = 0',
              'الأهم على الإطلاق في الاستمرار هو Pulse والـ Respiration (الدقيقة 1 تحدد الإنعاش، الدقيقة 5 تحدد الاستجابة)',
            ],
          ],
        },
        examTraps: [
          {
            trapTitleAr: 'فخ تنظيف الإيدين بالكحول بعد لمس مريض C. difficile',
            howProfTricksYouAr:
              'مريضة على مضاد حيوي Clindamycin جالها إسهال مائي بـ C.diff؛ الممرضة شالت القفازات وفركت إيديها بـ Alcohol hand sanitizer.',
            instantCounterAr:
              'غلط! أبواغ C. difficile (Spores) بتقاوم الكحول 100%؛ لازم غسل ميكانيكي بالماء والصابون (Soap & Water) على الأقل 20 ثانية!',
          },
          {
            trapTitleAr: 'فخ لبس أو خلع أدوات الوقاية (Donning vs Doffing PPE)',
            howProfTricksYouAr:
              'يسأل في الـ OSCE: إيه أول قطعة بتخلعها بعد خروجك من غرفة مريض Contact isolation؟',
            instantCounterAr:
              'أكتر حتة ملوثة هي القفازات! إذن خلع الأدوات (Doffing): Gloves أولاً ← Goggles/Shield ← Gown ← Mask آخر حاجة بره الغرفة ثم غسيل الأيدي!',
          },
          {
            trapTitleAr: 'فخ "الطفل المولود أطرافه مزرقة Acrocyanosis" في APGAR',
            howProfTricksYouAr:
              'يجيبلك بيبي قلبه 140، بيبكي جامد، بيحرك إيديه ورجليه كويس، ووشه وردي بس إيديه ورجليه مزرقة، الطالب يقلق ويديله 6 أو يطلب إنعاش!',
            instantCounterAr:
              'Acrocyanosis (زرقة الأطراف فقط في أول ساعة) شائعة وطبيعية: تأخذ 1/2 في خانة اللون فقط، وباقي الأربعة 2/2 ← المجموع = 9/10 ممتاز جداً ولا يحتاج إلا تنشيف وتدفئة عند الأم!',
          },
        ],
        workedExamCases: [
          {
            caseTitleAr: 'حالة OSCE نساء وتوليد: احسب درجة APGAR لحديث ولادة عند الدقيقة الأولى',
            promptAr:
              'مولود ذكر عند الدقيقة 1: الجسم وردي والأطراف زرقاء، نبض القلب 128 نبضة/دقيقة، يعطس ويسحب رجله بقوة عند الشفط، أطرافه مثنية جيداً ويتحرك بنشاط، ويبكي بصوت مرتفع. احسب الدرجة وحدد التدخل.',
            stepsAr: [
              '1. Appearance (Color): جسم وردي + أطراف زرقاء (Acrocyanosis) = 1.',
              '2. Pulse: 128 (> 100) = 2.',
              '3. Grimace: عطس وبكاء عند التحفيز = 2.',
              '4. Activity: حركة نشطة وانثناء أطراف = 2.',
              '5. Respiration: بكاء قوي ومنتظم = 2 ← المجموع: 9/10.',
            ],
            finalVerdictAr: 'الدرجة: 9/10 (Normal) — روتين العناية الطبيعية (تنشيف، تدفئة، جلد بجلد مع الأم).',
          },
          {
            caseTitleAr: 'سيناريو مكافحة عدوى: مريض إيجابي لـ Pulmonary Tuberculosis محتاج أشعة CT خارج القسم',
            promptAr: 'ما نوع القناع الذي يرتديه الممرض داخل الغرفة، وماذا يرتدي المريض نفسه أثناء نقله للممر؟',
            stepsAr: [
              '1. المرض TB ينتقل بالهواء (Airborne) ← يرتدي الممرض والزوار قناع N95 داخل الغرفة ذات الضغط السالب.',
              '2. أثناء نقل المريض في الممر للأشعة، يرتدي المريض نفسه قناعاً جراحياً عادياً (Surgical mask) لحبس الرذاذ عند السعال، مع إخطار قسم الأشعة مسبقاً.',
            ],
            finalVerdictAr: 'الممرض بالغرفة: N95 | المريض أثناء النقل: Surgical Mask.',
          },
        ],
        quiz: [
          {
            id: 'q-nur-mat-1',
            questionAr:
              'مولود جديد عند الدقيقة الأولى: جسمه وردي لكن أطرافه زرقاء، نبضه 115، يبكي بصوت عالٍ، أطرافه مثنية جيداً، ويتأفف بقوة عند الشفط. ما مجموع درجة APGAR؟',
            options: ['7/10', '8/10', '9/10', '10/10'],
            correctIndex: 2,
            explanationAr:
              'Appearance (أطراف زرقاء) = 1، وكل من Pulse (>100) و Grimace و Activity و Respiration يأخذ 2 ← 1 + 2 + 2 + 2 + 2 = 9/10.',
          },
          {
            id: 'q-nur-mat-2',
            questionAr:
              'ما المريض الذي يستلزم إدخاله غرفة ضغط سالب (Airborne Isolation) وارتداء كمامة N95 عند التعامل معه؟',
            options: [
              'مريض عدوى MRSA في جرح بالقدم',
              'مريض الدرن الرئوي النشط (Active Pulmonary TB) أو الحصبة',
              'مريض إسهال C. difficile',
              'مريض إنفلونزا موسمية',
            ],
            correctIndex: 1,
            explanationAr:
              'الدرن الرئوي النشط والحصبة والجديري المائي (MTV) تنتقل عبر الهواء في نُوى رذاذية دقيقة (Airborne) وتستلزم N95 وغرفة ضغط سالب.',
          },
        ],
      },
    ],
  },
];
