import { useState } from "react";
import { ArrowUpRight, Check, Copy, Link2 } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { t } from "@/lib/i18n";
import type { SharedPageProps } from "@/pages/Home";

type DirectoryLink = { ar: string; en: string; href: string };
type DirectoryGroup = { ar: string; en: string; links: DirectoryLink[] };

const groups: DirectoryGroup[] = [
  {
    ar: "بوابة التعليم المدرسي والمناهج",
    en: "School learning and curricula",
    links: [
      { ar: "دليل المناهج واختيار البلد والمرحلة", en: "Curricula hub: choose country and stage", href: "/curricula" },
      { ar: "ابتدائي — الصف الأول", en: "Primary — Grade 1", href: "/curricula/primary/1" },
      { ar: "ابتدائي — الصف الثاني", en: "Primary — Grade 2", href: "/curricula/primary/2" },
      { ar: "ابتدائي — الصف الثالث", en: "Primary — Grade 3", href: "/curricula/primary/3" },
      { ar: "ابتدائي — الصف الرابع", en: "Primary — Grade 4", href: "/curricula/primary/4" },
      { ar: "ابتدائي — الصف الخامس", en: "Primary — Grade 5", href: "/curricula/primary/5" },
      { ar: "ابتدائي — الصف السادس", en: "Primary — Grade 6", href: "/curricula/primary/6" },
      { ar: "مسار الصف الثالث الابتدائي", en: "Grade 3 focused path", href: "/curricula/grade-3" },
      { ar: "مسار الصف الرابع الابتدائي", en: "Grade 4 focused path", href: "/curricula/grade-4" },
      { ar: "الصف الخامس — اللغة العربية", en: "Grade 5 — Arabic", href: "/curricula/grade-5/arabic" },
      { ar: "الصف الخامس — اللغة الإنجليزية", en: "Grade 5 — English", href: "/curricula/grade-5/english" },
      { ar: "الصف الخامس — الرياضيات", en: "Grade 5 — Mathematics", href: "/curricula/grade-5/math" },
      { ar: "الصف الخامس — العلوم", en: "Grade 5 — Science", href: "/curricula/grade-5/science" },
      { ar: "الصف الخامس — الدراسات الاجتماعية", en: "Grade 5 — Social studies", href: "/curricula/grade-5/social-studies" },
      { ar: "الصف الخامس — تكنولوجيا المعلومات والاتصالات", en: "Grade 5 — ICT", href: "/curricula/grade-5/ict" },
    ],
  },
  {
    ar: "الإعدادي والثانوي",
    en: "Preparatory and secondary",
    links: [
      { ar: "بوابة المرحلة الإعدادية", en: "Preparatory stage hub", href: "/curricula?country=egypt&stage=prep" },
      { ar: "الإعدادي — الصف الأول", en: "Preparatory — Grade 1", href: "/curricula/preparatory?grade=prep1" },
      { ar: "الإعدادي — الصف الثاني", en: "Preparatory — Grade 2", href: "/curricula/preparatory?grade=prep2" },
      { ar: "الإعدادي — الصف الثالث والشهادة الإعدادية", en: "Preparatory — Grade 3 / certificate", href: "/curricula/preparatory?grade=prep3" },
      { ar: "المسار الإعدادي العام", en: "Preparatory learning path", href: "/curricula/preparatory" },
      { ar: "بوابة المرحلة الثانوية", en: "Secondary stage hub", href: "/curricula?country=egypt&stage=secondary" },
      { ar: "الثانوية العامة", en: "General secondary", href: "/thanawiya?country=egypt" },
      { ar: "موارد المنهج الإماراتي", en: "UAE curriculum resources", href: "/curricula/uae/resources" },
      { ar: "موارد المنهج السعودي", en: "Saudi curriculum resources", href: "/curricula/saudi/resources" },
    ],
  },
  {
    ar: "الجامعة والكليات",
    en: "University and faculties",
    links: [
      { ar: "بوابة المسارات الجامعية", en: "University pathways", href: "/university" },
      { ar: "مكتبة المناهج الجامعية", en: "University curriculum library", href: "/curricula/university-library" },
      { ar: "الهندسة", en: "Engineering", href: "/curricula/university-library?college=engineering" },
      { ar: "الزراعة والهندسة الزراعية", en: "Agriculture and agricultural engineering", href: "/curricula/university-library?college=agriculture" },
      { ar: "الطب البشري", en: "Medicine", href: "/curricula/university-library?college=medicine" },
      { ar: "طب الأسنان", en: "Dentistry", href: "/curricula/university-library?college=dentistry" },
      { ar: "الصيدلة", en: "Pharmacy", href: "/curricula/university-library?college=pharmacy" },
      { ar: "الحاسبات والذكاء الاصطناعي", en: "Computing and artificial intelligence", href: "/curricula/university-library?college=computers" },
      { ar: "العلوم", en: "Science", href: "/curricula/university-library?college=science" },
      { ar: "التجارة وإدارة الأعمال", en: "Commerce and business", href: "/curricula/university-library?college=commerce" },
      { ar: "مناهج مِحور — مسارات جامعية", en: "Mihwar curricula — university tracks", href: "/curricula/mihwar?tab=university" },
    ],
  },
  {
    ar: "الأكاديمية والكورسات والعروض",
    en: "Academy, courses, and offers",
    links: [
      { ar: "الأكاديمية التطبيقية", en: "Applied academy", href: "/academy" },
      { ar: "دبلومة Agri", en: "Agri diploma", href: "/academy/agri-diploma" },
      { ar: "منهجية التعلّم", en: "Learning methodology", href: "/academy/methodology" },
      { ar: "عروض الكورسات", en: "Course offers", href: "/offers" },
      { ar: "باقات العروض", en: "Offer bundles", href: "/offers/packs" },
      { ar: "عرض COM-01", en: "COM-01 offer", href: "/offers/com-01" },
      { ar: "عرض COM-02", en: "COM-02 offer", href: "/offers/com-02" },
      { ar: "عرض COM-04", en: "COM-04 offer", href: "/offers/com-04" },
      { ar: "أدوات مِحور", en: "Mihwar tools", href: "/tools" },
    ],
  },
  {
    ar: "المكتبات والموارد المتخصصة",
    en: "Libraries and specialist resources",
    links: [
      { ar: "المكتبة التعليمية", en: "Learning library", href: "/library" },
      { ar: "مجموعة الكتب", en: "Books suite", href: "/books-suite" },
      { ar: "المكتبة الأدبية", en: "Literary library", href: "/literary-library" },
      { ar: "قصص الأنبياء", en: "Prophets’ stories", href: "/library/prophets-stories" },
      { ar: "دليل المقررات والموارد التخصصية", en: "Specialist courses & resources", href: "/catalog/imported" },
      { ar: "موارد وأدوات مِحور المتخصصة — المجموعات الأربع الجديدة", en: "Mihwar specialist resources — four new collections", href: "/resources" },
      { ar: "مختبرات الزراعة الحديثة AgriTech", en: "AgriTech modern agriculture labs", href: "/mihwar-content/agri-labs/index.html" },
      { ar: "الطب البديل والتاريخي (مستكشف تفاعلي)", en: "Alternative & historical medicine explorer", href: "/mihwar-content/resource-packs/alternative-historical-medicine/Mehwar_Alternative_Explorer.html" },
      { ar: "الوحدات الطبية التسع (مستكشف تفاعلي)", en: "Nine medical-learning modules explorer", href: "/mihwar-content/resource-packs/uncharted-9-modules/Mehwar_Uncharted_Explorer.html" },
      { ar: "تطبيق الحاسبات التفاعلية لكل التخصصات", en: "Interactive multi-discipline calculators", href: "/mihwar-content/resource-packs/all-disciplines-toolkit/حاسبات-وجداول-كل-التخصصات-والإنجاز/01-تطبيق-الحاسبات-التفاعلية-لكل-التخصصات.html" },
      { ar: "جداول Excel وقوالب الإنجاز للطباعة", en: "Excel CSV & printable schedules", href: "/mihwar-content/resource-packs/all-disciplines-toolkit/index.html" },
    ],
  },
  {
    ar: "مسارات وخدمات عامة",
    en: "Other public pathways and services",
    links: [
      { ar: "مسارات مِحور", en: "Mihwar pathways", href: "/paths" },
      { ar: "اكتشف مِحور", en: "Discover Mihwar", href: "/discover" },
      { ar: "المعلمون والدروس", en: "Teachers and lessons", href: "/teachers" },
      { ar: "التقييمات", en: "Reviews", href: "/reviews" },
      { ar: "مركز الهندسة", en: "Engineering hub", href: "/engineering-hub" },
      { ar: "مكتب هندسة الذكاء الاصطناعي", en: "AI engineering office", href: "/ai-engineering-office" },
      { ar: "رؤية المؤسس", en: "Founder’s vision", href: "/founder-vision" },
      { ar: "تواصل معنا", en: "Contact Mihwar", href: "/contact" },
    ],
  },
];

