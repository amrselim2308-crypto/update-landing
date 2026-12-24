import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  FileSpreadsheet,
  Layers,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Link } from "wouter";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "@/pages/Home";
import { getSavedAmbassadorRef } from "@/lib/whatsapp";

const SALES_WHATSAPP = "201035075006";
const MARKET_STORAGE_KEY = "mihwar-to-studio-market";

type MarketCode = "EG" | "SA" | "AE";
type CurrencyCode = "EGP" | "SAR" | "AED";
type PreviewTab = "rcikov" | "matrix";

interface MarketConfig {
  code: MarketCode;
  currency: CurrencyCode;
  labelAr: string;
  labelEn: string;
  currencyLabelAr: string;
  individualPrice: number;
  teamPrice: number;
  paymentNoteAr: string;
  paymentNoteEn: string;
}

const MARKETS: Record<MarketCode, MarketConfig> = {
  EG: {
    code: "EG",
    currency: "EGP",
    labelAr: "مصر",
    labelEn: "Egypt",
    currencyLabelAr: "جنيه مصري",
    individualPrice: 650,
    teamPrice: 4500,
    paymentNoteAr: "تحويل إنستاباي / فودافون كاش / تحويل بنكي — التأكيد والتسليم عبر واتساب",
    paymentNoteEn: "InstaPay / local transfer confirmed directly via WhatsApp",
  },
  SA: {
    code: "SA",
    currency: "SAR",
    labelAr: "السعودية",
    labelEn: "Saudi Arabia",
    currencyLabelAr: "ريال سعودي",
    individualPrice: 199,
    teamPrice: 1490,
    paymentNoteAr: "تحويل دولي أو تأكيد وسيلة الدفع المتاحة عبر واتساب قبل التسليم",
    paymentNoteEn: "Payment method confirmed directly via WhatsApp prior to delivery",
  },
  AE: {
    code: "AE",
    currency: "AED",
    labelAr: "الإمارات",
    labelEn: "UAE",
    currencyLabelAr: "درهم إماراتي",
    individualPrice: 199,
    teamPrice: 1490,
    paymentNoteAr: "تحويل محلي / دولي أو تأكيد وسيلة الدفع المتاحة عبر واتساب قبل التسليم",
    paymentNoteEn: "Payment method confirmed directly via WhatsApp prior to delivery",
  },
};

function isMarketCode(value: string | null): value is MarketCode {
  return value === "EG" || value === "SA" || value === "AE";
}

function getInitialMarket(): MarketCode {
  if (typeof window === "undefined") return "EG";
  try {
    const saved = window.localStorage.getItem(MARKET_STORAGE_KEY);
    if (isMarketCode(saved)) return saved;
  } catch {
    // Storage may be disabled; fall back to browser locale and timezone.
  }
  const { locale, timeZone } = Intl.DateTimeFormat().resolvedOptions();
  const normalized = locale.toLowerCase();
  if (normalized.endsWith("-ae") || timeZone === "Asia/Dubai") return "AE";
  if (normalized.endsWith("-sa") || timeZone === "Asia/Riyadh") return "SA";
  return "EG";
}

interface SyllabusPhase {
  phaseNumber: string;
  titleAr: string;
  titleEn: string;
  rangeAr: string;
  rangeEn: string;
  chapters: Array<{ num: string; title: string }>;
}

