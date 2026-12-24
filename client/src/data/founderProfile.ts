import { VERIFIED_PERSONAL_LINKEDIN, VERIFIED_SOCIAL_LINKS } from "@shared/siteSeo";

export type BilingualText = { ar: string; en: string };

export type FounderWork = {
  title: string;
  english: string;
  subtitle: string;
  subtitleEn: string;
  description: string;
  descriptionEn: string;
  cover: string;
  bookId?: string;
  publicHref: string;
};

export type SeriesPublicationPart = { title: string; english: string; slug: string };

export type IndependentPublication = {
  title: string;
  english: string;
  subtitle: string;
  subtitleEn: string;
  description: string;
  descriptionEn: string;
  cover: string;
  href?: string;
};

export type PublicationFilter = "all" | "intellectual" | "quranic" | "independent";
export type PortfolioSector =
  | "all"
  | "infrastructure"
  | "dubai-south"
  | "urban"
  | "greenhouse"
  | "resort";

export type PortfolioProject = {
  number: string;
  sector: Exclude<PortfolioSector, "all">;
  title: BilingualText;
  location: BilingualText;
  stage: BilingualText;
  summary: BilingualText;
  metric?: string;
};

export type TenderPackage = {
  name: BilingualText;
  reference: string;
  status: BilingualText;
  scope: BilingualText;
  value?: string;
};

export type VerifiedCertificate = {
  issuer: string;
  title: BilingualText;
  date: string;
  detail: BilingualText;
  verifyUrl?: string;
};

export const FOUNDER_IDENTITY = {
  fullNameEn: "Amr Abdelshafy Selim",
  fullNameAr: "عمرو عبدالشافي سليم",
  shortNameEn: "Eng. Amr Selim",
  shortNameAr: "م. عمرو سليم",
  titleEn: "Senior Engineering Professional | Technical Director | Engineering & Project Management Consultant",
  titleAr: "مهندس أول | مدير فني | مستشار هندسة وإدارة مشروعات",
  baseEn: "New Alamein, Egypt · Abu Dhabi, UAE",
  baseAr: "العلمين الجديدة، مصر · أبوظبي، الإمارات",
  portraitSrc: "/images/eng_amr_selim.jpg",
  portraitAltAr: "المهندس عمرو عبدالشافي سليم — مؤسس مِحور",
  portraitAltEn: "Amr Abdelshafy Selim — Founder of Mihwar",
  email: "info@mihwar-edu.com",
  whatsappHref:
    "https://wa.me/201035075006?text=%D9%85%D8%B1%D8%AD%D8%A8%D9%8B%D8%A7%20%D9%85.%20%D8%B9%D9%85%D8%B1%D9%88%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%A7%D9%84%D8%AA%D9%88%D8%A7%D8%B5%D9%84%20%D8%A8%D8%AE%D8%B5%D9%88%D8%B5%20%D9%85%D9%86%D8%B5%D8%A9%20%D9%85%D9%90%D8%AD%D9%88%D8%B1",
  personalLinkedInHref: VERIFIED_PERSONAL_LINKEDIN,
  linkedInHref: VERIFIED_SOCIAL_LINKS[2],
  facebookHref: VERIFIED_SOCIAL_LINKS[0],
  instagramHref: VERIFIED_SOCIAL_LINKS[1],
} as const;

export const UNIFIED_BIOS = {
  short: {
    ar: "عمرو عبدالشافي سليم (Amr Abdelshafy Selim) مهندس ومدير فني ومستشار هندسة وإدارة مشروعات بخبرة تتجاوز 11 عامًا في الإمارات ومصر، و18 مشروعًا وبرنامجًا موثقًا في البنية التحتية، اللاندسكيب، إدارة الأصول، الري الذكي، البيوت المحمية، والمكتب الفني. حاصل على شهادات مهنية دولية من Google وUniversity of Florida، ومؤسس منصة مِحور ومؤلفاتها.",
    en: "Amr Abdelshafy Selim is a Senior Engineering Professional, Technical Director, and Engineering & Project Management Consultant with 11+ years across the UAE and Egypt and 18 featured projects and programmes spanning infrastructure, landscape, asset management, smart irrigation, greenhouse EPC, and technical office delivery. He holds verified international certificates from Google and the University of Florida and is the founder and author behind Mihwar.",
  },
  full: {
    ar: "يمتلك المهندس عمرو عبدالشافي سليم خبرة مهنية تتجاوز 11 عامًا في أسواق الإمارات ومصر، بين العلمين الجديدة وأبوظبي ودبي والعين. يغطي نطاق عمله الإدارة الفنية، والمكتب الفني، وتنسيق شبكات المرافق الخمس، واللاندسكيب والتطوير العمراني، وإدارة الأصول، ومشروعات البيوت المحمية (EPC)، والري الذكي، والمشتريات الهندسية، وإدارة العقود (FIDIC) وعقود التشغيل والصيانة. يقدّم حاليًا استشارات فنية عن بُعد في مجالات اللاندسكيب والري وإدارة الأصول لمشروعات دبي الجنوب، إلى جانب مراجعات فنية واستشارات هندسية مستقلة لمشروعات تطوير عمراني ومرافق في مصر، ويؤسس مشروع مِحور كمنظومة معرفية وتأليفية مستقلة تربط العلم بالتطبيق وصناعة القرار.",
    en: "With 11+ years of experience across New Alamein, Abu Dhabi, Dubai, and Al Ain, Amr Abdelshafy Selim operates across technical direction, technical office management, five-network utility coordination, landscape and urban development, asset management, greenhouse EPC projects, smart irrigation, engineering procurement, FIDIC contract administration, and O&M contracts. He currently provides remote landscape, irrigation, and asset-management advisory for Dubai South projects alongside independent technical review for urban development and utility projects in Egypt, and builds Mihwar as an independent knowledge and publishing initiative grounded in real-world delivery.",
  },
} as const;

export const CAREER_ARC = [
  { stage: "2014+", title: { ar: "الزراعة المحمية والهيدروبونيك", en: "Protected Agriculture & Hydroponics" }, text: { ar: "الإمارات · أنظمة الصوب والتحكم المناخي والتسميد.", en: "UAE. Greenhouse systems, climate control, fertigation." } },
  { stage: { ar: "المزارع", en: "Farms" }, title: { ar: "إدارة المزارع والتشغيل", en: "Farm Management" }, text: { ar: "الإمارات ومصر · تخطيط الإنتاج ومعايير التنفيذ الميداني.", en: "UAE & Egypt. Production planning and field execution standards." } },
  { stage: { ar: "أبوظبي", en: "Abu Dhabi" }, title: { ar: "تطوير اللاندسكيب والطرق", en: "Al Falah – Al Reef Road Landscape" }, text: { ar: "تسليم حزم اللاندسكيب وتحسين التربة وإدارة المقاولين.", en: "Landscape package delivery and soil improvement trials." } },
  { stage: { ar: "دبي · 2025", en: "Dubai · 2025" }, title: { ar: "إدارة أصول دبي الجنوب", en: "Dubai South Asset Management" }, text: { ar: "حالة الأصول وإعادة تأهيل شبكات الري والسجلات الفنية.", en: "Asset condition, irrigation recovery, and technical records." } },
  { stage: { ar: "الآن", en: "Now" }, title: { ar: "المكتب الفني بغرب العلمين", en: "West Alamein Technical Office" }, text: { ar: "العلمين الجديدة · المرافق الرطبة، رصد التعارضات، والرسومات التنفيذية.", en: "New Alamein. Wet utilities, clash detection, shop drawings, submittals." } },
] as const;

