import { MARKET_PRODUCTS, type CurrencyCode, formatMarketPrice } from './marketplaceData';

export type CatalogPublishStatus =
  | 'published'
  | 'draft'
  | 'under_preparation'
  | 'archived';

export type CatalogAvailabilityStatus =
  | 'available'
  | 'under_preparation'
  | 'out_of_stock'
  | 'awaiting_gateway';

export type CatalogPricingStatus = 'free_open' | 'priced' | 'awaiting_pricing';

export type UnifiedStage =
  | 'primary_junior'
  | 'primary_upper'
  | 'secondary_thanawiya'
  | 'university_engineering'
  | 'professional_academy'
  | 'literary_agri'
  | 'agritech_market';

export type UnifiedContentType =
  | 'core_subject'
  | 'enrichment_track'
  | 'digital_book'
  | 'workbook'
  | 'course'
  | 'full_program'
  | 'grade_bundle'
  | 'exam_pack'
  | 'interactive_lab'
  | 'physical_kit'
  | 'engineering_library';

export type UnifiedProductType =
  | 'digital_product'
  | 'bundle'
  | 'course_access'
  | 'physical_product'
  | 'inquiry_request'
  | 'free_resource';

export interface UnifiedCatalogItem {
  id: string;
  sku: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  descriptionAr: string;
  stage: UnifiedStage;
  stageLabelAr: string;
  grade: string;
  subject: string;
  unit: string;
  lesson: string;
  contentType: UnifiedContentType;
  productType: UnifiedProductType;
  publishStatus: CatalogPublishStatus;
  availabilityStatus: CatalogAvailabilityStatus;
  pricingStatus: CatalogPricingStatus;
  /** Null whenever price has not yet been finalized in Admin */
  priceEgp: number | null;
  originalPriceEgp?: number | null;
  specs: string[];
  image: string;
  imageAlt: string;
  isOrderable: boolean;
  linkedAppMode?: string;
  downloadUrl?: string;
  incompleteNote?: string;
  sourceOrigin: 'native_catalog' | 'marketplace_sync' | 'admin_custom';
}

export interface CatalogOverrideRecord {
  titleAr?: string;
  subtitleAr?: string;
  descriptionAr?: string;
  publishStatus?: CatalogPublishStatus;
  availabilityStatus?: CatalogAvailabilityStatus;
  pricingStatus?: CatalogPricingStatus;
  priceEgp?: number | null;
  originalPriceEgp?: number | null;
  isOrderable?: boolean;
  incompleteNote?: string;
}

export const STAGE_LABELS_AR: Record<UnifiedStage, string> = {
  primary_junior: 'المرحلة الابتدائية — الحلقة الأولى (الصف الثالث)',
  primary_upper: 'المرحلة الابتدائية — الحلقة الثانية (الصفان الرابع والخامس)',
  secondary_thanawiya: 'المرحلة الثانوية (الثانوية العامة · مصر والسعودية والإمارات)',
  university_engineering: 'المكتبة الهندسية والمكتب الفني',
  professional_academy: 'الأكاديمية المهنية وبرامج الشركات (60 كورسًا)',
  literary_agri: 'المكتبة الأدبية والزراعية (الكتب السبعة)',
  agritech_market: 'سوق الأجريتك وأدوات الطلاب',
};

export const PUBLISH_STATUS_LABELS: Record<CatalogPublishStatus, string> = {
  published: 'منشور',
  draft: 'مسودة',
  under_preparation: 'قيد الإعداد',
  archived: 'مؤرشف',
};

export const AVAILABILITY_STATUS_LABELS: Record<CatalogAvailabilityStatus, string> = {
  available: 'متاح للطلب',
  under_preparation: 'قيد الإعداد',
  out_of_stock: 'غير متوفر حاليًا',
  awaiting_gateway: 'بانتظار ربط بوابة الدفع',
};

export function formatUnifiedPrice(
  item: Pick<UnifiedCatalogItem, 'pricingStatus' | 'priceEgp'>,
  currency: CurrencyCode
): string {
  if (item.pricingStatus === 'free_open') {
    return 'مجاني · مفتوح المصدر';
  }
  if (item.priceEgp === null || item.priceEgp === undefined || item.pricingStatus === 'awaiting_pricing') {
    return 'تواصل معنا لمعرفة السعر';
  }
  return formatMarketPrice(item.priceEgp, currency);
}

const MARKETPLACE_SYNC_ITEMS: UnifiedCatalogItem[] = MARKET_PRODUCTS.map((p) => ({
  id: p.id,
  sku: p.sku,
  titleAr: p.titleAr,
  titleEn: p.titleAr,
  subtitleAr: p.subtitleAr,
  descriptionAr: p.descriptionAr,
  stage: 'agritech_market',
  stageLabelAr: STAGE_LABELS_AR.agritech_market,
  grade: p.division === 'students' ? 'ثانوي وجامعي' : 'منزلي ومزارع',
  subject: p.categoryLabelAr,
  unit: p.subcategory,
  lesson: 'منتج متجر متكامل',
  contentType: p.division === 'bundles' ? 'grade_bundle' : 'physical_kit',
  productType: p.division === 'bundles' ? 'bundle' : 'physical_product',
  publishStatus: 'published',
  availabilityStatus: 'available',
  pricingStatus: 'priced',
  priceEgp: p.priceEgp,
  originalPriceEgp: p.originalPriceEgp ?? null,
  specs: p.specs,
  image: p.image ?? '/images/mihwar_commerce_bundles_1796094808490.jpg',
  imageAlt: p.imageAlt,
  isOrderable: true,
  linkedAppMode: 'marketplace',
  sourceOrigin: 'marketplace_sync',
}));