const SYLLABUS_PHASES: SyllabusPhase[] = [
  {
    phaseNumber: "01",
    titleAr: "الأساس، الحدود، وسياسة استخدام AI الآمنة",
    titleEn: "Foundation, Boundaries & Safe AI Policy",
    rangeAr: "الفصول 01–03",
    rangeEn: "Chapters 01–03",
    chapters: [
      { num: "01", title: "Where Engineering Judgment Begins and AI Assistance Ends" },
      { num: "02", title: "How AI Interprets Engineering Context—and Where Spec Hierarchies Break It" },
      { num: "03", title: "Confidentiality, Data Hygiene, and Building a Safe Technical-Office AI Policy" },
    ],
  },
  {
    phaseNumber: "02",
    titleAr: "هندسة الأوامر الدقيقة للمكتب الفني (R-C-I-K-O-V)",
    titleEn: "Precision Prompt Engineering for Technical Offices",
    rangeAr: "الفصول 04–06",
    rangeEn: "Chapters 04–06",
    chapters: [
      { num: "04", title: "The R-C-I-K-O-V Prompt Architecture for Engineering Precision" },
      { num: "05", title: "Few-Shot Anchoring, Red-Flag Prompts, and Multi-Pass Verification Loops" },
      { num: "06", title: "Bilingual (EN–AR) Technical Prompting Without Losing Contractual Precision" },
    ],
  },
  {
    phaseNumber: "03",
    titleAr: "المواصفات الفنية، الأكواد، وضبط الـ BOQ",
    titleEn: "Specifications, Code Hygiene & BOQ Controls",
    rangeAr: "الفصول 07–12",
    rangeEn: "Chapters 07–12",
    chapters: [
      { num: "07", title: "Deconstructing Technical Specifications into Actionable Obligation Matrices" },
      { num: "08", title: "Spotting Spec Contradictions, Scope Gaps, and Early RFI Triggers" },
      { num: "09", title: "Standard-Reference Hygiene: Auditing Codes, Testing Rules, and Authority Claims" },
      { num: "10", title: "BOQ Anatomy, Preambles, Units, and Detecting Scope Omissions" },
      { num: "11", title: "Quantity Cross-Checks vs. Drawings, Variation Traps, and Provisional Sum Controls" },
      { num: "12", title: "AI-Assisted BOQ Revision Comparison & Specifying Audit-Ready Excel Tools" },
    ],
  },
  {
    phaseNumber: "04",
    titleAr: "الرسومات التنفيذية، الـ CRS، وتنسيق المرافق",
    titleEn: "Shop Drawings, CRS & Utility Coordination",
    rangeAr: "الفصول 13–18",
    rangeEn: "Chapters 13–18",
    chapters: [
      { num: "13", title: "Shop Drawing Lifecycle, Presentation Discipline, and Pre-Submission Self-Audit" },
      { num: "14", title: "Managing Consultant Comments (CRS) and Stopping Repeat Review Cycles" },
      { num: "15", title: "Trade Content Lists & Rejection Prevention Across MEP, Landscape, and Irrigation" },
      { num: "16", title: "Utility Coordination Fundamentals: Survey Reliability, Hierarchy & Symbolic Clearances" },
      { num: "17", title: "Clash Logging, Classification Rules, and Actionable Resolution Workflows" },
      { num: "18", title: "Authority Interfaces, NOC Tracking Registers & Pre-Excavation Clearance Control" },
    ],
  },
  {
    phaseNumber: "05",
    titleAr: "الاعتمادات (Submittals)، التقارير، والمراسلات",
    titleEn: "Submittals, Executive Reports & Correspondence",
    rangeAr: "الفصول 19–24",
    rangeEn: "Chapters 19–24",
    chapters: [
      { num: "19", title: "Submittal Architecture: Naming, Numbering, Logs, and Procurement Synchronization" },
      { num: "20", title: "Clause-by-Clause Compliance Matrices & AI-Assisted Submittal Auditing" },
      { num: "21", title: "Rejection Pattern Analysis, Submittal Recovery Plans & Handover Readiness" },
      { num: "22", title: "Executive Engineering Reports & Action-Driven Minutes of Meeting (MOMs)" },
      { num: "23", title: "Formal Technical Correspondence: RFIs, Site Notices & Diplomatic Rebuttals" },
      { num: "24", title: "Field-to-Office Daily Logs, Snagging Registers & Honest Executive Dashboards" },
    ],
  },
  {
    phaseNumber: "06",
    titleAr: "كشف الهلوسة، التحقق، وبناء SOP للفريق",
    titleEn: "Hallucination Control, Verification & Team SOPs",
    rangeAr: "الفصول 25–30",
    rangeEn: "Chapters 25–30",
    chapters: [
      { num: "25", title: "Catching Subtle AI Hallucinations, Fake Precision, and Plausible Engineering Nonsense" },
      { num: "26", title: "Verification Protocols, Anchoring Bias Control & Multi-Source Cross-Checking" },
      { num: "27", title: "Verification of Engineering Spreadsheets, Calculation Inputs & Model Version Integrity" },
      { num: "28", title: "Building a Shared Technical-Office Prompt Library & Standard Operating Procedures" },
      { num: "29", title: "Mentoring Junior Engineers Without Deskilling: How to Teach Verification Alongside AI" },
      { num: "30", title: "Putting It All Together: The Complete Mihwar Technical-Office Operating System" },
    ],
  },
];

const RCIKOV_BLOCKS = [
  {
    letter: "R",
    label: "Role",
    ar: "الدور الهندسي المحدد",
    example: "Act as a Senior Technical Office Engineer reviewing a Landscape & Irrigation submittal against project Particular Conditions.",
  },
  {
    letter: "C",
    label: "Context",
    ar: "السياق ومصدر الأولوية",
    example: "Jurisdiction: GCC Municipality project. Document hierarchy: Addendum #2 overrides Particular Specs; General Specs govern where silent.",
  },
  {
    letter: "I",
    label: "Input",
    ar: "المدخلات المنزوعة من البيانات السرية",
    example: "Use only the anonymized clause excerpts pasted below. Do NOT invent missing pressure ratings, pipe classes, or authority codes.",
  },
  {
    letter: "K",
    label: "Constraints",
    ar: "القيود ومنع الاختلاق",
    example: "Flag any clause lacking a testable value as 'AMBIGUOUS — RFI TRIGGER'. Cite exact clause numbers; mark unverified items 'TBD'.",
  },
  {
    letter: "O",
    label: "Output Schema",
    ar: "هيكل المخرج الجاهز للجدول",
    example: "Return a 6-column Markdown table: Clause | Obligation | Evidence Required | Gap / Conflict | RFI Trigger | Owner.",
  },
  {
    letter: "V",
    label: "Verification Pass",
    ar: "حلقة الفحص المضاد",
    example: "Run a second pass listing 3 assumptions you made, any contradictions between BOQ preamble and spec excerpt, and items needing human sign-off.",
  },
];

const SAMPLE_MATRIX_ROWS = [
  {
    clause: "SPEC 32-84-00 §2.3",
    obligation: "Mainline pressure testing at 1.5x working pressure for 2 hrs prior to backfill.",
    evidence: "Signed witness test sheet + calibrated gauge certificate (date valid).",
    status: "Gap Detected",
    rfi: "Confirm min. gauge calibration window (6 vs. 12 months) — Addendum silent.",
  },
  {
    clause: "BOQ Div 32 · Item 4.02",
    obligation: "Supply & install drip lateral tubing inclusive of flush valves & air relief.",
    evidence: "Approved Material Submittal (MAR) + shop drawing valve schedule.",
    status: "Conflict",
    rfi: "Preamble includes fittings, but Drawing IR-104 shows air valves under separate item.",
  },
  {
    clause: "SPEC 01-33-00 §1.6",
    obligation: "Consultant review SLA stated as 14 calendar days from logged receipt.",
    evidence: "Transmittal log timestamp + compliant submittal naming convention.",
    status: "Clear",
    rfi: "No RFI needed — link procurement lead-time tracker to logged submission date.",
  },
];