export const ENGINEERING_TOOLS = ["AutoCAD", "ZWCAD", "GIS", "Excel", "Primavera P6"] as const;

export const DISCIPLINE_PHASES = [
  {
    code: "01",
    title: { ar: "التخطيط والاستراتيجية والمكتب الفني", en: "Strategy, Planning & Technical Office" },
    summary: {
      ar: "بناء الأساس الهندسي والتعاقدي قبل التنفيذ، وربط التصميم بالمتطلبات الفعلية والميزانية.",
      en: "Establishing technical, planning, and contractual clarity before site execution begins.",
    },
    items: [
      { ar: "إدارة المكتب الفني", en: "Technical Office Management" },
      { ar: "الإدارة الفنية والهندسية", en: "Technical Direction & Engineering Management" },
      { ar: "تخطيط المشروعات والتنسيق والتنفيذ", en: "Project Planning, Coordination & Execution" },
      { ar: "تطوير الأعمال والاستراتيجية الفنية", en: "Business Development & Technical Strategy" },
    ],
  },
  {
    code: "02",
    title: { ar: "هندسة المواقع والأنظمة المتخصصة", en: "Field Engineering & Specialized Systems" },
    summary: {
      ar: "تكامل أعمال البنية التحتية والمرافق واللاندسكيب والأنظمة الزراعية الذكية في بيئات تشغيل حقيقية.",
      en: "Integrating civil utilities, urban landscape, agriculture, and smart irrigation into buildable systems.",
    },
    items: [
      { ar: "هندسة البنية التحتية والمرافق", en: "Infrastructure & Utilities Engineering" },
      { ar: "هندسة اللاندسكيب والتطوير العمراني", en: "Landscape Engineering & Urban Development" },
      { ar: "الهندسة الزراعية", en: "Agricultural Engineering" },
      { ar: "مشروعات الصوب الزراعية (EPC)", en: "Greenhouse EPC Projects" },
      { ar: "أنظمة الري الذكي", en: "Smart Irrigation Systems" },
    ],
  },
  {
    code: "03",
    title: { ar: "الإدارة التجارية والعقود ودورة التشغيل", en: "Commercial, Contracts & Lifecycle O&M" },
    summary: {
      ar: "حماية القيمة المالية والفنية للمشروع عبر المشتريات الهندسية، وإدارة العقود، واستدامة التشغيل والصيانة.",
      en: "Safeguarding project value across engineering procurement, contract compliance, and long-term operations.",
    },
    items: [
      { ar: "المشتريات الهندسية والإدارة التجارية", en: "Engineering Procurement & Commercial Management" },
      { ar: "إدارة العقود وFIDIC", en: "Contract Administration & FIDIC" },
      { ar: "عقود التشغيل والصيانة (O&M)", en: "Operations & Maintenance Contracts" },
    ],
  },
] as const;

export const CURRENT_MANDATES = [
  {
    region: { ar: "الإمارات العربية المتحدة · عن بُعد", en: "United Arab Emirates · Remote Advisory" },
    role: {
      ar: "استشارات لاندسكيب وري عن بُعد (إدارة أصول · جداول صيانة · أوامر عمل)",
      en: "Remote Landscape & Irrigation Advisory (Asset Mgmt · Maintenance Schedules · Work Orders)",
    },
    entity: {
      ar: "مؤسسة دبي الجنوب (Dubai South)",
      en: "Dubai South",
    },
    description: {
      ar: "تقديم استشارات فنية عن بُعد لمشروعات اللاندسكيب والري، وتشمل مراجعة جداول الصيانة، ومتابعة أوامر العمل (Work Orders)، وتقييم حالة الأصول وجودة أنظمة الري الآلي (Rain Bird وHunter) — امتدادًا لدوره الهندسي مع المشروع بدءًا من يوليو 2025.",
      en: "Providing remote technical advisory for Dubai South landscape and irrigation projects, covering maintenance schedules, work-order reviews, asset-condition follow-up, and Rain Bird / Hunter irrigation systems—continuing from his July 2025 project involvement.",
    },
    examples: {
      ar: ["Business Avenue", "Dubai South HQ", "VIP Terminal", "Global Connect & Airport Landscape"],
      en: ["Business Avenue", "Dubai South HQ", "VIP Terminal", "Global Connect & Airport Landscape"],
    },
  },
  {
    region: { ar: "جمهورية مصر العربية · تكليف مستقل", en: "Egypt · Independent Advisory" },
    role: {
      ar: "مراجعة فنية واستشارات هندسية مستقلة (غير تعيين رسمي)",
      en: "Independent Technical Review & Engineering Advisory",
    },
    entity: {
      ar: "مشروعات التطوير العمراني والمرافق — مصر",
      en: "Urban Development & Utilities Projects — Egypt",
    },
    description: {
      ar: "تقديم مراجعات فنية ودعم هندسي مستقل (حسب التكليف) لفرق عمل ومشروعات مرتبطة بأعمال الهيئة الهندسية وهيئة المجتمعات العمرانية الجديدة، في نطاق المكتب الفني وتنسيق شبكات المرافق الخمس والرسومات التنفيذية — دون أن يمثل ذلك تعيينًا وظيفيًا رسميًا لدى تلك الجهات.",
      en: "Providing independent, assignment-based technical reviews for teams working on projects connected to the Engineering Authority and NUCA across technical-office deliverables, five-network utility coordination, and shop drawings—not formal employment by those authorities.",
    },
    examples: {
      ar: ["مدينة العلمين الجديدة", "مزارين 2 والحي اللاتيني", "غرب العلمين قطعة 1 (5 شبكات مرافق)", "LAGOON 180 أسوان"],
      en: ["New Alamein City", "Mazarine 2 & Latin District", "Alamein West Plot 1 (5 Utility Networks)", "LAGOON 180, Aswan"],
    },
  },
] as const;

