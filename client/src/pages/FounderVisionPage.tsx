import {
  ArrowUpLeft,
  BookOpen,
  BriefcaseBusiness,
  Compass,
  ExternalLink,
  Feather,
  GraduationCap,
  LibraryBig,
  Linkedin,
  Network,
  Ruler,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "@/pages/Home";
import "@/styles/founder-library.css";

type FounderWork = {
  title: string;
  subtitle: string;
  description: string;
  cover: string;
  bookId?: string;
  publicHref: string;
};

const FOUNDER_PUBLICATIONS: FounderWork[] = [
  { title: "ما يدخل الصدر", subtitle: "إصدار فكري تأملي", description: "رحلة تربط بين الميدان والبصيرة، وتسأل كيف تؤثر أصول الإنسان الداخلية في قراراته وعمله.", cover: "/images/founder-publications/ma-yadkhul-al-sadr.jpg", publicHref: "/books/founder-publications/ma-yadkhul-al-sadr.pdf" },
  { title: "أقنعة في ميزان الطريق", subtitle: "إصدار فكري نقدي", description: "تأمل في الصور التي نرتديها في العمل والحياة، وما بين المظهر والجوهر حين يوضعان في ميزان صادق.", cover: "/images/founder-publications/aqnia-fi-mizan-altariq.jpg", bookId: "book2", publicHref: "/books/founder-publications/aqnia-fi-mizan-altariq.pdf" },
  { title: "على حافة البديهي", subtitle: "مخطوطة في إعادة بناء اليقين", description: "أسئلة عن المفاهيم التي نبني عليها قراراتنا، وعن الفرق بين الفهم الحقيقي وما ورثناه من عادات وتصورات.", cover: "/images/founder-publications/ala-hafat-albadihi.jpg", bookId: "book1", publicHref: "/books/founder-publications/ala-hafat-albadihi.pdf" },
  { title: "المعادلة والماسورة", subtitle: "هندسة الميدان", description: "تقاطع بين لغة الهندسة وتحديات التنفيذ الحقيقي؛ حيث تختبر الأرض النموذج النظري وتكشف حدوده.", cover: "/images/founder-publications/almuadala-walmasura.jpg", bookId: "book3", publicHref: "/books/founder-publications/almuadala-walmasura.pdf" },
  { title: "ما يتبقى حين تهدأ العاصفة", subtitle: "فلسفة الصمود والتعافي", description: "ماذا يبقى من الإنسان والمؤسسة والفكرة بعد الأزمات؟ قراءة في الصمود وما تكشفه العاصفة لا ما تهدمه فقط.", cover: "/images/founder-publications/ma-yatabaqqa-hina-tahda-alasifa.jpg", bookId: "book5", publicHref: "/books/founder-publications/ma-yatabaqqa-hina-tahda-alasifa.pdf" },
  { title: "خرائط القرار في زمن الضباب", subtitle: "دليل فكري وعملي", description: "خرائط ذهنية لصناعة القرار حين لا تكون المعلومات كاملة، وحين يصبح التمهل والتحقق جزءًا من الشجاعة.", cover: "/images/founder-publications/kharait-alqarar-fi-zaman-aldabab.jpg", bookId: "book4", publicHref: "/books/founder-publications/kharait-alqarar-fi-zaman-aldabab.pdf" },
];

const WADHKUR_SERIES_PARTS = [
  ["آدم", "Adam", "adam"], ["إدريس", "Idris", "idris"], ["هود", "Hud", "hud"], ["صالح", "Salih", "salih"], ["لوط", "Lot", "lut"],
  ["يعقوب", "Jacob", "yaqub"], ["إسماعيل", "Ishmael", "ismail"], ["موسى", "Moses", "musa"], ["يحيى", "John", "yahya"], ["عيسى", "Jesus", "isa"], ["نوح", "Noah", "nuh"], ["شعيب", "Shuaib", "shuayb"], ["أيوب", "Job", "ayyub"], ["يوسف", "Joseph", "yusuf"],
  ["مريم", "Maryam", "maryam"],
] as const;

type SeriesPublicationPart = { title: string; english: string; slug: string };
type BilingualText = { ar: string; en: string };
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

const WAMIN_ALNAS_PARTS: SeriesPublicationPart[] = [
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

const MA_QILA_FI_PARTS: SeriesPublicationPart[] = [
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

const QURAN_REFLECTIONS_PARTS: SeriesPublicationPart[] = [
  { title: "فَاقْصُصِ الْقَصَصَ", english: "So Relate the Stories", slug: "quran-reflections-faqsus-al-qasas" },
  { title: "فَأَيْنَ تَذْهَبُونَ؟", english: "So Where Are You Going?", slug: "quran-reflections-fa-ayna-tadhhabun" },
  { title: "وَتِلْكَ الْأَمْثَالُ", english: "And Those Parables", slug: "quran-reflections-wa-tilka-al-amthal" },
];

function seriesShelfBooks(parts: SeriesPublicationPart[]): FounderShelfBook[] {
  return parts.map((part) => ({
    key: part.slug,
    title: part.title,
    english: part.english,
    cover: `/images/founder-publications/${part.slug}.jpg`,
    href: `/books/founder-publications/${part.slug}.pdf`,
    newTab: true,
  }));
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

  return (
    <article className="founder-series-panel founder-added-series-panel" aria-labelledby={`${id}-heading`}>
      <div className="founder-series-heading">
        <div>
          <span className="founder-series-kicker">{isArabic ? kicker.ar : kicker.en}</span>
          <h3 id={`${id}-heading`}>{isArabic ? heading.ar : heading.en}</h3>
          <p>{isArabic ? description.ar : description.en}</p>
        </div>
        <span className="founder-series-count">{books.length} {countLabel}</span>
      </div>
      <nav className="founder-series-rail" dir={isArabic ? "rtl" : "ltr"} aria-label={isArabic ? `${countUnit?.ar ?? "ملفات"} ${label.ar}` : `${label.en} ${countUnit?.en ?? "PDFs"}`}>
        {books.map((book, index) => {
          const title = isArabic ? book.title : book.english ?? book.title;
          const itemLabel = book.href ? (isArabic ? `فتح ${book.title} من ${label.ar}` : `Open ${title} from ${label.en}`) : (isArabic ? `غلاف ${book.title} من ${label.ar}` : `Cover art for ${title} in ${label.en}`);
          const cardContent = (
            <>
              <div className="founder-series-rail-cover">
                {book.cover ? <img src={book.cover} alt="" loading="lazy" /> : <BookCoverArt title={title} tag={book.coverTag ? (isArabic ? book.coverTag.ar : book.coverTag.en) : "MIHWAR"} />}
                <span className="founder-series-rail-number">{String(index + 1).padStart(2, "0")}</span>
                {book.status && <span className="founder-series-rail-status">{isArabic ? book.status.ar : book.status.en}</span>}
              </div>
              <div className="founder-series-rail-title">{title}</div>
            </>
          );

          return (
            <div className="founder-series-rail-item" key={book.key ?? `${id}-${book.title}`}>
              {book.href ? (
                <a className="founder-series-rail-link" href={book.href} target={book.newTab ? "_blank" : undefined} rel={book.newTab ? "noopener noreferrer" : undefined} aria-label={itemLabel} title={book.description ?? book.subtitle}>
                  {cardContent}
                </a>
              ) : (
                <div className="founder-series-rail-link" role="group" aria-label={itemLabel} title={book.description ?? book.subtitle}>{cardContent}</div>
              )}
              {book.readHref && <a className="founder-series-rail-action" href={book.readHref} aria-label={isArabic ? `${book.readLabel?.ar ?? "مساحة القراءة"} لـ${book.title}` : `${book.readLabel?.en ?? "Reading space"} for ${title}`}>{isArabic ? book.readLabel?.ar ?? "مساحة القراءة" : book.readLabel?.en ?? "Read"} <BookOpen size={11} /></a>}
            </div>
          );
        })}
      </nav>
      {footerNote && <p className="founder-series-footnote">{isArabic ? footerNote.ar : footerNote.en}</p>}
      {footerLink && <a href={footerLink.href} className="founder-series-footer-link">{isArabic ? footerLink.label.ar : footerLink.label.en} <ExternalLink size={14} /></a>}
    </article>
  );
}

type IndependentPublication = {
  title: string;
  subtitle: string;
  description: string;
  cover: string;
  href?: string;
};

const INDEPENDENT_PUBLICATIONS: IndependentPublication[] = [
  {
    title: "خريطة لمن بعدي",
    subtitle: "وصايا إلى أحمد ويحيى",
    description: "كتاب وصايا ورسائل شخصية للأبناء، يجمع مواقف ومعاني وقيمًا أراد المؤلف أن تبقى معهم.",
    cover: "/images/founder-publications/khareeta-li-man-baadi.jpg",
    href: "/books/founder-publications/khareeta-li-man-baadi.pdf",
  },
  {
    title: "كتاب الحج والحاجة والحجة",
    subtitle: "وقفات قرآنية في القصد والدليل واحتياج الإنسان",
    description: "إصدار مستقل يضم وقفات وتأملات قرآنية حول الحج ومعانيه.",
    cover: "/images/founder-publications/al-hajj-wal-hajah-wal-hujjah.jpg",
    href: "/books/founder-publications/al-hajj-wal-hajah-wal-hujjah.pdf",
  },
  {
    title: "المرأة التي لم تكن تعرف أنها تبني شيئًا",
    subtitle: "إلى زوجتي… التي كان لها من حياتي نصيب أكبر مما تعرف",
    description: "إصدار إهداء مستقل محفوظ ضمن مساحة القراءة.",
    cover: "/images/founder-publications/almar-allati-lam-takun-taarif.jpg",
    href: "/books/founder-publications/almar-allati-lam-takun-taarif.pdf",
  },
  {
    title: "ما ألفينا عليه آباءنا",
    subtitle: "حين تتحول الرواية والعادة إلى دين",
    description: "تأملات في القرآن والحديث والمذهب وسلطة الموروث؛ إلى من يسأل بأدب ولا يجعل البشر معصومين من الخطأ.",
    cover: "",
  },
  {
    title: "الزراعة التي أعرفها",
    subtitle: "كيف نزرع حيث لا تسمح الأرض والمناخ؟ حدود الممكن بالهندسة والحساب",
    description: "إصدار أكاديمي ومهني في الهندسة الزراعية والبيئية، يربط قيود النبات والمناخ والماء والطاقة بالقياس والحساب والتصميم.",
    cover: "/images/founder-publications/al-zaraa-allati-arafuha.jpg",
    href: "/books/founder-publications/al-zaraa-allati-arafuha.pdf",
  },
];

const EXPERTISE = [
  { Icon: Ruler, title: "اللاندسكيب والبنية التحتية", text: "الإدارة الفنية والتنسيق بين أعمال الموقع وشبكات المرافق." },
  { Icon: Network, title: "المرافق والري الذكي", text: "شبكات المياه والصرف والري، وربط التخصصات ومتطلبات التنفيذ." },
  { Icon: BriefcaseBusiness, title: "المكتب الفني وإدارة التنفيذ", text: "الرسومات التنفيذية، حصر الكميات، المواصفات، ومتابعة الحلول الفنية." },
  { Icon: GraduationCap, title: "التعليم التطبيقي", text: "تحويل الخبرة العملية إلى معرفة واضحة قابلة للفهم والتطبيق." },
];

function BookCoverArt({ title, tag }: { title: string; tag: string }) {
  return (
    <div className="founder-work-cover-ornate" aria-hidden="true">
      <span className="founder-ornate-tag">{tag}</span>
      <BookOpen size={26} strokeWidth={1.7} />
      <strong>{title}</strong>
    </div>
  );
}

export default function FounderVisionPage(props: SharedPageProps) {
  const isArabic = props.lang === "ar";
  const Arrow = isArabic ? ArrowUpLeft : ExternalLink;

  return (
    <SiteShell {...props}>
      <main className="founder-page" dir={isArabic ? "rtl" : "ltr"}>
        <section className="founder-profile-hero" aria-labelledby="founder-profile-title">
          <div className="founder-profile-copy">
            <div className="founder-page-eyebrow"><Feather size={15} /> MIHWAR · FOUNDER PROFILE</div>
            <span className="founder-profile-kicker">{isArabic ? "المؤسس وصاحب الرؤية" : "FOUNDER & VISION"}</span>
            <h1 id="founder-profile-title">{isArabic ? "م. عمرو سليم" : "Eng. Amr Selim"}</h1>
            <h2>{isArabic ? "مؤسس مِحور | مهندس ومدير فني" : "Founder of Mihwar | Engineer & Technical Director"}</h2>
            <p className="founder-profile-role">{isArabic ? "هندسة البنية التحتية واللاندسكيب · إدارة التنفيذ · تطوير التعليم التطبيقي" : "Infrastructure & landscape engineering · Project delivery · Applied learning development"}</p>
            <p className="founder-profile-intro">
              {isArabic
                ? "أكثر من 12 عامًا من العمل في اللاندسكيب والبستنة والإدارة الفنية، مع خبرة ممتدة في البنية التحتية وشبكات المرافق والري الذكي والمكتب الفني وإدارة التنفيذ في مصر والخليج. لم تأتِ مِحور كفكرة تعليمية منفصلة عن الواقع؛ بل امتدادًا لهذه الخبرة، ومشروعًا لبناء معرفة منظمة تصل بين العلم والتطبيق، وتمنح المتعلم قدرة حقيقية على الفهم والتحليل واتخاذ القرار."
                : "With 12+ years across landscape, horticulture and technical management, alongside infrastructure, utility networks, smart irrigation, technical office and project delivery in Egypt and the Gulf, Mihwar is an extension of real professional practice: a structured learning platform connecting scientific understanding with practical execution, analysis and sound decision-making."}
            </p>
            <div className="founder-profile-actions">
              <a href="#founder-works" className="founder-page-primary"><BookOpen size={17} /> {isArabic ? "اقرأ المؤلفات مجانًا الآن" : "Read books free now"} <Arrow size={16} /></a>
              <a href="https://wa.me/201035075006?text=%D9%85%D8%B1%D8%AD%D8%A8%D9%8B%D8%A7%20%D9%85.%20%D8%B9%D9%85%D8%B1%D9%88%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%A7%D9%84%D8%AA%D9%88%D8%A7%D8%B5%D9%84%20%D8%A8%D8%AE%D8%B5%D9%88%D8%B5%20%D9%85%D9%86%D8%B5%D8%A9%20%D9%85%D9%90%D8%AD%D9%88%D8%B1" target="_blank" rel="noopener noreferrer" className="founder-page-secondary">{isArabic ? "تواصل مباشر عبر واتساب" : "Direct WhatsApp"} <ExternalLink size={16} /></a>
              <a href="https://www.linkedin.com/in/mihwar-edu-%D9%85%D9%90%D8%AD%D9%88%D8%B1-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85%D9%8A%D8%A9-963518454" target="_blank" rel="noopener noreferrer" className="founder-page-secondary"><Linkedin size={16} /> LinkedIn</a>
            </div>
            <div className="founder-profile-facts">
              <div><strong>12+</strong><span>{isArabic ? "عامًا من الخبرة" : "Years of experience"}</span></div>
              <div><strong>{isArabic ? "مصر · الخليج" : "Egypt · Gulf"}</strong><span>{isArabic ? "نطاق الخبرة المهنية" : "Professional experience"}</span></div>
              <div><strong>{isArabic ? "هندسة · تعليم · تطبيق" : "Engineering · Learning · Practice"}</strong><span>{isArabic ? "رؤية واحدة تجمعها" : "One integrated vision"}</span></div>
            </div>
          </div>
          <div className="founder-profile-portrait-wrap">
            <div className="founder-profile-portrait-frame">
              <img src="/images/eng_amr_selim.jpg" alt={isArabic ? "المهندس عمرو سليم، مؤسس مِحور" : "Eng. Amr Selim, founder of Mihwar"} />
            </div>
            <div className="founder-profile-portrait-caption">
              <span>{isArabic ? "المؤسس" : "FOUNDER"}</span>
              <strong>{isArabic ? "مِحور — العلم للحياة" : "MIHWAR — Knowledge for life"}</strong>
            </div>
          </div>
        </section>

        <section className="founder-page-works" id="founder-works" aria-labelledby="founder-works-title">
          <div className="founder-page-section-heading">
            <span>AUTHOR'S COLLECTIONS</span>
            <h2 id="founder-works-title">{isArabic ? "المؤلفات والسلاسل" : "Books and collections"}</h2>
            <p>{isArabic ? "لم تكن هذه الكتب مشروعًا خططت له، ولم أختر موضوعاتها مسبقًا؛ جاءتني أفكارها تباعًا بإلهامٍ خاص شعرت أنه من الله. ثم وجّهتني الهداية إلى قراءة القرآن بنفسي، والتأمل في معانيه وربطها بالحياة." : "I did not plan these books or choose their subjects in advance; their ideas came to me one by one as a special inspiration I felt was from God. That guidance led me to read the Qur’an for myself, reflect on its meanings, and connect them to life."}</p>
          </div>

          <FounderSeriesShelf
            id="ibrahim-book"
            isArabic={isArabic}
            kicker={{ ar: "كتاب جاء في وقته — لا ضمن خطة مسبقة", en: "A BOOK THAT CAME IN ITS OWN TIME" }}
            heading={{ ar: "قبس من إبراهيم", en: "A Glimpse from Ibrahim" }}
            description={{ ar: "جاءتني فكرة هذا الكتاب في وقتها، لا ضمن قائمة أعددتها سلفًا؛ وفيه تأمل في قصة إبراهيم وما تفتحه من أسئلة عن الإيمان والهداية.", en: "The idea for this book came in its own time, not from a list I had planned; it reflects on Ibrahim’s story and the questions it opens about faith and guidance." }}
            label={{ ar: "قبس من إبراهيم", en: "A Glimpse from Ibrahim" }}
            countUnit={{ ar: "كتاب", en: "book" }}
            books={[{ title: "قبس من إبراهيم", english: "A Glimpse from Ibrahim", coverTag: { ar: "قبس من الرحلة", en: "FROM THE JOURNEY" } }]}
            footerNote={{ ar: "واحد من كتب الرحلة — ولكل عنوان إلهامه الخاص.", en: "One book in the journey — each title with its own inspiration." }}
          />

          <FounderSeriesShelf
            id="founder-publications"
            isArabic={isArabic}
            kicker={{ ar: "المؤلفات الأصلية", en: "ORIGINAL PUBLICATIONS" }}
            heading={{ ar: "كتب ومؤلفات المؤسس", en: "Founder publications" }}
            description={{ ar: "رف مستقل للمؤلفات التي تشكلت ضمن هذه الرحلة الفكرية.", en: "A dedicated shelf for works shaped within this wider intellectual journey." }}
            label={{ ar: "مؤلفات المؤسس", en: "FOUNDER PUBLICATIONS" }}
            countUnit={{ ar: "كتب", en: "books" }}
            books={FOUNDER_PUBLICATIONS.map((work) => ({ key: work.title, title: work.title, english: work.title, cover: work.cover, href: work.publicHref, newTab: true, readHref: work.bookId ? `/books-suite?book=${work.bookId}` : undefined, subtitle: work.subtitle, description: work.description }))}
          />

          <FounderSeriesShelf
            id="wadhkur"
            isArabic={isArabic}
            kicker={{ ar: "سلسلة قرآنية", en: "QUR’ANIC SERIES" }}
            heading={{ ar: "وَاذْكُر", en: "WADHKUR" }}
            description={{ ar: "في «واذكر» أتتبع ذكر الأنبياء ومريم في القرآن، وأتأمل ما تحمل آياتهم من معاني الهداية والصبر والرجوع إلى الله.", en: "In Wadhkur, I reflect on the Qur’anic accounts of the prophets and Maryam, tracing themes of guidance, patience and returning to God." }}
            label={{ ar: "سلسلة وَاذْكُر", en: "WADHKUR SERIES" }}
            books={seriesShelfBooks(WADHKUR_SERIES_PARTS.map(([title, english, slug]) => ({ title, english, slug: `wadhkur-${slug}` })))}
            footerNote={{ ar: "جميع ملفات الأجزاء الخمسة عشر متاحة الآن بصيغة PDF.", en: "All 15 volumes in this series are now available as PDFs." }}
            footerLink={{ href: "/books-suite", label: { ar: "افتح مساحة السلسلة والقراءة", en: "Open the series reading space" } }}
          />

          <FounderSeriesShelf
            id="wamin-alnas"
            isArabic={isArabic}
            kicker={{ ar: "سلسلة قرآنية", en: "QUR’ANIC SERIES" }}
            heading={{ ar: "وَمِنَ النَّاس", en: "WAMIN AL-NAS" }}
            description={{ ar: "في «ومن الناس» أتأمل نماذج وأشخاصًا ذكرهم القرآن، وأرى كيف تكشف مواقفهم اختيارات الإيمان وعواقبها.", en: "In Wamin Al-Nas, I reflect on people named in the Qur’an and what their choices reveal about faith and consequence." }}
            label={{ ar: "سلسلة «ومن الناس»", en: "WAMIN AL-NAS SERIES" }}
            books={seriesShelfBooks(WAMIN_ALNAS_PARTS)}
          />

          <FounderSeriesShelf
            id="quran-reflections"
            isArabic={isArabic}
            kicker={{ ar: "كتب وتأملات قرآنية", en: "QUR’ANIC REFLECTIONS" }}
            heading={{ ar: "تأملات قرآنية", en: "QUR’ANIC REFLECTIONS" }}
            description={{ ar: "في «تأملات قرآنية» جاء كل كتاب بإلهامه الخاص؛ أعود إلى آيات القصص والاختيار والأمثال لأتدبر ما تفتحه لي من معانٍ.", en: "Each Qur’anic Reflections book came with its own inspiration; I return to the Qur’an’s stories, choices and parables to reflect on the meanings they open up." }}
            label={{ ar: "تأملات قرآنية", en: "QUR’ANIC REFLECTIONS" }}
            books={seriesShelfBooks(QURAN_REFLECTIONS_PARTS)}
          />

          <FounderSeriesShelf
            id="ma-qila-fi"
            isArabic={isArabic}
            kicker={{ ar: "سلسلة قرآنية موضوعية", en: "TOPICAL QUR’ANIC SERIES" }}
            heading={{ ar: "ما قيل في…", en: "MA QILA FI…" }}
            description={{ ar: "في «ما قيل في…» أعود إلى آيات القرآن لأتأمل ما تهدينا إليه في موضوعات العبادة والأخلاق والحياة.", en: "In Ma Qila Fi, I return to the Qur’an’s verses to explore what they teach about worship, character and daily life." }}
            label={{ ar: "سلسلة «ما قيل في…»", en: "MA QILA FI SERIES" }}
            books={seriesShelfBooks(MA_QILA_FI_PARTS)}
          />

          <FounderSeriesShelf
            id="independent-publications"
            isArabic={isArabic}
            kicker={{ ar: "رفوف أخرى من الرحلة", en: "MORE WORKS FROM THE JOURNEY" }}
            heading={{ ar: "إصدارات وكتابات متنوعة", en: "Further writings and editions" }}
            description={{ ar: "أعمال في مسارات مختلفة؛ لكل منها إلهامها وطريقها، وتلتقي هنا من دون أن تفقد موضوعاتها واستقلالها.", en: "Works across different fields, each with its own inspiration and path, brought together here without losing their individual subjects or identities." }}
            label={{ ar: "إصدارات وكتابات متنوعة", en: "FURTHER WRITINGS AND EDITIONS" }}
            countUnit={{ ar: "أعمال", en: "works" }}
            books={INDEPENDENT_PUBLICATIONS.map((publication) => ({ key: publication.title, title: publication.title, english: publication.title, cover: publication.cover || undefined, href: publication.href, newTab: Boolean(publication.href), readHref: publication.href ? undefined : "/books-suite", readLabel: publication.href ? undefined : { ar: "قريبًا في مساحة القراءة", en: "Coming soon to reading space" }, subtitle: publication.subtitle, description: publication.description, status: publication.href ? undefined : { ar: "قريبًا", en: "SOON" }, coverTag: { ar: "إصدار مستقل", en: "MIHWAR" } }))}
          />
        </section>

        <section className="founder-profile-section founder-profile-expertise" aria-labelledby="founder-expertise-title">
          <div className="founder-page-section-heading">
            <span>{isArabic ? "الخبرة المهنية" : "PROFESSIONAL BACKGROUND"}</span>
            <h2 id="founder-expertise-title">{isArabic ? "خبرة تنفيذية تتحول إلى معرفة قابلة للتطبيق" : "Delivery experience translated into applicable knowledge"}</h2>
            <p>{isArabic ? "مجالات عملية شكّلت زاوية النظر التي انطلقت منها مِحور." : "Practical disciplines that shaped the perspective behind Mihwar."}</p>
          </div>
          <div className="founder-profile-expertise-grid">
            {EXPERTISE.map(({ Icon, title, text }) => (
              <article className="founder-profile-expertise-card" key={title}>
                <span className="founder-profile-icon"><Icon size={21} /></span>
                <h3>{isArabic ? title : ({
                  "اللاندسكيب والبنية التحتية": "Landscape & Infrastructure",
                  "المرافق والري الذكي": "Utilities & Smart Irrigation",
                  "المكتب الفني وإدارة التنفيذ": "Technical Office & Delivery",
                  "التعليم التطبيقي": "Applied Learning",
                } as Record<string, string>)[title]}</h3>
                <p>{isArabic ? text : ({
                  "الإدارة الفنية والتنسيق بين أعمال الموقع وشبكات المرافق.": "Technical management and coordination between site works and utility networks.",
                  "شبكات المياه والصرف والري، وربط التخصصات ومتطلبات التنفيذ.": "Water, drainage and irrigation networks, discipline coordination and delivery requirements.",
                  "الرسومات التنفيذية، حصر الكميات، المواصفات، ومتابعة الحلول الفنية.": "Shop drawings, quantity take-offs, specifications and technical solution follow-up.",
                  "تحويل الخبرة العملية إلى معرفة واضحة قابلة للفهم والتطبيق.": "Turning practical experience into clear, understandable and applicable knowledge.",
                } as Record<string, string>)[text]}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="founder-profile-mandate" aria-labelledby="founder-mandate-title">
          <div className="founder-page-section-heading">
            <span>{isArabic ? "دور المؤسس" : "THE FOUNDER'S MANDATE"}</span>
            <h2 id="founder-mandate-title">{isArabic ? "مِحور مشروع معرفة، لا مجرد واجهة تعليمية." : "Mihwar is a knowledge project, not just an educational interface."}</h2>
            <p>{isArabic ? "دور المؤسس هو جمع الخبرة والمحتوى والمنهج والتقنية في منظومة واحدة، تحافظ على قيمة المعرفة وتوصلها إلى الناس بصورة واضحة وعملية." : "The founder's role is to bring expertise, content, methodology and technology into one coherent system—preserving the value of knowledge and making it clear, practical and accessible."}</p>
          </div>
          <div className="founder-profile-mandate-grid">
            <article><span>01</span><h3>{isArabic ? "خبرة من الواقع" : "Grounded expertise"}</h3><p>{isArabic ? "ربط ما يُشرح بما يحدث فعلًا في المشروعات والمواقع وبيئات العمل." : "Connecting learning to what actually happens in projects, sites and workplaces."}</p></article>
            <article><span>02</span><h3>{isArabic ? "منهج يبني الفهم" : "A methodology for understanding"}</h3><p>{isArabic ? "الانتقال من المعلومة إلى السبب، ومن الشرح إلى التحليل، ومن المعرفة إلى القدرة على التطبيق." : "Moving from information to causes, from explanation to analysis, and from knowledge to practical capability."}</p></article>
            <article><span>03</span><h3>{isArabic ? "منصة متكاملة" : "An integrated platform"}</h3><p>{isArabic ? "تنظيم التعليم والمكتبة والتطوير المهني والخدمات الفنية داخل تجربة واحدة قابلة للنمو." : "Bringing education, library resources, professional development and technical services into one evolving experience."}</p></article>
          </div>
        </section>

        <section className="founder-profile-vision" aria-labelledby="founder-vision-title">
          <div className="founder-profile-vision-mark"><Compass size={25} /></div>
          <div>
            <span>{isArabic ? "لماذا مِحور؟" : "WHY MIHWAR?"}</span>
            <h2 id="founder-vision-title">{isArabic ? "العلم للحياة، لا للدرجات فقط." : "Knowledge is for life, not grades alone."}</h2>
            <p>{isArabic ? "مِحور تنطلق من أن المعرفة الحقيقية لا تقف عند حفظ المعلومة؛ بل تساعد الإنسان على أن يرى ويسأل ويفهم الأسباب والنتائج، ويربط ما يتعلمه بالعالم من حوله. نريد تعليمًا يبني الفهم والوعي والاستقلالية والمسؤولية." : "Mihwar starts from a simple belief: knowledge is more than memorising information. It helps people observe, ask, understand causes and consequences, and connect learning to the world around them. We want learning to build understanding, awareness, independence and responsibility."}</p>
            <a href="/academy/methodology" className="founder-profile-vision-link">{isArabic ? "اكتشف منهجية مِحور" : "Explore Mihwar's methodology"} <Arrow size={15} /></a>
          </div>
        </section>

        <section className="founder-profile-courses" aria-labelledby="founder-courses-title">
          <div className="founder-page-section-heading"><span>{isArabic ? "من المعرفة إلى التطبيق" : "KNOWLEDGE IN PRACTICE"}</span><h2 id="founder-courses-title">{isArabic ? "برامج تطبيقية من قلب الخبرة الزراعية" : "Applied programs shaped by field experience"}</h2><p>{isArabic ? "أول إصدارين متخصصين يجري تنظيمهما ضمن مكتبة مِحور التعليمية، مع تجهيز المحتوى والملفات العملية وحماية المواد المدفوعة." : "The first two specialist programs being prepared for Mihwar's learning library, with practical resources organized and paid materials protected."}</p></div>
          <div className="founder-profile-course-grid">
            <article><span className="founder-course-code">MIHWAR · P01</span><h3>GREENHOUSE VPD</h3><p>{isArabic ? "إدارة عجز ضغط البخار داخل الصوب، وقراءة العلاقة بين الحرارة والرطوبة واستجابة النبات، مع أدوات حساب ومتابعة ميدانية." : "Managing vapour pressure deficit in greenhouses, interpreting temperature, humidity and crop response, with calculation and field-monitoring tools."}</p><small>{isArabic ? "دليل تطبيقي · حاسبة Excel · سجل ميداني" : "Practical guide · Excel calculator · Field log"}</small></article>
            <article><span className="founder-course-code">MIHWAR · P02</span><h3>HYDROPONICS STARTER KIT</h3><p>{isArabic ? "مدخل تطبيقي للزراعة بدون تربة، وأنظمة الهيدروبونيك ومكوناتها وإدارة المحلول والتشغيل والمتابعة." : "A practical introduction to soilless cultivation, hydroponic systems, their components, nutrient-solution management and operation."}</p><small>{isArabic ? "دليل تأسيسي · أدوات Excel · رسومات علمية" : "Starter guide · Excel toolkit · Scientific diagrams"}</small></article>
          </div>
          <p className="founder-profile-course-note">{isArabic ? "الإصداران قيد التجهيز الفني قبل الإتاحة؛ لا يُعرض المحتوى المدفوع للعامة." : "Both editions are undergoing technical preparation before release; paid learning content is not exposed publicly."}</p>
        </section>

        <section className="founder-page-note">
          <Feather size={22} />
          <div><span>{isArabic ? "ملاحظة المؤلف" : "AUTHOR'S NOTE"}</span><p>{isArabic ? "المعادلة قبل الأداة، والفهم قبل الأمر، والتحقق قبل الاعتماد. هذه الجملة تلخص الخيط الذي يصل بين الكتب والمخطوطات." : "The equation before the tool, understanding before command, verification before approval. This sentence is the thread connecting the books and manuscripts."}</p></div>
        </section>
      </main>
    </SiteShell>
  );
}
