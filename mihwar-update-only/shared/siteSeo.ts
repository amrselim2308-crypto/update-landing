export const SITE_NAME = "مِحور | Mihwar";
export const SITE_ORIGIN = "https://mihwar-edu.com";
const DEFAULT_IMAGE = `${SITE_ORIGIN}/images/mihwar-hero-earth.webp`;
export const FOUNDER_IMAGE = `${SITE_ORIGIN}/images/eng_amr_selim.jpg`;
export const FOUNDER_CANONICAL = `${SITE_ORIGIN}/founder-vision`;

export const VERIFIED_PERSONAL_LINKEDIN = "https://www.linkedin.com/in/amrabdelshafi2308";

export const VERIFIED_SOCIAL_LINKS = [
  "https://www.facebook.com/profile.php?id=61596990059773",
  "https://www.instagram.com/mihwar_edu/",
  "https://www.linkedin.com/in/mihwar-edu-%D9%85%D9%90%D8%AD%D9%88%D8%B1-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85%D9%8A%D8%A9-963518454",
] as const;

const FOUNDER_PERSON_ENTITY = {
  "@type": "Person",
  "@id": `${FOUNDER_CANONICAL}#person`,
  name: "Amr Abdelshafy Selim",
  alternateName: [
    "عمرو عبدالشافي سليم",
    "Amr Selim",
    "Amr Ahmed Abdelshafy Selim",
    "المهندس عمرو سليم",
    "Eng. Amr Selim",
    "Amr Selim Mihwar",
  ],
  jobTitle: "Senior Engineering Professional | Technical Director | Engineering & Project Management Consultant",
  description:
    "Senior Engineering Professional and Technical Director with over 11 years of experience across Egypt and the UAE in technical office management, infrastructure, utilities, landscape engineering, asset management, smart irrigation, greenhouse EPC, FIDIC contract administration, and founder of Mihwar.",
  url: FOUNDER_CANONICAL,
  image: {
    "@type": "ImageObject",
    url: FOUNDER_IMAGE,
    caption: "Amr Abdelshafy Selim — Founder of Mihwar",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Mansoura University",
    sameAs: "https://www.mans.edu.eg/",
  },
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "Google Project Management Professional Certificate",
      credentialCategory: "Professional Certificate",
      url: "https://coursera.org/verify/professional-cert/0I0V3AHOPET1",
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Agroforestry Specialization — University of Florida (UF/IFAS)",
      credentialCategory: "Specialization Certificate",
      url: "https://coursera.org/verify/specialization/ORIHOF5CXIV0",
    },
  ],
  founderOf: {
    "@id": `${SITE_ORIGIN}/#organization`,
  },
  knowsAbout: [
    "Technical Office Management",
    "Technical Direction & Engineering Management",
    "Infrastructure & Utilities Engineering",
    "Landscape Engineering & Urban Development",
    "Agricultural Engineering",
    "Greenhouse EPC Projects",
    "Smart Irrigation Systems",
    "Asset Management",
    "Engineering Procurement & Commercial Management",
    "Contract Administration & FIDIC",
    "Operations & Maintenance Contracts",
    "Project Planning, Coordination & Execution",
    "Business Development & Technical Strategy",
    "Applied Knowledge & Educational Publishing",
  ],
  knowsLanguage: ["ar", "en"],
  sameAs: [VERIFIED_PERSONAL_LINKEDIN, ...VERIFIED_SOCIAL_LINKS],
};

export const SITE_IDENTITY_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/`,
      name: SITE_NAME,
      alternateName: ["مِحور", "محور", "Mihwar"],
    },
    {
      "@type": "Organization",
      "@id": `${SITE_ORIGIN}/#organization`,
      url: `${SITE_ORIGIN}/`,
      name: SITE_NAME,
      alternateName: ["مِحور", "محور", "Mihwar"],
      founder: {
        "@id": `${FOUNDER_CANONICAL}#person`,
      },
      logo: {
        "@type": "ImageObject",
        url: `${SITE_ORIGIN}/images/mihwar-earth-logo.webp`,
        width: 1066,
        height: 1066,
      },
      sameAs: [...VERIFIED_SOCIAL_LINKS],
    },
  ],
});