export const PORTFOLIO_SECTORS: Array<{ id: PortfolioSector; ar: string; en: string; count: number }> = [
  { id: "all", ar: "كل المشروعات", en: "All Projects", count: 18 },
  { id: "infrastructure", ar: "البنية التحتية والمواقع", en: "Military & Infrastructure", count: 6 },
  { id: "dubai-south", ar: "دبي الجنوب", en: "Dubai South", count: 2 },
  { id: "urban", ar: "التطوير العمراني والمكتب الفني", en: "Urban & Technical Office", count: 4 },
  { id: "greenhouse", ar: "الصوب والزراعة", en: "Greenhouse & Agriculture", count: 5 },
  { id: "resort", ar: "التصميم والمنتجعات", en: "Landscape & Resort", count: 1 },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    number: "01",
    sector: "infrastructure",
    title: { ar: "تشغيل وصيانة مواقع ومنشآت عامة", en: "Multi-Site Operations & Maintenance" },
    location: { ar: "الإمارات", en: "United Arab Emirates" },
    stage: { ar: "تشغيل وصيانة", en: "Operations & Maintenance" },
    summary: { ar: "إدارة تشغيل وصيانة المسطحات الخضراء والأعمال الخارجية وتنسيق فرق العمل عبر محفظتين مؤسسيتين.", en: "Landscape and external-area O&M coordination, workforce organization, and multi-site maintenance programmes across two portfolios." },
    metric: "32 sites · ~380 staff",
  },
  {
    number: "02",
    sector: "infrastructure",
    title: { ar: "تطوير ملاعب رياضية", en: "Sports Fields Development" },
    location: { ar: "الإمارات", en: "United Arab Emirates" },
    stage: { ar: "تنفيذ ولاندسكيب", en: "Landscape & Infrastructure" },
    summary: { ar: "تطوير اللاندسكيب والبنية التحتية وشبكات الري للمنشآت الرياضية والأعمال الخارجية.", en: "Landscape development, external-works coordination, and sports-field irrigation systems." },
    metric: "12 sports fields",
  },
  {
    number: "03",
    sector: "infrastructure",
    title: { ar: "محفظة تشغيل وصيانة لاندسكيب العين", en: "Al Ain Landscape O&M Portfolio" },
    location: { ar: "العين، الإمارات · 2024–2025", en: "Al Ain, UAE · 2024–2025" },
    stage: { ar: "تشغيل وصيانة", en: "Operations & Maintenance" },
    summary: { ar: "برامج تشغيل وصيانة المسطحات الخضراء في زاخر ونعمة والمبزرة ومواقع جبل حفيت السياحية.", en: "Landscape O&M programmes across Zakher, Na’mah, Al Mubazzarah, and Jebel Hafeet tourism sites." },
    metric: "4 site groups",
  },
  {
    number: "04",
    sector: "infrastructure",
    title: { ar: "مشروعات المدارس — السعديات وياس", en: "Saadiyat & Yas Island School Projects" },
    location: { ar: "أبوظبي، الإمارات", en: "Abu Dhabi, UAE" },
    stage: { ar: "بيئات تعليمية", en: "Education Environments" },
    summary: { ar: "تطوير لاندسكيب المدارس والبنية التحتية الخارجية وشبكات الري وتنسيق الأعمال.", en: "School landscape development, external infrastructure, irrigation networks, and coordinated outdoor works." },
    metric: "2 islands",
  },
  {
    number: "05",
    sector: "infrastructure",
    title: { ar: "مطار زايد الدولي — المسارات السيادية", en: "Zayed International Airport: Sovereign Routes" },
    location: { ar: "أبوظبي، الإمارات · مايو–يوليو 2025", en: "Abu Dhabi, UAE · May–July 2025" },
    stage: { ar: "أعمال خارجية", en: "Airport External Works" },
    summary: { ar: "أعمال لاندسكيب وخارجية بمعايير جودة عالية وتنسيق الأعمال على امتداد المسارات السيادية.", en: "High-standard landscape and coordinated external works along sovereign airport routes." },
    metric: "May–July 2025",
  },
  {
    number: "06",
    sector: "infrastructure",
    title: { ar: "حماية البنية التحتية وأنفاق المرافق الصحراوية", en: "Desert Infrastructure & Utility Tunnel Protection" },
    location: { ar: "المناطق الصحراوية، الإمارات", en: "Desert Regions, UAE" },
    stage: { ar: "دراسة مفهوم", en: "Concept Study" },
    summary: { ar: "دراسة مبدئية لحماية المرافق الأرضية والبنية التحتية من حركة الكثبان الرملية.", en: "Concept-stage study addressing sand-dune migration and underground utility corridor protection." },
    metric: "Concept stage",
  },
  {
    number: "07",
    sector: "dubai-south",
    title: { ar: "دبي الجنوب: إدارة أصول اللاندسكيب", en: "Dubai South: Landscape & Asset Management" },
    location: { ar: "دبي الجنوب، الإمارات", en: "Dubai South, Dubai, UAE" },
    stage: { ar: "إدارة أصول", en: "Asset Management" },
    summary: { ar: "تقييم الحالة وفحوصات الجودة والزراعة الداخلية والخارجية وتنسيق المقاولين وفق المخطط الرئيسي.", en: "Condition assessment, quality inspections, indoor/outdoor planting, and contractor coordination across 6 asset environments." },
    metric: "6 environments",
  },
  {
    number: "08",
    sector: "dubai-south",
    title: { ar: "دبي الجنوب: تأهيل شبكات الري والتحكم الآلي", en: "Dubai South: Irrigation Rehabilitation & Recovery" },
    location: { ar: "دبي الجنوب، الإمارات", en: "Dubai South, Dubai, UAE" },
    stage: { ar: "تأهيل شبكات ري", en: "Irrigation Rehabilitation" },
    summary: { ar: "تقييم هيدروليكي وإصلاح التسريبات وتشخيص المحابس وإعادة تشغيل جدولة أنظمة Rain Bird وHunter.", en: "Hydraulic assessment, solenoid/gate-valve diagnosis, leak repair, flushing, and automated operation recovery on Rain Bird & Hunter." },
    metric: "2 platforms",
  },
  {
    number: "09",
    sector: "urban",
    title: { ar: "العلمين الجديدة: مزارين 2 والحي اللاتيني", en: "New Alamein: Mazarine 2 & Latin District" },
    location: { ar: "مدينة العلمين الجديدة، مصر", en: "New Alamein City, Egypt" },
    stage: { ar: "مكتب فني", en: "Technical Office" },
    summary: { ar: "دعم المكتب الفني لأعمال اللاندسكيب والبنية التحتية، الرسومات التنفيذية، واعتمادات المواد.", en: "Technical-office support for landscape & infrastructure, shop drawings, material submittals, and design-to-site coordination." },
  },
  {
    number: "10",
    sector: "urban",
    title: { ar: "غرب العلمين قطعة 1: تنسيق شبكات المرافق الخمس", en: "Alamein West, Plot 1: Five Utility Networks" },
    location: { ar: "غرب العلمين، مصر", en: "Alamein West, Egypt" },
    stage: { ar: "تنسيق مكتب فني", en: "Clash Coordination" },
    summary: { ar: "دمج شبكات الصرف الصحي والأمطار والمياه والري والحريق في سجل تنسيق واحد من 7 لوحات A1 بحساب تعارضات فعلي.", en: "Overlaid sewer, stormwater, potable water, irrigation, and firefighting in 7 A1 coordination sheets using computed crossings." },
    metric: "0.30m V · 0.50m H",
  },
  {
    number: "11",
    sector: "urban",
    title: { ar: "مسلخ مدينة زايد — قطعة P1220", en: "Madinat Zayed Slaughterhouse, Plot P1220" },
    location: { ar: "مدينة زايد، أبوظبي، الإمارات", en: "Madinat Zayed, Abu Dhabi, UAE" },
    stage: { ar: "عرض فني · Rev 01", en: "Technical Proposal · Rev 01" },
    summary: { ar: "نطاق الزراعة التجميلية والري لمناقصة DRM/001/25 (دائرة البلديات والنقل)، 5 لوحات و6 محابس وفترة ضمان 12 شهرًا.", en: "Softscape & irrigation package for Tender DRM/001/25 (DMT), keeping existing 80mm mainline with 6 electric valves and 12-mo DLP." },
    metric: "5 drawings · 6 valves",
  },
  {
    number: "12",
    sector: "urban",
    title: { ar: "تطوير نادي العين الرياضي", en: "Al Ain Sports Club Development" },
    location: { ar: "العين، الإمارات", en: "Al Ain, UAE" },
    stage: { ar: "تطوير رياضي", en: "Sports Development" },
    summary: { ar: "أعمال اللاندسكيب وتنسيق البنية التحتية وشبكات ري النجيل والمساحات العامة واعتمادات المواد.", en: "Landscape development, infrastructure coordination, turf irrigation, public areas, and material submittals." },
  },
  {
    number: "13",
    sector: "greenhouse",
    title: { ar: "مزارع الشيخ سلطان بن زايد — البيوت المحمية", en: "Sheikh Sultan bin Zayed Farms: Greenhouses" },
    location: { ar: "الإمارات · 2021", en: "United Arab Emirates · 2021" },
    stage: { ar: "زراعة محمية", en: "Protected Agriculture" },
    summary: { ar: "تطوير مجمع بيوت محمية وبيئات إنتاج زراعي محمية على مساحة تقارب 10,000 متر مربع.", en: "Development of 40 greenhouses and protected-agriculture production environments (~10,000 m²)." },
    metric: "40 houses · ~10,000 m²",
  },
  {
    number: "14",
    sector: "greenhouse",
    title: { ar: "مزيد — مجمع بيوت محمية 2 هكتار (FRM 194)", en: "Mazyad: Two-Hectare Greenhouse (FRM 194)" },
    location: { ar: "مزيد، العين، الإمارات", en: "Mazyad, Al Ain, UAE" },
    stage: { ar: "حزمة تصميم وتنفيذ", en: "Design & Build Package" },
    summary: { ar: "هيكل مجلفن (13 باية × 9.6 م)، تبريد تبخيري وشاشات حرارية، هيدروبونيك، غرفة مضخات وخزانات.", en: "Galvanised steel structure (13 bays × 9.6m), evaporative cooling, motorised screens, hydroponic gutters, pump room & tanks." },
    metric: "~2 ha · 13 bays",
  },
  {
    number: "15",
    sector: "greenhouse",
    title: { ar: "المزارع الاستثمارية الزراعية الخاصة", en: "Private Agricultural Investment Farms" },
    location: { ar: "الإمارات · 2016–2025", en: "United Arab Emirates · 2016–2025" },
    stage: { ar: "تطوير مزارع", en: "Farm Development" },
    summary: { ar: "تخطيط وإشراف وتشغيل وتصميم شبكات ري وبرامج تسميد وتحسين تربة لإنتاج الفراولة والتين والتوت والخضروات.", en: "Planning, supervision, irrigation design, and soil/crop programmes for strawberry, fig, blueberry, and vegetable production." },
    metric: "12+ farms",
  },
  {
    number: "16",
    sector: "greenhouse",
    title: { ar: "إعادة تدوير المخلفات الزراعية وخط إنتاج البيتموس", en: "Agricultural Waste Recycling & Peat Moss Line" },
    location: { ar: "أبوظبي، الإمارات", en: "Abu Dhabi, UAE" },
    stage: { ar: "زراعة مستدامة", en: "Sustainable Agriculture" },
    summary: { ar: "مفهوم خط إنتاج لتحويل المخلفات العضوية إلى بيئات نمو وبدائل بيتموس ومحسنات تربة.", en: "Organic agricultural-waste recycling concept producing growing media and soil-improvement products." },
  },
  {
    number: "17",
    sector: "greenhouse",
    title: { ar: "الاستزراع السمكي والزراعة المائية المتكاملة", en: "Integrated Aquaculture & Hydroponics" },
    location: { ar: "الإمارات", en: "United Arab Emirates" },
    stage: { ar: "تجارب وملاحظات", en: "Field Observations" },
    summary: { ar: "تجارب وملاحظات ميدانية شخصية في تكامل إنتاج الأسماك والنبات وبيئات النمو (لا تُعرض كنتائج معتمدة).", en: "Personal experiments and field observations in aquaponics and growing media (explicitly framed as observations, not certified claims)." },
  },
  {
    number: "18",
    sector: "resort",
    title: { ar: "LAGOON 180 — تطوير لاندسكيب منتجع بأسوان", en: "LAGOON 180: Aswan Lagoon Landscape" },
    location: { ar: "أسوان، مصر · REV03 · 2026", en: "Aswan, Egypt · REV03 · 2026" },
    stage: { ar: "تطوير تصميم · المرحلة 1", en: "Phase 1 Design Development" },
    summary: { ar: "بحيرات وممشى وجسور ببرجولات ومظلات ومنطقة ألعاب منخفضة مع تدقيق كل رقم ومصدره من ملف DXF.", en: "Design envelope of 1,070 m² (net planting, water, walkway, play zone, plaza) with 67 shrubs & climbers; every figure source-tagged." },
    metric: "1,070 m² · 67 plants",
  },
];

