import React from "react";
import { ArrowLeft, BookOpen, BookOpenCheck, Briefcase, Cpu, Download, GraduationCap, Library, Sprout, UsersRound, Award, Brain, Globe, FlaskConical, Calculator, Search, University, Languages, Atom, Dna, Microscope, Mountain, Compass, HeartHandshake, Wrench, Landmark, Sparkles, Star } from "lucide-react";
import { Link, useLocation } from "wouter";
import SiteShell from "@/components/SiteShell";
import { PWAInstallButton } from "@/features/mihwar-suite/components/PWAInstallButton";
import { UNIVERSITY_PATHWAYS } from "@/lib/university-pathways";
import type { CurrentUser } from "@/lib/types";
import type { Language } from "@/lib/i18n";
import "@/styles/landing-hero.css";
import "@/styles/landing-modern.css";
import "@/styles/planetary-home.css";

export const subjects = [
  { en: "Arabic", ar: "اللغة العربية", icon: BookOpen },
  { en: "English", ar: "اللغة الإنجليزية", icon: Languages },
  { en: "Mathematics", ar: "الرياضيات", icon: Calculator },
  { en: "Physics", ar: "الفيزياء", icon: Atom },
  { en: "Chemistry", ar: "الكيمياء", icon: FlaskConical },
  { en: "Biology", ar: "الأحياء", icon: Dna },
  { en: "Geology", ar: "الجيولوجيا", icon: Mountain },
  { en: "General Science", ar: "العلوم", icon: Microscope },
  { en: "History", ar: "التاريخ", icon: Landmark },
  { en: "Geography", ar: "الجغرافيا", icon: Compass },
  { en: "Social Studies", ar: "الدراسات الاجتماعية", icon: UsersRound },
  { en: "Philosophy & Logic", ar: "الفلسفة والمنطق", icon: Brain },
  { en: "Psychology & Sociology", ar: "علم النفس والاجتماع", icon: HeartHandshake },
  { en: "Computer Science & AI", ar: "الحاسب والذكاء الاصطناعي", icon: Cpu },
  { en: "Skills", ar: "المهارات", icon: Award },
  { en: "Tools", ar: "الأدوات", icon: Wrench },
] as const;

export type SharedPageProps = {
  lang: Language;
  setLang: (language: Language) => void;
  user: CurrentUser | null;
  onLogin: () => void;
};

type Icon = React.ComponentType<{ size?: number; strokeWidth?: number }>;
type LinkCardProps = { href: string; badge: string; title: string; description: string; icon: Icon; tone: "teal" | "emerald" | "rose" | "cyan" | "amber" };

function LinkCard({ href, badge, title, description, icon: Icon, tone }: LinkCardProps) {
  return <Link href={href} className={`mihwar-modern-card mihwar-card-${tone} group`}>
    <div className="mihwar-card-top"><span className="mihwar-card-badge">{badge}</span><span className="mihwar-card-icon"><Icon size={24} strokeWidth={1.7}/></span></div>
    <h3>{title}</h3><p>{description}</p><span className="mihwar-card-link">استكشف <ArrowLeft size={16}/></span>
  </Link>;
}

const secondarySections = [
  { title: "المناهج والموارد التعليمية", items: [
    ["/curricula", "دليل المناهج الدراسية", "مصر والسعودية والإمارات · من الابتدائي حتى الثانوي، والمتاح يظهر داخل كل صف", GraduationCap],
    ["/catalog/imported", "فهرس الموارد الجامعية والمهنية", "الكليات والمقررات والمحاضرات والأدوات", BookOpen],
    ["/catalog/imported?tab=agri", "الدبلومة الزراعية التطبيقية", "6 كورسات · 24 وحدة · 72 درسًا", Sprout],
    ["/catalog/imported?tab=tools", "الأدوات المهنية", "موارد الهندسة والطب والصيدلة", Wrench],
  ]},
  { title: "المكتبات والمعرفة", items: [
    ["/books-suite", "المكتبة العامة والمخطوطات", "كتب ومراجع ومساحات قراءة", BookOpen],
    ["/literary-library", "المكتبة الأدبية والتراث", "الأدب العربي والعالمي ومسارات القراءة", Library],
    ["/founder-vision", "رؤية المؤسس ومؤلفاته", "فلسفة مِحور والكتب الأصلية", Brain],
  ]},
  { title: "العلوم والاستدامة", items: [
    ["/curricula/mihwar?tab=agritech", "الزراعة والأنظمة الحية", "AgriTech والبيوت المحمية والأنظمة الإنتاجية", Sprout],
    ["/ai-engineering-office", "الذكاء الاصطناعي والمهارات", "أدوات رقمية وتطبيقات عملية", Cpu],
    ["/marketplace/agritech", "سوق مِحور", "تسوّق واكتشف منتجات وأدوات مختارة", Globe],
  ]},
  { title: "المجتمع والأنشطة", items: [
    ["/discover", "المسابقات والاستكشاف", "اكتشف مساحات مِحور ومبادراته", Award],
    ["/marketplace/students", "سوق الطلاب", "أدوات الدراسة والتخصصات", GraduationCap],
    ["/tools", "مركز المذاكرة وإدارة العملاء والميزانية", "أدوات تنظيم الدراسة والعمل الحر والمحتوى", Wrench],
    ["/contact", "تواصل مع مِحور", "الاستفسارات والشراكات", UsersRound],
  ]},
] as const;