export const FOUNDER_PERSON_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/`,
      name: SITE_NAME,
      alternateName: ["مِحور", "محور", "Mihwar"],
    },
    {
      "@type": "Organization",
      "@id": `${SITE_ORIGIN}/#organization`,
      url: `${SITE_ORIGIN}/`,
      name: SITE_NAME,
      alternateName: ["مِحور", "محور", "Mihwar"],
      founder: {
        "@id": `${FOUNDER_CANONICAL}#person`,
      },
      logo: {
        "@type": "ImageObject",
        url: `${SITE_ORIGIN}/images/mihwar-earth-logo.webp`,
        width: 1066,
        height: 1066,
      },
      sameAs: [...VERIFIED_SOCIAL_LINKS],
    },
    FOUNDER_PERSON_ENTITY,
    {
      "@type": "ProfilePage",
      "@id": `${FOUNDER_CANONICAL}#profilepage`,
      url: FOUNDER_CANONICAL,
      name: "Amr Abdelshafy Selim | عمرو عبدالشافي سليم — Founder of Mihwar",
      isPartOf: {
        "@id": `${SITE_ORIGIN}/#website`,
      },
      about: {
        "@id": `${FOUNDER_CANONICAL}#person`,
      },
      mainEntity: {
        "@id": `${FOUNDER_CANONICAL}#person`,
      },
    },
  ],
});

const OFFER_SLUGS = new Set([
  "com-01",
  "com-02",
  "com-03",
  "com-04",
  "com-05",
  "com-06",
  "com-07",
  "com-08",
]);

const VALID_COLLEGES: Record<string, { ar: string; en: string }> = {
  engineering: { ar: "الهندسة", en: "Engineering" },
  medicine: { ar: "الطب", en: "Medicine" },
  pharmacy: { ar: "الصيدلة", en: "Pharmacy" },
  dentistry: { ar: "طب الأسنان", en: "Dentistry" },
  agriculture: { ar: "الزراعة", en: "Agriculture" },
  "computers-ai": { ar: "الحاسبات والذكاء الاصطناعي", en: "Computers & AI" },
  science: { ar: "العلوم", en: "Science" },
  commerce: { ar: "التجارة والأعمال", en: "Commerce & Business" },
};

const PRIVATE_ROUTES = new Set([
  "/login",
  "/reset-password",
  "/verify-email",
  "/admin",
  "/parent",
  "/teacher",
]);

