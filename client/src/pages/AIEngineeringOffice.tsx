import {
  ArrowUpLeft,
  ArrowUpRight,
  Calculator,
  ClipboardList,
  Cpu,
  FileText,
  FolderOpen,
  Layers,
  Ruler,
  ShieldCheck,
  CheckCircle2,
  Clock3,
  MessageCircle,
  Target,
} from "lucide-react";
import { Link } from "wouter";
import SiteShell, { SectionEyebrow } from "@/components/SiteShell";
import { MihwarGlassIcon } from "@/components/MihwarGlassIcon";
import { t } from "@/lib/i18n";
import type { SharedPageProps } from "@/pages/Home";
import "@/styles/landing-hero.css";

export default function AIEngineeringOfficePage({ lang, setLang, user, onLogin }: SharedPageProps) {
  const Arrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;

  const capabilities = [
    { Icon: Ruler, title: t(lang, "Engineering & shop drawings", "المخططات والرسومات التنفيذية"), text: t(lang, "Preparing drawings for engineering review.", "إعداد الرسومات للمراجعة الهندسية.") },
    { Icon: ClipboardList, title: t(lang, "BOQs & specifications", "جداول الكميات والمواصفات"), text: t(lang, "Structuring quantities and technical specifications.", "تنظيم الكميات والمواصفات الفنية.") },
    { Icon: Calculator, title: t(lang, "Calculations & technical memos", "الحسابات والمذكرات الفنية"), text: t(lang, "Drafting calculation sheets and memos.", "صياغة أوراق الحسابات والمذكرات.") },
    { Icon: Layers, title: t(lang, "Coordination & clash reports", "تقارير التنسيق واكتشاف التعارضات"), text: t(lang, "Organising coordination findings between disciplines.", "تنظيم ملاحظات التنسيق بين التخصصات.") },
    { Icon: FolderOpen, title: t(lang, "Project files", "ملفات المشروع"), text: t(lang, "Preparing project files in multiple formats.", "تجهيز ملفات المشروع بصيغ متعددة.") },
    { Icon: FileText, title: t(lang, "Technical-office workflow", "سير عمل المكتب الفني"), text: t(lang, "Connecting the technical office with AI tools.", "ربط المكتب الفني بأدوات الذكاء الاصطناعي.") },
  ];

  const outcomes = [
    t(lang, "A clear map of the first workflow worth improving", "خريطة واضحة لأول سير عمل يستحق التحسين"),
    t(lang, "A practical plan instead of a generic AI lecture", "خطة عملية بدل محاضرة عامة عن الذكاء الاصطناعي"),
    t(lang, "A written summary you can share with your team", "ملخص مكتوب يمكنك مشاركته مع فريقك"),
  ];

  const steps = [
    { Icon: MessageCircle, title: t(lang, "Tell us the bottleneck", "احكِ لنا أين الاختناق"), text: t(lang, "Share the task, files and team context in a short conversation.", "شارك المهمة والملفات وسياق الفريق في محادثة قصيرة.") },
    { Icon: Target, title: t(lang, "Diagnose the opportunity", "نشخّص فرصة التحسين"), text: t(lang, "We separate useful automation from risky or unsuitable shortcuts.", "نفرّق بين الأتمتة المفيدة والاختصارات الخطرة أو غير المناسبة.") },
    { Icon: Clock3, title: t(lang, "Leave with a next step", "تخرج بخطوة تالية"), text: t(lang, "You receive a focused plan and an optional implementation scope.", "تحصل على خطة مركزة ونطاق تنفيذ اختياري.") },
  ];

  return (
    <SiteShell lang={lang} setLang={setLang} user={user} onLogin={onLogin}>
      <main className="ai-office-page">
        <section className="ai-office-hero mihwar-image-hero">
          <div className="ai-office-badges">
            <span className="ai-office-badge">{t(lang, "Engineering · AI", "الهندسة · الذكاء الاصطناعي")}</span>
            <span className="ai-office-badge">{t(lang, "For engineers, technical offices & ambitious students", "للمهندسين والمكاتب الفنية والطلاب الطموحين")}</span>
          </div>
          <SectionEyebrow>{t(lang, "AI ENGINEERING OFFICE", "مكتب الذكاء الاصطناعي الهندسي")}</SectionEyebrow>
          <h1>{t(lang, "Turn engineering work into a clearer, faster workflow", "حوّل العمل الهندسي إلى سير عمل أوضح وأسرع")}</h1>
          <p>
            {t(
              lang,
              "A practical service for connecting engineering teams with AI: organise documents, draft BOQs and technical memos, and build repeatable workflows. Every output remains subject to qualified engineering review.",
              "خدمة تطبيقية لربط فرق الهندسة بالذكاء الاصطناعي: تنظيم الملفات، إعداد مسودات الـ BOQ والمذكرات الفنية، وبناء سير عمل قابل للتكرار. كل مخرج يظل خاضعًا لمراجعة مهندس مختص."
            )}
          </p>
          <div className="ai-office-actions">
            <a className="ai-office-primary" href="https://wa.me/201035075006?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D9%85%D9%90%D8%AD%D9%88%D8%B1%D8%8C%20أريد%20حجز%20جلسة%20تشخيص%20للمكتب%20الفني" target="_blank" rel="noopener noreferrer">
              <Cpu size={18} />
              <span>{t(lang, "Book a diagnostic session", "احجز جلسة تشخيص")}</span>
              <Arrow size={16} />
            </a>
            <a href="/previews/ai_engineering_masterclass.html" className="ai-office-link" target="_blank" rel="noopener noreferrer">{t(lang, "View the product direction", "شاهد اتجاه المنتج")}</a>
          </div>
          <div className="ai-office-founder">
            <img src="/images/eng_amr_selim.jpg" alt={t(lang, "Eng. Amr Selim", "م. عمرو سليم")} />
            <div>
              <strong>{t(lang, "Eng. Amr Selim", "م. عمرو سليم")}</strong>
              <span>{t(lang, "Founder-led service · product direction", "خدمة يقودها المؤسس · اتجاه منتج قابل للتطوير")}</span>
            </div>
          </div>
        </section>

        <section className="ai-office-offer" aria-labelledby="ai-office-offer-title">
          <div className="ai-office-offer-copy">
            <SectionEyebrow>{t(lang, "THE FIRST STEP", "الخطوة الأولى")}</SectionEyebrow>
            <h2 id="ai-office-offer-title">{t(lang, "Engineering AI Diagnostic Session", "جلسة تشخيص الذكاء الاصطناعي الهندسي")}</h2>
            <p>{t(lang, "A 60–90 minute founder-led session to find one practical workflow you can improve now—not a generic course and not a promise that software replaces the engineer.", "جلسة من 60 إلى 90 دقيقة يقودها المؤسس لتحديد سير عمل عملي يمكنك تحسينه الآن—ليست دورة عامة، وليست وعدًا بأن البرنامج سيحل محل المهندس.")}</p>
            <ul className="ai-office-outcomes">
              {outcomes.map((outcome) => <li key={outcome}><CheckCircle2 size={17}/><span>{outcome}</span></li>)}
            </ul>
            <a className="ai-office-primary" href="https://wa.me/201035075006?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D9%85%D9%90%D8%AD%D9%88%D8%B1%D8%8C%20أريد%20حجز%20جلسة%20تشخيص%20للذكاء%20الاصطناعي%20الهندسي" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18}/><span>{t(lang, "Start on WhatsApp", "ابدأ عبر واتساب")}</span><Arrow size={16}/>
            </a>
          </div>
          <div className="ai-office-offer-panel">
            <span className="ai-office-panel-label">{t(lang, "BEST FOR", "مناسب لـ")}</span>
            <strong>{t(lang, "Technical offices, contractors and engineers with repetitive documentation work", "المكاتب الفنية والمقاولين والمهندسين الذين لديهم أعمال مستندية متكررة")}</strong>
            <div className="ai-office-panel-divider"/>
            <span className="ai-office-panel-label">{t(lang, "DELIVERABLE", "المخرج")}</span>
            <strong>{t(lang, "A one-page action brief + a decision on the next implementation step", "ملخص تنفيذي من صفحة واحدة + قرار واضح بشأن خطوة التنفيذ التالية")}</strong>
            <div className="ai-office-panel-divider"/>
            <span className="ai-office-panel-label">{t(lang, "FORMAT", "الصيغة")}</span>
            <strong>{t(lang, "Remote conversation · Arabic or English · limited founding-client slots", "محادثة عن بُعد · عربي أو إنجليزي · عدد محدود من العملاء المؤسسين")}</strong>
          </div>
        </section>

        <section className="ai-office-section">
          <h2>{t(lang, "What we can improve together", "ما الذي يمكننا تحسينه معًا")}</h2>
          <div className="ai-office-grid">
            {capabilities.map(({ Icon, title, text }) => (
              <article className="ai-office-card" key={title}>
                <MihwarGlassIcon icon={Icon} size={22} tone="teal" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="ai-office-note">
            <ShieldCheck size={16} style={{ display: "inline", verticalAlign: "-3px", marginInlineEnd: 6 }} />
            {t(
              lang,
              "Start with a diagnostic conversation. We scope the problem before proposing an implementation; no automated output replaces professional engineering judgement.",
              "نبدأ بجلسة تشخيص لتحديد المشكلة قبل اقتراح التنفيذ؛ ولا يحل أي مخرج آلي محل الحكم الهندسي المهني."
            )}
          </div>
        </section>

        <section className="ai-office-process" aria-labelledby="ai-office-process-title">
          <SectionEyebrow>{t(lang, "HOW IT WORKS", "كيف نعمل")}</SectionEyebrow>
          <h2 id="ai-office-process-title">{t(lang, "From bottleneck to a practical next step", "من الاختناق إلى خطوة عملية")}</h2>
          <div className="ai-office-process-grid">
            {steps.map(({ Icon, title, text }, index) => <article className="ai-office-process-card" key={title}><span className="ai-office-process-number">0{index + 1}</span><MihwarGlassIcon icon={Icon} size={22} tone="teal"/><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>

        <section className="ai-office-process" aria-labelledby="ai-office-samples-title">
          <SectionEyebrow>{t(lang, "SAMPLE DELIVERABLES", "نماذج من مخرجات المكتب")}</SectionEyebrow>
          <h2 id="ai-office-samples-title">{t(lang, "What your team gets in practice", "أمثلة عملية لما يستلمه فريقك")}</h2>
          <div className="ai-office-process-grid">
            <article className="ai-office-process-card">
              <span className="ai-office-process-number">BOQ</span>
              <h3>{t(lang, "BOQ & Spec Cross-Check", "مراجعة بنود الكميات والمواصفات")}</h3>
              <p>{t(lang, "Extract discrepancies between tender drawings, BOQ items, and technical specifications in minutes instead of days.", "استخراج الفروقات والتعارضات بين اللوحات وجداول الكميات والمواصفات الفنية في دقائق مع بقاء الاعتماد للمهندس.")}</p>
            </article>
            <article className="ai-office-process-card">
              <span className="ai-office-process-number">RFI</span>
              <h3>{t(lang, "Structured RFI & Submittal Drafts", "صياغة خطابات الاستفسار والاعتمادات")}</h3>
              <p>{t(lang, "Turn raw site notes and photos into formal, well-referenced RFIs and technical memos ready for engineer sign-off.", "تحويل ملاحظات الموقع اليومية إلى مسودات RFI ومذكرات فنية منظمة جاهزة للمراجعة والتوقيع.")}</p>
            </article>
            <article className="ai-office-process-card">
              <span className="ai-office-process-number">QA</span>
              <h3>{t(lang, "Repeatable Office Playbook", "دليل تشغيل متكرر للمكتب")}</h3>
              <p>{t(lang, "Documented prompts, checklists, and Excel templates tailored to your engineering or AgriTech projects.", "قوالب وأوامر ذكاء اصطناعي موثقة وقوائم فحص مخصصة لمشاريع المكتب أو الأجريتك.")}</p>
            </article>
          </div>
        </section>

        <section className="ai-office-final-cta">
          <div><SectionEyebrow>{t(lang, "READY TO START", "جاهز للبدء")}</SectionEyebrow><h2>{t(lang, "Bring one real workflow. We will find the first useful move.", "هات سير عمل حقيقيًا، وسنحدد أول خطوة مفيدة.")}</h2></div>
          <a className="ai-office-primary" href="https://wa.me/201035075006?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D9%85%D9%90%D8%AD%D9%88%D8%B1%D8%8C%20أريد%20بدء%20جلسة%20تشخيص" target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/><span>{t(lang, "Book the diagnostic", "احجز التشخيص")}</span><Arrow size={16}/></a>
        </section>
      </main>
    </SiteShell>
  );
}