export const TENDER_PACKAGES: TenderPackage[] = [
  {
    name: { ar: "Alwathba Green Scape", en: "Alwathba Green Scape" },
    reference: "AWGS/02/2026",
    status: { ar: "مراجعة عرض سعر وملحق", en: "Revised Quotation & Supplement" },
    scope: { ar: "صوبة هيدروبونيك 1 هكتار (مراوح سحب، تحويل القسم 5 لنظام Ebb & Flow، خصم نسبي، وعرض نظام شاشات تظليل 9,984 م² بـ 65 درهم/م²).", en: "1-hectare hydroponic greenhouse (exhaust fans, Ebb & Flow redesign, PDF rebuild) plus Shade Screen System (AED 65/sqm across 9,984 sqm)." },
  },
  {
    name: { ar: "محميات الوثبة الطبيعية", en: "Al Wathba Natural Reserves" },
    reference: "WNR.01.26 · WNR.02.26",
    status: { ar: "عرض فني وتجاري · 2026", en: "Multi-Section Proposal · 2026" },
    scope: { ar: "مجمع صوب 1 هكتار (كتلتان 40×125 م)، محطة ضخ، ونظام خزان مياه 50,000 جالون برسومات CAD منظّفة.", en: "1-ha greenhouse complex (two 40×125m opposed-fan blocks), pump station, and 50,000 US gal water storage tank system." },
    value: "~AED 1.46M",
  },
  {
    name: { ar: "الدائرة الخاصة — مجمع صوب متعددة البايات", en: "Private Department of HH the President, UAE" },
    reference: "Multispan EPC",
    status: { ar: "عرض متكامل · BOQ وجانت", en: "Full Proposal · BOQ & Gantt" },
    scope: { ar: "كتلتا صوب متعددة البايات (125×40 م لكل كتلة) مع مخططات فنية وجدول كميات وجدول زمني وتحليل تكلفة.", en: "Two 125×40m multispan greenhouse blocks delivered with programmatic schematics, BOQ, Gantt chart, and cost breakdown." },
    value: "AED 1.25M",
  },
  {
    name: { ar: "مزارع الباهية", en: "Al Bahyah Farms" },
    reference: "FRM 469",
    status: { ar: "عقد تسليم مفتاح وBOQ", en: "Turnkey Contract & BOQ" },
    scope: { ar: "حسابات تبريد Fan & Pad الهندسية وعرض 12 شريحة؛ نحو 10,000 م² هيدروبونيك، 26,000 منقّط، 78 مروحة سحب، وأتمتة.", en: "Fan & Pad cooling calculations, 12-slide PPTX, ~10,000 m² hydroponic scope, 26,000 drip emitters, 78 exhaust fans, and automation." },
  },
  {
    name: { ar: "مسلخ مدينة زايد (دائرة البلديات والنقل)", en: "Madinat Zayed Slaughterhouse (DMT)" },
    reference: "DRM/001/25",
    status: { ar: "التقديم النهائي · 14 شريحة", en: "Final Submission · 14 Slides" },
    scope: { ar: "نطاق اللاندسكيب والري مع المخطط العام وقائمة النباتات ومخطط الري ثلاثي الأبعاد والمنظورات.", en: "14-slide Final Submission PPTX combining landscape/irrigation concept plans, plant legends, 3D schematics, and perspective renders." },
  },
  {
    name: { ar: "محطة أبحاث حكومية — العين", en: "Government Research Station (Al Ain)" },
    reference: "EPC Tender",
    status: { ar: "مناقصة · يونيو 2026", en: "Tender · June 2026" },
    scope: { ar: "12 بيتًا محميًا مفردًا بطراز القوس القوطي (Gothic-arch) وفق مواصفات الأمن الحيوي.", en: "Twelve single-span Gothic-arch greenhouses, EPC scope, biosecurity specifications." },
  },
  {
    name: { ar: "مزيد — مزرعة 194", en: "Mazyad, Farm 194 (Al Ain)" },
    reference: "SOW Rev 005",
    status: { ar: "نطاق عمل فني · أغسطس 2026", en: "Technical SOW · Aug 2026" },
    scope: { ar: "تطوير بيت محمي 2 هكتار: الهيكل، التبريد التبخيري، الشاشات الحرارية، ونظام الهيدروبونيك.", en: "Two-hectare greenhouse: structure, evaporative cooling, thermal screens, and hydroponics." },
  },
  {
    name: { ar: "كتالوج شركة TOLEENA", en: "TOLEENA Company Catalog" },
    reference: "9-Slide PPTX",
    status: { ar: "ملف تعريفي للشركة", en: "Corporate Catalog" },
    scope: { ar: "إعداد كتالوج عرض احترافي من 9 شرائح يضم صور مشروعات فعلية مستخرجة وموزعة حسب التخصص.", en: "9-slide PPTX corporate catalog integrating real extracted project photography arranged thematically." },
  },
];