const horizonPillars = [
  { href: "/curricula", title: "التعليم والمعرفة", description: "مناهج مصر والسعودية والإمارات، كتب وملفات مجانية", icon: GraduationCap, tone: "teal", external: false },
  { href: "/engineering-hub", title: "الخدمات المهنية", description: "حاسبات تفاعلية، هندسة ومياه، ومكتب ذكي", icon: Wrench, tone: "teal", external: false },
  { href: "/mihwar-content/agri-labs/index.html", title: "الزراعة والابتكار", description: "مختبرات الري والصوب والأجريتك التفاعلية", icon: Sprout, tone: "teal", external: true },
  { href: "/careers", title: "الوظائف وسوق العمل", description: "فرص مجمّعة في الزراعة والهندسة والتعليم", icon: Star, tone: "amber", external: false },
] as const;

const realStats = [
  { href: "/library/prophets-stories", value: "12", label: "قصة أنبياء بالصوت والنص" },
  { href: "/curricula/university-library", value: "8", label: "كليات جامعية ومقرراتها" },
  { href: "/curricula/primary/5", value: "6", label: "مواد تفاعلية للصف الخامس" },
  { href: "/resources", value: "11", label: "تخصصًا في الحاسبات والجدولة" },
] as const;

const institutionPaths = [
  { href: "/curricula", number: "01", title: "طلاب وأولياء أمور", description: "مناهج مصر والسعودية والإمارات، كتب مجانية، قصص الأنبياء، ومراجعات منظمة مع استوديو الامتحانات التفاعلي.", action: "ادخل مسار المدارس", icon: GraduationCap, tone: "teal" },
  { href: "/university", number: "02", title: "جامعات وخريجون", description: "خريطة الكليات الثماني، المكتبة الأدبية المجانية، وموارد التخرج وبناء السيرة الذاتية.", action: "ادخل مسار الجامعات", icon: University, tone: "emerald" },
  { href: "/academy", number: "03", title: "مهنيون وهندسة وزراعة", description: "أكاديمية الفهم التطبيقي، المكتب الهندسي بالذكاء الاصطناعي، والأجريتك وسوق الأدوات.", action: "ادخل المسار التطبيقي", icon: Cpu, tone: "cyan" },
] as const;

const SMART_SEARCH_INDEX = [
  { href: "/curricula", title: "المناهج الدراسية (مدارس)", subtitle: "ابتدائي · إعدادي · ثانوي (مصر، السعودية، الإمارات)", keywords: ["منهج", "مناهج", "مدرسة", "مدارس", "ابتدائي", "اعدادي", "ثانوي", "عربي", "انجليزي", "رياضيات", "علوم", "فيزياء", "كيمياء", "أحياء"] },
  { href: "/university", title: "التعليم الجامعي والكليات", subtitle: "الكليات والمقررات والمراجعات الجامعية", keywords: ["جامعة", "جامعي", "كلية", "كليات", "مقرر", "محاضرات"] },
  { href: "/catalog/imported?tab=agri", title: "الدبلومة الزراعية التطبيقية", subtitle: "6 كورسات عملية · 24 وحدة · 72 درسًا", keywords: ["زراعة", "زراعي", "زراعية", "دبلومة", "ري", "بيوت محمية", "لاندسكيب", "اجريتك"] },
  { href: "/technical-office-studio", title: "استوديو المكتب الفني والذكاء الاصطناعي", subtitle: "كتاب 30 فصلًا · R-C-I-K-O-V · BOQ · CRS · RFI", keywords: ["مكتب فني", "technical office", "boq", "crs", "rfi", "مواصفات", "شوب دروينج", "ai-to-01", "كتاب المكتب الفني"] },
  { href: "/ai-engineering-office", title: "المكتب الهندسي والذكاء الاصطناعي", subtitle: "استشارات هندسية، أدوات AI، وحلول رقمية", keywords: ["هندسة", "مهندس", "مكتب", "ذكاء", "اصطناعي", "ai", "برمجة", "تكنولوجيا"] },
  { href: "/books-suite", title: "المكتبة والكتب والمخطوطات", subtitle: "كتب ومراجع أصلية ومساحات قراءة", keywords: ["كتاب", "كتب", "مكتبة", "مراجع", "قراءة", "مخطوطات"] },
  { href: "/careers", title: "بوابة الوظائف وسوق العمل", subtitle: "فرص عمل محدثة وتأهيل الخريجين", keywords: ["وظيفة", "وظائف", "شغل", "عمل", "خريج", "خريجين", "توظيف"] },
  { href: "/offers", title: "العروض والباقات التجارية", subtitle: "أحدث العروض والخصومات والباقات الشاملة", keywords: ["عرض", "عروض", "باقة", "باقات", "سعر", "أسعار", "خصم", "اشتراك"] },
  { href: "/teachers", title: "دليل المعلمين والخبراء (قريبًا)", subtitle: "قيد التجهيز — يمكنك التقديم للانضمام كمعلم الآن", keywords: ["معلم", "مدرس", "دكتور", "أستاذ", "شرح"] },
] as const;