const PUBLIC_ROUTES: Record<string, { titleAr: string; titleEn: string; descAr: string; descEn: string }> = {
  "/": {
    titleAr: "مِحور | Mihwar — مسارات التعلّم والمعرفة",
    titleEn: "Mihwar | مِحور — Pathways of Learning & Knowledge",
    descAr: "مِحور (Mihwar) منصة تعليمية معرفية تنظّم التعلّم المدرسي والجامعي والتطبيقي في مسارات واضحة تساعدك على الفهم والربط والتطبيق.",
    descEn: "Mihwar organizes school, university, and applied learning into clear pathways for understanding and application.",
  },
  "/curricula": {
    titleAr: "المسارات المدرسية والمناهج | مِحور",
    titleEn: "School Curricula & Pathways | Mihwar",
    descAr: "استكشف المسارات الدراسية لمصر والسعودية والإمارات من الابتدائي حتى الثانوي.",
    descEn: "Explore school learning pathways for Egypt, Saudi Arabia, and the UAE.",
  },
  "/university": {
    titleAr: "المسارات الجامعية والكليات | مِحور",
    titleEn: "University Pathways & Faculties | Mihwar",
    descAr: "مسارات ومراجع منظمة لطلاب الجامعات والكليات العلمية والهندسية والطبية والتجارية.",
    descEn: "Structured pathways and references for university students across major faculties.",
  },
  "/curricula/university-library": {
    titleAr: "مكتبة الجامعات | مِحور",
    titleEn: "University Library | Mihwar",
    descAr: "فهرس مراجع ومحاضرات وتدريبات الكليات الجامعية.",
    descEn: "Index of university faculty references, lectures, and practice resources.",
  },
  "/curricula/uae/resources": {
    titleAr: "موارد منهج الإمارات المعرفية | مِحور",
    titleEn: "UAE Cognitive Curriculum Resources | Mihwar",
    descAr: "موارد معرفية منظمة لطلاب الإمارات.",
    descEn: "Organized cognitive resources for UAE students.",
  },
  "/curricula/saudi/resources": {
    titleAr: "موارد منهج السعودية المعرفية | مِحور",
    titleEn: "Saudi Cognitive Curriculum Resources | Mihwar",
    descAr: "موارد معرفية منظمة لطلاب السعودية.",
    descEn: "Organized cognitive resources for Saudi Arabia students.",
  },
  "/academy/heavy-tracks": {
    titleAr: "المسارات التخصصية الثقيلة P05–P09 | أكاديمية مِحور",
    titleEn: "Heavy Specialist Tracks P05–P09 | Mihwar Academy",
    descAr: "كتالوج تعريفي للمسارات التخصصية المتقدمة والكورسات التطبيقية.",
    descEn: "Catalog of advanced specialist tracks and applied courses.",
  },
  "/academy": {
    titleAr: "أكاديمية مِحور | Mihwar Academy",
    titleEn: "Mihwar Academy | أكاديمية مِحور",
    descAr: "مسارات وكورسات تطبيقية في الهندسة والزراعة والتقنية والإدارة.",
    descEn: "Applied courses and tracks in engineering, agriculture, technology, and management.",
  },
  "/library": {
    titleAr: "المكتبة التعليمية | مِحور",
    titleEn: "Learning Library | Mihwar",
    descAr: "مكتبة مِحور التعليمية والمصادر الرسمية المعتمدة.",
    descEn: "Mihwar learning library and verified official sources.",
  },
  "/free": {
    titleAr: "المكتبة المفتوحة مجانًا | مِحور",
    titleEn: "Open Free Library | Mihwar",
    descAr: "كتب ومختبرات وقصص ومسارات جامعية وبوابة وظائف مفتوحة مجانًا للجميع من مِحور.",
    descEn: "Free open books, interactive labs, stories, university pathways, and careers portal from Mihwar.",
  },
  "/literary-library": {
    titleAr: "المكتبة الأدبية | مِحور",
    titleEn: "Literary Library | Mihwar",
    descAr: "مجموعات أدبية ومعرفية وكتب المؤسس.",
    descEn: "Literary collections and founder publications.",
  },
  "/founder-vision": {
    titleAr: "عمرو عبدالشافي سليم | مؤسس مِحور — Amr Abdelshafy Selim",
    titleEn: "Amr Abdelshafy Selim | Founder of Mihwar — Technical Director",
    descAr: "الملف المهني والفكري للمهندس عمرو عبدالشافي سليم (Amr Abdelshafy Selim)؛ أكثر من 11 عامًا في الإدارة الفنية والمشروعات الكبرى بمصر والخليج، ومؤسس منصة مِحور ومؤلفاتها.",
    descEn: "Executive profile of Amr Abdelshafy Selim — Senior Engineering Professional, Technical Director with 11+ years across Egypt and the Gulf, author, and founder of Mihwar.",
  },
  "/offers": {
    titleAr: "العروض الرقمية | مِحور",
    titleEn: "Digital Offers | Mihwar",
    descAr: "العروض والحزم التعليمية والمهنية من مِحور.",
    descEn: "Educational and professional digital offers from Mihwar.",
  },
  "/technical-office-studio": {
    titleAr: "استوديو المكتب الفني والذكاء الاصطناعي | مِحور — AS-AI-TO-01",
    titleEn: "Mihwar Technical Office & AI Studio | AS-AI-TO-01",
    descAr: "دليل تشغيلي من 30 فصلًا لاستخدام الذكاء الاصطناعي بانضباط في المكتب الفني: المواصفات، BOQ، CRS، تنسيق المرافق، الـ RFI، والتحقق من الهلوسة.",
    descEn: "A 30-chapter applied operating system for using AI with verification discipline across Specs, BOQs, CRS comments, utility coordination, and RFIs.",
  },
  "/offers/packs": {
    titleAr: "الحزم التطبيقية | مِحور",
    titleEn: "Practical Packs | Mihwar",
    descAr: "حزم الكتب والموارد التطبيقية القابلة للتحميل.",
    descEn: "Downloadable practical books and resource packs.",
  },
  "/teachers": {
    titleAr: "دليل المعلمين | مِحور",
    titleEn: "Teachers Directory | Mihwar",
    descAr: "ابحث عن معلمين معتمدين في مختلف المناهج والمواد.",
    descEn: "Find reviewed teachers across curricula and subjects.",
  },
  "/reviews": {
    titleAr: "المراجعات الدراسية | مِحور",
    titleEn: "Revision Center | Mihwar",
    descAr: "مركز المراجعات والاختبارات الدراسية.",
    descEn: "Study revision and exam preparation center.",
  },
  "/marketplace": {
    titleAr: "سوق مِحور | Mihwar Marketplace",
    titleEn: "Mihwar Marketplace | سوق مِحور",
    descAr: "أدوات ومستلزمات زراعية وتعليمية وطلابية.",
    descEn: "Agricultural, educational, and student supplies.",
  },
  "/contact": {
    titleAr: "تواصل معنا | مِحور",
    titleEn: "Contact Us | Mihwar",
    descAr: "قنوات التواصل والدعم لمنصة مِحور.",
    descEn: "Contact and support channels for Mihwar.",
  },
  "/privacy": {
    titleAr: "سياسة الخصوصية | مِحور",
    titleEn: "Privacy Policy | Mihwar",
    descAr: "سياسة الخصوصية وحماية البيانات في مِحور.",
    descEn: "Privacy and data protection policy at Mihwar.",
  },
  "/privacy-policy": {
    titleAr: "سياسة الخصوصية | مِحور",
    titleEn: "Privacy Policy | Mihwar",
    descAr: "سياسة الخصوصية وحماية البيانات في مِحور.",
    descEn: "Privacy and data protection policy at Mihwar.",
  },
  "/terms": {
    titleAr: "الشروط والأحكام | مِحور",
    titleEn: "Terms of Use | Mihwar",
    descAr: "شروط استخدام منصة مِحور.",
    descEn: "Terms of use for Mihwar.",
  },
};