function buildWhatsAppOrderUrl(params: {
  tierLabel: string;
  price: number;
  market: MarketConfig;
  orderRef: string;
  email?: string | null;
}) {
  const refCode = getSavedAmbassadorRef();
  const lines = [
    "مرحباً فريق مِحور، أرغب في طلب:",
    `رقم الطلب: ${params.orderRef}`,
    "المنتج: Mihwar Technical Office & AI Studio (AS-AI-TO-01)",
    `الباقة: ${params.tierLabel}`,
    `السوق: ${params.market.labelAr} (${params.market.code})`,
    `سعر الإطلاق المعروض: ${params.price.toLocaleString("en-US")} ${params.market.currency} (${params.market.currencyLabelAr})`,
    params.email
      ? `بريد الحساب: ${params.email}`
      : "الاسم / البريد لاستلام النسخة: (اكتبه هنا)",
    ...(refCode ? [`كود السفير: ${refCode}`] : []),
    "برجاء تأكيد بيانات التحويل وإرسال خطوات التسليم.",
  ];
  return `https://wa.me/${SALES_WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function createOrderRef(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `TO-${code}`;
}

export default function TechnicalOfficeStudioPage(props: SharedPageProps) {
  const ar = props.lang === "ar";
  const DirArrow = ar ? ArrowLeft : ArrowRight;
  const [marketCode, setMarketCode] = useState<MarketCode>(getInitialMarket);
  const [previewTab, setPreviewTab] = useState<PreviewTab>("rcikov");
  const [orderRef] = useState<string>(createOrderRef);
  const market = MARKETS[marketCode];

  useEffect(() => {
    try {
      window.localStorage.setItem(MARKET_STORAGE_KEY, marketCode);
    } catch {
      // Optional local preference.
    }
  }, [marketCode]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <SiteShell {...props}>
      <main
        dir={ar ? "rtl" : "ltr"}
        className="min-h-screen bg-[#041210] text-[#E9F3F0] antialiased selection:bg-[#e6c36a]/30 selection:text-white"
      >
        {/* Editorial Hero */}
        <section className="relative overflow-hidden border-b border-[#e6c36a]/20 bg-gradient-to-b from-[#06181d] via-[#051516] to-[#041210]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(230,195,106,0.12),transparent_42%),radial-gradient(circle_at_15%_80%,rgba(20,184,166,0.11),transparent_45%)]"
          />
          <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold tracking-[0.16em] text-[#e6c36a] uppercase">
                <span>MIHWAR TECHNICAL OFFICE &amp; AI STUDIO</span>
                <span className="text-white/25">/</span>
                <span className="font-mono text-[#9ec9c1]">AS-AI-TO-01 · REV00</span>
              </div>
              <Link
                href="/founder-vision"
                className="text-xs font-semibold text-[#b8d4ce] underline decoration-[#e6c36a]/40 underline-offset-4 transition hover:text-[#e6c36a]"
              >
                {ar ? "إشراف: عمرو عبدالشافي سليم" : "Authored by Amr Abdelshafy Selim"}
              </Link>
            </div>

            <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="mb-4 text-xs font-bold tracking-[0.2em] text-[#7dd3c7] uppercase">
                  {ar ? "دليل تشغيلي تطبيقي · باللغة الإنجليزية" : "Applied English Student Book · Operations System"}
                </p>
                <h1 className="text-balance text-3xl font-black leading-[1.22] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
                  {ar
                    ? "حوّل المواصفات وBOQ وRFI إلى مخرجات مراجعة أسرع — بدون هلوسة AI ولا كوارث تعاقدية."
                    : "Turn Specs, BOQs & RFIs Into Audit-Ready Deliverables — Without AI Hallucinations."}
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-[#c3dad5] sm:text-lg">
                  {ar
                    ? "ليس كورس برومبتات عامة من يوتيوب. هذا نظام تشغيل كامل للمكتب الفني مبني في 30 فصلًا عمليًا، يشرح كيف تستخدم الذكاء الاصطناعي كمساعد مراجعة منضبط في تحليل المواصفات، مقارنة جداول الكميات، إغلاق تعليقات CRS، وصياغة المراسلات — مع بقاء القرار والمسؤولية الهندسية بيدك."
                    : "Not generic prompt tips. A complete 30-chapter technical-office operating system showing how to deploy AI under strict verification rules across specifications, BOQ checks, CRS comment resolution, utility coordination, and formal correspondence—while keeping engineering judgment firmly human."}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollTo("pricing")}
                    className="inline-flex min-h-12 items-center justify-center gap-2.5 bg-[#e6c36a] px-7 py-3 text-sm font-black text-[#121006] transition hover:bg-[#f0d386]"
                  >
                    <span>{ar ? "اطلب نسختك الآن عبر واتساب" : "Order via WhatsApp"}</span>
                    <DirArrow size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo("preview")}
                    className="inline-flex min-h-12 items-center justify-center gap-2 border border-[#e6c36a]/45 bg-transparent px-6 py-3 text-sm font-bold text-[#f2e2b6] transition hover:border-[#e6c36a] hover:bg-[#e6c36a]/10"
                  >
                    <BookOpen size={16} />
                    <span>{ar ? "جرّب معاينة مجانية (R-C-I-K-O-V)" : "Try Free R-C-I-K-O-V Preview"}</span>
                  </button>
                </div>
              </div>

              <div className="border-t border-[#e6c36a]/30 pt-6 lg:col-span-4 lg:border-t-0 lg:border-s lg:ps-8 lg:pt-0">
                <dl className="grid grid-cols-2 gap-x-6 gap-y-7 tabular-nums">
                  <div>
                    <dt className="text-xs font-semibold text-[#8fb8b0]">
                      {ar ? "فصول تطبيقية موثقة" : "Verified Chapters"}
                    </dt>
                    <dd className="mt-1 text-3xl font-black text-[#e6c36a]">30</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#8fb8b0]">
                      {ar ? "مخطط ورسوم هندسية" : "Method Diagrams"}
                    </dt>
                    <dd className="mt-1 text-3xl font-black text-white">30</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#8fb8b0]">
                      {ar ? "جدول مرجعي للمراجعة" : "Reference Tables"}
                    </dt>
                    <dd className="mt-1 text-3xl font-black text-white">30</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#8fb8b0]">
                      {ar ? "مراحل منهجية مترابطة" : "Curriculum Phases"}
                    </dt>
                    <dd className="mt-1 text-3xl font-black text-[#7dd3c7]">5</dd>
                  </div>
                </dl>
                <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-6 text-[#9abcb5]">
                  {ar
                    ? "لغة الكتاب: الإنجليزية الفنية المخصصة لبيئة العمل في مصر والخليج (مع فصل كامل عن الصياغة الثنائية EN–AR)."
                    : "Language: Professional technical English built for Egypt & GCC project workflows (incl. Ch. 06 EN–AR bilingual prompting)."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Not Generic ChatGPT */}
        <section className="border-b border-white/10 bg-[#051513] py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] text-[#e6c36a] uppercase">
                {ar ? "لماذا تدفع مقابل هذا الدليل؟" : "WHY THIS EXISTS"}
              </p>
              <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                {ar
                  ? "الفرق بين سؤال ChatGPT عشوائيًا ونظام مكتب فني قابل للتدقيق"
                  : "Why Generic AI Fails Real Technical-Office Reviews"}
              </h2>
            </div>

            <div className="grid gap-px border border-white/12 bg-white/12 md:grid-cols-3">
              <article className="bg-[#061816] p-7">
                <p className="font-mono text-xs font-bold text-[#9abcb5]">01 / GENERIC PROMPTS</p>
                <h3 className="mt-3 text-lg font-bold text-white">
                  {ar ? "بحث عشوائي أو فيديوهات يوتيوب" : "Random ChatGPT & YouTube Tips"}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#a9c4be]">
                  {ar
                    ? "إجابات منمّقة لكنها تخلط بين الأولوية التعاقدية وتخترع أرقام أكواد أو قيم ضغط غير موجودة في المستندات — مخاطرة مباشرة في أول اعتماد أو مطالبة."
                    : "Fluent answers that ignore document hierarchy and fabricate plausible-sounding standards, tolerances, or scope inclusions."}
                </p>
              </article>

              <article className="bg-[#061816] p-7">
                <p className="font-mono text-xs font-bold text-[#9abcb5]">02 / MANUAL BURNOUT</p>
                <h3 className="mt-3 text-lg font-bold text-white">
                  {ar ? "المراجعة اليدوية المرهقة بدون هيكلة" : "Unstructured Manual Re-Work"}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#a9c4be]">
                  {ar
                    ? "تكرار دورات رفض الشوب دروينج وضياع ساعات في مطابقة تعليقات CRS وجداول الـ BOQ بين مراجعات متلاحقة دون سجل أو قائمة تدقيق موحدة."
                    : "Hours lost chasing repeat CRS rejections, hunting omitted BOQ preambles, and rewriting formal RFIs from scratch under deadline pressure."}
                </p>
              </article>

              <article className="bg-[#082220] p-7 ring-1 ring-inset ring-[#e6c36a]/35">
                <p className="font-mono text-xs font-bold text-[#e6c36a]">03 / MIHWAR SYSTEM</p>
                <h3 className="mt-3 text-lg font-bold text-white">
                  {ar ? "منهجية R-C-I-K-O-V + بوابات تحقق" : "R-C-I-K-O-V + Verification Gates"}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#d4e8e3]">
                  {ar
                    ? "هيكلة جاهزة تحول المواصفات إلى مصفوفات التزام، تكشف التناقضات مبكرًا كـ RFI، وتفصل بيانات المشروع السرية — مع بروتوكول مراجعة بشرية قبل الإرسال."
                    : "Structured obligation matrices, revision diffs, CRS recovery workflows, confidentiality hygiene, and anti-hallucination passes built for real audits."}
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Interactive Free Sample Preview */}
        <section id="preview" className="scroll-mt-20 border-b border-white/10 bg-[#041210] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-[0.2em] text-[#7dd3c7] uppercase">
                  {ar ? "معاينة تطبيقية مجانية" : "FREE INTERACTIVE SAMPLE"}
                </p>
                <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                  {ar
                    ? "تذوّق المنهجية قبل الشراء"
                    : "Inspect the Framework Before You Buy"}
                </h2>
                <p className="mt-2 text-sm leading-7 text-[#a9c4be]">
                  {ar
                    ? "مقتطف توضيحي مبني على هيكل الفصلين 04 و07 من الكتاب (الأمثلة التالية توضيحية للتدريب ولا تتضمن بيانات عملاء حقيقية أو النسخة الكاملة للكتاب)."
                    : "Illustrative excerpts based on Chapters 04 and 07. Fictional training clauses only—no live client data and no full-book download exposed."}
                </p>
              </div>

              <div
                role="tablist"
                aria-label={ar ? "تبويبات المعاينة" : "Preview tabs"}
                className="inline-flex border border-white/15 bg-[#061816] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewTab === "rcikov"}
                  onClick={() => setPreviewTab("rcikov")}
                  className={`px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    previewTab === "rcikov"
                      ? "bg-[#e6c36a] text-[#121006]"
                      : "text-[#c3dad5] hover:text-white"
                  }`}
                >
                  {ar ? "هيكل R-C-I-K-O-V" : "R-C-I-K-O-V Frame"}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewTab === "matrix"}
                  onClick={() => setPreviewTab("matrix")}
                  className={`px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    previewTab === "matrix"
                      ? "bg-[#e6c36a] text-[#121006]"
                      : "text-[#c3dad5] hover:text-white"
                  }`}
                >
                  {ar ? "مثال مصفوفة الالتزام" : "Obligation Matrix Sample"}
                </button>
              </div>
            </div>

            <div className="mt-8 border border-[#e6c36a]/25 bg-[#06181d]">
              {previewTab === "rcikov" ? (
                <div className="grid divide-y divide-white/10 md:grid-cols-2 md:divide-x md:divide-y-0 md:divide-x-reverse">
                  {RCIKOV_BLOCKS.map(block => (
                    <div key={block.letter} className="border-b border-white/10 p-6 last:border-b-0">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-2xl font-black text-[#e6c36a]">
                          {block.letter}
                        </span>
                        <span className="font-mono text-xs font-bold tracking-[0.16em] text-[#7dd3c7] uppercase">
                          {block.label}
                        </span>
                        {ar && (
                          <span className="text-xs font-semibold text-[#c3dad5]">— {block.ar}</span>
                        )}
                      </div>
                      <p dir="ltr" className="mt-3 font-mono text-xs leading-6 text-[#dcebe7]">
                        {block.example}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <div className="border-b border-white/10 bg-[#051418] px-5 py-3 text-xs font-semibold text-[#e6c36a]">
                    {ar
                      ? "مثال تدريبي توضيحي — ليس بندًا من مشروع حقيقي"
                      : "Illustrative Training Example — Fictional Spec Excerpt"}
                  </div>
                  <table dir="ltr" className="w-full min-w-[680px] text-left text-xs leading-6">
                    <thead className="border-b border-white/15 bg-[#041210] font-mono text-[11px] tracking-[0.12em] text-[#9ec9c1] uppercase">
                      <tr>
                        <th className="px-5 py-3.5">Clause Ref</th>
                        <th className="px-5 py-3.5">Extracted Obligation</th>
                        <th className="px-5 py-3.5">Evidence Required</th>
                        <th className="px-5 py-3.5">Flag</th>
                        <th className="px-5 py-3.5">Recommended Action / RFI</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-[#dcebe7]">
                      {SAMPLE_MATRIX_ROWS.map(row => (
                        <tr key={row.clause} className="align-top hover:bg-white/[0.02]">
                          <td className="px-5 py-4 font-mono font-bold text-[#e6c36a] whitespace-nowrap">
                            {row.clause}
                          </td>
                          <td className="px-5 py-4">{row.obligation}</td>
                          <td className="px-5 py-4 text-[#b8d4ce]">{row.evidence}</td>
                          <td className="px-5 py-4 whitespace-nowrap font-bold">
                            <span
                              className={
                                row.status === "Conflict"
                                  ? "text-rose-300"
                                  : row.status === "Gap Detected"
                                    ? "text-amber-300"
                                    : "text-emerald-300"
                              }
                            >
                              {row.status}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-[#dcebe7]">{row.rfi}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Full Verified 30-Chapter Syllabus */}
        <section id="syllabus" className="scroll-mt-20 border-b border-white/10 bg-[#051513] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-[0.2em] text-[#e6c36a] uppercase">
                  {ar ? "الفهرس الكامل الموثق" : "COMPLETE VERIFIED SYLLABUS"}
                </p>
                <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                  {ar ? "جميع الفصول الـ 30 — بدون اختصار أو وعود فارغة" : "All 30 Chapters — Exact Book Structure"}
                </h2>
              </div>
              <p className="font-mono text-xs text-[#9ec9c1]">
                {ar ? "انقر على أي مرحلة لفتح الفصول" : "Select any phase to expand chapters"}
              </p>
            </div>

            <div className="divide-y divide-white/12 border border-white/12 bg-[#061816]">
              {SYLLABUS_PHASES.map((phase, idx) => (
                <details key={phase.phaseNumber} open={idx === 0} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 transition hover:bg-white/[0.03]">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="font-mono text-sm font-black text-[#e6c36a] tabular-nums">
                        {phase.phaseNumber}
                      </span>
                      <h3 className="text-base font-bold text-white sm:text-lg">
                        {ar ? phase.titleAr : phase.titleEn}
                      </h3>
                      <span className="text-xs font-medium text-[#8fb8b0]">
                        {ar ? phase.rangeAr : phase.rangeEn}
                      </span>
                    </div>
                    <ChevronDown
                      size={18}
                      className="shrink-0 text-[#e6c36a] transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <ol dir="ltr" className="grid gap-x-8 gap-y-3 border-t border-white/10 bg-[#041210] px-6 py-5 md:grid-cols-2">
                    {phase.chapters.map(ch => (
                      <li key={ch.num} className="flex gap-3 text-left text-sm leading-6 text-[#dcebe7]">
                        <span className="font-mono text-xs font-bold text-[#7dd3c7] tabular-nums pt-1">
                          {ch.num}
                        </span>
                        <span>{ch.title}</span>
                      </li>
                    ))}
                  </ol>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing & Market Selector */}
        <section id="pricing" className="scroll-mt-20 border-b border-white/10 bg-[#041210] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-[0.2em] text-[#e6c36a] uppercase">
                  {ar ? "أسعار الإطلاق التجريبي" : "HYPOTHESIS LAUNCH PRICING"}
                </p>
                <h2 className="mt-2 text-2xl font-black text-white sm:text-4xl">
                  {ar ? "اختر السوق والباقة المناسبة" : "Choose Your Market & Edition"}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#b8d4ce]">
                  {ar
                    ? "الدفع الإلكتروني التلقائي قيد التجهيز حاليًا. يتم تأكيد الطلب والدفع المباشر وتسليم نسختك عبر واتساب."
                    : "Automated online card checkout is currently being configured. Orders, payment confirmation, and delivery are handled directly via WhatsApp."}
                </p>
              </div>

              <div
                role="group"
                aria-label={ar ? "اختر بلد التسعير" : "Select pricing market"}
                className="inline-flex border border-[#e6c36a]/35 bg-[#061816] p-1"
              >
                {(["EG", "SA", "AE"] as MarketCode[]).map(code => {
                  const item = MARKETS[code];
                  const active = marketCode === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setMarketCode(code)}
                      className={`px-4 py-2 text-xs font-bold transition sm:text-sm ${
                        active
                          ? "bg-[#e6c36a] text-[#121006]"
                          : "text-[#c3dad5] hover:text-white"
                      }`}
                    >
                      {ar ? `${item.labelAr} · ${item.currency}` : `${item.labelEn} · ${item.currency}`}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {/* Individual Edition */}
              <article className="flex flex-col justify-between border border-[#e6c36a]/55 bg-[#071c1b] p-7 sm:p-9">
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#e6c36a] uppercase">
                      <Sparkles size={15} />
                      {ar ? "النسخة الفردية — الأكثر طلبًا" : "INDIVIDUAL STUDIO EDITION"}
                    </span>
                    <span className="font-mono text-xs text-[#9ec9c1]">AS-AI-TO-01</span>
                  </div>

                  <h3 className="mt-5 text-2xl font-black text-white">
                    {ar ? "الكتاب التطبيقي الكامل + ملحق تدقيق Excel" : "Full 30-Chapter Book + Excel Audit Reference"}
                  </h3>

                  <div className="mt-5 flex items-baseline gap-2.5 tabular-nums">
                    <span className="text-4xl font-black text-[#e6c36a] sm:text-5xl">
                      {market.individualPrice.toLocaleString("en-US")}
                    </span>
                    <span className="text-sm font-bold text-[#dcebe7]">
                      {market.currency}
                    </span>
                    <span className="text-xs text-[#8fb8b0]">
                      {ar ? "دفعة واحدة · سعر إطلاق تجريبي" : "One-time launch price"}
                    </span>
                  </div>

                  <ul className="mt-7 space-y-3 text-sm leading-6 text-[#dcebe7]">
                    {[
                      ar
                        ? "النسخة الرقمية الكاملة من كتاب AS-AI-TO-01 (30 فصلًا باللغة الإنجليزية)"
                        : "Complete AS-AI-TO-01 digital Student Book PDF (30 chapters, English)",
                      ar
                        ? "30 مخططًا هندسيًا و30 جدولًا مرجعيًا جاهزًا للتطبيق الفوري"
                        : "30 engineering method diagrams & 30 technical-office reference tables",
                      ar
                        ? "إطار R-C-I-K-O-V + قوالب مراجعة المواصفات والـ BOQ والـ CRS والـ RFI"
                        : "R-C-I-K-O-V prompt architecture + Specs, BOQ, CRS & RFI review loops",
                      ar
                        ? "قائمة مرجعية مرفقة لتدقيق ملفات Excel وحسابات المكتب الفني (COM-02 checklist)"
                        : "Bonus technical-office Excel verification checklist reference (COM-02)",
                    ].map(item => (
                      <li key={item} className="flex items-start gap-3">
                        <Check size={17} className="mt-1 shrink-0 text-[#7dd3c7]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <a
                    href={buildWhatsAppOrderUrl({
                      tierLabel: "Individual Studio Edition (AS-AI-TO-01)",
                      price: market.individualPrice,
                      market,
                      orderRef,
                      email: props.user?.email,
                    })}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 bg-[#e6c36a] px-6 py-3 text-sm font-black text-[#121006] transition hover:bg-[#f0d386]"
                  >
                    <MessageCircle size={18} />
                    <span>
                      {ar
                        ? `اطلب النسخة الفردية (${market.individualPrice} ${market.currency})`
                        : `Order Individual Edition (${market.individualPrice} ${market.currency})`}
                    </span>
                  </a>
                  <p className="mt-3 text-center text-xs text-[#9abcb5]">
                    {ar ? market.paymentNoteAr : market.paymentNoteEn}
                  </p>
                </div>
              </article>

              {/* Team / B2B Pack */}
              <article className="flex flex-col justify-between border border-white/18 bg-[#061816] p-7 sm:p-9">
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#7dd3c7] uppercase">
                      <Users size={15} />
                      {ar ? "باقة الفرق والمكاتب الهندسية" : "TEAM / B2B OFFICE PACK"}
                    </span>
                    <span className="font-mono text-xs text-[#9ec9c1]">5 SEATS</span>
                  </div>

                  <h3 className="mt-5 text-2xl font-black text-white">
                    {ar ? "5 تراخيص للفريق + جلسة تهيئة 60 دقيقة" : "5 Team Copies + 60-Min Onboarding Session"}
                  </h3>

                  <div className="mt-5 flex items-baseline gap-2.5 tabular-nums">
                    <span className="text-4xl font-black text-white sm:text-5xl">
                      {market.teamPrice.toLocaleString("en-US")}
                    </span>
                    <span className="text-sm font-bold text-[#dcebe7]">
                      {market.currency}
                    </span>
                    <span className="text-xs text-[#8fb8b0]">
                      {ar ? "حتى 5 مهندسين · سعر إطلاق تجريبي" : "Up to 5 engineers · launch price"}
                    </span>
                  </div>

                  <ul className="mt-7 space-y-3 text-sm leading-6 text-[#dcebe7]">
                    {[
                      ar
                        ? "5 نسخ رقمية مرخصة لأعضاء فريق المكتب الفني داخل الشركة"
                        : "5 licensed team copies of AS-AI-TO-01 for your office engineers",
                      ar
                        ? "جلسة تهيئة وتطبيق مباشر (60 دقيقة أونلاين) تُجدول بعد التأكيد"
                        : "60-minute live Q&A & SOP alignment session (scheduled upon confirmation)",
                      ar
                        ? "توجيه عملي لبناء سياسة سرية بيانات واستخدام آمن للذكاء الاصطناعي في المكتب"
                        : "Practical guidance on safe AI confidentiality & data-hygiene policy",
                      ar
                        ? "ملحق تدقيق ملفات Excel وهيكلة مكتبة برومبتات موحدة للفريق (SOP)"
                        : "Excel verification checklist + starter framework for a shared SOP library",
                    ].map(item => (
                      <li key={item} className="flex items-start gap-3">
                        <Check size={17} className="mt-1 shrink-0 text-[#e6c36a]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <a
                    href={buildWhatsAppOrderUrl({
                      tierLabel: "Team / B2B Office Pack — 5 Seats (AS-AI-TO-01)",
                      price: market.teamPrice,
                      market,
                      orderRef,
                      email: props.user?.email,
                    })}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 border border-[#7dd3c7]/65 bg-[#0e322e] px-6 py-3 text-sm font-black text-white transition hover:bg-[#134640]"
                  >
                    <MessageCircle size={18} />
                    <span>
                      {ar
                        ? `احجز باقة الفريق (${market.teamPrice.toLocaleString("en-US")} ${market.currency})`
                        : `Reserve Team Pack (${market.teamPrice.toLocaleString("en-US")} ${market.currency})`}
                    </span>
                  </a>
                  <p className="mt-3 text-center text-xs text-[#9abcb5]">
                    {ar
                      ? "مناسبة لمكاتب المقاولات والاستشارات وفرق اللاندسكيب والري والمرافق"
                      : "Built for contracting, consulting, landscape, irrigation & infrastructure teams"}
                  </p>
                </div>
              </article>
            </div>

            {/* 3-Step Order & Delivery Flow */}
            <div className="mt-10 border border-white/12 bg-[#061816] p-6 sm:p-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-black text-white">
                  {ar ? "خطوات الطلب والاستلام (3 خطوات بسيطة)" : "How Ordering & Delivery Works"}
                </h3>
                <span className="font-mono text-xs text-[#e6c36a]">
                  {ar ? `مرجع طلبك: ${orderRef}` : `Your Order Ref: ${orderRef}`}
                </span>
              </div>
              <ol className="grid gap-5 md:grid-cols-3">
                <li className="border-s border-[#e6c36a]/45 ps-4">
                  <span className="font-mono text-xs font-bold text-[#7dd3c7]">01</span>
                  <p className="mt-1 text-sm font-bold text-white">
                    {ar ? "اضغط زر واتساب" : "Tap WhatsApp Order"}
                  </p>
                  <p className="mt-1 text-xs leading-6 text-[#a9c4be]">
                    {ar
                      ? "تُفتح رسالة جاهزة برقم طلبك والسوق والسعر — اكتب فقط اسمك وإيميل الاستلام."
                      : "A pre-filled message opens with your order ref, tier, and market—just add your email."}
                  </p>
                </li>
                <li className="border-s border-[#e6c36a]/45 ps-4">
                  <span className="font-mono text-xs font-bold text-[#7dd3c7]">02</span>
                  <p className="mt-1 text-sm font-bold text-white">
                    {ar ? "تأكيد الدفع المباشر" : "Confirm Direct Transfer"}
                  </p>
                  <p className="mt-1 text-xs leading-6 text-[#a9c4be]">
                    {ar
                      ? "نرسل لك بيانات التحويل (إنستاباي / محفظة / تحويل بنكي)، وترسل صورة التحويل للتأكيد."
                      : "We confirm the available transfer method and verify your payment directly."}
                  </p>
                </li>
                <li className="border-s border-[#e6c36a]/45 ps-4">
                  <span className="font-mono text-xs font-bold text-[#7dd3c7]">03</span>
                  <p className="mt-1 text-sm font-bold text-white">
                    {ar ? "استلام نسختك" : "Receive Your Copy"}
                  </p>
                  <p className="mt-1 text-xs leading-6 text-[#a9c4be]">
                    {ar
                      ? "بمجرد تأكيد التحويل يصلك رابط التحميل الخاص بحسابك مع ملحق تدقيق Excel."
                      : "Once confirmed, we deliver your private digital download link and checklist bonus."}
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </section>

        {/* Founder Trust Anchor */}
        <section className="border-b border-white/10 bg-[#051513] py-14">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col gap-6 border border-[#e6c36a]/30 bg-[#06181d] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex items-center gap-5">
                <img
                  src="/images/eng_amr_selim.jpg"
                  alt={ar ? "المهندس عمرو عبدالشافي سليم — مؤسس مِحور" : "Amr Abdelshafy Selim — Founder of Mihwar"}
                  referrerPolicy="no-referrer"
                  className="h-20 w-20 shrink-0 border border-[#e6c36a]/55 object-cover object-top"
                />
                <div>
                  <p className="text-xs font-bold tracking-[0.18em] text-[#e6c36a] uppercase">
                    {ar ? "المرجعية المهنية" : "AUTHOR & AUTHORITY"}
                  </p>
                  <h3 className="mt-1 text-xl font-black text-white">
                    {ar ? "عمرو عبدالشافي سليم" : "Amr Abdelshafy Selim"}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#b8d4ce]">
                    {ar
                      ? "أكثر من 11 عامًا خبرة بين مصر والإمارات · 18 مشروعًا هندسيًا موثقًا · شهادة Google لإدارة المشاريع وتخصص UF/IFAS."
                      : "11+ years across Egypt & the UAE · 18 documented projects · Google Project Management & UF/IFAS credentials."}
                  </p>
                </div>
              </div>
              <Link
                href="/founder-vision"
                className="inline-flex shrink-0 items-center justify-center gap-2 border border-[#e6c36a]/50 px-5 py-2.5 text-sm font-bold text-[#f2e2b6] transition hover:bg-[#e6c36a]/10"
              >
                <span>{ar ? "راجع الملف المهني والمشاريع" : "View Full Track Record"}</span>
                <DirArrow size={16} />
              </Link>
            </div>

            {/* Subtle Cross-Links */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <a
                href="/exam-studio/index.html"
                className="flex items-center justify-between gap-4 border border-white/12 bg-[#061816] px-5 py-4 text-sm transition hover:border-rose-400/50"
              >
                <div>
                  <span className="block text-xs font-bold text-rose-300">
                    {ar ? "لأولياء الأمور في مصر" : "For Parents in Egypt"}
                  </span>
                  <span className="font-bold text-white">
                    {ar
                      ? "استوديو مراجعات الامتحانات 2026 (ابتدائي وإعدادي)"
                      : "Exam Revisions Studio 2026 (Primary & Prep)"}
                  </span>
                </div>
                <DirArrow size={16} className="shrink-0 text-rose-300" />
              </a>
              <Link
                href="/offers/com-08"
                className="flex items-center justify-between gap-4 border border-white/12 bg-[#061816] px-5 py-4 text-sm transition hover:border-[#7dd3c7]/50"
              >
                <div className="flex items-center gap-3">
                  <FileSpreadsheet size={18} className="shrink-0 text-[#7dd3c7]" />
                  <div>
                    <span className="block text-xs font-bold text-[#7dd3c7]">
                      {ar ? "حاسبات وتطبيقات عملية" : "Applied Calculators"}
                    </span>
                    <span className="font-bold text-white">
                      {ar ? "حقيبة الحاسبات الهندسية والتطبيقية" : "Engineering & Applied Calculators Pack"}
                    </span>
                  </div>
                </div>
                <DirArrow size={16} className="shrink-0 text-[#7dd3c7]" />
              </Link>
            </div>
          </div>
        </section>

        {/* Quick Objection-Closing FAQ */}
        <section className="border-b border-white/10 bg-[#051513] py-14">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="mb-6 text-xl font-black text-white sm:text-2xl">
              {ar ? "أسئلة سريعة قبل الطلب" : "Quick Questions Before You Order"}
            </h2>
            <div className="divide-y divide-white/10 border border-white/12 bg-[#061816]">
              {[
                {
                  q: ar ? "ما ChatGPT مجاني — ليه أشتري الكتاب ده؟" : "ChatGPT is free—why pay for this book?",
                  a: ar
                    ? "ChatGPT أداة خام: لو أديتها مواصفة أو BOQ بدون هيكلة وتحقق بتخلط الأولوية التعاقدية أو تخترع أكواد غير موجودة. الكتاب يعطيك نظام عمل جاهز (30 فصلًا + 30 رسمًا + 30 جدولًا) يحمي شغلك من الهلوسة ويوفر ساعات المراجعة وإعادة التسليم."
                    : "Raw ChatGPT guesses hierarchy and fabricates clauses. This 30-chapter system gives you repeatable matrices, verification gates, and audit checklists designed for real submittals and disputes.",
                },
                {
                  q: ar ? "الكتاب مكتوب بالعربي ولا بالإنجليزي؟" : "Is the book written in Arabic or English?",
                  a: ar
                    ? "الكتاب باللغة الإنجليزية الفنية المستخدمة يوميًا في مشاريع مصر والخليج، ويضم فصلًا كاملًا (الفصل 06) عن الصياغة الثنائية عربي–إنجليزي دون فقد الدقة التعاقدية."
                    : "It is written in practical technical English tailored for Egypt & GCC projects, including Chapter 06 dedicated to bilingual EN–AR prompting.",
                },
                {
                  q: ar ? "هل يناسب مهندس حديث التخرج أم مدير مكتب فني؟" : "Is it for junior engineers or senior leads?",
                  a: ar
                    ? "الاثنين معًا: المهندس الجديد يبني منه أساس مراجعة قوي من أول يوم، ومدير المكتب الفني يستخدم الفصول الأخيرة لبناء سياسة استخدام آمنة ومكتبة أوامر موحدة للفريق."
                    : "Both: juniors build disciplined review habits immediately, while senior leads use the final phase to establish safe AI policies and team SOPs.",
                },
                {
                  q: ar ? "هل يوجد دفع إلكتروني بالكارت حاليًا؟" : "Is automated card checkout live yet?",
                  a: ar
                    ? "حاليًا الدفع الإلكتروني التلقائي قيد التجهيز. جميع الطلبات تتم بالتأكيد والدفع المباشر (إنستاباي / تحويل) والتسليم عبر واتساب الرسمي."
                    : "Automated card checkout is currently being configured. Orders are confirmed via direct transfer and delivered personally via WhatsApp.",
                },
              ].map((item, idx) => (
                <details key={item.q} open={idx === 0} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/[0.03]">
                    <span>{item.q}</span>
                    <ChevronDown
                      size={16}
                      className="shrink-0 text-[#e6c36a] transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <p className="border-t border-white/10 bg-[#041210] px-6 py-4 text-sm leading-7 text-[#b8d4ce]">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Engineering Disclaimer */}
        <section className="bg-[#041210] py-10">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col gap-3 border border-amber-400/30 bg-[#141207] p-5 text-xs leading-6 text-amber-100/90 sm:flex-row sm:items-start">
              <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-300" />
              <div>
                <strong className="inline-flex items-center gap-1.5 text-amber-200">
                  <ShieldCheck size={14} />
                  {ar ? "إخلاء مسؤولية مهني:" : "Professional Engineering Disclaimer:"}
                </strong>{" "}
                {ar
                  ? "هذا المنتج أداة تعليمية وتشغيلية لدعم المراجعة وتنظيم سير العمل، ولا يُغني عن المراجعة الهندسية المعتمدة، أو الاستشارة القانونية والتعاقدية، أو موافقات الجهات الرسمية والاستشاريين. تبقى المسؤولية الفنية والتعاقدية الكاملة بيد المهندس المرخّص أو المؤسسة."
                  : "This product is an educational and workflow decision-support toolkit. It never replaces licensed engineering review, contract/legal counsel, consultant approvals, or authority NOCs. Final technical and contractual responsibility rests strictly with the qualified engineer or organization."}
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#8fb8b0]">
              <span className="inline-flex items-center gap-2">
                <Layers size={14} />
                {ar
                  ? "جميع الأسعار المعروضة أسعار إطلاق تجريبية قابلة للتحديث — التسليم والتأكيد عبر واتساب."
                  : "Displayed pricing reflects launch-testing tiers; confirmation & delivery via WhatsApp."}
              </span>
              <Link href="/offers" className="font-bold text-[#e6c36a] hover:underline">
                {ar ? "تصفح جميع العروض والحزم" : "View all offers & packs"}
              </Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
