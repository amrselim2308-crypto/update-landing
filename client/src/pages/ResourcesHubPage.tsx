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
      category: t(lang, "AGRICULTURE · P07–P10", "الزراعة · P07–P10"),
      title: t(lang, "AgriTech field and learning pack", "حزمة AgriTech للتعلم والعمل الميداني"),
      description: t(
        lang,
        "Four supplied AgriTech packages covering balcony and home growing, rooftop farming and hydroponics, earth cooling and compost, and GCC landscape and palm-care references. Kept separate from the existing curriculum to avoid duplicate lessons.",
        "أربع حزم زراعية مقدمة كما هي: الزراعة المنزلية والشرفات، الأسطح والزراعة المائية، التبريد الجوفي والكمبوست، ومراجع اللاندسكيب والنخيل في الخليج. أبقيناها مستقلة عن المنهج الحالي حتى لا نكرر الدروس."
      ),
      audience: t(lang, "Learners, growers, and agriculture practitioners", "للمتعلمين والمزارعين وممارسي المجال الزراعي"),
      primaryLabel: t(lang, "Open the original package guide", "افتح دليل الحزمة الأصلي"),
      primaryHref: `${ROOT}/agritech-p07-p10/00_START_HERE_README.md`,
      filesLabel: t(lang, "Complete file index", "فهرس الملفات الكامل"),
      filesHref: `${ROOT}/agritech-p07-p10/MIHWAR_FILES.html`,
      extraLabel: t(lang, "Open existing AgriTech explainer", "افتح صفحة AgriTech الحالية"),
      extraHref: "/mihwar-content/agri-labs/index.html",
      tone: "border-emerald-900/60 bg-emerald-950/20",
    },
    {
      Icon: BookOpen,
      category: t(lang, "HISTORY · TRADITIONAL SYSTEMS", "التاريخ · الأنظمة العلاجية التقليدية"),
      title: t(lang, "Alternative and historical medicine", "الطب البديل والتاريخي"),
      description: t(
        lang,
        "Reference notes, scenarios, and an interactive explorer on six historical or traditional systems. This is educational and historical material, not validated treatment guidance.",
        "مراجع وسيناريوهات ومستكشف تفاعلي لستة أنظمة طبية تاريخية أو تقليدية. المادة للتثقيف والتاريخ، وليست إرشادات علاجية معتمدة."
      ),
      audience: t(lang, "For contextual study; not for self-treatment", "للدراسة في سياقها؛ ليست للتداوي الذاتي"),
      primaryLabel: t(lang, "Open the original explorer", "افتح المستكشف الأصلي"),
      primaryHref: `${ROOT}/alternative-historical-medicine/Mehwar_Alternative_Explorer.html`,
      filesLabel: t(lang, "Browse all supplied files", "تصفح جميع الملفات المقدمة"),
      filesHref: `${ROOT}/alternative-historical-medicine/MIHWAR_FILES.html`,
      tone: "border-amber-900/60 bg-amber-950/20",
    },
    {
      Icon: Microscope,
      category: t(lang, "ADVANCED · NINE MODULES", "متقدم · تسع وحدات"),
      title: t(lang, "Nine specialist medical-learning modules", "تسع وحدات تعليمية طبية متخصصة"),
      description: t(
        lang,
        "Nine advanced modules with original lesson files and an interactive explorer, spanning clinical reasoning, physiology, labs, toxicology, and related subjects.",
        "تسع وحدات متقدمة مع ملفات الدروس الأصلية ومستكشف تفاعلي، تشمل التفكير السريري والفسيولوجيا والتحاليل والسموم وموضوعات أخرى."
      ),
      audience: t(lang, "Advanced learners and health professionals in training", "للمتعلمين المتقدمين ومهنيي الصحة أثناء التدريب"),
      primaryLabel: t(lang, "Open the original explorer", "افتح المستكشف الأصلي"),
      primaryHref: `${ROOT}/uncharted-9-modules/Mehwar_Uncharted_Explorer.html`,
      filesLabel: t(lang, "Browse all supplied files", "تصفح جميع الملفات المقدمة"),
      filesHref: `${ROOT}/uncharted-9-modules/MIHWAR_FILES.html`,
      tone: "border-violet-900/60 bg-violet-950/20",
    },
    {
      Icon: Calculator,
      category: t(lang, "TOOLS · MULTI-DISCIPLINE", "أدوات · تخصصات متعددة"),
      title: t(lang, "Calculators and achievement tables", "الحاسبات وجداول الإنجاز"),
      description: t(
        lang,
        "The supplied toolkit includes discipline-spanning calculators, Excel files, and printable or planning tables. It is distinct from Mihwar's existing study, budget, CRM, and content-production tools.",
        "تضم الحزمة المقدمة حاسبات متعددة التخصصات وملفات Excel وجداول للطباعة والتخطيط. وهي مستقلة عن أدوات مِحور الحالية للمذاكرة والميزانية والعملاء وإنتاج المحتوى."
      ),
      audience: t(lang, "Use for learning and estimates; verify outputs", "للتعلم والتقدير؛ تحقّق من النتائج"),
      primaryLabel: t(lang, "Open the original toolkit", "افتح الحزمة الأصلية"),
      primaryHref: `${ROOT}/all-disciplines-toolkit/index.html`,
      filesLabel: t(lang, "Browse all supplied files", "تصفح جميع الملفات المقدمة"),
      filesHref: `${ROOT}/all-disciplines-toolkit/MIHWAR_FILES.html`,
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
              {t(lang, "MIHWAR · PUBLIC COLLECTIONS", "مِحور · مجموعات عامة")}
            </div>
            <h1 className="text-3xl font-black sm:text-4xl">
              {t(lang, "Specialized resources and tools", "الموارد والأدوات المتخصصة")}
            </h1>
            <p className="max-w-3xl text-sm leading-7 text-slate-300">
              {t(
                lang,
                "Four supplied content packages, organized by discipline. The source files are preserved as received; the indexes and labels on this page were added only to make them easier to find.",
                "أربع حزم محتوى مقدمة، مرتبة حسب التخصص. حُفظت الملفات الأصلية كما وصلت؛ وأُضيفت الفهارس والتصنيفات هنا لتسهيل الوصول فقط."
              )}
            </p>
          </header>

          <aside className="flex gap-3 rounded-2xl border border-amber-700/50 bg-amber-950/30 p-4 text-sm leading-7 text-amber-100" aria-label={t(lang, "Important medical safety notice", "تنبيه مهم للمواد الطبية")}>
            <ShieldAlert className="mt-1 shrink-0 text-amber-300" size={20} aria-hidden="true" />
            <p>
              {t(
                lang,
                "Medical collections and any health-related calculators are for education only, are not a diagnosis or treatment recommendation, and have not received clinical review as part of this upload. Do not self-medicate, change treatment, or make patient-care decisions from them; consult a licensed health professional. For emergencies, contact local emergency services.",
                "المجموعات الطبية وأي حاسبات صحية للتثقيف فقط، وليست تشخيصًا أو توصية علاجية، ولم تخضع لمراجعة سريرية ضمن هذا الرفع. لا تتداوَ ذاتيًا ولا تغيّر علاجًا أو تتخذ قرارًا بشأن مريض اعتمادًا عليها؛ استشر مهنيًا صحيًا مرخصًا. في الطوارئ تواصل مع خدمات الطوارئ المحلية."
              )}
            </p>
          </aside>

          <section className="grid gap-4 md:grid-cols-2" aria-label={t(lang, "Public resource collections", "مجموعات الموارد العامة")}>
            {collections.map(({ Icon, category, title, description, audience, primaryLabel, primaryHref, filesLabel, filesHref, extraLabel, extraHref, tone }) => (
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
                  <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-2 text-sm font-extrabold text-slate-950 transition hover:bg-cyan-300" href={primaryHref} target="_blank" rel="noopener noreferrer">
                    {primaryLabel}<ExternalLink size={15} aria-hidden="true" />
                  </a>
                  <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-600 px-4 py-2 text-sm font-bold text-slate-100 transition hover:border-cyan-300 hover:bg-slate-900" href={filesHref} target="_blank" rel="noopener noreferrer">
                    {filesLabel}<ExternalLink size={14} aria-hidden="true" />
                  </a>
                  {extraLabel && extraHref && <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-emerald-700/70 px-4 py-2 text-sm font-bold text-emerald-100 transition hover:bg-emerald-950/60" href={extraHref} target="_blank" rel="noopener noreferrer">
                    {extraLabel}<ExternalLink size={14} aria-hidden="true" />
                  </a>}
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