const KNOWN_EXACT_ROUTES = new Set([
  ...Object.keys(PUBLIC_ROUTES),
  ...PRIVATE_ROUTES,
  "/paths",
  "/tools",
  "/discover",
  "/teacher/apply",
  "/resources",
  "/links",
  "/founder-vision",
  "/catalog/imported",
  "/ai-engineering-office",
  "/technical-office-studio",
  "/books-suite",
  "/books-suite/agriculture",
  "/thanawiya",
  "/library/prophets-stories",
  "/careers",
  "/jobs",
  "/curricula/grade-3",
  "/curricula/grade-4",
  "/school-stories",
  "/curricula/preparatory",
  "/academy/agri-diploma",
  "/curricula/grade-5/arabic",
  "/curricula/grade-5/english",
  "/curricula/grade-5/math",
  "/curricula/grade-5/science",
  "/curricula/grade-5/social-studies",
  "/curricula/grade-5/ict",
  "/market/agritech",
  "/market/students",
  "/marketplace/requests",
  "/marketplace/agritech",
  "/marketplace/students",
  "/engineering-hub",
  "/academy/b2b",
  "/academy/careers",
  "/academy/methodology",
  "/curricula/mihwar",
]);

export function isKnownAppRoute(pathname: string): boolean {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (KNOWN_EXACT_ROUTES.has(clean)) return true;
  if (/^\/teachers\/\d+$/.test(clean)) return true;
  if (/^\/curricula\/primary\/[1-6]$/.test(clean)) return true;
  if (/^\/explore\/[^/]+$/.test(clean)) return true;
  if (/^\/faculties\/[^/]+$/.test(clean)) return true;
  const offerMatch = clean.match(/^\/offers\/([^/]+)$/);
  if (offerMatch && OFFER_SLUGS.has(offerMatch[1])) return true;
  return false;
}

export type PageSeo = {
  title: string;
  description: string;
  canonical: string | null;
  image: string;
  imageAlt: string;
  ogType: "website" | "profile";
  jsonLd: string | null;
  noindex: boolean;
  isHomepage: boolean;
};

const DEFAULT_IMAGE_ALT = "الكرة الأرضية — شعار مِحور | Mihwar";