export const BASE_UNIFIED_CATALOG: UnifiedCatalogItem[] = [
  // ================= PRIMARY GRADES 1, 2 & 6 =================
  {
    id: 'prod-g1-full-bundle', sku: 'MH-G1-ALL', titleAr: 'باقة مِحور الكاملة — الصف الأول الابتدائي (2026–2027)', titleEn: 'MIHWAR Primary Grade 1 Complete Bundle',
    subtitleAr: 'عربي · رياضيات · Connect 1 · اكتشف · دين · أنشطة', descriptionAr: 'باقة الترمين للصف الأول مع معاينات مجانية ومواد مراجعة متقدمة وبنك أسئلة خاص بصلاحية الشراء.',
    stage: 'primary_junior', stageLabelAr: 'المرحلة الابتدائية — الصف الأول', grade: 'الصف الأول الابتدائي', subject: 'جميع المواد', unit: 'الترمان', lesson: 'مراجعة وبنك أسئلة', contentType: 'grade_bundle', productType: 'bundle', publishStatus: 'published', availabilityStatus: 'available', pricingStatus: 'priced', priceEgp: 799, originalPriceEgp: 899,
    specs: ['باقة الترم: 449 ج.م', 'الباقة السنوية: 799 ج.م', 'المعاينات المجانية متاحة دون تسجيل شراء'], image: '/images/mihwar_commerce_bundles_1796094808490.jpg', imageAlt: 'باقة الصف الأول الابتدائي', isOrderable: true, linkedAppMode: 'primary_g1', sourceOrigin: 'admin_custom',
  },
  {
    id: 'prod-g2-full-bundle', sku: 'MH-G2-ALL', titleAr: 'باقة مِحور الكاملة — الصف الثاني الابتدائي (2026–2027)', titleEn: 'MIHWAR Primary Grade 2 Complete Bundle',
    subtitleAr: 'عربي · رياضيات · Connect 2 · اكتشف · دين · أنشطة', descriptionAr: 'باقة الترمين للصف الثاني مع معاينات مجانية ومواد مراجعة متقدمة وبنك أسئلة خاص بصلاحية الشراء.',
    stage: 'primary_junior', stageLabelAr: 'المرحلة الابتدائية — الصف الثاني', grade: 'الصف الثاني الابتدائي', subject: 'جميع المواد', unit: 'الترمان', lesson: 'مراجعة وبنك أسئلة', contentType: 'grade_bundle', productType: 'bundle', publishStatus: 'published', availabilityStatus: 'available', pricingStatus: 'priced', priceEgp: 799, originalPriceEgp: 899,
    specs: ['باقة الترم: 449 ج.م', 'الباقة السنوية: 799 ج.م', 'المعاينات المجانية متاحة دون تسجيل شراء'], image: '/images/mihwar_commerce_bundles_1796094808490.jpg', imageAlt: 'باقة الصف الثاني الابتدائي', isOrderable: true, linkedAppMode: 'primary_g2', sourceOrigin: 'admin_custom',
  },
  {
    id: 'prod-g6-full-bundle', sku: 'MH-G6-ALL', titleAr: 'باقة مِحور الكاملة — الصف السادس الابتدائي (2026–2027)', titleEn: 'MIHWAR Primary Grade 6 Complete Bundle',
    subtitleAr: 'ثماني مواد · معاينات مجانية · مراجعة ليلة الامتحان · بنك أسئلة', descriptionAr: 'باقة الترمين للصف السادس مع معاينات مجانية ومواد مراجعة متقدمة وبنك أسئلة خاص بصلاحية الشراء.',
    stage: 'primary_upper', stageLabelAr: 'المرحلة الابتدائية — الصف السادس', grade: 'الصف السادس الابتدائي', subject: 'جميع المواد', unit: 'الترمان', lesson: 'مراجعة وبنك أسئلة', contentType: 'grade_bundle', productType: 'bundle', publishStatus: 'published', availabilityStatus: 'available', pricingStatus: 'priced', priceEgp: 949, originalPriceEgp: 1099,
    specs: ['باقة الترم: 549 ج.م', 'الباقة السنوية: 949 ج.م', 'المعاينات المجانية متاحة دون تسجيل شراء'], image: '/images/mihwar_commerce_bundles_1796094808490.jpg', imageAlt: 'باقة الصف السادس الابتدائي', isOrderable: true, linkedAppMode: 'primary_g6', sourceOrigin: 'admin_custom',
  },
  // ================= GRADE 3 JUNIOR =================
  {
    id: 'prod-g3-full-bundle',
    sku: 'MH-G3-ALL',
    titleAr: 'باقة MIHWAR JUNIOR الكاملة — الصف الثالث الابتدائي (2026–2027)',
    titleEn: 'MIHWAR JUNIOR Grade 3 Complete Bundle',
    subtitleAr: 'المواد الوزارية الرسمية + دروس المراحل الثمانية + أنشطة التوكاتسو + مسارات الإثراء A–H',
    descriptionAr:
      'الحزمة التأسيسية الكاملة للصف الثالث الابتدائي وفق الخطة الرسمية 2026–2027 (عربي، رياضيات، Connect 3، التربية الدينية، البدنية والتوكاتسو، ومسار Connect Plus للغات) مع فصل كامل لمسارات الإثراء الثمانية.',
    stage: 'primary_junior',
    stageLabelAr: STAGE_LABELS_AR.primary_junior,
    grade: 'الصف الثالث الابتدائي',
    subject: 'جميع مواد الصف الثالث + الإثراء',
    unit: 'البرنامج الشامل',
    lesson: 'دروس تفاعلية بـ 8 مراحل + أنشطة آمنة',
    contentType: 'full_program',
    productType: 'bundle',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'priced',
    priceEgp: 679,
    specs: [
      'مادة مساندة مبنية على موضوعات الصف الثالث الابتدائي 2026–2027، وليست كتابًا مدرسيًا رسميًا',
      'فصل واضح لمسار Connect Plus الخاص بمدارس اللغات والخاصة',
      'مسارات إثراء مستقلة A–H (العلماء الصغار، البرمجة، القراءة، الذكاء المالي، التوكاتسو)',
      'تفعيل ملف الفهم الإيجابي (MIHWAR Understanding Profile) للطالب',
    ],
    image: '/images/grade3_junior_hero_1796094806902.jpg',
    imageAlt: 'باقة مِحور جونيور للصف الثالث الابتدائي',
    isOrderable: true,
    linkedAppMode: 'grade3',
    incompleteNote: 'السعر الرسمي للباقة السنوية 679 ج.م، وباقة الترم 379 ج.م. الملفات المدفوعة لا تُعرض كرابط عام.',
    sourceOrigin: 'native_catalog',
  },
  {
    id: 'prod-g3-arabic-pack',
    sku: 'MH-G3-AR',
    titleAr: 'حزمة اللغة العربية التأسيسية — الصف الثالث الابتدائي',
    titleEn: 'Grade 3 Arabic Discovery Pack',
    subtitleAr: 'محور مجتمعي والعالم من حولي + الأساليب والتراكيب بقصص الفهم لا التلقين',
    descriptionAr: 'تأسيس القراءة والاستماع والأفعال وأدوات الاستفهام بأسلوب مِحور ذي المراحل الثماني.',
    stage: 'primary_junior',
    stageLabelAr: STAGE_LABELS_AR.primary_junior,
    grade: 'الصف الثالث الابتدائي',
    subject: 'اللغة العربية',
    unit: 'المحوران الأول والثاني',
    lesson: 'دروس اكتشاف وتطبيق قرائي',
    contentType: 'core_subject',
    productType: 'digital_product',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'awaiting_pricing',
    priceEgp: null,
    specs: [
      'دروس مكتوبة بلغة مصرية مبسطة مع المصطلح النحوي الصحيح',
      'أنشطة تطبيقية منزلية وأسئلة تصحيح فوري',
    ],
    image: '/images/grade3_junior_hero_1796094806902.jpg',
    imageAlt: 'حزمة اللغة العربية للصف الثالث',
    isOrderable: true,
    linkedAppMode: 'grade3',
    sourceOrigin: 'native_catalog',
  },
  {
    id: 'prod-g3-math-pack',
    sku: 'MH-G3-MA',
    titleAr: 'حزمة الرياضيات الذكية — الصف الثالث الابتدائي (عربي / Math)',
    titleEn: 'Grade 3 Math Visual Thinking Pack',
    subtitleAr: 'المصفوفات وخاصية التوزيع والوقت والقسمة والأطوال بدون حفظ أعمى',
    descriptionAr: 'مدخل بصري لفهم الضرب والقسمة والزمن قبل حل المسائل.',
    stage: 'primary_junior',
    stageLabelAr: STAGE_LABELS_AR.primary_junior,
    grade: 'الصف الثالث الابتدائي',
    subject: 'الرياضيات',
    unit: 'الفصول 1–5',
    lesson: 'المصفوفات والتوزيع والقياس',
    contentType: 'core_subject',
    productType: 'digital_product',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'awaiting_pricing',
    priceEgp: null,
    specs: ['نسخة تدعم التفكير البصري بالأزرار والمصفوفات', 'ترابط مع الحياة اليومية والقياس'],
    image: '/images/grade3_junior_hero_1796094806902.jpg',
    imageAlt: 'حزمة رياضيات الصف الثالث',
    isOrderable: true,
    linkedAppMode: 'grade3',
    sourceOrigin: 'native_catalog',
  },
  {
    id: 'prod-g3-english-pack',
    sku: 'MH-G3-EN',
    titleAr: 'حزمة Connect 3 + مسار Connect Plus — الصف الثالث الابتدائي',
    titleEn: 'Grade 3 English Connect 3 & Connect Plus Pack',
    subtitleAr: 'الوحدات الست للتواصل اليومي + مسار مخصص لمدارس اللغات',
    descriptionAr: 'تعلم التعبير عن المشاعر والصحة والاتجاهات والمنزل بثقة.',
    stage: 'primary_junior',
    stageLabelAr: STAGE_LABELS_AR.primary_junior,
    grade: 'الصف الثالث الابتدائي',
    subject: 'اللغة الإنجليزية',
    unit: 'Units 1–6 + Connect Plus',
    lesson: 'التواصل وبناء القصة',
    contentType: 'core_subject',
    productType: 'digital_product',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'awaiting_pricing',
    priceEgp: null,
    specs: ['فصل واضح بين المنهج العام ومنهج اللغات Connect Plus', 'تمثيل مواقف حقيقية بلا رهبة'],
    image: '/images/grade3_junior_hero_1796094806902.jpg',
    imageAlt: 'حزمة إنجليزي الصف الثالث',
    isOrderable: true,
    linkedAppMode: 'grade3',
    sourceOrigin: 'native_catalog',
  },
  {
    id: 'prod-g3-enrichment-bundle',
    sku: 'MH-G3-ENR',
    titleAr: 'أكاديمية مِحور جونيور للإثراء (المسارات المستقلة A–H)',
    titleEn: 'MIHWAR Junior Beyond the Curriculum (Tracks A–H)',
    subtitleAr: 'علماء صغار · برمجة منطقية · قراءة · إبداع · مهارات حياة · ذكاء مالي · مستكشف العالم · توكاتسو',
    descriptionAr:
      'مسارات إثراء حياتية مستقلة تمامًا عن المواد الوزارية، مصممة لبناء الفضول والشخصية والاعتماد على النفس.',
    stage: 'primary_junior',
    stageLabelAr: STAGE_LABELS_AR.primary_junior,
    grade: 'الصف الثالث الابتدائي',
    subject: 'مسارات الإثراء المستقلة',
    unit: '8 مسارات عملية',
    lesson: 'مهام منزلية آمنة وملخصات تطبيق',
    contentType: 'enrichment_track',
    productType: 'bundle',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'awaiting_pricing',
    priceEgp: null,
    specs: ['8 مسارات متكاملة بقيادة الطفل بأمان', 'تغذية مباشرة لملف الفهم الشخصي'],
    image: '/images/grade3_enrichment_studio_1796094808143.jpg',
    imageAlt: 'استوديو إثراء مِحور جونيور',
    isOrderable: true,
    linkedAppMode: 'grade3',
    sourceOrigin: 'native_catalog',
  },

  // ================= GRADE 4 =================
  {
    id: 'prod-g4-full-bundle',
    sku: 'MH-G4-ALL',
    titleAr: 'باقة MIHWAR المتكاملة — الصف الرابع الابتدائي (2026–2027)',
    titleEn: 'MIHWAR Grade 4 Complete Analytical Bundle',
    subtitleAr: 'العربي · الرياضيات · العلوم · الدراسات · Connect 4 · ICT · القيم والمهارات + الإثراء التحليلي',
    descriptionAr:
      'منظومة الصف الرابع المصممة لنقلة الفهم التحليلي: الاستنتاج بالدليل، تحليل الجملة، مساحة المستطيل، التكيف والضوء، الخرائط، والأمان الرقمي.',
    stage: 'primary_upper',
    stageLabelAr: STAGE_LABELS_AR.primary_upper,
    grade: 'الصف الرابع الابتدائي',
    subject: 'جميع مواد الصف الرابع',
    unit: 'البرنامج الشامل',
    lesson: 'دروس تحليلية بـ 8 مراحل + مختبر بيانات واستدامة',
    contentType: 'full_program',
    productType: 'bundle',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'priced',
    priceEgp: 249,
    specs: [
      'يغطي المواد السبع الأساسية + المهارات المهنية والقيم + مسار Connect Plus للغات',
      'عمق معرفي واستقلالية أعلى مخصصة لمرحلة رابعة ابتدائي',
      'ربط بين العلوم والدراسات والرياضيات وICT في تطبيقات حياتية',
    ],
    image: '/images/grade4_masterbook_hero_1796094807756.jpg',
    imageAlt: 'باقة مِحور للصف الرابع الابتدائي',
    isOrderable: true,
    linkedAppMode: 'grade4',
    incompleteNote: 'السعر الرسمي للباقة السنوية 249 ج.م، وباقة النواقص للترم 139 ج.م. الملفات المدفوعة لا تُعرض كرابط عام.',
    sourceOrigin: 'native_catalog',
  },
  {
    id: 'prod-g4-arabic-pack',
    sku: 'MH-G4-AR',
    titleAr: 'كتاب ومسار اللغة العربية — الصف الرابع الابتدائي',
    titleEn: 'Grade 4 Arabic Analytical Pack',
    subtitleAr: 'التمييز العقلي بين الجملة الاسمية والفعلية وعلامات الرفع والتعبير التقريري',
    descriptionAr: 'نحو وظيفي وقراءة فاهمة وتعبير تحليلي.',
    stage: 'primary_upper',
    stageLabelAr: STAGE_LABELS_AR.primary_upper,
    grade: 'الصف الرابع الابتدائي',
    subject: 'اللغة العربية',
    unit: 'النحو والقراءة الفاهمة',
    lesson: 'الجملة الاسمية والفعلية',
    contentType: 'core_subject',
    productType: 'digital_product',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'awaiting_pricing',
    priceEgp: null,
    specs: ['تركيز على الفهم الإعرابي بدلاً من الحفظ', 'تمارين تحليل جمل'],
    image: '/images/grade4_masterbook_hero_1796094807756.jpg',
    imageAlt: 'عربي الصف الرابع',
    isOrderable: true,
    linkedAppMode: 'grade4',
    sourceOrigin: 'native_catalog',
  },
  {
    id: 'prod-g4-math-pack',
    sku: 'MH-G4-MA',
    titleAr: 'كتاب ومسار الرياضيات — الصف الرابع الابتدائي',
    titleEn: 'Grade 4 Math Pack',
    subtitleAr: 'الأعداد الكبيرة · مساحة المستطيل · الكسور والهندسة',
    descriptionAr: 'تدريب على اختيار استراتيجية الحل وتبرير الناتج.',
    stage: 'primary_upper',
    stageLabelAr: STAGE_LABELS_AR.primary_upper,
    grade: 'الصف الرابع الابتدائي',
    subject: 'الرياضيات',
    unit: 'القيمة المكانية والاستراتيجيات',
    lesson: 'مساحة المستطيل في الضرب',
    contentType: 'core_subject',
    productType: 'digital_product',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'awaiting_pricing',
    priceEgp: null,
    specs: ['شرح بصري للضرب والقسمة والكسور', 'دعم العربية والإنجليزية Math'],
    image: '/images/grade4_masterbook_hero_1796094807756.jpg',
    imageAlt: 'رياضيات الصف الرابع',
    isOrderable: true,
    linkedAppMode: 'grade4',
    sourceOrigin: 'native_catalog',
  },
  {
    id: 'prod-g4-science-pack',
    sku: 'MH-G4-SCI',
    titleAr: 'مختبر وكتاب العلوم — الصف الرابع الابتدائي',
    titleEn: 'Grade 4 Science Discovery Pack',
    subtitleAr: 'التكيف والبقاء · الحواس والضوء · الطاقة والتصادم · التجوية والتعرية',
    descriptionAr: 'تنمية الملاحظة العلمية والربط بين التركيب والوظيفة.',
    stage: 'primary_upper',
    stageLabelAr: STAGE_LABELS_AR.primary_upper,
    grade: 'الصف الرابع الابتدائي',
    subject: 'العلوم',
    unit: 'الأنظمة الحية والطاقة',
    lesson: 'التكيف التركيبي والسلوكي',
    contentType: 'core_subject',
    productType: 'digital_product',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'awaiting_pricing',
    priceEgp: null,
    specs: ['أنشطة منزلية آمنة 100%', 'ربط بالبيئات المصرية والتصميم المستلهم من الطبيعة'],
    image: '/images/grade4_science_explore_1796094808922.jpg',
    imageAlt: 'علوم الصف الرابع',
    isOrderable: true,
    linkedAppMode: 'grade4',
    sourceOrigin: 'native_catalog',
  },
  {
    id: 'prod-g4-social-pack',
    sku: 'MH-G4-SOC',
    titleAr: 'أطلس وكتاب الدراسات الاجتماعية — الصف الرابع الابتدائي',
    titleEn: 'Grade 4 Social Studies Pack',
    subtitleAr: 'عناصر الخريطة ومقياس الرسم · موقع مصر والبيئات · التراث والشخصيات',
    descriptionAr: 'جغرافيا وتاريخ مصر بأسلوب تحليلي وتطبيقي.',
    stage: 'primary_upper',
    stageLabelAr: STAGE_LABELS_AR.primary_upper,
    grade: 'الصف الرابع الابتدائي',
    subject: 'الدراسات الاجتماعية',
    unit: 'أدوات الخريطة ومصر',
    lesson: 'مقياس الرسم وعناصر الخريطة',
    contentType: 'core_subject',
    productType: 'digital_product',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'awaiting_pricing',
    priceEgp: null,
    specs: ['ربط عملي بمقياس الرسم وحساب المسافات', 'توعية بالتراث المصري'],
    image: '/images/grade4_masterbook_hero_1796094807756.jpg',
    imageAlt: 'دراسات الصف الرابع',
    isOrderable: true,
    linkedAppMode: 'grade4',
    sourceOrigin: 'native_catalog',
  },
  {
    id: 'prod-g4-ict-pack',
    sku: 'MH-G4-ICT',
    titleAr: 'حزمة تكنولوجيا المعلومات (ICT) — الصف الرابع الابتدائي',
    titleEn: 'Grade 4 ICT Pack',
    subtitleAr: 'وحدات الإدخال والمعالجة والإخراج · بنك المعرفة EKB · الأمان الرقمي',
    descriptionAr: 'تأسيس التفكير الرقمي والأمان السيبراني لطلاب الصف الرابع.',
    stage: 'primary_upper',
    stageLabelAr: STAGE_LABELS_AR.primary_upper,
    grade: 'الصف الرابع الابتدائي',
    subject: 'تكنولوجيا المعلومات ICT',
    unit: 'مكونات الحاسب والأمان',
    lesson: 'دورة الإدخال والمعالجة والإخراج',
    contentType: 'core_subject',
    productType: 'digital_product',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'awaiting_pricing',
    priceEgp: null,
    specs: ['أمثلة عملية من أجهزة البيت والمدرسة', 'قواعد حماية الخصوصية للأطفال'],
    image: '/images/grade4_masterbook_hero_1796094807756.jpg',
    imageAlt: 'تكنولوجيا الصف الرابع',
    isOrderable: true,
    linkedAppMode: 'grade4',
    sourceOrigin: 'native_catalog',
  },
  {
    id: 'prod-g4-english-pack',
    sku: 'MH-G4-EN',
    titleAr: 'حزمة Connect 4 + مسار اللغات — الصف الرابع الابتدائي',
    titleEn: 'Grade 4 English Connect 4 Pack',
    subtitleAr: 'بناء الجمل الوظيفية والمقارنات والقراءة السياقية',
    descriptionAr: 'تطوير التحدث والكتابة الفاهمة للصف الرابع.',
    stage: 'primary_upper',
    stageLabelAr: STAGE_LABELS_AR.primary_upper,
    grade: 'الصف الرابع الابتدائي',
    subject: 'اللغة الإنجليزية',
    unit: 'Connect 4 & Connect Plus',
    lesson: 'Smart Comparisons',
    contentType: 'core_subject',
    productType: 'digital_product',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'awaiting_pricing',
    priceEgp: null,
    specs: ['ربط سياقي ببيئة الطفل ومادة العلوم', 'خيارات واضحة لمدارس اللغات'],
    image: '/images/grade4_masterbook_hero_1796094807756.jpg',
    imageAlt: 'إنجليزي الصف الرابع',
    isOrderable: true,
    linkedAppMode: 'grade4',
    sourceOrigin: 'native_catalog',
  },
  {
    id: 'prod-g4-enrichment-bundle',
    sku: 'MH-G4-ENR',
    titleAr: 'برنامج الإثراء التحليلي والاستدامة — الصف الرابع',
    titleEn: 'Grade 4 Analytical & Sustainability Enrichment',
    subtitleAr: 'محقق البيانات والمنطق + مختبر النيل والاستدامة',
    descriptionAr: 'مشاريع مصغرة لتنمية التفكير بالبيانات وترشيد المياه.',
    stage: 'primary_upper',
    stageLabelAr: STAGE_LABELS_AR.primary_upper,
    grade: 'الصف الرابع الابتدائي',
    subject: 'إثراء التفكير والاستدامة',
    unit: 'مشروعان تطبيقيان',
    lesson: 'البيانات وتجربة حفظ الرطوبة',
    contentType: 'enrichment_track',
    productType: 'bundle',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'awaiting_pricing',
    priceEgp: null,
    specs: ['منفصل بوضوح عن المقررات الوزارية', 'تنفيذ منزلي آمن وقابل للقياس'],
    image: '/images/grade4_science_explore_1796094808922.jpg',
    imageAlt: 'إثراء الصف الرابع',
    isOrderable: true,
    linkedAppMode: 'grade4',
    sourceOrigin: 'native_catalog',
  },

  // ================= GRADE 5 MASTERBOOKS (ALL 6 SUBJECTS) =================
  {
    id: 'prod-g5-arabic',
    sku: 'MH-G5-AR',
    titleAr: 'موسوعة مِحور للغة العربية — الصف الخامس (النحو بلا خوف)',
    titleEn: 'MIHWAR Arabic Masterbook Grade 5',
    subtitleAr: 'الكتاب الشامل PDF + كتاب النحو المستقل + عرض PPTX + كراسة التدريبات',
    descriptionAr:
      'إصدار مكتمل للصف الخامس الابتدائي (2026–2027) مع 4 ملفات قابلة للتنزيل الفوري ومعمل تفاعلي داخل المنصة.',
    stage: 'primary_upper',
    stageLabelAr: STAGE_LABELS_AR.primary_upper,
    grade: 'الصف الخامس الابتدائي',
    subject: 'اللغة العربية',
    unit: 'الترمان + النحو بلا خوف',
    lesson: 'جميع وحدات النحو والقراءة والشعر والكتابة',
    contentType: 'digital_book',
    productType: 'free_resource',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'free_open',
    priceEgp: 0,
    specs: [
      'الكتاب الشامل PDF + كتاب النحو المستقل + كراسة التدريبات',
      'عرض PowerPoint جاهز للمعلم والطالب',
      'طلب النسخة المطبوعة الفاخرة متاح عبر السلة',
    ],
    image: '/images/arabic_g5_masterbook_cover_1796089076024.jpg',
    imageAlt: 'كتاب اللغة العربية للصف الخامس',
    isOrderable: true,
    linkedAppMode: 'arabic_g5',
    downloadUrl: '/downloads/arabic-g5/MIHWAR_Arabic_Grade5_Masterbook.pdf',
    sourceOrigin: 'native_catalog',
  },
  {
    id: 'prod-g5-english',
    sku: 'MH-G5-EN',
    titleAr: 'موسوعة مِحور للغة الإنجليزية — الصف الخامس (Connect 5)',
    titleEn: 'MIHWAR English Masterbook Grade 5',
    subtitleAr: '12 وحدة + 4 كتب PDF + عرض PPTX + Excel + معلم ذكي بالصوت',
    descriptionAr:
      'منظومة English Without Fear للصف الخامس شاملة ملفات PDF وPPTX وXLSX التفاعلية ومعلم Gemini الصوتي.',
    stage: 'primary_upper',
    stageLabelAr: STAGE_LABELS_AR.primary_upper,
    grade: 'الصف الخامس الابتدائي',
    subject: 'اللغة الإنجليزية Connect 5',
    unit: '12 وحدة (الترمان)',
    lesson: 'دروس ومفردات وقواعد ومحادثة بالصوت',
    contentType: 'digital_book',
    productType: 'free_resource',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'free_open',
    priceEgp: 0,
    specs: ['6 ملفات شاملة PDF وPPTX وXLSX', 'معلم صوتي ذكي ومختبر تأسيسي للضعاف'],
    image: '/images/english_g5_cover_1796090709702.jpg',
    imageAlt: 'كتاب إنجليزي الصف الخامس',
    isOrderable: true,
    linkedAppMode: 'english_g5',
    downloadUrl: '/downloads/english-g5/MIHWAR_English_Grade5_Masterbook.pdf',
    sourceOrigin: 'native_catalog',
  },
  {
    id: 'prod-g5-math',
    sku: 'MH-G5-MA',
    titleAr: 'موسوعة مِحور للرياضيات — الصف الخامس (Think Before You Calculate)',
    titleEn: 'MIHWAR Math Masterbook Grade 5',
    subtitleAr: '12 وحدة + المختبر البصري + 5 كتب PDF + عرض PPTX + Excel + معلم AI',
    descriptionAr:
      'نظام الرياضيات بلا خوف للصف الخامس الابتدائي بالترمين مع مختبر الكسور والأعداد العشرية والحجوم.',
    stage: 'primary_upper',
    stageLabelAr: STAGE_LABELS_AR.primary_upper,
    grade: 'الصف الخامس الابتدائي',
    subject: 'الرياضيات',
    unit: '12 وحدة (الترمان)',
    lesson: 'الأعداد العشرية والكسور والهندسة والحجم',
    contentType: 'digital_book',
    productType: 'free_resource',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'free_open',
    priceEgp: 0,
    specs: ['7 ملفات جاهزة + مختبر حل المشكلات البصري', 'معلم رياضيات AI خطوة بخطوة'],
    image: '/images/math_g5_cover_1796092071983.jpg',
    imageAlt: 'كتاب رياضيات الصف الخامس',
    isOrderable: true,
    linkedAppMode: 'math_g5',
    downloadUrl: '/downloads/math-g5/MIHWAR_Math_Grade5_Masterbook.pdf',
    sourceOrigin: 'native_catalog',
  },
  {
    id: 'prod-g5-science',
    sku: 'MH-G5-SCI',
    titleAr: 'مختبر وكتاب العلوم — الصف الخامس (Science Inquiry Lab)',
    titleEn: 'MIHWAR Science Lab Grade 5',
    subtitleAr: '12 مفهومًا علميًا + تجارب منزلية آمنة + 7 ملفات PDF/PPTX/XLSX + معلم AI',
    descriptionAr: 'تغطية شاملة لمفاهيم العلوم للصف الخامس مع محاكيات تفاعلية وتجارب آمنة.',
    stage: 'primary_upper',
    stageLabelAr: STAGE_LABELS_AR.primary_upper,
    grade: 'الصف الخامس الابتدائي',
    subject: 'العلوم',
    unit: '12 مفهومًا (الترمان)',
    lesson: 'النبات والبيئة والمادة والأغلفة والجاذبية',
    contentType: 'interactive_lab',
    productType: 'free_resource',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'free_open',
    priceEgp: 0,
    specs: ['7 ملفات قابلة للتنزيل الفوري', 'مختبر تجارب آمنة ومعلم علوم AI'],
    image: '/images/science_g5_cover_1796093126658.jpg',
    imageAlt: 'مختبر علوم الصف الخامس',
    isOrderable: true,
    linkedAppMode: 'science_g5',
    downloadUrl: '/downloads/science-g5/MIHWAR_Science_Grade5_Masterbook.pdf',
    sourceOrigin: 'native_catalog',
  },
  {
    id: 'prod-g5-social',
    sku: 'MH-G5-SOC',
    titleAr: 'موسوعة الدراسات الاجتماعية وأطلس مصر — الصف الخامس',
    titleEn: 'MIHWAR Social Studies Explorer Grade 5',
    subtitleAr: '6 وحدات + أطلس مصر التفاعلي + خط زمني تاريخي + 7 ملفات + معلم AI',
    descriptionAr: 'دراسة جغرافيا وتاريخ مصر للصف الخامس بالربط بالخرائط والخطوط الزمنية.',
    stage: 'primary_upper',
    stageLabelAr: STAGE_LABELS_AR.primary_upper,
    grade: 'الصف الخامس الابتدائي',
    subject: 'الدراسات الاجتماعية',
    unit: '6 وحدات (الترمان)',
    lesson: 'جغرافيا مصر وتاريخها وحضارتها',
    contentType: 'digital_book',
    productType: 'free_resource',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'free_open',
    priceEgp: 0,
    specs: ['أطلس خرائط تفاعلي + خط زمني موثق', '7 ملفات PDF/PPTX/XLSX جاهزة'],
    image: '/images/social_g5_cover_1796093127706.jpg',
    imageAlt: 'كتاب دراسات الصف الخامس',
    isOrderable: true,
    linkedAppMode: 'social_g5',
    downloadUrl: '/downloads/social-g5/MIHWAR_SocialStudies_Grade5_Masterbook.pdf',
    sourceOrigin: 'native_catalog',
  },
  {
    id: 'prod-g5-ict',
    sku: 'MH-G5-ICT',
    titleAr: 'معمل تكنولوجيا المعلومات (ICT) — الصف الخامس الابتدائي',
    titleEn: 'MIHWAR ICT Digital Skills Lab Grade 5',
    subtitleAr: '4 محاور + محول Binary 0/1 + محرر HTML + مختبر كشف التصيد + 7 ملفات',
    descriptionAr: 'تطبيق عملي للشبكات والأمان الرقمي والنظام الثنائي وأساسيات الويب للصف الخامس.',
    stage: 'primary_upper',
    stageLabelAr: STAGE_LABELS_AR.primary_upper,
    grade: 'الصف الخامس الابتدائي',
    subject: 'تكنولوجيا المعلومات ICT',
    unit: '4 محاور تطبيقية',
    lesson: 'Binary وHTML والأمان الرقمي',
    contentType: 'interactive_lab',
    productType: 'free_resource',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'free_open',
    priceEgp: 0,
    specs: ['أدوات عملية آمنة داخل المتصفح', '7 ملفات للطباعة والعرض'],
    image: '/images/ict_g5_cover_1796093128476.jpg',
    imageAlt: 'معمل ICT للصف الخامس',
    isOrderable: true,
    linkedAppMode: 'ict_g5',
    downloadUrl: '/downloads/ict-g5/MIHWAR_ICT_Grade5_Masterbook.pdf',
    sourceOrigin: 'native_catalog',
  },
  {
    id: 'prod-g5-printed-bundle',
    sku: 'MH-G5-PRT',
    titleAr: 'باقة الصف الخامس المطبوعة الشاملة (الكتب الستة + كراسات التدريب)',
    titleEn: 'Grade 5 Complete Printed Box Bundle',
    subtitleAr: 'نسخ ورقية مجلدة لجميع مواد الصف الخامس (عربي، إنجليزي، رياضيات، علوم، دراسات، ICT)',
    descriptionAr:
      'طلب طباعة وتجهيز حزمة الصف الخامس الورقية الكاملة للمنزل أو الفصل الدراسي؛ محتواها الرقمي متاح مجانًا بينما تتحدد تكلفة الطباعة والتوصيل عند تأكيد الطلب.',
    stage: 'primary_upper',
    stageLabelAr: STAGE_LABELS_AR.primary_upper,
    grade: 'الصف الخامس الابتدائي',
    subject: 'جميع المواد الست',
    unit: 'حزمة الصف الخامس الكاملة',
    lesson: '50+ ملف وكتاب مطبوع',
    contentType: 'grade_bundle',
    productType: 'inquiry_request',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'priced',
    priceEgp: 389,
    specs: [
      'النسخة الرقمية لكل مادة مفتوحة مجانًا داخل المنصة',
      'باقة النواقص الرسمية: الترم 219 ج.م، والعام 389 ج.م؛ الطباعة والشحن يحددان عند تأكيد الطلب',
    ],
    image: '/images/mihwar_commerce_bundles_1796094808490.jpg',
    imageAlt: 'باقة الصف الخامس المطبوعة',
    isOrderable: true,
    linkedAppMode: 'arabic_g5',
    sourceOrigin: 'native_catalog',
  },

  // ================= THANAWIYA =================
  {
    id: 'prod-thanawiya-open',
    sku: 'MH-THN-FREE',
    titleAr: 'حزمة ملخصات الثانوية العامة (مصر · السعودية والتحصيلي · الإمارات)',
    titleEn: 'Thanawiya & High School Open Revision Hub',
    subtitleAr: 'أوراق القوانين الذهبية وفخاخ الامتحانات والاختبارات السريعة في 10 مواد علمية',
    descriptionAr: 'ملخصات ليلة الامتحان المفتوحة مجانًا لطلاب الثانوية العامة في مصر والسعودية والإمارات.',
    stage: 'secondary_thanawiya',
    stageLabelAr: STAGE_LABELS_AR.secondary_thanawiya,
    grade: 'الثالث الثانوي / الثاني عشر',
    subject: 'الفيزياء والكيمياء والرياضيات والأحياء',
    unit: 'مراجعات ليلة الامتحان',
    lesson: '10 مسارات مواد علمية',
    contentType: 'exam_pack',
    productType: 'free_resource',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'free_open',
    priceEgp: 0,
    specs: ['مجانية بالكامل للطلبة', 'تشمل اختبارات تصحيح فوري وقوائم المراجعة'],
    image: '/images/prod_school_calc_bundle_1795996806603.jpg',
    imageAlt: 'ملخصات الثانوية العامة',
    isOrderable: true,
    linkedAppMode: 'thanawiya',
    sourceOrigin: 'native_catalog',
  },

  // ================= LITERARY & AGRI BOOKS =================
  {
    id: 'prod-books-seven-collection',
    sku: 'MH-BK-ALL7',
    titleAr: 'المكتبة الأدبية والفكرية والزراعية الكاملة (الكتب السبعة + PDF المطبعة)',
    titleEn: 'MIHWAR Seven Volumes Collection',
    subtitleAr: 'خماسية مِحور + كتاب الإهداء + كتاب الزراعة المحمية التي أعرفها (دعم القراءة والتحميل)',
    descriptionAr: 'جميع الكتب السبعة للمؤلف عمرو سليم متاحة للقراءة الكاملة وتحميل PDF مجانًا، مع إمكانية طلب نسخة مطبوعة.',
    stage: 'literary_agri',
    stageLabelAr: STAGE_LABELS_AR.literary_agri,
    grade: 'عام وتخصصي',
    subject: 'الفكر والإدارة والزراعة المحمية',
    unit: '7 مجلدات كاملة',
    lesson: 'قراءة كاملة + ملاحق + بحث داخلي',
    contentType: 'digital_book',
    productType: 'free_resource',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'free_open',
    priceEgp: 0,
    specs: ['7 ملفات PDF جاهزة للطباعة', 'بحث فوري داخل الفصول وملاحظات شخصية'],
    image: '/images/book7_cover_greenhouse_1795991394048.jpg',
    imageAlt: 'الكتب السبعة لمنصة مِحور',
    isOrderable: true,
    linkedAppMode: 'literary',
    downloadUrl: '/books/al-zaraa-allati-arafuha-print.pdf',
    sourceOrigin: 'native_catalog',
  },

  // ================= ENGINEERING LIBRARIES =================
  {
    id: 'prod-eng-lib01',
    sku: 'MH-ENG-LIB01',
    titleAr: 'المكتبة الهندسية 01: المكتب الفني المدعوم بالذكاء الاصطناعي (30 درسًا + PDF)',
    titleEn: 'Engineering Library 01: AI-Powered Technical Office',
    subtitleAr: 'المكتبة المنشورة والمكتملة في MEP والري واللاندسكيب والبنية التحتية مع قوالب العمل',
    descriptionAr:
      'الكتاب الهندسي التطبيقي الأول كامل (30 درسًا) بالمعجم وقوالب التحقق ومؤشرات الجودة ونسخة A4 PDF للطباعة.',
    stage: 'university_engineering',
    stageLabelAr: STAGE_LABELS_AR.university_engineering,
    grade: 'جامعي ومهني',
    subject: 'المكتب الفني وإدارة المشروعات',
    unit: '10 وحدات · 30 درسًا',
    lesson: 'MEP · Irrigation · Landscape',
    contentType: 'engineering_library',
    productType: 'free_resource',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'free_open',
    priceEgp: 0,
    specs: ['مكتملة ومنشورة REV00', 'PDF A4 + HTML تفاعلي + 30 مثالاً عمليًا'],
    image: '/images/prod_eng_laser_scale_1795996807707.jpg',
    imageAlt: 'المكتبة الهندسية الأولى',
    isOrderable: true,
    linkedAppMode: 'engineering',
    downloadUrl: '/books/AS-AI-TO-01-EN-REV00.pdf',
    sourceOrigin: 'native_catalog',
  },
  {
    id: 'prod-eng-lib02-10-roadmap',
    sku: 'MH-ENG-LIB02-10',
    titleAr: 'المكتبات الهندسية (02 إلى 10): BOQ، الرسومات التنفيذية، الاعتمادات، الري',
    titleEn: 'Engineering Libraries 02–10 Series (Under Preparation)',
    subtitleAr: 'سلسلة الحقائب الهندسية المتبقية قيد الإعداد والتحضير وفق خطة مِحور الهندسي',
    descriptionAr:
      'تنبيه شفاف: المكتبات من 02 إلى 10 ما زالت قيد الإعداد ولم تكتمل نصوصها النهائية بعد؛ يمكنك تسجيل طلب اهتمام مسبق دون أي التزام مالي.',
    stage: 'university_engineering',
    stageLabelAr: STAGE_LABELS_AR.university_engineering,
    grade: 'جامعي ومهني',
    subject: 'حصر الكميات والرسومات التنفيذية',
    unit: '9 مكتبات قيد الإعداد',
    lesson: 'Lib-02 إلى Lib-10',
    contentType: 'engineering_library',
    productType: 'inquiry_request',
    publishStatus: 'under_preparation',
    availabilityStatus: 'under_preparation',
    pricingStatus: 'awaiting_pricing',
    priceEgp: null,
    specs: [
      'قيد الإعداد — غير مطروحة للشراء الفوري قبل اكتمال المحتوى والمراجعة',
      'تشمل: BOQ Review، Shop Drawings، Utility Coordination، Landscape & Irrigation Toolkits',
    ],
    image: '/images/prod_eng_laser_scale_1795996807707.jpg',
    imageAlt: 'المكتبات الهندسية قيد الإعداد',
    isOrderable: false,
    linkedAppMode: 'engineering',
    incompleteNote: 'المكتبات 02–10 مصنفة بصدق كـ «قيد الإعداد» (planned) ولن تُعرض كمنتجات مكتملة حتى تنتهي.',
    sourceOrigin: 'native_catalog',
  },

  // ================= ACADEMY COURSES & B2B =================
  {
    id: 'prod-academy-60-courses',
    sku: 'MH-ACD-60',
    titleAr: 'المنظومة التدريبية المهنية الكاملة — 60 كورسًا في 10 مسارات (240 درسًا)',
    titleEn: 'MIHWAR Professional Academy — 60 Courses Pass',
    subtitleAr: 'مناهج ومشاريع تخرج ومعايير تقييم لـ 60 كورسًا في المكتب الفني والري والزراعة والإدارة',
    descriptionAr:
      'دخول شامل للـ 60 كورسًا التخصصيًا؛ كل كورس يتكون من وحدتين و4 دروس مهنية ومشروع تطبيقي وتقييم (تنبيه: المحتوى نصي ومنهجي تفاعلي وليس فيديوهات مسجلة).',
    stage: 'professional_academy',
    stageLabelAr: STAGE_LABELS_AR.professional_academy,
    grade: 'جامعي ومهني',
    subject: 'التأهيل الهندسي والزراعي والإداري',
    unit: '10 مسارات · 60 كورسًا',
    lesson: '240 درسًا مهنيًا + 60 مشروعًا تطبيقيًا',
    contentType: 'course',
    productType: 'course_access',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'priced',
    priceEgp: 2200,
    originalPriceEgp: 3600,
    specs: [
      'المستويات التأسيسية مفتوحة للمعاينة المباشرة داخل المنصة',
      'تشمل خطة الـ 60 كورسًا كاملة',
    ],
    image: '/images/mihwar_commerce_bundles_1796094808490.jpg',
    imageAlt: 'المنظومة التدريبية الكاملة',
    isOrderable: true,
    linkedAppMode: 'academy',
    sourceOrigin: 'native_catalog',
  },
  {
    id: 'prod-academy-b2b-request',
    sku: 'MH-ACD-B2B',
    titleAr: 'برنامج تأهيل فرق الشركات والمكاتب الهندسية (B2B — حسب نطاق الفريق)',
    titleEn: 'Enterprise B2B Engineering Cohort Program',
    subtitleAr: 'تصميم برنامج 8 أسابيع لفرق من 5 إلى 15 مهندسًا مع مخرجات ومؤشرات KPIs',
    descriptionAr:
      'طلب عرض سعر وجدولة لبرنامج تدريبي مؤسسي مخصص للشركات والمكاتب الهندسية والزراعية.',
    stage: 'professional_academy',
    stageLabelAr: STAGE_LABELS_AR.professional_academy,
    grade: 'الشركات والمؤسسات',
    subject: 'التدريب المؤسسي B2B',
    unit: '4 برامج مؤسسية',
    lesson: 'دورة تأهيل 8 أسابيع',
    contentType: 'full_program',
    productType: 'inquiry_request',
    publishStatus: 'published',
    availabilityStatus: 'available',
    pricingStatus: 'awaiting_pricing',
    priceEgp: null,
    specs: ['عرض مخصص حسب عدد المشاركين ومجال الشركة', 'إرسال طلب تسعير مباشر من المنصة'],
    image: '/images/mihwar_commerce_bundles_1796094808490.jpg',
    imageAlt: 'برامج الشركات B2B',
    isOrderable: true,
    linkedAppMode: 'academy',
    sourceOrigin: 'native_catalog',
  },

  // ================= SYNCED MARKETPLACE (currently empty: marketplace is "coming soon") =================
  ...MARKETPLACE_SYNC_ITEMS,
];