export const VERIFIED_CERTIFICATES: VerifiedCertificate[] = [
  {
    issuer: "Google · Coursera",
    title: { ar: "Google Project Management Professional Certificate", en: "Google Project Management Professional Certificate" },
    date: "Aug 2026",
    detail: { ar: "شهادة احترافية كاملة (7 كورسات: التأسيس، الإطلاق، التخطيط، التنفيذ، Agile، مشروع Capstone، والذكاء الاصطناعي).", en: "7-course Professional Certificate covering initiation, planning, execution, Agile, Capstone, and AI workflows." },
    verifyUrl: "https://coursera.org/verify/professional-cert/0I0V3AHOPET1",
  },
  {
    issuer: "University of Florida (UF/IFAS) · Coursera",
    title: { ar: "Agroforestry Specialization", en: "Agroforestry Specialization" },
    date: "Aug 2026",
    detail: { ar: "تخصص أكاديمي متكامل (5 كورسات في أنظمة الغابات الزراعية والتربة والكربون والاستدامة).", en: "5-course specialization covering agroforestry principles, global systems, soil management, climate, and sustainability." },
    verifyUrl: "https://coursera.org/verify/specialization/ORIHOF5CXIV0",
  },
  {
    issuer: "University of Florida · Coursera",
    title: { ar: "Sustainable Agricultural Land Management", en: "Sustainable Agricultural Land Management" },
    date: "Aug 2026",
    detail: { ar: "كورس متخصص في الإدارة المستدامة للأراضي الزراعية وحماية التربة والموارد.", en: "Course focused on sustainable agricultural land, soil, and water resource stewardship." },
    verifyUrl: "https://coursera.org/verify/EIZ9M18728NJ",
  },
  {
    issuer: "Microsoft · Coursera",
    title: { ar: "Project Management, Agile/Hybrid & PMP Prep (3 Courses)", en: "Project Management, Agile/Hybrid & PMP Prep (3 Courses)" },
    date: "Aug 2026",
    detail: { ar: "تشمل Fundamentals وAgile/Hybrid وكورس PMP Application & Practice Exam (تحضيري للامتحان وليس شهادة PMI PMP).", en: "Includes PM Fundamentals, Agile & Hybrid Approaches, and PMP Application & Practice Exam (exam-prep course, not a PMI PMP license)." },
    verifyUrl: "https://coursera.org/verify/7S7OOPHCRQJC",
  },
  {
    issuer: "LinkedIn Learning · PMI ATP / NASBA CPE",
    title: { ar: "Business Development, Basecamp PM & Organizational Thought Leadership", en: "Business Development, Basecamp PM & Organizational Thought Leadership" },
    date: "May 2026",
    detail: { ar: "شهادات تطوير مهني مستمر (PMI PDUs وNASBA CPE 2.80) في تطوير الأعمال وإدارة المشروعات والقيادة الفكرية.", en: "Continuing education courses earning PMI PDUs and NASBA CPE credits (2.80 CPE)." },
  },
  {
    issuer: "UAE Ministry of Education · Al Dhafrah Municipality",
    title: { ar: "اعتراف رسمي بالمؤهل وشهادة تقدير بلدية", en: "UAE MOE Qualification Recognition & Municipal Appreciation" },
    date: "2024 – 2025",
    detail: { ar: "اعتراف رسمي من وزارة التربية والتعليم الإماراتية ببكالوريوس الهندسة الزراعية (يونيو 2024)، وشهادة تقدير من بلدية منطقة الظفرة — مركز مدينة غياثي (يناير 2025). تُحفظ أرقام المستندات الرسمية للخصوصية.", en: "Official UAE Ministry of Education recognition of the B.Sc. in Agricultural Engineering (June 2024) and Al Dhafrah Region Municipality — Ghayathi Center appreciation (Jan 2025). Document numbers withheld for privacy." },
  },
];