export function getPageSeo(pathname: string, search = "", lang: "ar" | "en" = "ar"): PageSeo {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const isHomepage = clean === "/";

  if (!isKnownAppRoute(clean) || PRIVATE_ROUTES.has(clean)) {
    return {
      title: SITE_NAME,
      description: PUBLIC_ROUTES["/"].descAr,
      canonical: null,
      image: DEFAULT_IMAGE,
      imageAlt: DEFAULT_IMAGE_ALT,
      ogType: "website",
      jsonLd: null,
      noindex: true,
      isHomepage: false,
    };
  }

  if (clean === "/teachers" && params.toString().length > 0) {
    return {
      title: lang === "ar" ? PUBLIC_ROUTES["/teachers"].titleAr : PUBLIC_ROUTES["/teachers"].titleEn,
      description: lang === "ar" ? PUBLIC_ROUTES["/teachers"].descAr : PUBLIC_ROUTES["/teachers"].descEn,
      canonical: null,
      image: DEFAULT_IMAGE,
      imageAlt: DEFAULT_IMAGE_ALT,
      ogType: "website",
      jsonLd: null,
      noindex: true,
      isHomepage: false,
    };
  }

  if (clean === "/curricula/university-library" && params.has("college")) {
    const collegeKey = params.get("college") ?? "";
    const college = VALID_COLLEGES[collegeKey];
    if (!college) {
      return {
        title: SITE_NAME,
        description: PUBLIC_ROUTES["/curricula/university-library"].descAr,
        canonical: null,
        image: DEFAULT_IMAGE,
        imageAlt: DEFAULT_IMAGE_ALT,
        ogType: "website",
        jsonLd: null,
        noindex: true,
        isHomepage: false,
      };
    }
    return {
      title: lang === "ar"
        ? `مكتبة كلية ${college.ar} | مِحور`
        : `${college.en} Library | Mihwar`,
      description: lang === "ar"
        ? `مراجع ومحاضرات وتدريبات كلية ${college.ar} في مكتبة مِحور.`
        : `References, lectures, and practice resources for ${college.en}.`,
      canonical: `${SITE_ORIGIN}${clean}?college=${collegeKey}`,
      image: DEFAULT_IMAGE,
      imageAlt: DEFAULT_IMAGE_ALT,
      ogType: "website",
      jsonLd: null,
      noindex: false,
      isHomepage: false,
    };
  }

  const offerMatch = clean.match(/^\/offers\/([^/]+)$/);
  if (offerMatch && OFFER_SLUGS.has(offerMatch[1])) {
    return {
      title: lang === "ar"
        ? `عرض ${offerMatch[1].toUpperCase()} | مِحور`
        : `Offer ${offerMatch[1].toUpperCase()} | Mihwar`,
      description: PUBLIC_ROUTES["/offers"].descAr,
      canonical: `${SITE_ORIGIN}${clean}`,
      image: DEFAULT_IMAGE,
      imageAlt: DEFAULT_IMAGE_ALT,
      ogType: "website",
      jsonLd: null,
      noindex: false,
      isHomepage: false,
    };
  }

  if (clean === "/founder-vision") {
    const entry = PUBLIC_ROUTES["/founder-vision"];
    return {
      title: lang === "ar" ? entry.titleAr : entry.titleEn,
      description: lang === "ar" ? entry.descAr : entry.descEn,
      canonical: FOUNDER_CANONICAL,
      image: FOUNDER_IMAGE,
      imageAlt:
        lang === "ar"
          ? "المهندس عمرو عبدالشافي سليم — مؤسس مِحور"
          : "Amr Abdelshafy Selim — Founder of Mihwar",
      ogType: "profile",
      jsonLd: FOUNDER_PERSON_JSON_LD,
      noindex: false,
      isHomepage: false,
    };
  }

  const entry = PUBLIC_ROUTES[clean] ?? PUBLIC_ROUTES["/"];
  return {
    title: lang === "ar" ? entry.titleAr : entry.titleEn,
    description: lang === "ar" ? entry.descAr : entry.descEn,
    canonical: `${SITE_ORIGIN}${clean}`,
    image: DEFAULT_IMAGE,
    imageAlt: DEFAULT_IMAGE_ALT,
    ogType: "website",
    jsonLd: isHomepage ? SITE_IDENTITY_JSON_LD : null,
    noindex: false,
    isHomepage,
  };
}
