import { useState } from "react";
import {
  Award,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Copy,
  ExternalLink,
  Feather,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { Link } from "wouter";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "@/pages/Home";
import {
  CAREER_ARC,
  CREDENTIALS,
  CURRENT_MANDATES,
  DISCIPLINE_PHASES,
  ENGINEERING_TOOLS,
  FOUNDER_IDENTITY,
  FOUNDER_LIBRARY_STATS,
  FOUNDER_PUBLICATIONS,
  FUTURE_DIRECTIONS,
  INDEPENDENT_PUBLICATIONS,
  INSTITUTIONAL_EXPOSURE,
  MA_QILA_FI_PARTS,
  MIHWAR_ECOSYSTEM_LINKS,
  PHILOSOPHY_PRINCIPLES,
  PORTFOLIO_PROJECTS,
  PORTFOLIO_SECTORS,
  PRIOR_CAREER_PATH,
  QURAN_REFLECTIONS_PARTS,
  TENDER_PACKAGES,
  UNIFIED_BIOS,
  VERIFIED_CERTIFICATES,
  WADHKUR_SERIES_PARTS,
  WAMIN_ALNAS_PARTS,
  type BilingualText,
  type PortfolioSector,
  type PublicationFilter,
  type SeriesPublicationPart,
} from "@/data/founderProfile";
import "@/styles/founder-library.css";

type FounderShelfBook = {
  key?: string;
  title: string;
  english?: string;
  cover?: string;
  href?: string;
  newTab?: boolean;
  readHref?: string;
  readLabel?: BilingualText;
  subtitle?: string;
  description?: string;
  status?: BilingualText;
  coverTag?: BilingualText;
};

function seriesShelfBooks(parts: SeriesPublicationPart[]): FounderShelfBook[] {
  return parts.map(part => ({
    key: part.slug,
    title: part.title,
    english: part.english,
    cover: `/images/founder-publications/${part.slug}.jpg`,
    href: `/books/founder-publications/${part.slug}.pdf`,
    newTab: true,
    status: { ar: "منشور · PDF", en: "Published · PDF" },
  }));
}

function BookCoverArt({ title, tag }: { title: string; tag: string }) {
  return (
    <div className="founder-work-cover-ornate" aria-hidden="true">
      <span className="founder-ornate-tag">{tag}</span>
      <BookOpen size={22} strokeWidth={1.7} />
      <strong>{title}</strong>
    </div>
  );
}

function FounderSeriesShelf({
  id,
  isArabic,
  kicker,
  heading,
  description,
  label,
  books,
  countUnit,
  footerNote,
  footerLink,
}: {
  id: string;
  isArabic: boolean;
  kicker: BilingualText;
  heading: BilingualText;
  description: BilingualText;
  label: BilingualText;
  books: FounderShelfBook[];
  countUnit?: BilingualText;
  footerNote?: BilingualText;
  footerLink?: { href: string; label: BilingualText };
}) {
  const countLabel = isArabic ? countUnit?.ar ?? (books.length >= 11 ? "ملفًا" : "ملفات") : countUnit?.en ?? "PDFs";
  const publishedCount = books.filter(b => Boolean(b.href)).length;

  return (
    <article className="founder-series-panel" aria-labelledby={`${id}-heading`}>
      <div className="founder-series-heading">
        <div>
          <span className="founder-series-kicker">{isArabic ? kicker.ar : kicker.en}</span>
          <h3 id={`${id}-heading`}>{isArabic ? heading.ar : heading.en}</h3>
          <p>{isArabic ? description.ar : description.en}</p>
        </div>
        <div className="founder-series-meta tabular-nums">
          <span>
            {books.length} {countLabel}
          </span>
          {publishedCount > 0 && publishedCount < books.length && (
            <>
              <span aria-hidden="true">·</span>
              <span>
                {publishedCount} {isArabic ? "متاح للقراءة" : "published"}
              </span>
            </>
          )}
        </div>
      </div>

      <nav
        className="founder-series-rail"
        dir={isArabic ? "rtl" : "ltr"}
        aria-label={isArabic ? `${countUnit?.ar ?? "ملفات"} ${label.ar}` : `${label.en} ${countUnit?.en ?? "PDFs"}`}
      >
        {books.map((book, index) => {
          const title = isArabic ? book.title : book.english ?? book.title;
          const itemLabel = book.href
            ? isArabic
              ? `فتح ${book.title} من ${label.ar}`
              : `Open ${title} from ${label.en}`
            : isArabic
              ? `غلاف ${book.title} من ${label.ar}`
              : `Cover art for ${title} in ${label.en}`;
          const statusText = book.status ? (isArabic ? book.status.ar : book.status.en) : book.href ? (isArabic ? "منشور" : "Published") : isArabic ? "قيد التجهيز" : "Upcoming";

          const cardContent = (
            <>
              <div className="founder-series-rail-cover">
                {book.cover ? (
                  <img src={book.cover} alt={isArabic ? `غلاف ${book.title}` : `${title} cover`} loading="lazy" referrerPolicy="no-referrer" />
                ) : (
                  <BookCoverArt
                    title={title}
                    tag={book.coverTag ? (isArabic ? book.coverTag.ar : book.coverTag.en) : "MIHWAR"}
                  />
                )}
                <span className="founder-series-rail-number tabular-nums">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="founder-series-rail-title">{title}</div>
              <div className={`founder-series-rail-state ${book.href ? "is-live" : "is-pending"}`}>{statusText}</div>
            </>
          );

          return (
            <div className="founder-series-rail-item" key={book.key ?? `${id}-${book.title}`}>
              {book.href ? (
                <a
                  className="founder-series-rail-link"
                  href={book.href}
                  target={book.newTab ? "_blank" : undefined}
                  rel={book.newTab ? "noopener noreferrer" : undefined}
                  aria-label={itemLabel}
                  title={isArabic ? book.description ?? book.subtitle : book.subtitle ?? book.title}
                >
                  {cardContent}
                </a>
              ) : (
                <div className="founder-series-rail-link" role="group" aria-label={itemLabel} title={book.description ?? book.subtitle}>
                  {cardContent}
                </div>
              )}
              {book.readHref && (
                <Link
                  className="founder-series-rail-action"
                  href={book.readHref}
                  aria-label={isArabic ? `${book.readLabel?.ar ?? "مساحة القراءة"} لـ${book.title}` : `${book.readLabel?.en ?? "Reading space"} for ${title}`}
                >
                  <span>{isArabic ? book.readLabel?.ar ?? "مساحة القراءة" : book.readLabel?.en ?? "Read"}</span>
                  <BookOpen size={11} />
                </Link>
              )}
            </div>
          );
        })}
      </nav>

      {footerNote && <p className="founder-series-footnote">{isArabic ? footerNote.ar : footerNote.en}</p>}
      {footerLink && (
        <Link href={footerLink.href} className="founder-series-footer-link">
          <span>{isArabic ? footerLink.label.ar : footerLink.label.en}</span>
          <ExternalLink size={14} />
        </Link>
      )}
    </article>
  );
}

const CHAPTERS: Array<{ id: string; ar: string; en: string }> = [
  { id: "overview", ar: "الملف المهني", en: "Profile" },
  { id: "portfolio", ar: "المشروعات", en: "Portfolio" },
  { id: "tenders", ar: "العروض والمناقصات", en: "Tenders" },
  { id: "experience", ar: "المسار الإقليمي", en: "Experience" },
  { id: "credentials", ar: "الشهادات", en: "Credentials" },
  { id: "journey", ar: "قصة محور", en: "Journey" },
  { id: "founder-works", ar: "المؤلفات", en: "Library" },
  { id: "connect", ar: "التواصل", en: "Connect" },
];

export default function FounderVisionPage(props: SharedPageProps) {
  const isArabic = props.lang === "ar";
  const DirArrow = isArabic ? ArrowLeft : ArrowRight;

  const [bioLength, setBioLength] = useState<"short" | "full">("short");
  const [copiedBio, setCopiedBio] = useState(false);
  const [sectorFilter, setSectorFilter] = useState<PortfolioSector>("all");
  const [pubFilter, setPubFilter] = useState<PublicationFilter>("intellectual");
  const [portraitFailed, setPortraitFailed] = useState(false);

  const activeBio = UNIFIED_BIOS[bioLength][isArabic ? "ar" : "en"];
  const visibleProjects =
    sectorFilter === "all"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter(project => project.sector === sectorFilter);

  const handleCopyBio = async () => {
    try {
      await navigator.clipboard.writeText(activeBio);
      setCopiedBio(true);
      window.setTimeout(() => setCopiedBio(false), 2200);
    } catch {
      setCopiedBio(false);
    }
  };

  const showIntellectual = pubFilter === "all" || pubFilter === "intellectual";
  const showQuranic = pubFilter === "all" || pubFilter === "quranic";
  const showIndependent = pubFilter === "all" || pubFilter === "independent";

  return (
    <SiteShell {...props}>
      <main className="founder-monograph" dir={isArabic ? "rtl" : "ltr"}>
        {/* 1. HERO — Executive Identity */}
        <section className="founder-hero-section" id="profile" aria-labelledby="founder-profile-title">
          <div className="founder-hero-grid">
            <div className="founder-hero-copy">
              <p className="founder-hero-kicker">
                <span>{isArabic ? "الملف التنفيذي والفكري للمؤسس" : "Executive & Intellectual Founder Profile"}</span>
                <span aria-hidden="true">·</span>
                <span>{isArabic ? FOUNDER_IDENTITY.baseAr : FOUNDER_IDENTITY.baseEn}</span>
              </p>

              <h1 id="founder-profile-title">
                {isArabic ? FOUNDER_IDENTITY.fullNameAr : FOUNDER_IDENTITY.fullNameEn}
              </h1>

              <p className="founder-hero-alt-name" lang={isArabic ? "en" : "ar"}>
                {isArabic ? FOUNDER_IDENTITY.fullNameEn : FOUNDER_IDENTITY.fullNameAr}
              </p>

              <h2 className="founder-hero-title">
                {isArabic ? FOUNDER_IDENTITY.titleAr : FOUNDER_IDENTITY.titleEn}
              </h2>

              <p className="founder-hero-lead">
                {isArabic
                  ? "أكثر من 11 عامًا من الخبرة في الإدارة الفنية والمشروعات الكبرى عبر مصر والإمارات — في تقاطع الهندسة الزراعية واللاندسكيب والبنية التحتية والمرافق وإدارة العقود (FIDIC) — ومؤسس منصة مِحور ومؤلفاتها الفكرية والقرآنية."
                  : "Over 11 years leading technical direction and major project delivery across Egypt and the UAE—bridging agricultural engineering, landscape, infrastructure, utilities, and FIDIC contract administration—and founder and author behind Mihwar."}
              </p>

              <div className="founder-hero-actions">
                <a href="#portfolio" className="founder-btn-primary">
                  <span>{isArabic ? "استعرض المحفظة الهندسية" : "Explore Portfolio"}</span>
                  <DirArrow size={15} />
                </a>
                <a href="#founder-works" className="founder-btn-secondary">
                  <BookOpen size={16} />
                  <span>{isArabic ? "مكتبة المؤلفات" : "Publications Library"}</span>
                </a>
                <a
                  href={FOUNDER_IDENTITY.personalLinkedInHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="founder-btn-ghost"
                >
                  <Linkedin size={16} />
                  <span>{isArabic ? "LinkedIn الشخصي" : "LinkedIn · Amr Selim"}</span>
                </a>
              </div>

              <dl className="founder-hero-facts tabular-nums">
                <div>
                  <dt>{isArabic ? "الخبرة الإقليمية" : "Experience"}</dt>
                  <dd>{isArabic ? "11+ عامًا" : "11+ Years"}</dd>
                </div>
                <div>
                  <dt>{isArabic ? "مشروعات وبرامج" : "Portfolio"}</dt>
                  <dd>{isArabic ? `${PORTFOLIO_PROJECTS.length} مشروعًا` : `${PORTFOLIO_PROJECTS.length} Projects`}</dd>
                </div>
                <div>
                  <dt>{isArabic ? "إصدارات منشورة PDF" : "Published PDFs"}</dt>
                  <dd>{FOUNDER_LIBRARY_STATS.publishedPdfs}</dd>
                </div>
                <div>
                  <dt>{isArabic ? "نطاق العمل" : "Regions"}</dt>
                  <dd>{isArabic ? "مصر · الإمارات" : "Egypt · UAE"}</dd>
                </div>
              </dl>
            </div>

            <figure className="founder-portrait-column">
              <div className="founder-portrait-frame">
                {portraitFailed ? (
                  <div className="founder-portrait-fallback" role="img" aria-label={isArabic ? FOUNDER_IDENTITY.portraitAltAr : FOUNDER_IDENTITY.portraitAltEn}>
                    <span>AS</span>
                    <small>{FOUNDER_IDENTITY.fullNameEn}</small>
                  </div>
                ) : (
                  <img
                    src={FOUNDER_IDENTITY.portraitSrc}
                    alt={isArabic ? FOUNDER_IDENTITY.portraitAltAr : FOUNDER_IDENTITY.portraitAltEn}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                  />
                )}
              </div>
              <figcaption className="founder-portrait-caption">
                <span>{isArabic ? "المؤسس والمدير الفني" : "Founder & Technical Director"}</span>
                <strong>{isArabic ? "مِحور — العلم للحياة" : "Mihwar — Knowledge for Life"}</strong>
              </figcaption>
            </figure>
          </div>

          <nav className="founder-chapter-rail" aria-label={isArabic ? "أقسام الملف المهني" : "Profile sections"}>
            {CHAPTERS.map((chapter, idx) => (
              <a key={chapter.id} href={`#${chapter.id}`}>
                <span className="tabular-nums">{String(idx + 1).padStart(2, "0")}</span>
                <span>{isArabic ? chapter.ar : chapter.en}</span>
              </a>
            ))}
          </nav>
        </section>

        {/* 2. PROFESSIONAL PROFILE — Unified Personal Brand Bio */}
        <section className="founder-section" id="overview" aria-labelledby="founder-overview-title">
          <div className="founder-split-heading">
            <div>
              <p className="founder-eyebrow">{isArabic ? "01 · النبذة المهنية" : "01 · Professional Profile"}</p>
              <h2 id="founder-overview-title">
                {isArabic ? "شخصية مهنية مستقلة متعددة المشروعات والتخصصات" : "Independent Multi-Company Engineering Leadership"}
              </h2>
            </div>
            <p className="founder-section-lead">
              {isArabic
                ? "لا تُختزل الخبرة في مسمى وظيفي واحد أو شركة واحدة؛ بل تمتد عبر تقديم الإدارة الفنية والدعم الهندسي والتجاري لعدة شركات ومشروعات وفقًا لطبيعة التكليف والمسؤولية."
                : "Rather than being defined by a single employer, this profile reflects active technical direction and advisory across multiple contracting firms and major assignments in Egypt and the Gulf."}
            </p>
          </div>

          <div className="founder-bio-surface">
            <div className="founder-bio-toolbar">
              <div className="founder-segmented" role="tablist" aria-label={isArabic ? "طول السيرة المهنية" : "Biography length"}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={bioLength === "short"}
                  className={bioLength === "short" ? "is-active" : ""}
                  onClick={() => setBioLength("short")}
                >
                  {isArabic ? "نبذة مختصرة" : "Short Bio"}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={bioLength === "full"}
                  className={bioLength === "full" ? "is-active" : ""}
                  onClick={() => setBioLength("full")}
                >
                  {isArabic ? "نبذة تفصيلية" : "Full Bio"}
                </button>
              </div>
              <button type="button" className="founder-copy-btn" onClick={handleCopyBio}>
                {copiedBio ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedBio ? (isArabic ? "تم النسخ" : "Copied") : isArabic ? "نسخ التعريف المعتمد" : "Copy Bio"}</span>
              </button>
            </div>
            <p className="founder-bio-text">{activeBio}</p>
            <p className="founder-bio-footnote">
              {isArabic
                ? "الاسم المعتمد موحد عربيًا وإنجليزيًا للمرجعية المهنية والإعلامية: عمرو عبدالشافي سليم · Amr Abdelshafy Selim"
                : "Unified public identity for press, institutional records, and search indexing: Amr Abdelshafy Selim · عمرو عبدالشافي سليم"}
            </p>
          </div>
        </section>

        {/* 3. ENGINEERING LEADERSHIP — 12 Interconnected Disciplines */}
        <section className="founder-section" id="expertise" aria-labelledby="founder-expertise-title">
          <div className="founder-split-heading">
            <div>
              <p className="founder-eyebrow">{isArabic ? "02 · القيادة الهندسية والفنية" : "02 · Engineering Leadership"}</p>
              <h2 id="founder-expertise-title">
                {isArabic ? "منظومة مترابطة من التصميم والتكلفة حتى التنفيذ والعقود والتشغيل" : "An Integrated Delivery System From Design to Operations"}
              </h2>
            </div>
            <p className="founder-section-lead">
              {isArabic
                ? "اثنا عشر مجال تخصص متداخلة لا تُدار كجزر منفصلة، بل كسلسلة قرار واحدة تربط المتطلبات الفنية بالميزانية والجدول الزمني والعقد واستدامة التشغيل."
                : "Twelve interconnected disciplines governed as one decision chain—connecting design intent, technical compliance, cost control, site execution, contracts, and long-term operation."}
            </p>
          </div>

          <div className="founder-phases-grid">
            {DISCIPLINE_PHASES.map(phase => (
              <article className="founder-phase-card" key={phase.code}>
                <div className="founder-phase-top">
                  <span className="founder-phase-num tabular-nums">{phase.code}</span>
                  <h3>{isArabic ? phase.title.ar : phase.title.en}</h3>
                </div>
                <p>{isArabic ? phase.summary.ar : phase.summary.en}</p>
                <ul className="founder-discipline-list">
                  {phase.items.map(item => (
                    <li key={item.en}>
                      <strong>{isArabic ? item.ar : item.en}</strong>
                      <span lang={isArabic ? "en" : "ar"}>{isArabic ? item.en : item.ar}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="founder-tools-line" aria-label={isArabic ? "الأدوات الهندسية المعتمدة" : "Core engineering tools"}>
            <span className="founder-tools-label">{isArabic ? "الأدوات والبرامج:" : "Core Tools:"}</span>
            <p dir="ltr">{ENGINEERING_TOOLS.join(" · ")}</p>
          </div>
        </section>

        {/* 3. SELECTED ENGINEERING PORTFOLIO — 18 Projects Across 5 Sectors */}
        <section className="founder-section" id="portfolio" aria-labelledby="founder-portfolio-title">
          <div className="founder-split-heading">
            <div>
              <p className="founder-eyebrow">{isArabic ? "03 · المحفظة الهندسية المختارة" : "03 · Selected Engineering Portfolio"}</p>
              <h2 id="founder-portfolio-title">
                {isArabic ? "18 مشروعًا وبرنامجًا موثقًا في 5 قطاعات متخصصة" : "18 Documented Projects & Programmes Across 5 Sectors"}
              </h2>
            </div>
            <p className="founder-section-lead">
              {isArabic
                ? "تمتد المحفظة بين شبكات المرافق والبنية التحتية، وإدارة أصول دبي الجنوب، والمكتب الفني والتطوير العمراني، ومشروعات البيوت المحمية والزراعة الذكية، والمنتجعات."
                : "Spanning utility infrastructure, Dubai South asset management, urban technical-office delivery, greenhouse and agricultural engineering, and resort landscapes."}
            </p>
          </div>

          <div className="founder-filter-bar" role="tablist" aria-label={isArabic ? "تصفية المشروعات حسب القطاع" : "Filter projects by sector"}>
            {PORTFOLIO_SECTORS.map(sector => (
              <button
                key={sector.id}
                type="button"
                role="tab"
                aria-selected={sectorFilter === sector.id}
                className={sectorFilter === sector.id ? "is-active" : ""}
                onClick={() => setSectorFilter(sector.id)}
              >
                {isArabic ? sector.ar : sector.en} <span className="tabular-nums">({sector.count})</span>
              </button>
            ))}
          </div>

          <div className="founder-portfolio-grid">
            {visibleProjects.map(project => (
              <article className="founder-project-card" key={project.number}>
                <div className="founder-project-top">
                  <span className="founder-project-num tabular-nums">{project.number}</span>
                  <span className="founder-project-stage">{isArabic ? project.stage.ar : project.stage.en}</span>
                </div>
                <h3>{isArabic ? project.title.ar : project.title.en}</h3>
                <p className="founder-project-location">{isArabic ? project.location.ar : project.location.en}</p>
                <p className="founder-project-summary">{isArabic ? project.summary.ar : project.summary.en}</p>
                {project.metric && (
                  <p className="founder-project-metric tabular-nums" dir="ltr">
                    {project.metric}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* 4. PROPOSAL & TENDER PACKAGES */}
        <section className="founder-section" id="tenders" aria-labelledby="founder-tenders-title">
          <div className="founder-split-heading">
            <div>
              <p className="founder-eyebrow">{isArabic ? "04 · العروض الفنية والمناقصات" : "04 · Proposal & Tender Packages"}</p>
              <h2 id="founder-tenders-title">
                {isArabic ? "سجل حزم العروض الفنية والتجارية والمناقصات" : "Technical, Commercial & Tender Submission Ledger"}
              </h2>
            </div>
            <p className="founder-section-lead">
              {isArabic
                ? "نماذج من الأعمال الفنية والتسعيرية والعروض الهندسية المُعدة لجهات وشركات في الإمارات، وتشمل المخططات، وجداول الكميات (BOQ)، والبرامج الزمنية، وحسابات التبريد والري."
                : "Selected technical and commercial proposal packages delivered in the UAE—covering schematic drawings, BOQs, Gantt schedules, cooling calculations, and final tender submissions."}
            </p>
          </div>

          <div className="founder-tenders-wrap">
            <table className="founder-tenders-table">
              <thead>
                <tr>
                  <th scope="col">{isArabic ? "المشروع / الجهة" : "Project / Package"}</th>
                  <th scope="col">{isArabic ? "المرجع" : "Ref"}</th>
                  <th scope="col">{isArabic ? "النطاق الفني" : "Scope"}</th>
                  <th scope="col">{isArabic ? "الحالة" : "Status"}</th>
                  <th scope="col">{isArabic ? "القيمة" : "Value"}</th>
                </tr>
              </thead>
              <tbody>
                {TENDER_PACKAGES.map(pkg => (
                  <tr key={`${pkg.name.en}-${pkg.reference}`}>
                    <td data-label={isArabic ? "المشروع" : "Project"}>
                      <strong>{isArabic ? pkg.name.ar : pkg.name.en}</strong>
                    </td>
                    <td data-label={isArabic ? "المرجع" : "Ref"} className="tabular-nums" dir="ltr">
                      <span className="founder-tender-ref">{pkg.reference}</span>
                    </td>
                    <td data-label={isArabic ? "النطاق" : "Scope"}>{isArabic ? pkg.scope.ar : pkg.scope.en}</td>
                    <td data-label={isArabic ? "الحالة" : "Status"}>{isArabic ? pkg.status.ar : pkg.status.en}</td>
                    <td data-label={isArabic ? "القيمة" : "Value"} className="tabular-nums" dir="ltr">
                      {pkg.value ?? "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="founder-privacy-note">
            {isArabic
              ? "ملاحظة شفافية: تُعرض القيم المالية المذكورة ضمن العروض المقدمة فقط دون نشر ملفات المناقصات الداخلية أو بيانات الاتصال الخاصة بالعملاء. كما لم يُنشر ملف البورتفوليو الخام PDF للتحميل العام لحين مراجعة بيانات الاتصال الخاصة وصلاحيات الصور."
              : "Transparency note: Stated figures reflect submitted proposal scopes without exposing internal client files. The raw portfolio PDF is held from public download pending confirmation of personal contact details and third-party image permissions."}
          </p>
        </section>

        {/* 5. REGIONAL EXPERIENCE, CAREER ARC & HISTORY */}
        <section className="founder-section" id="experience" aria-labelledby="founder-experience-title">
          <div className="founder-split-heading">
            <div>
              <p className="founder-eyebrow">{isArabic ? "05 · الخبرة الإقليمية والمسار المهني" : "05 · Regional Experience & Career Record"}</p>
              <h2 id="founder-experience-title">
                {isArabic ? "المسؤوليات الحالية في الإمارات ومصر — وتدرّج المسار المهني" : "Current Multi-Company Mandates & Career Progression"}
              </h2>
            </div>
            <p className="founder-section-lead">
              {isArabic
                ? "يُعرض هذا السجل بشفافية كاملة للتمييز بين التكليفات الحالية، وتدرّج المسار المهني منذ 2014، والجهات التي جرى التنسيق معها ضمن مشروعات، والخبرات السابقة."
                : "Presented with clear separation between active multi-company direction, the progression arc since 2014, project-level regulatory exposure, and historical employment."}
            </p>
          </div>

          <div className="founder-mandate-columns">
            {CURRENT_MANDATES.map(mandate => (
              <article className="founder-mandate-card" key={mandate.region.en}>
                <p className="founder-meta-line">
                  <span>{isArabic ? "تكليف حالي" : "Current Mandate"}</span>
                  <span aria-hidden="true">·</span>
                  <span>{isArabic ? mandate.region.ar : mandate.region.en}</span>
                </p>
                <h3>{typeof mandate.entity === "string" ? mandate.entity : isArabic ? mandate.entity.ar : mandate.entity.en}</h3>
                <p className="founder-mandate-role">{isArabic ? mandate.role.ar : mandate.role.en}</p>
                <p className="founder-mandate-desc">{isArabic ? mandate.description.ar : mandate.description.en}</p>
                {"examples" in mandate && (
                  <p className="founder-mandate-examples">
                    <strong>{isArabic ? "أمثلة مشروعات مرتبطة: " : "Selected project environments: "}</strong>
                    {(isArabic ? mandate.examples.ar : mandate.examples.en).join(" · ")}
                  </p>
                )}
              </article>
            ))}
          </div>

          <div className="founder-career-arc" aria-label={isArabic ? "مراحل تدرج المسار المهني" : "Career progression arc"}>
            <p className="founder-arc-heading">{isArabic ? "تطوّر المسار المهني (2014 — الآن)" : "Career Progression Arc (2014 — Present)"}</p>
            <ol className="founder-arc-grid">
              {CAREER_ARC.map(step => (
                <li key={step.title.en}>
                  <span className="founder-arc-stage tabular-nums">
                    {typeof step.stage === "string" ? step.stage : isArabic ? step.stage.ar : step.stage.en}
                  </span>
                  <strong>{isArabic ? step.title.ar : step.title.en}</strong>
                  <p>{isArabic ? step.text.ar : step.text.en}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="founder-institutional-block">
            <div className="founder-institutional-head">
              <h3>{isArabic ? "البيئات المؤسسية والتنظيمية والاستشارية" : "Institutional, Regulatory & Consultant Environments"}</h3>
              <p>
                {isArabic
                  ? "خبرة ميدانية وتعاقدية في التعامل مع متطلبات الجهات الرسمية والاستشاريين الدوليين ضمن نطاق المشروعات — ولا يُقصد بذلك وجود تعيين رسمي لدى تلك الجهات أو اعتماد شخصي منها."
                  : "Practical project coordination with government authorities and international engineering consultants—reflecting project-level exposure, not employment or personal endorsement by those entities."}
              </p>
            </div>
            <ul className="founder-institutional-list">
              {INSTITUTIONAL_EXPOSURE.map(item => (
                <li key={item.en}>{isArabic ? item.ar : item.en}</li>
              ))}
            </ul>
          </div>

          <div className="founder-history-grid">
            <article className="founder-history-panel">
              <div className="founder-history-head">
                <GraduationCap size={18} />
                <h3>{isArabic ? "المؤهل العلمي والاعتمادات المذكورة في السيرة الذاتية" : "Education & Credentials"}</h3>
              </div>
              <dl className="founder-credentials-dl">
                <div>
                  <dt>{isArabic ? "المؤهل الجامعي" : "Academic Degree"}</dt>
                  <dd>B.Sc. in Agricultural Engineering — Mansoura University, 2014</dd>
                </div>
                <div>
                  <dt>{isArabic ? "التراخيص والتأهيل المهني" : "Professional Licenses & Training"}</dt>
                  <dd>
                    <ul className="founder-plain-list">
                      {CREDENTIALS.map(cred => (
                        <li key={cred}>{cred}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </article>

            <article className="founder-history-panel">
              <div className="founder-history-head">
                <Globe size={18} />
                <h3>{isArabic ? "المسار الوظيفي السابق (خبرات تاريخية)" : "Prior Career Path (Historical Roles)"}</h3>
              </div>
              <ul className="founder-timeline-list">
                {PRIOR_CAREER_PATH.map(job => (
                  <li key={job.company}>
                    <strong>{job.company}</strong>
                    <span className="founder-timeline-meta">
                      {isArabic ? job.location.ar : job.location.en}
                      {job.role ? ` · ${isArabic ? job.role.ar : job.role.en}` : ""}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        {/* 6. VERIFIED INTERNATIONAL CERTIFICATES & OFFICIAL RECOGNITION */}
        <section className="founder-section" id="credentials" aria-labelledby="founder-credentials-title">
          <div className="founder-split-heading">
            <div>
              <p className="founder-eyebrow">{isArabic ? "06 · الشهادات الدولية والاعترافات" : "06 · Verified Credentials & Recognition"}</p>
              <h2 id="founder-credentials-title">
                {isArabic ? "شهادات مهنية دولية قابلة للتحقق المباشر" : "Independently Verifiable International Certificates"}
              </h2>
            </div>
            <p className="founder-section-lead">
              {isArabic
                ? "شهادات من Google وUniversity of Florida وMicrosoft وLinkedIn Learning بروابط تحقق رسمية، إضافة إلى اعتراف وزارة التربية والتعليم الإماراتية بالمؤهل الجامعي وتقدير بلدية منطقة الظفرة — مع حجب أرقام الهويات والمستندات الخاصة تمامًا."
                : "Certificates from Google, the University of Florida, Microsoft, and LinkedIn Learning with live verification links, alongside UAE Ministry of Education recognition and municipal appreciation—with all private document numbers withheld."}
            </p>
          </div>

          <div className="founder-certs-grid">
            {VERIFIED_CERTIFICATES.map(cert => (
              <article className="founder-cert-card" key={cert.title.en}>
                <div className="founder-cert-top">
                  <span className="founder-cert-issuer">{cert.issuer}</span>
                  <span className="founder-cert-date tabular-nums">{cert.date}</span>
                </div>
                <h3>{isArabic ? cert.title.ar : cert.title.en}</h3>
                <p>{isArabic ? cert.detail.ar : cert.detail.en}</p>
                {cert.verifyUrl ? (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="founder-cert-verify"
                  >
                    <ShieldCheck size={14} />
                    <span>{isArabic ? "تحقق من الشهادة عبر Coursera" : "Verify on Coursera"}</span>
                    <ExternalLink size={12} />
                  </a>
                ) : (
                  <span className="founder-cert-note">
                    <Award size={14} />
                    <span>{isArabic ? "موثّق داخليًا · أرقام المستندات محجوبة للخصوصية" : "On file · Private IDs withheld"}</span>
                  </span>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* 7. THE JOURNEY BEHIND MIHWAR */}
        <section className="founder-section founder-journey-section" id="journey" aria-labelledby="founder-journey-title">
          <div className="founder-journey-grid">
            <div className="founder-journey-copy">
              <p className="founder-eyebrow">{isArabic ? "07 · رحلة وراء محور" : "07 · The Journey Behind Mihwar"}</p>
              <h2 id="founder-journey-title">
                {isArabic ? "من واقع مواقع العمل والمكاتب الفنية إلى بناء منظومة معرفة" : "From Project Sites & Technical Offices to a Knowledge Platform"}
              </h2>
              <p>
                {isArabic
                  ? "لم تتشكّل خبرة عمرو عبدالشافي سليم داخل إطار نظري معزول؛ بل عبر سنوات من العمل المباشر في مواقع المشروعات والمكاتب الفنية، والتعامل اليومي مع التحديات الهندسية والتعاقدية، وإدارة فرق العمل، والتنسيق الدقيق بين الاستشاريين والمقاولين والجهات المالكة."
                  : "Amr Abdelshafy Selim’s perspective was forged not solely inside classrooms, but across active construction sites and technical offices—solving engineering and contractual problems, leading multidisciplinary teams, and aligning consultants, contractors, and authorities."}
              </p>
              <p>
                {isArabic
                  ? "في قلب هذا الاحتكاك العملي وُلد سؤال متكرر: لماذا يمتلك كثيرون معلوماتٍ وحصيلةً دراسية دون قدرة كافية على الفهم والتحليل واتخاذ القرار وقت التنفيذ؟ ومن هنا نشأت فكرة مِحور بوصفها امتدادًا طبيعيًا للخبرة العملية — جسرًا يربط بين العلم والواقع، ويُعيد للمعرفة معناها التطبيقي والإنساني."
                  : "That daily reality surfaced a persistent question: why do so many graduates carry stored information yet struggle to analyze, decide, and execute when conditions change? Mihwar emerged directly from that gap—as a practical bridge translating field rigor into structured understanding."}
              </p>
            </div>

            <blockquote className="founder-pullquote">
              <p>
                {isArabic
                  ? "«العلم لا ينبغي أن يتوقف عند حفظ المعلومة، بل يجب أن يساعد الإنسان على الفهم والتحليل واتخاذ القرار والتطبيق.»"
                  : "“Knowledge should never stop at memorizing information; it must help people understand, analyze, decide, and apply.”"}
              </p>
              <footer>{isArabic ? "عمرو عبدالشافي سليم · مؤسس مِحور" : "Amr Abdelshafy Selim · Founder of Mihwar"}</footer>
            </blockquote>
          </div>
        </section>

        {/* 8. VISION & EDUCATIONAL PHILOSOPHY */}
        <section className="founder-section" id="vision" aria-labelledby="founder-vision-title">
          <div className="founder-split-heading">
            <div>
              <p className="founder-eyebrow">{isArabic ? "08 · الرؤية والفلسفة التعليمية" : "08 · Vision & Philosophy"}</p>
              <h2 id="founder-vision-title">
                {isArabic ? "سبعة مبادئ تقوم عليها منظومة مِحور" : "Seven Principles Anchoring Mihwar"}
              </h2>
            </div>
            <div>
              <p className="founder-section-lead">
                {isArabic
                  ? "ليست شعارات تسويقية؛ بل البوصلة الفكرية التي تُصاغ وفقها المناهج، والمكتبات، والأدوات التطبيقية، والكتب داخل المنصة."
                  : "Not marketing slogans—the core intellectual framework guiding how curricula, libraries, technical tools, and books are structured inside Mihwar."}
              </p>
              <Link href="/academy/methodology" className="founder-inline-link">
                <Compass size={15} />
                <span>{isArabic ? "اكتشف منهجية مِحور الكاملة" : "Explore Mihwar’s Methodology"}</span>
                <DirArrow size={14} />
              </Link>
            </div>
          </div>

          <ol className="founder-principles-grid">
            {PHILOSOPHY_PRINCIPLES.map(item => (
              <li key={item.number}>
                <span className="tabular-nums">{item.number}</span>
                <strong>{isArabic ? item.ar : item.en}</strong>
              </li>
            ))}
          </ol>
        </section>

        {/* 9. BOOKS & PUBLICATIONS — Preserving ALL Existing Works & Series */}
        <section className="founder-section founder-library-section" id="founder-works" aria-labelledby="founder-works-title">
          <div className="founder-library-header">
            <div>
              <p className="founder-eyebrow">{isArabic ? "09 · مكتبة المؤلفات والإنتاج الفكري" : "09 · Books & Intellectual Library"}</p>
              <h2 id="founder-works-title">
                {isArabic ? "الكتابة والتأليف جزء أصيل من هوية المؤسس الفكرية" : "Authoring as a Core Pillar of Intellectual Identity"}
              </h2>
              <p className="founder-section-lead">
                {isArabic
                  ? "لم تكن هذه الكتب مشروعًا خططت له، ولم أختر موضوعاتها مسبقًا؛ جاءتني أفكارها تباعًا بإلهامٍ خاص شعرت أنه من الله. ثم وجّهتني الهداية إلى قراءة القرآن بنفسي، والتأمل في معانيه وربطها بالحياة."
                  : "I did not plan these books or choose their subjects in advance; their ideas came to me one by one as a special inspiration I felt was from God. That guidance led me to read the Qur’an for myself, reflect on its meanings, and connect them to life."}
              </p>
            </div>
            <div className="founder-library-stats tabular-nums">
              <div>
                <strong>{FOUNDER_LIBRARY_STATS.totalWorks}</strong>
                <span>{isArabic ? "إصدارًا وجزءًا" : "Works & Volumes"}</span>
              </div>
              <div>
                <strong>{FOUNDER_LIBRARY_STATS.publishedPdfs}</strong>
                <span>{isArabic ? "منشور PDF" : "Published PDFs"}</span>
              </div>
              <div>
                <strong>{FOUNDER_LIBRARY_STATS.upcoming}</strong>
                <span>{isArabic ? "قيد التجهيز" : "In Preparation"}</span>
              </div>
            </div>
          </div>

          <div className="founder-filter-bar" role="tablist" aria-label={isArabic ? "تصنيف المؤلفات" : "Filter publications"}>
            {([
              ["intellectual", isArabic ? "الفكر والميدان" : "Intellectual & Field", FOUNDER_LIBRARY_STATS.intellectualCount],
              ["quranic", isArabic ? "السلاسل القرآنية" : "Qur’anic Series", FOUNDER_LIBRARY_STATS.quranicCount],
              ["independent", isArabic ? "إصدارات مستقلة" : "Independent Works", FOUNDER_LIBRARY_STATS.independentCount],
              ["all", isArabic ? "كل السلاسل والأعمال" : "All Collections", FOUNDER_LIBRARY_STATS.totalWorks],
            ] as const).map(([value, label, count]) => (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={pubFilter === value}
                className={pubFilter === value ? "is-active" : ""}
                onClick={() => setPubFilter(value)}
              >
                {label} <span className="tabular-nums">({count})</span>
              </button>
            ))}
          </div>

          {showIntellectual && (
            <>
              <FounderSeriesShelf
                id="ibrahim-book"
                isArabic={isArabic}
                kicker={{ ar: "كتاب جاء في وقته — لا ضمن خطة مسبقة", en: "A Book That Came in Its Own Time" }}
                heading={{ ar: "قبس من إبراهيم", en: "A Glimpse from Ibrahim" }}
                description={{
                  ar: "جاءتني فكرة هذا الكتاب في وقتها، لا ضمن قائمة أعددتها سلفًا؛ وفيه تأمل في قصة إبراهيم وما تفتحه من أسئلة عن الإيمان والهداية.",
                  en: "The idea for this book came in its own time, not from a list I had planned; it reflects on Ibrahim’s story and the questions it opens about faith and guidance.",
                }}
                label={{ ar: "قبس من إبراهيم", en: "A Glimpse from Ibrahim" }}
                countUnit={{ ar: "كتاب", en: "book" }}
                books={[
                  {
                    title: "قبس من إبراهيم",
                    english: "A Glimpse from Ibrahim",
                    status: { ar: "قيد التجهيز", en: "Upcoming" },
                    coverTag: { ar: "قبس من الرحلة", en: "FROM THE JOURNEY" },
                  },
                ]}
                footerNote={{ ar: "واحد من كتب الرحلة — ولكل عنوان إلهامه الخاص.", en: "One book in the journey — each title with its own inspiration." }}
              />

              <FounderSeriesShelf
                id="founder-publications"
                isArabic={isArabic}
                kicker={{ ar: "المؤلفات الأصلية", en: "Original Publications" }}
                heading={{ ar: "كتب ومؤلفات المؤسس", en: "Founder Publications" }}
                description={{
                  ar: "رف مستقل للمؤلفات التي تشكلت ضمن هذه الرحلة الفكرية والعملية.",
                  en: "A dedicated shelf for works shaped within this wider intellectual and practical journey.",
                }}
                label={{ ar: "مؤلفات المؤسس", en: "Founder Publications" }}
                countUnit={{ ar: "كتب", en: "books" }}
                books={FOUNDER_PUBLICATIONS.map(work => ({
                  key: work.title,
                  title: work.title,
                  english: work.english,
                  cover: work.cover,
                  href: work.publicHref,
                  newTab: true,
                  readHref: work.bookId ? `/books-suite?book=${work.bookId}` : undefined,
                  subtitle: isArabic ? work.subtitle : work.subtitleEn,
                  description: isArabic ? work.description : work.descriptionEn,
                  status: { ar: "منشور · PDF", en: "Published · PDF" },
                }))}
              />
            </>
          )}

          {showQuranic && (
            <>
              <FounderSeriesShelf
                id="wadhkur"
                isArabic={isArabic}
                kicker={{ ar: "سلسلة قرآنية", en: "Qur’anic Series" }}
                heading={{ ar: "وَاذْكُر", en: "Wadhkur" }}
                description={{
                  ar: "في «واذكر» أتتبع ذكر الأنبياء ومريم في القرآن، وأتأمل ما تحمل آياتهم من معاني الهداية والصبر والرجوع إلى الله.",
                  en: "In Wadhkur, I reflect on the Qur’anic accounts of the prophets and Maryam, tracing themes of guidance, patience and returning to God.",
                }}
                label={{ ar: "سلسلة وَاذْكُر", en: "Wadhkur Series" }}
                books={seriesShelfBooks(WADHKUR_SERIES_PARTS.map(([title, english, slug]) => ({ title, english, slug: `wadhkur-${slug}` })))}
                footerNote={{ ar: "جميع ملفات الأجزاء الخمسة عشر متاحة الآن بصيغة PDF.", en: "All 15 volumes in this series are now available as PDFs." }}
                footerLink={{ href: "/books-suite", label: { ar: "افتح مساحة السلسلة والقراءة", en: "Open the series reading space" } }}
              />

              <FounderSeriesShelf
                id="wamin-alnas"
                isArabic={isArabic}
                kicker={{ ar: "سلسلة قرآنية", en: "Qur’anic Series" }}
                heading={{ ar: "وَمِنَ النَّاس", en: "Wamin Al-Nas" }}
                description={{
                  ar: "في «ومن الناس» أتأمل نماذج وأشخاصًا ذكرهم القرآن، وأرى كيف تكشف مواقفهم اختيارات الإيمان وعواقبها.",
                  en: "In Wamin Al-Nas, I reflect on people named in the Qur’an and what their choices reveal about faith and consequence.",
                }}
                label={{ ar: "سلسلة «ومن الناس»", en: "Wamin Al-Nas Series" }}
                books={seriesShelfBooks(WAMIN_ALNAS_PARTS)}
              />

              <FounderSeriesShelf
                id="quran-reflections"
                isArabic={isArabic}
                kicker={{ ar: "كتب وتأملات قرآنية", en: "Qur’anic Reflections" }}
                heading={{ ar: "تأملات قرآنية", en: "Qur’anic Reflections" }}
                description={{
                  ar: "في «تأملات قرآنية» جاء كل كتاب بإلهامه الخاص؛ أعود إلى آيات القصص والاختيار والأمثال لأتدبر ما تفتحه لي من معانٍ.",
                  en: "Each Qur’anic Reflections book came with its own inspiration; I return to the Qur’an’s stories, choices and parables to reflect on the meanings they open up.",
                }}
                label={{ ar: "تأملات قرآنية", en: "Qur’anic Reflections" }}
                books={seriesShelfBooks(QURAN_REFLECTIONS_PARTS)}
              />

              <FounderSeriesShelf
                id="ma-qila-fi"
                isArabic={isArabic}
                kicker={{ ar: "سلسلة قرآنية موضوعية", en: "Topical Qur’anic Series" }}
                heading={{ ar: "ما قيل في…", en: "Ma Qila Fi…" }}
                description={{
                  ar: "في «ما قيل في…» أعود إلى آيات القرآن لأتأمل ما تهدينا إليه في موضوعات العبادة والأخلاق والحياة.",
                  en: "In Ma Qila Fi, I return to the Qur’an’s verses to explore what they teach about worship, character and daily life.",
                }}
                label={{ ar: "سلسلة «ما قيل في…»", en: "Ma Qila Fi Series" }}
                books={seriesShelfBooks(MA_QILA_FI_PARTS)}
              />
            </>
          )}

          {showIndependent && (
            <FounderSeriesShelf
              id="independent-publications"
              isArabic={isArabic}
              kicker={{ ar: "رفوف أخرى من الرحلة", en: "Independent Editions" }}
              heading={{ ar: "إصدارات وكتابات متنوعة", en: "Further Writings and Editions" }}
              description={{
                ar: "أعمال في مسارات مختلفة؛ لكل منها إلهامها وطريقها، وتلتقي هنا من دون أن تفقد موضوعاتها واستقلالها.",
                en: "Works across different fields, each with its own inspiration and path, brought together here without losing their individual subjects or identities.",
              }}
              label={{ ar: "إصدارات وكتابات متنوعة", en: "Further Writings and Editions" }}
              countUnit={{ ar: "أعمال", en: "works" }}
              books={INDEPENDENT_PUBLICATIONS.map(publication => ({
                key: publication.title,
                title: publication.title,
                english: publication.english,
                cover: publication.cover || undefined,
                href: publication.href,
                newTab: Boolean(publication.href),
                readHref: publication.href ? undefined : "/books-suite",
                readLabel: publication.href ? undefined : { ar: "قريبًا في مساحة القراءة", en: "Coming soon to reading space" },
                subtitle: isArabic ? publication.subtitle : publication.subtitleEn,
                description: isArabic ? publication.description : publication.descriptionEn,
                status: publication.href ? { ar: "منشور · PDF", en: "Published · PDF" } : { ar: "قيد التجهيز", en: "Upcoming" },
                coverTag: { ar: "إصدار مستقل", en: "MIHWAR" },
              }))}
            />
          )}
        </section>

        {/* 10. PROFESSIONAL INTERESTS & FUTURE DIRECTIONS */}
        <section className="founder-section" id="directions" aria-labelledby="founder-directions-title">
          <div className="founder-split-heading">
            <div>
              <p className="founder-eyebrow">{isArabic ? "10 · التوجهات والمشروعات المستقبلية" : "10 · Professional Interests & Future Directions"}</p>
              <h2 id="founder-directions-title">
                {isArabic ? "برامج تطبيقية وتوجهات قادمة من قلب الخبرة" : "Applied Programs & Forward Directions"}
              </h2>
            </div>
            <p className="founder-section-lead">
              {isArabic
                ? "تحويل سنوات العمل في الهندسة الزراعية واللاندسكيب والمكاتب الفنية إلى إصدارات عملية وأدوات قرار قابلة للاستخدام المباشر."
                : "Translating years of agricultural, landscape, and technical office experience into practical guides, calculators, and open knowledge."}
            </p>
          </div>

          <div className="founder-course-grid">
            <article>
              <span className="founder-course-code">MIHWAR · P01</span>
              <h3>GREENHOUSE VPD</h3>
              <p>
                {isArabic
                  ? "إدارة عجز ضغط البخار داخل الصوب، وقراءة العلاقة بين الحرارة والرطوبة واستجابة النبات، مع أدوات حساب ومتابعة ميدانية."
                  : "Managing vapour pressure deficit in greenhouses, interpreting temperature, humidity and crop response, with calculation and field-monitoring tools."}
              </p>
              <small>{isArabic ? "دليل تطبيقي · حاسبة Excel · سجل ميداني · قيد التجهيز الفني" : "Practical guide · Excel calculator · Field log · In technical preparation"}</small>
            </article>
            <article>
              <span className="founder-course-code">MIHWAR · P02</span>
              <h3>HYDROPONICS STARTER KIT</h3>
              <p>
                {isArabic
                  ? "مدخل تطبيقي للزراعة بدون تربة، وأنظمة الهيدروبونيك ومكوناتها وإدارة المحلول والتشغيل والمتابعة."
                  : "A practical introduction to soilless cultivation, hydroponic systems, their components, nutrient-solution management and operation."}
              </p>
              <small>{isArabic ? "دليل تأسيسي · أدوات Excel · رسومات علمية · قيد التجهيز الفني" : "Starter guide · Excel toolkit · Scientific diagrams · In technical preparation"}</small>
            </article>
          </div>

          <div className="founder-directions-row">
            {FUTURE_DIRECTIONS.map(item => (
              <article key={item.title.en}>
                <h3>{isArabic ? item.title.ar : item.title.en}</h3>
                <p>{isArabic ? item.text.ar : item.text.en}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 11. MIHWAR — THE KNOWLEDGE PROJECT */}
        <section className="founder-section" id="mihwar" aria-labelledby="founder-mihwar-title">
          <div className="founder-split-heading">
            <div>
              <p className="founder-eyebrow">{isArabic ? "11 · مشروع مِحور" : "11 · Mihwar — The Knowledge Project"}</p>
              <h2 id="founder-mihwar-title">
                {isArabic ? "منظومة معرفة وتطبيق أسسها لتربط التعليم بالواقع" : "The Knowledge Ecosystem Built to Connect Learning With Reality"}
              </h2>
            </div>
            <p className="founder-section-lead">
              {isArabic
                ? "لا تعمل مِحور كواجهة محتوى تقليدية، بل كمنظومة متدرجة تجمع المسارات المدرسية والجامعية والأدوات الهندسية ومكتبات القراءة وبوابة الوظائف في تجربة واحدة واضحة."
                : "Mihwar brings school curricula, university pathways, engineering tools, open libraries, and career resources into one coherent platform."}
            </p>
          </div>

          <div className="founder-ecosystem-grid">
            {MIHWAR_ECOSYSTEM_LINKS.map(item => (
              <Link href={item.href} key={item.href} className="founder-ecosystem-link">
                <div>
                  <strong>{isArabic ? item.ar : item.en}</strong>
                  <p>{isArabic ? item.descAr : item.descEn}</p>
                </div>
                <DirArrow size={16} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>

        {/* 12. CONNECT & VERIFIED OFFICIAL CHANNELS */}
        <section className="founder-section founder-connect-section" id="connect" aria-labelledby="founder-connect-title">
          <div className="founder-connect-grid">
            <div>
              <p className="founder-eyebrow">{isArabic ? "12 · التواصل والحسابات الرسمية" : "12 · Connect & Official Channels"}</p>
              <h2 id="founder-connect-title">
                {isArabic ? "قنوات رسمية موثقة للتواصل المهني والفكري" : "Verified Personal & Platform Channels"}
              </h2>
              <p className="founder-section-lead">
                {isArabic
                  ? "يُفصل هنا بين الحساب المهني الشخصي للمؤسس على LinkedIn وبين قنوات منصة مِحور الرسمية المعتمدة."
                  : "Separating the founder’s verified personal LinkedIn profile from Mihwar’s official platform channels."}
              </p>

              <p className="founder-connect-group-label">{isArabic ? "الحساب المهني الشخصي للمؤسس" : "Founder Personal Profile"}</p>
              <div className="founder-social-links">
                <a
                  href={FOUNDER_IDENTITY.personalLinkedInHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="is-personal"
                >
                  <Linkedin size={17} />
                  <span>{isArabic ? "LinkedIn · عمرو عبدالشافي سليم" : "LinkedIn · Amr Abdelshafy Selim"}</span>
                  <ExternalLink size={14} />
                </a>
              </div>

              <p className="founder-connect-group-label">{isArabic ? "القنوات الرسمية لمنصة مِحور" : "Mihwar Official Channels"}</p>
              <div className="founder-social-links">
                <a href={FOUNDER_IDENTITY.linkedInHref} target="_blank" rel="noopener noreferrer">
                  <Linkedin size={17} />
                  <span>LinkedIn · Mihwar</span>
                  <ExternalLink size={14} />
                </a>
                <a href={FOUNDER_IDENTITY.facebookHref} target="_blank" rel="noopener noreferrer">
                  <Globe size={17} />
                  <span>Facebook</span>
                  <ExternalLink size={14} />
                </a>
                <a href={FOUNDER_IDENTITY.instagramHref} target="_blank" rel="noopener noreferrer">
                  <Globe size={17} />
                  <span>Instagram</span>
                  <ExternalLink size={14} />
                </a>
                <a href={`mailto:${FOUNDER_IDENTITY.email}`}>
                  <Mail size={17} />
                  <span dir="ltr">{FOUNDER_IDENTITY.email}</span>
                </a>
                <a href={FOUNDER_IDENTITY.whatsappHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={17} />
                  <span>{isArabic ? "واتساب مِحور" : "Mihwar WhatsApp"}</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            <aside className="founder-author-note">
              <Feather size={20} aria-hidden="true" />
              <p className="founder-eyebrow">{isArabic ? "خاتمة المؤلف" : "Author’s Note"}</p>
              <p className="founder-author-note-quote">
                {isArabic
                  ? "المعادلة قبل الأداة، والفهم قبل الأمر، والتحقق قبل الاعتماد. هذه الجملة تلخص الخيط الذي يصل بين الكتب والمخطوطات."
                  : "The equation before the tool, understanding before command, verification before approval. This sentence is the thread connecting the books and manuscripts."}
              </p>
              <span className="founder-author-note-sign">
                {isArabic ? FOUNDER_IDENTITY.fullNameAr : FOUNDER_IDENTITY.fullNameEn}
              </span>
            </aside>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