export const INSTITUTIONAL_EXPOSURE = [
  { ar: "الجهات الحكومية والتنظيمية في الإمارات", en: "UAE government & regulatory authorities" },
  { ar: "هيئة أبوظبي للزراعة والسلامة الغذائية (ADAFSA)", en: "Abu Dhabi Agriculture & Food Safety Authority (ADAFSA)" },
  { ar: "بلدية أبوظبي وبلدية منطقة الظفرة (DMT / ADM)", en: "Abu Dhabi & Al Dhafrah Municipalities (DMT / ADM)" },
  { ar: "استشاريون دوليون: Khatib & Alami · Dorsch · Parsons", en: "International consultants: Khatib & Alami · Dorsch · Parsons" },
  { ar: "شركات تطوير ومقاولات وقطاع زراعي ولاندسكيب", en: "Developers, contractors, agriculture & landscape organizations" },
  { ar: "مشروعات وطنية وجهات حكومية في مصر", en: "Egyptian national projects & public-sector entities" },
] as const;

export const PRIOR_CAREER_PATH = [
  { company: "Tiba Landscape for General Contracting (El-Samman Group)", location: { ar: "العلمين الجديدة، مصر · دور سابق", en: "New Alamein, Egypt · Former Role" }, role: { ar: "مدير مكتب فني (Technical Office Manager)", en: "Technical Office Manager" } },
  { company: "duserve (duservefm)", location: { ar: "دبي، الإمارات", en: "Dubai, UAE" }, role: { ar: "مهندس لاندسكيب — MEP Direct", en: "Landscape Engineer — MEP Direct" } },
  { company: "High Power Services · Dubai Limited Investment LLC", location: { ar: "دبي، الإمارات", en: "Dubai, UAE" }, role: { ar: "مهندس لاندسكيب", en: "Landscape Engineer" } },
  { company: "Western Beach General Contracting", location: { ar: "أبوظبي، الإمارات · أغسطس 2024 – يناير 2025", en: "Abu Dhabi, UAE · Aug 2024 – Jan 2025" }, role: null },
  { company: "Advanced Agricultural Systems", location: { ar: "أبوظبي والعين، الإمارات · يونيو 2021 – أغسطس 2024", en: "Abu Dhabi & Al Ain, UAE · Jun 2021 – Aug 2024" }, role: null },
  { company: "Powerscape Agricultural Contracting", location: { ar: "أبوظبي، الإمارات · سبتمبر 2017 – يناير 2022", en: "Abu Dhabi, UAE · Sep 2017 – Jan 2022" }, role: null },
  { company: "Hydrogen Contracting", location: { ar: "المنصورة، مصر · يوليو 2016 – فبراير 2017", en: "Mansoura, Egypt · Jul 2016 – Feb 2017" }, role: null },
] as const;

export const CREDENTIALS = [
  "ADDC Licensed Irrigation Engineer",
  "DMT Licensed Landscape Engineer",
  "ADAFSA Licensed Agricultural Engineer",
  "FIDIC Contract Administration",
] as const;

export const PHILOSOPHY_PRINCIPLES = [
  { number: "01", ar: "العلم للحياة، لا للدرجات فقط.", en: "Knowledge is for life, not grades alone." },
  { number: "02", ar: "الفهم قبل الحفظ.", en: "Understanding before memorization." },
  { number: "03", ar: "التفكير قبل إصدار الأحكام.", en: "Reflection before judgment." },
  { number: "04", ar: "التحليل قبل التطبيق.", en: "Analysis before execution." },
  { number: "05", ar: "ربط المعرفة بالواقع.", en: "Connecting knowledge to real life." },
  { number: "06", ar: "تنمية الاستقلالية والوعي والمسؤولية.", en: "Cultivating independence, awareness, and responsibility." },
  { number: "07", ar: "بناء عقل قادر على البحث والاستنتاج واتخاذ القرار.", en: "Building minds able to inquire, reason, and decide." },
] as const;

