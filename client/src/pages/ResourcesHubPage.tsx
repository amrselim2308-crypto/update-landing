import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  ExternalLink,
  FileArchive,
  Microscope,
  ShieldAlert,
  Sprout,
} from "lucide-react";
import type { ComponentType } from "react";
import SiteShell from "@/components/SiteShell";
import { t } from "@/lib/i18n";
import type { SharedPageProps } from "@/pages/Home";

type IconComponent = ComponentType<{ size?: number; className?: string }>;
type Collection = {
  Icon: IconComponent;
  category: string;
  title: string;
  description: string;
  audience: string;
  primaryLabel: string;
  primaryHref: string;
  filesLabel: string;
  filesHref: string;
  extraLabel?: string;
  extraHref?: string;
  tone: string;
};

const ROOT = "/mihwar-content/resource-packs";

export default function ResourcesHubPage({ lang, setLang, user, onLogin }: SharedPageProps) {
  const collections: Collection[] = [
    {
      Icon: Sprout,
      category: t(lang, "AGRICULTURE · P07–P10", "الزراعة · المختبرات والتطبيق"),
      title: t(lang, "AgriTech field labs & applied guides", "مختبرات الزراعة الحديثة والتطبيقات الميدانية"),
      description: t(
        lang,
        "Practical guides covering balcony and home growing, rooftop farming, hydroponics, earth cooling, composting, and GCC landscape and palm care.",
        "أدلة تطبيقية منظّمة تشمل الزراعة المنزلية والشرفات، الأسطح والزراعة المائية، التبريد الجوفي والكمبوست، ومراجع اللاندسكيب والنخيل."
      ),
      audience: t(lang, "Learners, growers, and agriculture practitioners", "للمتعلمين والمزارعين وممارسي المجال الزراعي"),
      primaryLabel: t(lang, "Open AgriTech Labs", "افتح مختبرات الزراعة الحديثة"),
      primaryHref: "/mihwar-content/agri-labs/index.html",
      filesLabel: t(lang, "Advanced tracks P05–P09", "المسارات التطبيقية P05–P09"),
      filesHref: "/academy/heavy-tracks",
      tone: "border-emerald-900/60 bg-emerald-950/20",
    },
    {
      Icon: BookOpen,
      category: t(lang, "HISTORY · TRADITIONAL SYSTEMS", "التاريخ · الأنظمة العلاجية التقليدية"),
      title: t(lang, "Alternative and historical medicine", "الطب البديل والتاريخي والطب النبوي"),
      description: t(
        lang,
        "Interactive 5-step lessons with Arabic audio reading, structured safety cards, 7 clinical reasoning cases, and 3 live educational calculators covering six historical systems.",
        "دروس تفاعلية من 5 محطات مع قراءة صوتية عربية وبطاقات مرجعية واضحة و7 حالات تطبيقية و3 حاسبات محاكاة لستة أنظمة طبية تاريخية وتقليدية."
      ),
      audience: t(lang, "For contextual study; not for self-treatment", "للدراسة في سياقها؛ ليست للتداوي الذاتي"),
      primaryLabel: t(lang, "Open Interactive Explorer", "افتح المستكشف التفاعلي"),
      primaryHref: `${ROOT}/alternative-historical-medicine/Mehwar_Alternative_Explorer.html`,
      filesLabel: t(lang, "University Library", "المكتبة الجامعية"),
      filesHref: "/curricula/university-library",
      tone: "border-amber-900/60 bg-amber-950/20",
    },
    {
      Icon: Microscope,
      category: t(lang, "ADVANCED · NINE MODULES", "متقدم · تسع وحدات"),
      title: t(lang, "Nine specialist medical-learning modules", "تسع وحدات تعليمية طبية متخصصة"),
      description: t(
        lang,
        "Interactive lessons covering gut-brain physiology, clinical reasoning, diagnostic errors, labs, toxicology, chronopharmacology, 7 interactive cases, and 3 live calculators.",
        "وحدات تفاعلية بالخطوات والقراءة الصوتية تشمل محور الدماغ والأمعاء والتفكير السريري والتحاليل والسموم، مع 7 حالات تطبيقية و3 حاسبات محاكاة."
      ),
      audience: t(lang, "Advanced learners and health professionals in training", "للمتعلمين المتقدمين ومهنيي الصحة أثناء التدريب"),
      primaryLabel: t(lang, "Open Interactive Explorer", "افتح المستكشف التفاعلي"),
      primaryHref: `${ROOT}/uncharted-9-modules/Mehwar_Uncharted_Explorer.html`,
      filesLabel: t(lang, "University Library", "المكتبة الجامعية"),
      filesHref: "/curricula/university-library",
      tone: "border-violet-900/60 bg-violet-950/20",
    },
    {
      Icon: Calculator,
      category: t(lang, "TOOLS · MULTI-DISCIPLINE", "أدوات · تخصصات متعددة"),
      title: t(lang, "Interactive calculators and Excel tables", "الحاسبات التفاعلية وجداول الإنجاز"),
      description: t(
        lang,
        "Live multi-discipline calculators, downloadable Excel CSV sheets across 11 specialties, and printable achievement schedules for every age group.",
        "تطبيق حاسبات تفاعلية يعمل مباشرة من المتصفح، مع ملفات Excel CSV لـ 11 تخصصًا وجداول تنظيم وإنجاز قابلة للطباعة لكل الأعمار."
      ),
      audience: t(lang, "Use for learning and estimates; verify outputs", "للتعلم والتقدير؛ تحقّق من النتائج"),
      primaryLabel: t(lang, "Open Calculators App", "افتح تطبيق الحاسبات التفاعلية"),
      primaryHref: `${ROOT}/all-disciplines-toolkit/حاسبات-وجداول-كل-التخصصات-والإنجاز/01-تطبيق-الحاسبات-التفاعلية-لكل-التخصصات.html`,
      filesLabel: t(lang, "Excel CSV & printable tables", "ملفات Excel وجداول الطباعة"),
      filesHref: `${ROOT}/all-disciplines-toolkit/index.html`,
      tone: "border-cyan-900/60 bg-cyan-950/20",
    },
  ];

  const Back = lang === "ar" ? ArrowRight : ArrowLeft;

  return (
    <SiteShell lang={lang} setLang={setLang} user={user} onLogin={onLogin}>
      <main className="min-h-screen bg-[#020B16] px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-7">
          <header className="max-w-4xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-black tracking-[.18em] text-cyan-300">
              <FileArchive size={16} aria-hidden="true" />
              {t(lang, "MIHWAR · INTERACTIVE COLLECTIONS", "مِحور · المختبرات والأدوات التفاعلية")}
            </div>
            <h1 className="text-3xl font-black sm:text-4xl">
              {t(lang, "Specialized interactive resources & tools", "الموارد والأدوات التفاعلية المتخصصة")}
            </h1>
            <p className="max-w-3xl text-sm leading-7 text-slate-300">
              {t(
                lang,
                "Open any collection below to launch the interactive explorer, labs, calculators, or downloadable Excel sheets directly — no raw scripts or internal folders.",
                "اختر أي قسم بالأسفل لفتح المستكشف التفاعلي أو المختبر أو تطبيق الحاسبات أو جداول Excel مباشرة."
              )}
            </p>
          </header>

          <aside className="flex gap-3 rounded-2xl border border-amber-700/50 bg-amber-950/30 p-4 text-sm leading-7 text-amber-100" aria-label={t(lang, "Important medical safety notice", "تنبيه مهم للمواد الطبية")}>
            <ShieldAlert className="mt-1 shrink-0 text-amber-300" size={20} aria-hidden="true" />
            <p>
              {t(
                lang,
                "Medical collections and health-related calculators are for education only and are not a diagnosis or treatment recommendation. Do not self-medicate or change treatment based on them; always consult a licensed health professional.",
                "المجموعات الطبية والحاسبات الصحية للتثقيف والتعليم فقط، وليست تشخيصًا أو توصية علاجية. لا تتداوَ ذاتيًا ولا تغيّر علاجًا اعتمادًا عليها؛ استشر طبيبًا أو مختصًا مرخصًا."
              )}
            </p>
          </aside>

          <section className="grid gap-4 md:grid-cols-2" aria-label={t(lang, "Public resource collections", "مجموعات الموارد العامة")}>
            {collections.map(({ Icon, category, title, description, audience, primaryLabel, primaryHref, filesLabel, filesHref, tone }) => (
              <article key={category} className={`flex h-full flex-col rounded-2xl border p-5 shadow-lg shadow-black/10 ${tone}`}>
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <span className="text-[11px] font-black tracking-[.12em] text-cyan-200">{category}</span>
                    <h2 className="mt-2 text-xl font-extrabold leading-snug text-white">{title}</h2>
                  </div>
                  <span className="rounded-xl bg-slate-950/50 p-3 text-cyan-200"><Icon size={22} aria-hidden="true" /></span>
                </div>
                <p className="flex-1 text-sm leading-7 text-slate-300">{description}</p>
                <p className="mt-3 text-xs font-bold text-slate-400">{t(lang, "Suggested audience", "الفئة المقترحة")}: {audience}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-2 text-sm font-extrabold text-slate-950 transition hover:bg-cyan-300" href={primaryHref} target={primaryHref.startsWith("/mihwar-content/") ? "_blank" : undefined} rel={primaryHref.startsWith("/mihwar-content/") ? "noopener noreferrer" : undefined}>
                    {primaryLabel}<ExternalLink size={15} aria-hidden="true" />
                  </a>
                  <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-600 px-4 py-2 text-sm font-bold text-slate-100 transition hover:border-cyan-300 hover:bg-slate-900" href={filesHref} target={filesHref.startsWith("/mihwar-content/") ? "_blank" : undefined} rel={filesHref.startsWith("/mihwar-content/") ? "noopener noreferrer" : undefined}>
                    {filesLabel}<ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </section>

          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5 text-sm text-slate-400">
            <span>{t(lang, "Browse the existing learning library for school-curriculum resources.", "للموارد الدراسية والمناهج، ارجع إلى المكتبة التعليمية الحالية.")}</span>
            <a className="inline-flex items-center gap-2 font-bold text-cyan-300 hover:text-cyan-200" href="/library">
              {t(lang, "Open the learning library", "افتح المكتبة التعليمية")}<Back size={15} aria-hidden="true" />
            </a>
          </footer>
        </div>
      </main>
    </SiteShell>
  );
}