export default function HomePage({ lang, setLang, user, onLogin }: SharedPageProps) {
  const [, navigate] = useLocation();
  const [query, setQuery] = React.useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const searchMatches = React.useMemo(() => {
    if (!normalizedQuery) return [];
    return SMART_SEARCH_INDEX.filter(
      item =>
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.subtitle.toLowerCase().includes(normalizedQuery) ||
        item.keywords.some(k => normalizedQuery.includes(k) || k.includes(normalizedQuery))
    ).slice(0, 5);
  }, [normalizedQuery]);

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const value = query.trim();
    if (!value) {
      navigate("/paths");
      return;
    }
    if (searchMatches.length > 0) {
      navigate(searchMatches[0].href);
      return;
    }
    navigate(`/teachers?query=${encodeURIComponent(value)}`);
  };
  const ar = lang === "ar";

  return <SiteShell lang={lang} setLang={setLang} user={user} onLogin={onLogin}>
    <main className="mihwar-modern-home mihwar-commercial-home mihwar-planetary-home" dir={ar ? "rtl" : "ltr"}>
      <section className="mihwar-horizon-hero mihwar-brand-orbit-hero" aria-labelledby="mihwar-horizon-title">
        <div className="mihwar-orbit-atmosphere" aria-hidden="true" />
        <div className="mihwar-orbit-stage" aria-hidden="true">
          <div className="mihwar-orbit-halo" />
          <div className="mihwar-orbit-ring" />
          <div className="mihwar-orbit-sphere">
            <img
              className="mihwar-orbit-earth-img"
              src="/images/mihwar-earth-logo.webp"
              alt="كرة مِحور الأرضية المضيئة وهي تدور"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="mihwar-orbit-rim" />
        </div>
        <div className="mihwar-horizon-scrim" aria-hidden="true" />

        <div className="mihwar-horizon-shell">
          <div className="mihwar-horizon-copy">
            <span className="mihwar-horizon-kicker">مِحور · MIHWAR · منظومة المعرفة والتطبيق</span>
            <h1 id="mihwar-horizon-title">نفهم لندرك.. وندرك لنصبح أكثر وعيًا.</h1>
            <p className="mihwar-horizon-subtitle">
              مِحور منصة معرفية عملية تنظّم المناهج المفتوحة، الخدمات الهندسية، مختبرات الزراعة الذكية، وبوابة الوظائف في مسارات واضحة ومباشرة.
            </p>

            <div className="mihwar-horizon-search-wrap">
              <form className="mihwar-planetary-search" onSubmit={submitSearch}>
                <Search size={18} aria-hidden="true" />
                <input
                  value={query}
                  onChange={event => setQuery(event.target.value)}
                  placeholder="عايز إيه النهارده؟ ابحث عن منهج، كتاب، حاسبة، وظيفة..."
                  aria-label="البحث في منصة محور"
                />
                <button type="submit">
                  ابحث <ArrowLeft size={15} />
                </button>
              </form>
              {searchMatches.length > 0 && (
                <div className="mihwar-search-dropdown">
                  {searchMatches.map(item => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-right transition last:border-b-0 hover:bg-[#123F43]"
                    >
                      <div>
                        <div className="text-sm font-bold text-white">{item.title}</div>
                        <div className="text-xs text-[#9FE3D5]">{item.subtitle}</div>
                      </div>
                      <ArrowLeft size={15} className="shrink-0 text-[#7AC8B8]" />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="mihwar-horizon-actions">
              <Link
                href="/technical-office-studio"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-[#e6c36a]/90 bg-[#e6c36a] px-5 py-2.5 text-sm font-black text-[#121006] shadow-[0_6px_22px_rgba(230,195,106,0.34)] transition hover:bg-[#f0d386]"
              >
                <Cpu size={15} />
                <span>دليل المكتب الفني والذكاء الاصطناعي</span>
                <ArrowLeft size={15} />
              </Link>
              <Link
                href="/free"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-[#5EEAD4]/80 bg-[#0F766E] px-5 py-2.5 text-sm font-black text-white shadow-[0_6px_22px_rgba(15,118,110,0.45)] transition hover:bg-[#115E59]"
              >
                <Sparkles size={15} />
                <span>المكتبة المفتوحة مجانًا</span>
                <ArrowLeft size={15} />
              </Link>
              <Link
                href="/careers"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-amber-300/90 bg-gradient-to-l from-amber-400 via-yellow-300 to-amber-400 px-4 py-2.5 text-sm font-black text-[#2C1F00] shadow-[0_6px_22px_rgba(245,158,11,0.38)] transition hover:brightness-105"
              >
                <Star size={15} className="fill-[#2C1F00] text-[#2C1F00]" />
                <span>بوابة الوظائف</span>
              </Link>
              <a
                href="/exam-studio/index.html"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-rose-200/90 bg-gradient-to-l from-rose-600 via-rose-500 to-orange-500 px-4 py-2.5 text-sm font-black text-white shadow-[0_0_24px_rgba(244,63,94,0.62)] transition hover:shadow-[0_0_34px_rgba(251,113,133,0.85)]"
              >
                <BookOpenCheck size={15} />
                <span>مراجعات الامتحانات 2026</span>
                <ArrowLeft size={14} />
              </a>
              <Link
                href="/paths"
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-bold text-[#E6F7F5] backdrop-blur-sm transition hover:border-[#7EE4D6]/60 hover:bg-white/15"
              >
                <span>خريطة المسارات</span>
                <ArrowLeft size={14} />
              </Link>
              <PWAInstallButton />
            </div>
          </div>

          <nav className="mihwar-horizon-pillars" aria-label="أعمدة منصة مِحور الرئيسية">
            {horizonPillars.map(({ href, title, description, icon: Icon, tone, external }) => {
              const cardClass = `mihwar-pillar-card ${tone === "amber" ? "mihwar-pillar-amber" : ""}`;
              const cardBody = (
                <>
                  <div className="mihwar-pillar-top">
                    <span className="mihwar-pillar-icon" aria-hidden="true">
                      <Icon size={21} strokeWidth={1.8} />
                    </span>
                    <ArrowLeft className="mihwar-pillar-arrow" size={16} aria-hidden="true" />
                  </div>
                  <div className="mihwar-pillar-copy">
                    <strong>{title}</strong>
                    <small>{description}</small>
                  </div>
                </>
              );
              return external ? (
                <a key={href} href={href} className={cardClass}>
                  {cardBody}
                </a>
              ) : (
                <Link key={href} href={href} className={cardClass}>
                  {cardBody}
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      <section className="mihwar-real-stats" aria-label="أرقام فعلية داخل منصة مِحور">
        <div className="mihwar-real-stats-inner">
          {realStats.map(({ href, value, label }) => (
            <Link key={href} href={href} className="mihwar-real-stat">
              <strong>{value}</strong>
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#040b18] px-4 py-5 sm:px-6" aria-label="أحدث إضافة في مِحور">
        <div className="mx-auto mb-3 flex max-w-[1240px] flex-col gap-4 rounded-2xl border border-emerald-300/60 bg-gradient-to-l from-[#072924]/95 via-[#061D22]/95 to-[#171307]/95 px-5 py-4 text-white shadow-[0_0_32px_rgba(16,185,129,0.2)] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#e6c36a]/55 bg-[#0c352f] text-[#e6c36a]">
              <Cpu size={23} />
            </span>
            <div>
              <div className="text-xs font-bold text-[#e6c36a]">الإصدار الرئيسي · Mihwar Technical Office &amp; AI Studio</div>
              <h2 className="text-base font-black text-white sm:text-lg">
                نظام المكتب الفني بالذكاء الاصطناعي (30 فصلًا · R-C-I-K-O-V · BOQ وCRS وRFI)
              </h2>
            </div>
          </div>
          <Link
            href="/technical-office-studio"
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#e6c36a]/80 bg-[#e6c36a] px-4 py-2 text-xs font-black text-[#121006] transition hover:bg-[#f0d386]"
          >
            <span>معاينة الكتاب والأسعار</span>
            <ArrowLeft size={14} />
          </Link>
        </div>
        <div className="mx-auto flex max-w-[1240px] flex-col gap-4 rounded-2xl border border-rose-400/55 bg-gradient-to-l from-[#2A0E1B]/95 via-[#1C0F24]/95 to-[#0B172A]/95 px-5 py-4 text-white shadow-[0_0_32px_rgba(244,63,94,0.22)] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-rose-500 to-orange-400 text-white shadow-[0_0_20px_rgba(244,63,94,0.55)]">
              <BookOpenCheck size={23} />
            </span>
            <div>
              <div className="text-xs font-bold text-rose-300">جديد · استوديو مراجعات الامتحانات 2026</div>
              <h2 className="text-base font-black text-white sm:text-lg">
                ابتدائي وإعدادي (6 صفوف · 180 سؤالًا بالتفسير · بطاقات 3D · محاكي لجنة)
              </h2>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <a
              href="/exam-studio/index.html"
              className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-l from-rose-500 to-orange-500 px-4 py-2 text-xs font-black text-white shadow-[0_0_18px_rgba(244,63,94,0.45)] transition hover:brightness-110"
            >
              <span>افتح الاستوديو للمعاينة</span>
              <ArrowLeft size={14} />
            </a>
            <a
              href="/downloads/mihwar-exam-revisions-2026.zip"
              download="mihwar-exam-revisions-2026.zip"
              className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-rose-300/60 bg-white/10 px-4 py-2 text-xs font-black text-rose-50 transition hover:bg-white/20"
            >
              <Download size={14} />
              <span>تحميل مراجعات الامتحانات</span>
            </a>
          </div>
        </div>
        <div className="mx-auto mt-3 flex max-w-[1240px] flex-col gap-4 rounded-2xl border border-amber-300/60 bg-gradient-to-l from-[#0B2D30]/95 via-[#092126]/95 to-[#1A1608]/95 px-5 py-4 text-white shadow-[0_0_28px_rgba(230,195,106,0.2)] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <img
              src="/images/eng_amr_selim.jpg"
              alt="عمرو عبدالشافي سليم — مؤسس مِحور"
              referrerPolicy="no-referrer"
              className="h-12 w-12 shrink-0 rounded-xl border border-amber-300/70 object-cover object-top"
            />
            <div>
              <div className="text-xs font-bold text-amber-300">محدّث · الملف المهني والفكري للمؤسس</div>
              <h2 className="text-base font-black text-white sm:text-lg">
                عمرو عبدالشافي سليم — 18 مشروعًا هندسيًا · شهادات دولية · 52 إصدارًا PDF
              </h2>
            </div>
          </div>
          <Link
            href="/founder-vision"
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-amber-200/80 bg-gradient-to-l from-amber-400 via-yellow-300 to-amber-400 px-4 py-2 text-xs font-black text-[#1E1603] shadow-[0_0_18px_rgba(251,191,36,0.38)] transition hover:brightness-105"
          >
            <span>افتح صفحة المؤسس</span>
            <ArrowLeft size={14} />
          </Link>
        </div>
      </section>

      <section className="mihwar-institution-paths" aria-labelledby="mihwar-institution-title">
        <div className="mihwar-institution-intro">
          <span className="mihwar-section-kicker">مؤسسة مِحور التعليمية</span>
          <h2 id="mihwar-institution-title">اختر موقعك في رحلة المعرفة</h2>
          <p>لا تحتاج إلى فهم كل المنصة من البداية. اختر ما يناسبك، وسنفتح لك المسار الأقرب إلى احتياجك.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {institutionPaths.map(({ href, number, title, description, action, icon: Icon, tone }) => <Link href={href} key={number} className={`mihwar-institution-card mihwar-institution-${tone}`}>
            <span className="mihwar-institution-number">{number}</span>
            <span className="mihwar-institution-icon"><Icon size={25} strokeWidth={1.7}/></span>
            <span className="mihwar-institution-copy"><strong>{title}</strong><small>{description}</small></span>
            <span className="mihwar-institution-action">{action}<ArrowLeft size={15}/></span>
          </Link>)}
        </div>
        <div className="mx-auto mt-6 max-w-5xl">
          <Link
            href="/careers"
            className="group relative flex flex-col gap-4 overflow-hidden rounded-3xl border-2 border-amber-400/90 bg-[#1F1704] p-6 text-white shadow-[0_0_40px_rgba(245,158,11,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_0_52px_rgba(251,191,36,0.45)] sm:flex-row sm:items-center sm:justify-between sm:p-7"
          >
            <img
              src="/images/careers_portal_card.jpg"
              alt="بوابة الوظائف في الهندسة والزراعة والتعليم"
              className="absolute inset-0 h-full w-full object-cover opacity-45 transition duration-500 group-hover:scale-105 group-hover:opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#1F1704]/92 via-[#2A1E05]/78 to-[#122624]/82" />
            <div className="relative flex items-center gap-4">
              <span className="relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-yellow-200 via-amber-400 to-amber-500 text-[#2C1F00] shadow-[0_0_28px_rgba(251,191,36,0.45)]">
                <Star size={30} className="fill-[#2C1F00] text-[#2C1F00]"/>
              </span>
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-black tracking-wide text-amber-300">
                  <Briefcase size={14}/> نجمة الوظائف وسوق العمل
                </span>
                <h3 className="mt-1 text-xl font-black text-white sm:text-2xl">بوابة الوظائف المفتوحة للجميع</h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-6 text-amber-50/90">
                  فرص مجمّعة في الزراعة والري واللاندسكيب، الهندسة، التعليم، والخريجين الجدد — تصفية سريعة حسب البلد والتخصص مجانًا.
                </p>
              </div>
            </div>
            <span className="relative inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-amber-300 px-6 py-3.5 text-sm font-black text-[#2C1F00] shadow-[0_0_24px_rgba(252,211,77,0.5)] transition group-hover:bg-amber-200">
              استكشف الوظائف <ArrowLeft size={16}/>
            </span>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="mihwar-digital-offers-title">
        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div><span className="text-xs font-black tracking-[.2em] text-amber-600">MIHWAR DIGITAL OFFERS</span><h2 id="mihwar-digital-offers-title" className="mt-2 text-2xl font-black text-slate-900 dark:text-white sm:text-3xl">منتجات رقمية عملية.. جاهزة للاستخدام</h2><p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">حقائب مستقلة للطلاب والمهندسين وصنّاع المحتوى وأصحاب المشروعات، بعيدًا عن مكتبة المناهج والمقررات التعليمية.</p></div>
          <div className="flex flex-wrap gap-3">
            <Link href="/offers" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-teal-800 dark:bg-teal-700 dark:hover:bg-teal-600">استكشف كل العروض <ArrowLeft size={16}/></Link>
            <Link href="/offers/packs" className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-5 py-3 text-sm font-extrabold text-amber-900 transition hover:border-amber-500 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200">الحزم الجديدة <ArrowLeft size={16}/></Link>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <Link href="/offers/com-01" className="group rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-amber-900 dark:from-amber-950/40 dark:to-slate-900"><span className="text-xs font-black text-amber-700 dark:text-amber-300">مسار مصر · للطلاب وأولياء الأمور</span><h3 className="mt-3 text-lg font-black text-slate-900 dark:text-white">كبسولات الإنقاذ السريع للامتحانات</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">مراجعات للابتدائي والإعدادي والثانوي، وبنك أسئلة وعرض مراجعة لأولياء الأمور.</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-amber-700 dark:text-amber-300">تفاصيل الحزمة <ArrowLeft size={15}/></span></Link>
          <Link href="/offers/com-08" className="group rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 to-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-teal-900 dark:from-teal-950/40 dark:to-slate-900"><span className="text-xs font-black text-teal-700 dark:text-teal-300">مصر والخليج · للمهندسين والزراعة</span><h3 className="mt-3 text-lg font-black text-slate-900 dark:text-white">حقيبة الحاسبات الهندسية والتطبيقية</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">شيتات BOQ والخرسانة وفواقد الشبكات وأدوات المكتب الفني بإشراف عملي.</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-teal-700 dark:text-teal-300">تفاصيل الحزمة <ArrowLeft size={15}/></span></Link>
          <Link href="/offers/com-04" className="group rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-indigo-900 dark:from-indigo-950/40 dark:to-slate-900"><span className="text-xs font-black text-indigo-700 dark:text-indigo-300">للطلاب والخريجين</span><h3 className="mt-3 text-lg font-black text-slate-900 dark:text-white">حقيبة مشاريع التخرج والمسار الوظيفي</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">40 فكرة مشروع لثماني كليات، وATS CV، وأسئلة مقابلات وأدوات متابعة.</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-indigo-700 dark:text-indigo-300">تفاصيل الحزمة <ArrowLeft size={15}/></span></Link>
        </div>
        <p className="mt-4 text-xs leading-6 text-slate-500 dark:text-slate-400">الأسعار والتفاصيل الكاملة لكل حزمة موضحة داخل صفحة العروض، والطلب والتأكيد حاليًا عبر واتساب المباشر (الدفع الإلكتروني التلقائي قيد التجهيز).</p>
      </section>

      <section className="mihwar-commercial-paths" id="mihwar-learning-paths" aria-labelledby="mihwar-paths-title">
        <div className="mihwar-commercial-heading"><span className="mihwar-section-kicker">مساحات مِحور التعليمية والتطبيقية</span><h2 id="mihwar-paths-title">اختيارات أعمق داخل عوالمك</h2><p>بوابات مباشرة للمحتوى والخدمات المتخصصة، لو عارف بالضبط إنت بتدور على إيه.</p></div>
        <div className="mihwar-commercial-grid">
          <article className="mihwar-commercial-card mihwar-commercial-engineering">
            <div className="mihwar-commercial-icon"><Cpu size={27}/></div><span className="mihwar-commercial-number">01 / ENGINEERING</span>
            <h3>مكتب الذكاء الاصطناعي الهندسي</h3><p>حوّل ملفات المكتب الفني والـ BOQ والمواصفات والمذكرات إلى سير عمل أسرع، مع بقاء القرار والمراجعة بيد المهندس.</p>
            <div className="mihwar-commercial-actions"><Link href="/ai-engineering-office" className="mihwar-commercial-primary">استكشف العرض <ArrowLeft size={16}/></Link><span className="mihwar-commercial-note">جلسات وتنفيذات تطبيقية</span></div>
          </article>
          <article className="mihwar-commercial-card mihwar-commercial-reviews">
            <div className="mihwar-commercial-icon"><Award size={27}/></div><span className="mihwar-commercial-number">02 / ACADEMY</span>
            <h3>أكاديمية الفهم التطبيقي</h3><p>معسكرات قصيرة في AI والبرمجة والهندسة، تنتهي بمشروع أو سير عمل يمكن عرضه واستخدامه.</p>
            <div className="mihwar-commercial-actions"><Link href="/academy" className="mihwar-commercial-primary">استكشف الأكاديمية <ArrowLeft size={16}/></Link><span className="mihwar-commercial-note">مقاعد محدودة لكل دفعة</span></div>
          </article>
          <article className="mihwar-commercial-card mihwar-commercial-reviews">
            <div className="mihwar-commercial-icon"><BookOpenCheck size={27}/></div><span className="mihwar-commercial-number">03 / STUDY</span>
            <h3>المراجعات النهائية والملخصات</h3><p>محتوى دراسي منظم للمرحلة الابتدائية والإعدادية والثانوية، يساعد الطالب وولي الأمر على الوصول للمادة المناسبة بسرعة.</p>
            <div className="mihwar-commercial-actions"><Link href="/reviews" className="mihwar-commercial-primary">معاينة المراجعات <ArrowLeft size={16}/></Link><span className="mihwar-commercial-note">استعرض الصفوف والمراحل المتاحة داخل مركز المراجعات</span></div>
          </article>
          <article className="mihwar-commercial-card mihwar-commercial-university">
            <div className="mihwar-commercial-icon"><University size={27}/></div><span className="mihwar-commercial-number">04 / UNIVERSITY</span>
            <h3>المسار الجامعي</h3><p>مساحة تعليمية لطلاب الفرقة الأولى والثانية ومختلف الكليات، تجمع المواد والمقررات والمراجعات الجامعية في مسار منظم.</p>
            <div className="mihwar-commercial-actions"><Link href="/university" className="mihwar-commercial-primary">استكشف المسار الجامعي <ArrowLeft size={16}/></Link><span className="mihwar-commercial-note">المحتوى المتاح يظهر داخل المسار</span></div>
          </article>
          <article className="mihwar-commercial-card mihwar-commercial-teachers">
            <div className="mihwar-commercial-icon"><GraduationCap size={27}/></div><span className="mihwar-commercial-number">05 / TEACHERS</span>
            <h3>بوابة المعلمين والدروس الخصوصية (قريبًا)</h3><p>دليل المعلمين قيد استقبال طلبات الاعتماد حاليًا. يمكنك الآن طلب ترشيح مباشر عبر واتساب، أو التقديم للانضمام كمعلم.</p>
            <div className="mihwar-commercial-actions"><Link href="/teachers" className="mihwar-commercial-primary">دليل المعلمين (قريبًا) <ArrowLeft size={16}/></Link><Link href="/teacher/apply" className="mihwar-commercial-secondary">انضم كمعلم</Link></div>
          </article>
        </div>
      </section>

      <section className="mihwar-commercial-more">
        <div className="mihwar-commercial-heading"><span className="mihwar-section-kicker">MORE FROM MIHWAR</span><h2>مساحات أخرى تستحق الاستكشاف</h2><p>كل محتوى مِحور باقٍ في مكانه، لكنه أصبح ضمن تصنيف واضح بعيدًا عن قرارك الأول.</p></div>
        <div className="mihwar-secondary-groups">
          {secondarySections.map(group => <div className="mihwar-secondary-group" key={group.title}><h3>{group.title}</h3><div className="mihwar-secondary-links">{group.items.map(([href,title,description,Icon]) => <Link href={href} key={href} className="mihwar-secondary-link"><Icon size={19}/><span><strong>{title}</strong><small>{description}</small></span><ArrowLeft size={15}/></Link>)}</div></div>)}
        </div>
        <details className="mihwar-faculty-details"><summary>استعراض الكليات الجامعية الثماني</summary><div className="mihwar-faculty-grid">{UNIVERSITY_PATHWAYS.map(({ collegeId, href, titleAr, subtitleAr, icon: Icon }) => <LinkCard key={collegeId} href={href} badge="كلية جامعية" title={titleAr} description={subtitleAr} icon={Icon} tone="cyan"/>)}</div></details>
      </section>

      <section id="faq" className="section faq-section" aria-labelledby="mihwar-faq-title">
        <div className="faq-heading">
          <span className="mihwar-section-kicker">FAQ · الأسئلة الشائعة</span>
          <h2 id="mihwar-faq-title">إجابات سريعة قبل أن تبدأ رحلتك</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">كل ما تحتاج معرفته عن الكتب المجانية، المناهج، الأكاديمية، وطريقة الطلب والتواصل.</p>
        </div>
        <div className="faq-list">
          <details open>
            <summary>ما الذي تقدمه منصة مِحور حاليًا؟</summary>
            <p>تجمع مِحور بين المناهج المدرسية لمصر والسعودية والإمارات (والمتاح من كل صف يظهر داخل صفحته)، والمسارات الجامعية، و60 كورسًا تطبيقيًا في الأكاديمية، والمكتبة العامة والأدبية، وسوق الأدوات الهندسية والزراعية.</p>
          </details>
          <details>
            <summary>كيف أطلب حزمة رقمية أو أشترك في كورس أو أطلب منتجًا من السوق؟</summary>
            <p>من خلال صفحة العروض أو الأكاديمية أو السوق يمكنك الضغط مباشرة على زر الطلب عبر واتساب للتأكيد الفوري ومتابعة التسليم مع فريقنا.</p>
          </details>
          <details>
            <summary>هل يوجد محتوى مجاني على المنصة؟</summary>
            <p>نعم، يمكنك الدخول مباشرة إلى <Link href="/free" className="font-bold text-teal-700 underline dark:text-teal-300">المكتبة المفتوحة مجانًا (/free)</Link> للاستفادة من كتب الصفوف المتاحة والمختبرات وقصة موسى والمكتبة الأدبية وبوابة الوظائف بدون أقفال. أما الحزم الرقمية الكاملة فمدفوعة وأسعارها موضحة في صفحة العروض.</p>
          </details>
          <details>
            <summary>كيف أنضم كمعلم على منصة مِحور؟</summary>
            <p>يمكنك إرسال طلبك مباشرة من صفحة التقديم (/teacher/apply) بدون الحاجة إلى حساب مسبق، ويتم مراجعة المؤهلات قبل النشر في الدليل.</p>
          </details>
          <details>
            <summary>كيف أتواصل مع إدارة المنصة؟</summary>
            <p>تقدر تتواصل معنا عبر البريد الرسمي info@mihwar-edu.com أو واتساب أو حساب إنستجرام الرسمي @mihwar_edu.</p>
          </details>
        </div>
      </section>

      <section className="mihwar-commercial-bottom-cta"><div><span className="mihwar-section-kicker">MIHWAR · YOUR NEXT STEP</span><h2>ابدأ من احتياجك.. وتقدّم بخطوات واضحة.</h2><p>أنشئ حسابك للوصول إلى مساحتك التعليمية ومتابعة رحلتك.</p></div><div className="mihwar-commercial-actions"><Link href="/login?mode=register" className="mihwar-commercial-primary">إنشاء حساب <ArrowLeft size={16}/></Link><Link href="/login" className="mihwar-commercial-secondary">تسجيل الدخول</Link></div></section>
    </main>
  </SiteShell>;
}