export const FOUNDER_PUBLICATIONS: FounderWork[] = [
  {
    title: "ما يدخل الصدر",
    english: "Ma Yadkhul Al-Sadr",
    subtitle: "إصدار فكري تأملي",
    subtitleEn: "Reflective Intellectual Edition",
    description: "رحلة تربط بين الميدان والبصيرة، وتسأل كيف تؤثر أصول الإنسان الداخلية في قراراته وعمله.",
    descriptionEn: "A journey linking field practice with inner insight—asking how internal principles shape decisions and work.",
    cover: "/images/founder-publications/ma-yadkhul-al-sadr.jpg",
    publicHref: "/books/founder-publications/ma-yadkhul-al-sadr.pdf",
  },
  {
    title: "أقنعة في ميزان الطريق",
    english: "Aqnia Fi Mizan Al-Tariq",
    subtitle: "إصدار فكري نقدي",
    subtitleEn: "Critical Reflective Edition",
    description: "تأمل في الصور التي نرتديها في العمل والحياة، وما بين المظهر والجوهر حين يوضعان في ميزان صادق.",
    descriptionEn: "Reflections on the roles people wear in work and life, contrasting appearance against substance.",
    cover: "/images/founder-publications/aqnia-fi-mizan-altariq.jpg",
    bookId: "book2",
    publicHref: "/books/founder-publications/aqnia-fi-mizan-altariq.pdf",
  },
  {
    title: "على حافة البديهي",
    english: "Ala Hafat Al-Badihi",
    subtitle: "مخطوطة في إعادة بناء اليقين",
    subtitleEn: "Manuscript on Rebuilding Certainty",
    description: "أسئلة عن المفاهيم التي نبني عليها قراراتنا، وعن الفرق بين الفهم الحقيقي وما ورثناه من عادات وتصورات.",
    descriptionEn: "Examining the assumptions behind our decisions and distinguishing true understanding from inherited habits.",
    cover: "/images/founder-publications/ala-hafat-albadihi.jpg",
    bookId: "book1",
    publicHref: "/books/founder-publications/ala-hafat-albadihi.pdf",
  },
  {
    title: "المعادلة والماسورة",
    english: "Al-Muadala Wal-Masura",
    subtitle: "هندسة الميدان",
    subtitleEn: "Field Engineering",
    description: "تقاطع بين لغة الهندسة وتحديات التنفيذ الحقيقي؛ حيث تختبر الأرض النموذج النظري وتكشف حدوده.",
    descriptionEn: "Where engineering theory meets real-world execution—and site conditions test every assumption.",
    cover: "/images/founder-publications/almuadala-walmasura.jpg",
    bookId: "book3",
    publicHref: "/books/founder-publications/almuadala-walmasura.pdf",
  },
  {
    title: "ما يتبقى حين تهدأ العاصفة",
    english: "Ma Yatabaqqa Hina Tahda Al-Asifa",
    subtitle: "فلسفة الصمود والتعافي",
    subtitleEn: "Philosophy of Resilience",
    description: "ماذا يبقى من الإنسان والمؤسسة والفكرة بعد الأزمات؟ قراءة في الصمود وما تكشفه العاصفة لا ما تهدمه فقط.",
    descriptionEn: "A study of what endures in people, institutions, and ideas after disruption passes.",
    cover: "/images/founder-publications/ma-yatabaqqa-hina-tahda-alasifa.jpg",
    bookId: "book5",
    publicHref: "/books/founder-publications/ma-yatabaqqa-hina-tahda-alasifa.pdf",
  },
  {
    title: "خرائط القرار في زمن الضباب",
    english: "Kharait Al-Qarar Fi Zaman Al-Dabab",
    subtitle: "دليل فكري وعملي",
    subtitleEn: "Decision-Making Guide",
    description: "خرائط ذهنية لصناعة القرار حين لا تكون المعلومات كاملة، وحين يصبح التمهل والتحقق جزءًا من الشجاعة.",
    descriptionEn: "Mental maps for making grounded decisions under uncertainty, when verification is part of courage.",
    cover: "/images/founder-publications/kharait-alqarar-fi-zaman-aldabab.jpg",
    bookId: "book4",
    publicHref: "/books/founder-publications/kharait-alqarar-fi-zaman-aldabab.pdf",
  },
];

export const WADHKUR_SERIES_PARTS = [
  ["آدم", "Adam", "adam"], ["إدريس", "Idris", "idris"], ["هود", "Hud", "hud"], ["صالح", "Salih", "salih"], ["لوط", "Lot", "lut"],
  ["يعقوب", "Jacob", "yaqub"], ["إسماعيل", "Ishmael", "ismail"], ["موسى", "Moses", "musa"], ["يحيى", "John", "yahya"], ["عيسى", "Jesus", "isa"], ["نوح", "Noah", "nuh"], ["شعيب", "Shuaib", "shuayb"], ["أيوب", "Job", "ayyub"], ["يوسف", "Joseph", "yusuf"],
  ["مريم", "Maryam", "maryam"],
] as const;

export const WAMIN_ALNAS_PARTS: SeriesPublicationPart[] = [
  { title: "زيد", english: "Zayd", slug: "wamin-alnas-zayd" },
  { title: "لقمان", english: "Luqman", slug: "wamin-alnas-luqman" },
  { title: "السامري", english: "Al-Samiri", slug: "wamin-alnas-al-samiri" },
  { title: "أصحاب الكهف", english: "The People of the Cave", slug: "wamin-alnas-ashab-al-kahf" },
  { title: "مؤمن آل فرعون", english: "The Believer from Pharaoh’s Family", slug: "wamin-alnas-mumin-al-firaun" },
  { title: "قارون", english: "Qarun", slug: "wamin-alnas-qarun" },
  { title: "آزر", english: "Azar", slug: "wamin-alnas-azar" },
  { title: "فرعون وهامان", english: "Pharaoh and Haman", slug: "wamin-alnas-firaun-wa-haman" },
  { title: "رجل أقصى المدينة", english: "The Man from the Farthest Part of the City", slug: "wamin-alnas-rajul-aqsa-al-madina" },
  { title: "امرأة فرعون", english: "Pharaoh’s Wife", slug: "wamin-alnas-imraat-firaun" },
  { title: "ذو القرنين", english: "Dhul-Qarnayn", slug: "wamin-alnas-dhul-qarnayn" },
  { title: "أبو لهب", english: "Abu Lahab", slug: "wamin-alnas-abu-lahab" },
  { title: "عُزير", english: "Uzayr", slug: "wamin-alnas-uzayr" },
  { title: "طالوت وجالوت", english: "Talut and Jalut", slug: "wamin-alnas-talut-wa-jalut" },
];

export const MA_QILA_FI_PARTS: SeriesPublicationPart[] = [
  { title: "ما قيل في الزكاة", english: "What Was Said About Zakat", slug: "ma-qila-fi-zakat" },
  { title: "ما قيل في التقوى", english: "What Was Said About Taqwa", slug: "ma-qila-fi-taqwa" },
  { title: "ما قيل في الصيام", english: "What Was Said About Fasting", slug: "ma-qila-fi-siyam" },
  { title: "ما قيل في الذكر والدعاء", english: "What Was Said About Remembrance and Supplication", slug: "ma-qila-fi-dhikr-wa-dua" },
  { title: "ما قيل في العدل", english: "What Was Said About Justice", slug: "ma-qila-fi-adl" },
  { title: "ما قيل في الحج", english: "What Was Said About Hajj", slug: "ma-qila-fi-hajj" },
  { title: "ما قيل في البر والإحسان", english: "What Was Said About Righteousness and Excellence", slug: "ma-qila-fi-birr-wa-ihsan" },
  { title: "ما قيل في الصلاة", english: "What Was Said About Prayer", slug: "ma-qila-fi-salah" },
  { title: "ما قيل في الظلم", english: "What Was Said About Injustice", slug: "ma-qila-fi-zulm" },
  { title: "ما قيل في الصبر والشكر", english: "What Was Said About Patience and Gratitude", slug: "ma-qila-fi-sabr-wa-shukr" },
];

export const QURAN_REFLECTIONS_PARTS: SeriesPublicationPart[] = [
  { title: "فَاقْصُصِ الْقَصَصَ", english: "So Relate the Stories", slug: "quran-reflections-faqsus-al-qasas" },
  { title: "فَأَيْنَ تَذْهَبُونَ؟", english: "So Where Are You Going?", slug: "quran-reflections-fa-ayna-tadhhabun" },
  { title: "وَتِلْكَ الْأَمْثَالُ", english: "And Those Parables", slug: "quran-reflections-wa-tilka-al-amthal" },
];

