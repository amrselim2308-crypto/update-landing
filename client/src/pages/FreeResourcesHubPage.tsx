import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  ExternalLink,
  GraduationCap,
  MessageCircle,
  Sparkles,
  Star,
} from "lucide-react";
import { Link } from "wouter";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "@/pages/Home";
import { t } from "@/lib/i18n";

type CategoryKey = "all" | "school" | "stories" | "knowledge" | "careers";

type QuickDownload = {
  labelAr: string;
  labelEn: string;
  href: string;
};

type CardImage = {
  src: string;
  altAr: string;
  altEn: string;
  position?: string;
};

type UnifiedFreeCard = {
  id: string;
  category: Exclude<CategoryKey, "all">;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  primaryHref: string;
  primaryLabelAr: string;
  primaryLabelEn: string;
  primaryType: "route" | "html";
  badgeAr: string;
  badgeEn: string;
  images: CardImage[];
  downloads?: QuickDownload[];
  featured?: boolean;
};

const FREE_CARDS: UnifiedFreeCard[] = [
  {
    id: "careers-star",
    category: "careers",
    titleAr: "بوابة الوظائف وسوق العمل",
    titleEn: "Careers & Jobs Portal",
    descAr: "فرص عمل مجمّعة في الزراعة والري واللاندسكيب، الهندسة، التعليم، والخريجين الجدد — تصفية سريعة مجانًا.",
    descEn: "Open job listings across agriculture, engineering, education, and fresh graduate roles.",
    primaryHref: "/careers",
    primaryLabelAr: "افتح بوابة الوظائف",
    primaryLabelEn: "Open Jobs Portal",
    primaryType: "route",
    badgeAr: "نجمة الوظائف · مفتوح",
    badgeEn: "Jobs Spotlight · Open",
    featured: true,
    images: [
      {
        src: "/images/careers_portal_card.jpg",
        altAr: "بوابة الوظائف في الهندسة والزراعة والتعليم",
        altEn: "Careers across engineering, agriculture, and education",
      },
    ],
  },
  {
    id: "grade-3",
    category: "school",
    titleAr: "الصف الثالث الابتدائي",
    titleEn: "Grade 3 — Full Hub",
    descAr: "كل محتوى الصف الثالث في مكان واحد: الدروس والتمارين والمعاينات المجانية مع الكتاب الشامل PDF.",
    descEn: "All Grade 3 interactive lessons, practice, and downloadable masterbook PDF in one place.",
    primaryHref: "/curricula/grade-3",
    primaryLabelAr: "ادخل الصف الثالث",
    primaryLabelEn: "Open Grade 3",
    primaryType: "route",
    badgeAr: "موحّد · مصر",
    badgeEn: "Unified · Egypt",
    images: [
      { src: "/images/grade3_junior_hero_1796094806902.jpg", altAr: "الصف الثالث الابتدائي", altEn: "Grade 3 hero" },
      { src: "/images/grade3_enrichment_studio_1796094808143.jpg", altAr: "أنشطة الصف الثالث", altEn: "Grade 3 studio" },
    ],
    downloads: [
      { labelAr: "الكتاب الشامل PDF", labelEn: "Masterbook PDF", href: "/downloads/grade3/MIHWAR_Grade3_Masterbook.pdf" },
    ],
  },
  {
    id: "grade-4",
    category: "school",
    titleAr: "الصف الرابع الابتدائي",
    titleEn: "Grade 4 — Full Hub",
    descAr: "كل محتوى الصف الرابع في مكان واحد: المنصة التفاعلية والأنشطة العلمية مع الكتاب الشامل PDF.",
    descEn: "All Grade 4 interactive content, science exploration, and masterbook PDF in one place.",
    primaryHref: "/curricula/grade-4",
    primaryLabelAr: "ادخل الصف الرابع",
    primaryLabelEn: "Open Grade 4",
    primaryType: "route",
    badgeAr: "موحّد · مصر",
    badgeEn: "Unified · Egypt",
    images: [
      { src: "/images/grade4_masterbook_hero_1796094807756.jpg", altAr: "الصف الرابع الابتدائي", altEn: "Grade 4 hero" },
      { src: "/images/grade4_science_explore_1796094808922.jpg", altAr: "استكشاف علوم الرابع", altEn: "Grade 4 science" },
    ],
    downloads: [
      { labelAr: "الكتاب الشامل PDF", labelEn: "Masterbook PDF", href: "/downloads/grade4/MIHWAR_Grade4_Masterbook.pdf" },
    ],
  },
  {
    id: "grade-5",
    category: "school",
    titleAr: "الصف الخامس الابتدائي (كل المواد)",
    titleEn: "Grade 5 — All Subjects Hub",
    descAr: "كل مواد الصف الخامس مجمّعة في بطاقة واحدة: تصفّح المنصة التفاعلية أو حمّل كتب PDF مباشرة.",
    descEn: "All Grade 5 subjects gathered in one card: open the interactive hub or download the PDF books directly.",
    primaryHref: "/curricula/primary/5",
    primaryLabelAr: "ادخل كل مواد الخامس",
    primaryLabelEn: "Open Grade 5 Hub",
    primaryType: "route",
    badgeAr: "موحّد · 6 كتب PDF",
    badgeEn: "Unified · 6 PDFs",
    images: [
      { src: "/images/arabic_g5_masterbook_cover_1796089076024.jpg", altAr: "عربي الصف الخامس", altEn: "Grade 5 Arabic" },
      { src: "/images/english_g5_cover_1796090709702.jpg", altAr: "إنجليزي الصف الخامس", altEn: "Grade 5 English" },
      { src: "/images/math_g5_cover_1796092071983.jpg", altAr: "رياضيات الصف الخامس", altEn: "Grade 5 Math" },
      { src: "/images/science_g5_cover_1796093126658.jpg", altAr: "علوم الصف الخامس", altEn: "Grade 5 Science" },
    ],
    downloads: [
      { labelAr: "عربي", labelEn: "Arabic", href: "/downloads/arabic-g5/MIHWAR_Arabic_Grade5_Masterbook.pdf" },
      { labelAr: "إنجليزي", labelEn: "English", href: "/downloads/english-g5/MIHWAR_English_Grade5_Masterbook.pdf" },
      { labelAr: "رياضيات", labelEn: "Math", href: "/downloads/math-g5/MIHWAR_Math_Grade5_Masterbook.pdf" },
      { labelAr: "علوم", labelEn: "Science", href: "/downloads/science-g5/MIHWAR_Science_Grade5_Masterbook.pdf" },
      { labelAr: "دراسات", labelEn: "Social", href: "/downloads/social-g5/MIHWAR_SocialStudies_Grade5_Masterbook.pdf" },
      { labelAr: "ICT", labelEn: "ICT", href: "/downloads/ict-g5/MIHWAR_ICT_Grade5_Masterbook.pdf" },
    ],
  },
  {
    id: "saudi-curricula",
    category: "school",
    titleAr: "مناهج السعودية (مفتوح)",
    titleEn: "Saudi Arabia Curriculum Samples",
    descAr: "الكتاب الشامل لمنهج السعودية مع دليل المرحلة الابتدائية (الصفوف 1–6) ومواد إثرائية مجانية.",
    descEn: "Open Saudi supplementary masterbook plus the free Primary (Grades 1–6) guide.",
    primaryHref: "/curricula/saudi/resources",
    primaryLabelAr: "صفحة مناهج السعودية",
    primaryLabelEn: "Open Saudi Resources",
    primaryType: "route",
    badgeAr: "🇸🇦 السعودية",
    badgeEn: "🇸🇦 Saudi Arabia",
    images: [
      { src: "/images/saudi_curricula_card.jpg", altAr: "مناهج السعودية", altEn: "Saudi Arabia curricula" },
    ],
    downloads: [
      { labelAr: "الكتاب الشامل", labelEn: "Masterbook", href: "/mihwar-content/curricula/saudi/00_MIHWAR_KSA_Cognitive_Masterbook.pdf" },
      { labelAr: "دليل الابتدائي 1–6", labelEn: "Primary 1–6", href: "/mihwar-content/curricula/saudi/01_Stage_Cognitive_PDFs/01_KSA_Primary_G1_G6_Cognitive.pdf" },
    ],
  },
  {
    id: "uae-curricula",
    category: "school",
    titleAr: "مناهج الإمارات (مفتوح)",
    titleEn: "UAE Curriculum Samples",
    descAr: "الكتاب الشامل لطلبة الإمارات مع دليل الصفوف الأولى (1–4) ومواد إثرائية مجانية واضحة ومباشرة.",
    descEn: "Open UAE supplementary masterbook plus the free Grades 1–4 guide.",
    primaryHref: "/curricula/uae/resources",
    primaryLabelAr: "صفحة مناهج الإمارات",
    primaryLabelEn: "Open UAE Resources",
    primaryType: "route",
    badgeAr: "🇦🇪 الإمارات",
    badgeEn: "🇦🇪 UAE",
    images: [
      { src: "/images/uae_curricula_card.jpg", altAr: "مناهج الإمارات", altEn: "UAE curricula" },
    ],
    downloads: [
      { labelAr: "الكتاب الشامل", labelEn: "Masterbook", href: "/mihwar-content/curricula/uae/00_MIHWAR_UAE_Cognitive_Masterbook.pdf" },
      { labelAr: "دليل الصفوف 1–4", labelEn: "Grades 1–4", href: "/mihwar-content/curricula/uae/01_Stage_Cognitive_PDFs/01_UAE_Cycle1_G1_G4_Identity_STEM.pdf" },
    ],
  },
  {
    id: "gulf-science-labs",
    category: "stories",
    titleAr: "مختبرات العلوم التفاعلية",
    titleEn: "Interactive Science Labs",
    descAr: "4 تجارب تفاعلية (الطفو، الطاقة الشمسية، المقذوفات، الاتزان الكيميائي) مع 12 سؤالًا وتفسيرًا فوريًا.",
    descEn: "4 interactive science simulations with 12 explained practice questions.",
    primaryHref: "/mihwar-content/saudi-uae/index.html",
    primaryLabelAr: "افتح المختبرات الآن",
    primaryLabelEn: "Open Labs Now",
    primaryType: "html",
    badgeAr: "4 تجارب تفاعلية",
    badgeEn: "4 Live Labs",
    images: [
      { src: "/images/science_labs_card.jpg", altAr: "مختبرات العلوم التفاعلية", altEn: "Interactive science laboratories" },
    ],
  },
  {
    id: "musa-story",
    category: "stories",
    titleAr: "قصة سيدنا موسى عليه السلام",
    titleEn: "Story of Prophet Musa (Video + Text)",
    descAr: "مشاهدة سينمائية كاملة داخل الموقع مع النص والمشاهد — جاهزة للعائلة والطلاب بدون تنزيل.",
    descEn: "Watch the full video inside the site alongside the complete Arabic story text.",
    primaryHref: "/school-stories",
    primaryLabelAr: "شاهد واقرأ القصة",
    primaryLabelEn: "Watch & Read",
    primaryType: "route",
    badgeAr: "فيديو + نص",
    badgeEn: "Video + Text",
    images: [
      {
        src: "/prophets-stories/images/musa/musa-complete-story-master-scene.jpg",
        altAr: "قصة سيدنا موسى عليه السلام",
        altEn: "Story of Prophet Musa master scene",
      },
    ],
  },
  {
    id: "prophets-oasis",
    category: "stories",
    titleAr: "واحة قصص الأنبياء الكاملة",
    titleEn: "Prophets Stories Oasis",
    descAr: "مجموعة قصص الأنبياء المصوّرة والصوتية والمكتوبة للأطفال والأسرة في مساحة واحدة هادئة.",
    descEn: "Illustrated, audio, and written prophets stories for families in one serene hub.",
    primaryHref: "/library/prophets-stories",
    primaryLabelAr: "افتح واحة القصص",
    primaryLabelEn: "Open Stories Oasis",
    primaryType: "route",
    badgeAr: "مكتبة مصوّرة",
    badgeEn: "Illustrated Series",
    images: [
      { src: "/prophets-stories/images/ibrahim/04-prophet-ibrahim-sanctuary.jpg", altAr: "سيدنا إبراهيم", altEn: "Prophet Ibrahim" },
      { src: "/prophets-stories/images/nuh/02-prophet-nuh-ark-dawn.jpg", altAr: "سيدنا نوح", altEn: "Prophet Nuh" },
      { src: "/prophets-stories/images/yusuf/05-prophet-yusuf-desert-well.jpg", altAr: "سيدنا يوسف", altEn: "Prophet Yusuf" },
      { src: "/prophets-stories/images/yunus/09-prophet-yunus-sea-light.jpg", altAr: "سيدنا يونس", altEn: "Prophet Yunus" },
    ],
  },
  {
    id: "literary-unified",
    category: "knowledge",
    titleAr: "المكتبة الأدبية والكلاسيكيات",
    titleEn: "Literary Library & Classics",
    descAr: "الأدب العربي والعالمي في مكان واحد: تصفّح المكتبة التفاعلية أو حمّل ملف الكلاسيكيات الشامل PDF.",
    descEn: "Arabic and world classics in one place: browse interactively or download the complete anthology PDF.",
    primaryHref: "/literary-library",
    primaryLabelAr: "افتح المكتبة الأدبية",
    primaryLabelEn: "Open Literary Library",
    primaryType: "route",
    badgeAr: "قراءة + PDF",
    badgeEn: "Read + PDF",
    images: [
      { src: "/images/vintage-library-hero-clean.jpg", altAr: "المكتبة الأدبية الكلاسيكية", altEn: "Classical literary library" },
    ],
    downloads: [
      { labelAr: "ملف الكلاسيكيات PDF", labelEn: "Classics PDF", href: "/downloads/literary-classics/MIHWAR_Literary_Classics_Complete_Library.pdf" },
    ],
  },
  {
    id: "university-pathways",
    category: "knowledge",
    titleAr: "الكليات والمسارات الجامعية الثماني",
    titleEn: "University Pathways (8 Faculties)",
    descAr: "الهندسة، الطب، الصيدلة، الأسنان، الزراعة، الحاسبات والذكاء الاصطناعي، العلوم، والتجارة.",
    descEn: "Engineering, Medicine, Pharmacy, Dentistry, Agriculture, CS & AI, Science, and Commerce.",
    primaryHref: "/university",
    primaryLabelAr: "استعرض الكليات",
    primaryLabelEn: "Explore Faculties",
    primaryType: "route",
    badgeAr: "8 كليات",
    badgeEn: "8 Faculties",
    images: [
      { src: "/images/medical_medicine.jpg", altAr: "كلية الطب", altEn: "Medicine" },
      { src: "/images/market_student_med_eng_1795996066255.jpg", altAr: "الهندسة والطب", altEn: "Engineering & Medicine" },
      { src: "/images/book7_cover_greenhouse_1795991394048.jpg", altAr: "كلية الزراعة", altEn: "Agriculture" },
      { src: "/images/university_business_finance.jpg", altAr: "التجارة والأعمال", altEn: "Commerce & Business" },
    ],
  },
  {
    id: "founder-vision-free",
    category: "careers",
    titleAr: "رؤية مِحور ومؤلفات المؤسس",
    titleEn: "Mihwar Vision & Founder Books",
    descAr: "فلسفة الفهم التطبيقي وتجربة التأسيس مع كتب ومؤلفات المهندس عمرو سليم المتاحة للقراءة.",
    descEn: "Applied-understanding philosophy alongside founder books and publications.",
    primaryHref: "/founder-vision",
    primaryLabelAr: "اقرأ الرؤية والمؤلفات",
    primaryLabelEn: "Read Vision & Books",
    primaryType: "route",
    badgeAr: "فكر ومنهج",
    badgeEn: "Philosophy & Books",
    images: [
      { src: "/images/eng_amr_selim.jpg", altAr: "المهندس عمرو سليم", altEn: "Eng. Amr Selim", position: "object-top" },
      { src: "/images/founder-publications/al-zaraa-allati-arafuha.jpg", altAr: "الزراعة التي أعرفها", altEn: "Founder book cover" },
      { src: "/images/founder-publications/kharait-alqarar-fi-zaman-aldabab.jpg", altAr: "خرائط القرار في زمن الضباب", altEn: "Founder book cover" },
      { src: "/images/founder-publications/khareeta-li-man-baadi.jpg", altAr: "خريطة لمن بعدي", altEn: "Founder book cover" },
    ],
  },
];