export function mergeCatalogWithOverrides(
  overrides: Record<string, CatalogOverrideRecord>,
  customItems: UnifiedCatalogItem[]
): UnifiedCatalogItem[] {
  const mergedBase = BASE_UNIFIED_CATALOG.map((item) => {
    const ov = overrides[item.id];
    if (!ov) return item;
    return {
      ...item,
      ...ov,
    };
  });
  const mergedCustom = customItems.map((item) => {
    const ov = overrides[item.id];
    return ov ? { ...item, ...ov } : item;
  });
  return [...mergedBase, ...mergedCustom];
}

export interface CatalogAuditSummary {
  totalCatalogItems: number;
  publishedCount: number;
  availableCount: number;
  underPreparationCount: number;
  freeOpenCount: number;
  pricedCount: number;
  awaitingPricingCount: number;
  incompleteCoursesOrLibrariesCount: number;
}

export function computeCatalogAudit(items: UnifiedCatalogItem[]): CatalogAuditSummary {
  return {
    totalCatalogItems: items.length,
    publishedCount: items.filter((i) => i.publishStatus === 'published').length,
    availableCount: items.filter((i) => i.availabilityStatus === 'available').length,
    underPreparationCount: items.filter(
      (i) => i.publishStatus === 'under_preparation' || i.availabilityStatus === 'under_preparation'
    ).length,
    freeOpenCount: items.filter((i) => i.pricingStatus === 'free_open').length,
    pricedCount: items.filter((i) => i.pricingStatus === 'priced').length,
    awaitingPricingCount: items.filter((i) => i.pricingStatus === 'awaiting_pricing').length,
    incompleteCoursesOrLibrariesCount: items.filter((i) => Boolean(i.incompleteNote)).length,
  };
}