export const INDEPENDENT_PUBLICATIONS: IndependentPublication[] = [
  {
    title: "خريطة لمن بعدي",
    english: "A Map for Those After Me",
    subtitle: "وصايا إلى أحمد ويحيى",
    subtitleEn: "Letters to Ahmad & Yahya",
    description: "كتاب وصايا ورسائل شخصية للأبناء، يجمع مواقف ومعاني وقيمًا أراد المؤلف أن تبقى معهم.",
    descriptionEn: "Personal letters and guiding principles written by the author for his sons.",
    cover: "/images/founder-publications/khareeta-li-man-baadi.jpg",
    href: "/books/founder-publications/khareeta-li-man-baadi.pdf",
  },
  {
    title: "كتاب الحج والحاجة والحجة",
    english: "Hajj, Need & Evidence",
    subtitle: "وقفات قرآنية في القصد والدليل واحتياج الإنسان",
    subtitleEn: "Qur’anic Reflections on Intention & Purpose",
    description: "إصدار مستقل يضم وقفات وتأملات قرآنية حول الحج ومعانيه.",
    descriptionEn: "An independent volume reflecting on Hajj, human need, and Qur’anic meaning.",
    cover: "/images/founder-publications/al-hajj-wal-hajah-wal-hujjah.jpg",
    href: "/books/founder-publications/al-hajj-wal-hajah-wal-hujjah.pdf",
  },
  {
    title: "المرأة التي لم تكن تعرف أنها تبني شيئًا",
    english: "The Woman Who Did Not Know She Was Building Something",
    subtitle: "إلى زوجتي… التي كان لها من حياتي نصيب أكبر مما تعرف",
    subtitleEn: "A Dedication Edition",
    description: "إصدار إهداء مستقل محفوظ ضمن مساحة القراءة.",
    descriptionEn: "An independent dedication edition preserved within the reading space.",
    cover: "/images/founder-publications/almar-allati-lam-takun-taarif.jpg",
    href: "/books/founder-publications/almar-allati-lam-takun-taarif.pdf",
  },
  {
    title: "ما ألفينا عليه آباءنا",
    english: "What We Found Our Forefathers Upon",
    subtitle: "حين تتحول الرواية والعادة إلى دين",
    subtitleEn: "When Narration & Habit Become Dogma",
    description: "تأملات في القرآن والحديث والمذهب وسلطة الموروث؛ إلى من يسأل بأدب ولا يجعل البشر معصومين من الخطأ.",
    descriptionEn: "Reflections on text, tradition, and inherited authority for readers seeking respectful clarity.",
    cover: "",
  },
  {
    title: "الزراعة التي أعرفها",
    english: "The Agriculture I Know",
    subtitle: "كيف نزرع حيث لا تسمح الأرض والمناخ؟ حدود الممكن بالهندسة والحساب",
    subtitleEn: "Engineering & Calculation Under Harsh Climates",
    description: "إصدار أكاديمي ومهني في الهندسة الزراعية والبيئية، يربط قيود النبات والمناخ والماء والطاقة بالقياس والحساب والتصميم.",
    descriptionEn: "A technical book connecting crop biology, climate, water, and energy constraints through measurement and design.",
    cover: "/images/founder-publications/al-zaraa-allati-arafuha.jpg",
    href: "/books/founder-publications/al-zaraa-allati-arafuha.pdf",
  },
];

export const FOUNDER_LIBRARY_STATS = (() => {
  const intellectualCount = 1 + FOUNDER_PUBLICATIONS.length;
  const quranicCount =
    WADHKUR_SERIES_PARTS.length +
    WAMIN_ALNAS_PARTS.length +
    QURAN_REFLECTIONS_PARTS.length +
    MA_QILA_FI_PARTS.length;
  const independentCount = INDEPENDENT_PUBLICATIONS.length;
  const publishedCount =
    FOUNDER_PUBLICATIONS.length +
    quranicCount +
    INDEPENDENT_PUBLICATIONS.filter(p => Boolean(p.href)).length;
  const upcomingCount = 1 + INDEPENDENT_PUBLICATIONS.filter(p => !p.href).length;
  return {
    totalWorks: publishedCount + upcomingCount,
    publishedPdfs: publishedCount,
    upcoming: upcomingCount,
    intellectualCount,
    quranicCount,
    independentCount,
    shelves: 7,
  };
})();

export const FUTURE_DIRECTIONS = [
  {
    title: { ar: "الهندسة الزراعية والأنظمة المحمية", en: "Controlled-Environment Agriculture" },
    text: {
      ar: "تطوير أدوات وحسابات عملية لرفع كفاءة المياه والطاقة داخل البيوت المحمية والأنظمة الهيدروبونيك في المناخ الحار.",
      en: "Building applied design tools to improve water and energy efficiency for greenhouses and hydroponics in arid climates.",
    },
  },
  {
    title: { ar: "تكامل الإدارة الفنية مع الأدوات الرقمية", en: "Digital Technical Management" },
    text: {
      ar: "تحويل خبرات المكتب الفني وحصر الكميات والعقود إلى نماذج معرفة منظمة وأدوات مساعدة قابلة للتطبيق الميداني.",
      en: "Translating technical office workflows, quantity take-offs, and contract governance into practical digital tools.",
    },
  },
  {
    title: { ar: "التأليف المعرفي المفتوح", en: "Open Knowledge Publishing" },
    text: {
      ar: "الاستمرار في كتابة وإصدار الأعمال الفكرية والهندسية والقرآنية بوصفها امتدادًا لرسالة مِحور في بناء الوعي والفهم.",
      en: "Continuing to author engineering, reflective, and Qur’anic works as part of Mihwar’s long-term mission.",
    },
  },
] as const;

export const MIHWAR_ECOSYSTEM_LINKS = [
  { href: "/curricula", ar: "المسارات المدرسية", en: "School Curricula", descAr: "مناهج مصر والسعودية والإمارات ومواد تفاعلية.", descEn: "Egypt, Saudi & UAE pathways with interactive resources." },
  { href: "/university", ar: "المسارات الجامعية", en: "University Pathways", descAr: "8 كليات ومكتبات تخصصية وبوابة خريجين.", descEn: "8 faculties, specialist libraries, and graduate tracks." },
  { href: "/engineering-hub", ar: "الخدمات الهندسية", en: "Engineering Hub", descAr: "حاسبات، أدوات فنية، وموارد مهنية متخصصة.", descEn: "Calculators, technical tools, and specialist workflows." },
  { href: "/academy", ar: "الأكاديمية التطبيقية", en: "Applied Academy", descAr: "برامج عملية تربط العلم بالمشروعات الحقيقية.", descEn: "Applied programs linking study with project delivery." },
  { href: "/careers", ar: "بوابة الوظائف", en: "Careers Portal", descAr: "فرص مجمّعة في الزراعة والهندسة والتعليم.", descEn: "Curated roles in agriculture, engineering, and education." },
  { href: "/free", ar: "المكتبة المفتوحة", en: "Open Free Library", descAr: "كتب ومختبرات وقصص ومراجعات متاحة مجانًا.", descEn: "Free books, interactive labs, stories, and exam guides." },
] as const;