const CATEGORIES: { key: CategoryKey; labelAr: string; labelEn: string }[] = [
  { key: "all", labelAr: "الكل", labelEn: "All" },
  { key: "school", labelAr: "المدارس والكتب", labelEn: "Schools & Books" },
  { key: "stories", labelAr: "القصص والمختبرات", labelEn: "Stories & Labs" },
  { key: "knowledge", labelAr: "الأدب والجامعة", labelEn: "Literature & University" },
  { key: "careers", labelAr: "الوظائف والرؤية", labelEn: "Careers & Vision" },
];

function CardMedia({ images, badge, featured }: { images: CardImage[]; badge: string; featured?: boolean }) {
  const gridClass =
    images.length >= 4
      ? "grid grid-cols-2 grid-rows-2 gap-0.5 bg-[#D8E6DE]"
      : images.length === 2
        ? "grid grid-cols-2 gap-0.5 bg-[#D8E6DE]"
        : "";

  return (
    <div className="relative h-48 w-full overflow-hidden bg-[#103F3B]">
      {images.length === 1 ? (
        <img
          src={images[0].src}
          alt={images[0].altAr}
          loading="lazy"
          className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${images[0].position ?? "object-center"}`}
        />
      ) : (
        <div className={`h-full w-full ${gridClass}`}>
          {images.slice(0, 4).map((img, idx) => (
            <img
              key={`${img.src}-${idx}`}
              src={img.src}
              alt={img.altAr}
              loading="lazy"
              className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${img.position ?? "object-center"}`}
            />
          ))}
        </div>
      )}

      <div
        className={`pointer-events-none absolute inset-0 ${
          featured
            ? "bg-gradient-to-t from-[#2C1F00]/80 via-transparent to-[#2C1F00]/20"
            : "bg-gradient-to-t from-[#0C2F2C]/65 via-transparent to-transparent"
        }`}
      />

      <span
        className={`absolute top-3 start-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold shadow-md backdrop-blur-sm ${
          featured
            ? "bg-amber-300 text-[#2C1F00]"
            : "bg-white/92 text-[#134239]"
        }`}
      >
        {featured && <Star size={12} className="fill-[#2C1F00] text-[#2C1F00]" />}
        {badge}
      </span>
    </div>
  );
}