export default function PlatformLinksPage({ lang, setLang, user, onLogin }: SharedPageProps) {
  const [copied, setCopied] = useState(false);
  const ar = lang === "ar";

  const copyDirectoryLink = async () => {
    const url = `${window.location.origin}/links`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt(ar ? "انسخ رابط الدليل:" : "Copy the directory link:", url);
    }
  };

  return (
    <SiteShell lang={lang} setLang={setLang} user={user} onLogin={onLogin}>
      <main dir={ar ? "rtl" : "ltr"} className="min-h-screen bg-[#F5F8F6] px-4 py-8 text-[#173D3B] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-7">
          <header className="rounded-3xl bg-gradient-to-l from-[#0B3438] via-[#0D5960] to-[#218D87] p-6 text-white shadow-lg sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm font-black tracking-wide text-[#BDEFE4]"><Link2 size={18} aria-hidden="true" /> MIHWAR · {t(lang, "ONE-PAGE DIRECTORY", "دليل المنصة")}</div>
              <button type="button" onClick={copyDirectoryLink} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-extrabold text-[#175451] shadow-sm transition hover:bg-[#EAF8F2]">
                {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
                {copied ? t(lang, "Link copied", "تم نسخ الرابط") : t(lang, "Copy this page link", "انسخ رابط الصفحة")}
              </button>
            </div>
            <h1 className="mt-5 text-3xl font-black sm:text-4xl">{t(lang, "All Mihwar links in one place", "كل روابط مِحور في صفحة واحدة")}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-white/85">
              {t(lang, "A single shareable directory for school stages, university faculties, courses, libraries, tools, and the specialist collections. Open it, then choose the section you need.", "دليل واحد قابل للمشاركة يجمع روابط المراحل الدراسية والكليات الجامعية والكورسات والمكتبات والأدوات والمجموعات المتخصصة. افتح الصفحة واختار القسم اللي تحتاجه.")}
            </p>
          </header>

          <section className="grid gap-5 md:grid-cols-2" aria-label={t(lang, "Mihwar public links", "روابط مِحور العامة")}>
            {groups.map((group) => (
              <article key={group.ar} className="rounded-2xl border border-[#D9E7DF] bg-white p-5 shadow-sm">
                <h2 className="mb-4 border-b border-[#E7EFEA] pb-3 text-xl font-black text-[#175451]">{ar ? group.ar : group.en}</h2>
                <ul className="space-y-1.5">
                  {group.links.map((item) => (
                    <li key={item.href}>
                      <a href={item.href} className="group flex min-h-10 items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm font-bold text-[#315D52] transition hover:bg-[#EFF8F4] hover:text-[#0D5960]">
                        <span>{ar ? item.ar : item.en}</span>
                        <ArrowUpRight size={15} className="shrink-0 opacity-50 transition group-hover:opacity-100" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <footer className="border-t border-[#D9E7DF] pt-5 text-center text-sm leading-7 text-[#607A71]">
            {t(lang, "This directory gathers currently published public sections; some pages show content based on the stage or faculty you select.", "هذه الصفحة تجمع روابط الأقسام العامة المنشورة حاليًا؛ بعض الصفحات تعرض محتوى حسب المرحلة أو الكلية التي تختارها.")}
          </footer>
        </div>
      </main>
    </SiteShell>
  );
}