export default function FreeResourcesHubPage({ lang, setLang, user, onLogin }: SharedPageProps) {
  const ar = lang === "ar";
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");

  const visibleCards = useMemo(() => {
    if (activeCategory === "all") return FREE_CARDS;
    return FREE_CARDS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const Arrow = ar ? ArrowLeft : ArrowRight;

  return (
    <SiteShell lang={lang} setLang={setLang} user={user} onLogin={onLogin}>
      <main dir={ar ? "rtl" : "ltr"} className="min-h-screen bg-[#F5F8F5] px-4 py-8 text-[#173D35] sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-[#247D78] hover:text-[#17645A]">
            <ArrowRight size={17} />
            {t(lang, "Back to home", "العودة للرئيسية")}
          </Link>

          <header className="my-6 overflow-hidden rounded-3xl bg-gradient-to-l from-[#0C3532] via-[#155E55] to-[#1E8275] p-6 text-white shadow-[0_14px_42px_rgba(12,53,50,0.22)] sm:p-10">
            <div className="flex flex-wrap items-center gap-3 text-xs font-extrabold tracking-wide text-[#D4F5EA]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1">
                <Sparkles size={14} />
                {t(lang, "100% OPEN & FREE", "مفتوح ومجاني بالكامل")}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/20 px-3 py-1 text-amber-100">
                <Star size={14} className="fill-amber-300 text-amber-300" />
                {t(lang, "Unified by grade & topic", "مجمّع بوضوح حسب الصف والمجال")}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
              {t(lang, "Mihwar Open Library — Free for Everyone", "مكتبة مِحور المفتوحة — مجانًا للجميع")}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-white/90 sm:text-base">
              {t(
                lang,
                "Every grade, country, lab, story collection, and jobs portal is grouped into one clear visual card with direct downloads inside. Zero payment walls, zero scatter.",
                "كل صف وبلد ومختبر وسلسلة قصص وبوابة وظائف مجمّعة في بطاقة واضحة واحدة بصورها الحقيقية وروابط التحميل المباشرة جواها — من غير تشتيت ولا أقفال."
              )}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-300 px-5 py-3 text-sm font-black text-[#2C1F00] shadow-[0_0_28px_rgba(252,211,77,0.45)] transition hover:bg-amber-200"
              >
                <Star size={17} className="fill-[#2C1F00] text-[#2C1F00]" />
                {t(lang, "Explore Jobs Portal", "افتح بوابة الوظائف المشعة")}
                <Arrow size={15} />
              </Link>
              <Link
                href="/curricula"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                <GraduationCap size={17} />
                {t(lang, "Choose School Stage", "اختر مرحلتك الدراسية")}
              </Link>
            </div>
          </header>

          <div className="mb-6 flex flex-wrap items-center gap-2" role="tablist" aria-label={t(lang, "Filter free resources", "تصفية الموارد المجانية")}>
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`rounded-xl px-4 py-2 text-sm font-extrabold transition ${
                    active
                      ? "bg-[#17645A] text-white shadow-sm"
                      : "border border-[#D2E2DA] bg-white text-[#2C554B] hover:border-[#17645A]"
                  }`}
                >
                  {t(lang, cat.labelEn, cat.labelAr)}
                </button>
              );
            })}
          </div>

          <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-label={t(lang, "Open free resources list", "قائمة الموارد المجانية المفتوحة")}>
            {visibleCards.map((item) => {
              const cardClasses = item.featured
                ? "group flex flex-col overflow-hidden rounded-2xl border-2 border-amber-400 bg-gradient-to-br from-amber-50 via-white to-amber-50/70 shadow-[0_0_32px_rgba(245,158,11,0.25)] transition hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(245,158,11,0.38)]"
                : "group flex flex-col overflow-hidden rounded-2xl border border-[#D8E6DE] bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#17645A]/50 hover:shadow-lg";

              return (
                <article key={item.id} className={cardClasses}>
                  <CardMedia
                    images={item.images}
                    badge={t(lang, item.badgeEn, item.badgeAr)}
                    featured={item.featured}
                  />

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h2 className="text-lg font-black leading-snug text-[#13332D]">
                        {t(lang, item.titleEn, item.titleAr)}
                      </h2>
                      <p className="mt-2 text-sm leading-6 text-[#4D6860]">
                        {t(lang, item.descEn, item.descAr)}
                      </p>

                      {item.downloads && item.downloads.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.downloads.map((dl) => (
                            <a
                              key={dl.href}
                              href={dl.href}
                              download
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C6DDD3] bg-[#F2F9F6] px-2.5 py-1.5 text-xs font-extrabold text-[#17645A] transition hover:bg-[#17645A] hover:text-white"
                            >
                              <Download size={13} />
                              <span>{t(lang, dl.labelEn, dl.labelAr)}</span>
                            </a>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-5">
                      {item.primaryType === "route" ? (
                        <Link
                          href={item.primaryHref}
                          className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold transition ${
                            item.featured
                              ? "bg-amber-400 text-[#2C1F00] hover:bg-amber-300"
                              : "bg-[#17645A] text-white hover:bg-[#125148]"
                          }`}
                        >
                          <span>{t(lang, item.primaryLabelEn, item.primaryLabelAr)}</span>
                          <Arrow size={15} />
                        </Link>
                      ) : (
                        <a
                          href={item.primaryHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#17645A] px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#125148]"
                        >
                          <ExternalLink size={15} />
                          <span>{t(lang, item.primaryLabelEn, item.primaryLabelAr)}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </section>

          <section className="mt-10 rounded-3xl border border-[#D8E6DE] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <span className="text-xs font-black tracking-wide text-[#0B6E7A]">
                  {t(lang, "OPTIONAL NEXT STEP", "خطوة اختيارية لمن يرغب في التعمق")}
                </span>
                <h2 className="mt-1 text-2xl font-black text-[#13332D]">
                  {t(lang, "Want full packs or live tutoring?", "تحتاج الحزمة الكاملة أو متابعة معلم؟")}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-[#4D6860]">
                  {t(
                    lang,
                    "Free resources stay free. Paid practical packs, Academy tracks, and 1-on-1 teachers are completely separate options with clear WhatsApp ordering.",
                    "الموارد المجانية ستبقى مجانية بالكامل. أما الحزم التطبيقية المدفوعة والأكاديمية والدروس الخصوصية فهي خيارات مستقلة وواضحة للطلب عبر واتساب."
                  )}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/offers/packs"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#13332D] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#17645A]"
                >
                  {t(lang, "View packs", "استعراض الحزم")}
                  <Arrow size={15} />
                </Link>
                <Link
                  href="/teachers"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#BFD8CB] bg-white px-5 py-3 text-sm font-extrabold text-[#17645A] transition hover:border-[#17645A]"
                >
                  {t(lang, "Browse teachers", "تصفح المعلمين")}
                </Link>
                <a
                  href="https://wa.me/201035075006"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#15803D]"
                >
                  <MessageCircle size={16} />
                  {t(lang, "WhatsApp", "واتساب")}
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>
    </SiteShell>
  );
}
