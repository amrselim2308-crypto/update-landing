import { useEffect } from "react";
import { ArrowLeft, BookOpenCheck, BriefcaseBusiness, Calculator, FileSpreadsheet, GraduationCap, LayoutDashboard, Megaphone, MessageCircle, type LucideIcon } from "lucide-react";
import { Link } from "wouter";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "@/pages/Home";
import { createCommercialOfferWhatsAppUrl } from "@/lib/whatsapp";

type Offer = {
  slug: string; code: string; title: string; audience: string; description: string;
  includes: string[]; egp?: string; sar?: string; label?: string; bonus?: boolean; icon: LucideIcon;
};
const offers: Offer[] = [
  { slug:"com-01", code:"COM-01", title:"كبسولات ليلة الامتحان والإنقاذ السريع", audience:"طلاب الابتدائي والإعدادي والثانوي وأولياء الأمور", description:"حزمة مراجعات مركزة تجمع كبسولات المرحلة الابتدائية من الصف الرابع إلى السادس، والمرحلة الإعدادية من الأول إلى الثالث، ودليل القوانين الذهبية للثانوية والتحصيلي.", includes:["ملف مراجعة للابتدائي 4–6","ملف مراجعة للإعدادي 1–3","دليل القوانين الذهبية وفخاخ الثانوية والتحصيلي","بنك أسئلة 180 سؤالًا بصيغة Excel","عرض مراجعة سريع لأولياء الأمور"], egp:"199 جنيه", sar:"49 ريال", icon:BookOpenCheck },
  { slug:"com-02", code:"COM-02", title:"حقيبة شيتات Excel الهندسية والزراعية", audience:"مهندسو المكتب الفني والموقع والمهندسون الزراعيون ومديرو المزارع", description:"أدوات تطبيقية للمكتب الفني وإدارة المزارع والري والصوب، مع دليل أوامر ذكاء اصطناعي قابل للتخصيص حسب بيانات المشروع.", includes:["شيت المكتب الفني وBOQ وIPC بصيغة Excel","شيت المزرعة والتسميد والري والصوب بصيغة Excel","دليل 120 أمر AI: 60 هندسيًا و60 زراعيًا","عرض تقديمي تعريفي بالحقيبة"], egp:"390 جنيه", sar:"99 ريال", icon:FileSpreadsheet },
  { slug:"com-03", code:"COM-03", title:"موسوعة العمل الحر والتربح بالذكاء الاصطناعي", audience:"المستقلون والمبتدئون في تقديم الخدمات الرقمية", description:"مجموعة مواد تساعد على تنظيم العمل الحر والتسويق والخدمات، من بناء العرض والتعامل مع العميل إلى المحتوى والتسعير.", includes:["دليل Freelance AI Master Blueprint","نماذج عقود ومقترحات عملاء","مكتبة 100 أمر AI للتسويق والمبيعات","متتبع تسعير ودخل بصيغة Excel","عرض ورشة العمل"], egp:"350 جنيه", sar:"89 ريال", icon:BriefcaseBusiness },
  { slug:"com-04", code:"COM-04", title:"حقيبة مشاريع التخرج وATS CV", audience:"طلاب السنوات النهائية والخريجون والباحثون عن عمل", description:"موسوعة تضم 40 مشروع تخرج تطبيقيًا موزعة على 8 كليات، مع أدوات للاستعداد للمناقشة والتقديم للوظائف.", includes:["40 مشروع تخرج لثماني كليات (5 مشروعات لكل كلية)","دليل ATS CV وبنك 120 سؤال مقابلة","عرض تقديمي لمناقشة مشروع التخرج","متتبع طلبات التوظيف بصيغة Excel"], egp:"199 جنيه", sar:"59 ريال", icon:GraduationCap },
  { slug:"com-05", code:"COM-05", title:"عدة تشغيل المشروعات الصغيرة والمتاجر الإلكترونية", audience:"أصحاب المشروعات الصغيرة والتجارة الإلكترونية", description:"مواد عملية لإطلاق متجر إلكتروني وتشغيله، تشمل التسعير واقتصاديات الوحدة والإجراءات التشغيلية.", includes:["دليل إطلاق المتاجر: سلة وزد والمتاجر المحلية","حاسبة Business Finance وUnit Economics وROAS","ملف SOPs وعقود الموردين وشؤون الموظفين","عرض خطة العمل والمستثمرين"], egp:"430 جنيه", sar:"109 ريال", icon:Calculator },
  { slug:"com-06", code:"COM-06", title:"هدية: 100 منشور وسكريبت Reels", audience:"المسوقون وأصحاب العقارات والعيادات والمطاعم والمتاجر والتعليم والزراعة", description:"نصوص تسويقية جاهزة للتعديل والنسخ والنشر في ستة قطاعات، مع تقويم محتوى لمدة 90 يومًا.", includes:["100 منشور وسكريبت Reels لستة قطاعات","تقويم تخطيط محتوى 90 يومًا بصيغة Excel"], label:"هدية إضافية ضمن الحزمة", bonus:true, icon:Megaphone },
  { slug:"com-07", code:"COM-07", title:"هدية: نظام الإنتاجية والعمل على Notion", audience:"الطلاب والمستقلون وصنّاع المحتوى", description:"نظام Second Brain لإدارة الدراسة والعمل والعملاء والميزانية، مع أربعة قوالب Markdown جاهزة للاستيراد إلى Notion.", includes:["دليل Personal & Business Productivity OS","قالب مركز إدارة المذاكرة والامتحانات","قالب CRM للعمل الحر والوكالات","قالب الميزانية والديون الشهرية","قالب تخطيط المحتوى"], label:"هدية إضافية ضمن الحزمة", bonus:true, icon:LayoutDashboard },
  { slug:"com-08", code:"COM-08", title:"حقيبة الحاسبات المهنية للهندسة والطب والصيدلة", audience:"طلاب وخريجو الهندسة والطب والصيدلة", description:"ثلاثة ملفات عمل تخصصية تضم حاسبات هندسية للكميات والخرسانة وحديد التسليح وفواقد الشبكات، وأدوات تعليمية للحسابات الطبية والصيدلانية. أدوات مساعدة للطلاب والمهنيين تمت مراجعتها؛ ولا تغني عن البروتوكولات الرسمية والمراجعة المهنية، ولا تُستخدم وحدها لاتخاذ قرارات علاجية أو وصف جرعات أو تنفيذ أعمال هندسية.", includes:["ملف Excel هندسي: الكميات وBOQ والخرسانة والأساسات وحصر حديد التسليح وفواقد التشطيبات وفواقد الاحتكاك وهبوط الجهد","ملف Excel تعليمي طبي: حاسبات تدريبية وسجل حالات ومراجعة قيم معملية","ملف Excel تعليمي صيدلي: تحويلات الجرعات والتخفيفات وإدارة FEFO والتسعير","دليل استخدام الحزمة وملاحظات حدود الاستخدام والتحقق المهني"], egp:"450 جنيه", sar:"115 ريال", icon:Calculator },
];
export default function CommercialOffersPage(props: SharedPageProps & { slug?: string }) {
  const selected = props.slug ? offers.find(item => item.slug === props.slug) : undefined;
  const ar = props.lang === "ar";
  const list = selected ? [selected] : offers;
  const pageTitle = selected ? `${selected.title} | عروض مِحور الرقمية` : "العروض والمنتجات الرقمية | مِحور";
  const whatsappUrl = createCommercialOfferWhatsAppUrl;
  const pageDescription = selected ? selected.description : "حقائب رقمية مستقلة للطلاب والمهندسين والزراعة والعمل الحر وإدارة المشروعات. اكتشف منتجات مِحور الرقمية ومحتويات كل حزمة.";
  useEffect(() => {
    const oldTitle = document.title;
    const selectors = [
      'meta[name="description"]',
      'link[rel="canonical"]',
      'meta[property="og:url"]',
      'meta[property="og:title"]',
      'meta[property="og:description"]',
      'meta[name="twitter:title"]',
      'meta[name="twitter:description"]',
    ];
    const previous = selectors.map(selector => {
      const element = document.head.querySelector(selector);
      return { selector, element, content: element?.getAttribute("content"), href: element?.getAttribute("href") };
    });
    const setContent = (selector: string, content: string) => {
      const element = document.head.querySelector(selector);
      if (element) element.setAttribute("content", content);
    };
    document.title = pageTitle;
    setContent('meta[name="description"]', pageDescription);
    setContent('meta[property="og:title"]', pageTitle);
    setContent('meta[property="og:description"]', pageDescription);
    setContent('meta[name="twitter:title"]', pageTitle);
    setContent('meta[name="twitter:description"]', pageDescription);
    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", window.location.origin + window.location.pathname);
    setContent('meta[property="og:url"]', window.location.origin + window.location.pathname);
    return () => {
      document.title = oldTitle;
      for (const item of previous) {
        if (!item.element) continue;
        if (item.content !== null && item.content !== undefined) item.element.setAttribute("content", item.content);
        if (item.href !== null && item.href !== undefined) item.element.setAttribute("href", item.href);
      }
    };
  }, [pageTitle, pageDescription]);
  return <SiteShell {...props}>
    <main dir={ar ? "rtl" : "ltr"} className="min-h-[70vh] bg-slate-50 px-4 py-10 text-slate-900 dark:bg-[#07151b] dark:text-white sm:py-14">
      <div className="mx-auto max-w-7xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:underline dark:text-teal-300"><ArrowLeft size={16}/>{ar ? "العودة إلى مِحور" : "Back to MIHWAR"}</Link>
        <header className="mx-auto mb-10 mt-6 max-w-3xl text-center">
          <span className="text-xs font-black tracking-[.22em] text-amber-600">MIHWAR · DIGITAL PRODUCTS</span>
          <h1 className="mt-3 text-3xl font-black sm:text-5xl">{selected ? selected.title : "العروض والمنتجات الرقمية"}</h1>
          <p className="mt-4 text-sm leading-8 text-slate-600 dark:text-slate-300">{selected ? selected.description : "حقائب رقمية مستقلة للطلاب والمهندسين والزراعة والعمل الحر وإدارة المشروعات. اكتشف منتجات مِحور الرقمية ومحتويات كل حزمة."}</p>
          {!selected && <Link href="/offers/packs" className="mt-5 inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-5 py-3 text-sm font-extrabold text-amber-900 hover:border-amber-500 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200">عرض الحزم السبعة الجديدة <ArrowLeft size={16}/></Link>}
        </header>
        <div className={selected ? "mx-auto max-w-3xl" : "grid gap-5 md:grid-cols-2 xl:grid-cols-3"}>
          {list.map(item => { const Icon = item.icon; return <article key={item.code} className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-3"><span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-black text-teal-800 dark:bg-teal-950 dark:text-teal-200">{item.code}</span>{item.label ? <span className="text-xs font-bold text-amber-700 dark:text-amber-300">{item.label}</span> : null}</div>
            <div className="mt-5 flex size-12 items-center justify-center rounded-2xl bg-slate-100 text-teal-800 dark:bg-slate-800 dark:text-teal-300"><Icon size={25}/></div>
            <h2 className="mt-4 text-xl font-black leading-8">{item.title}</h2><p className="mt-2 text-sm font-bold text-slate-500 dark:text-slate-400">{item.audience}</p><p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
            <div className="mt-5"><h3 className="text-sm font-black">{ar ? "محتويات الحزمة" : "What's included"}</h3><ul className="mt-3 space-y-2">{item.includes.map(line => <li key={line} className="flex gap-2 text-sm leading-6 text-slate-600 dark:text-slate-300"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-600"/><span>{line}</span></li>)}</ul></div>
            <div className="mt-auto pt-6">{item.bonus ? <div className="rounded-2xl bg-amber-50 p-4 text-amber-900 dark:bg-amber-950/40 dark:text-amber-100"><p className="text-sm font-black">{ar ? "هدية مجانية ضمن الحزمة" : "Free gift included"}</p><p className="mt-1 text-xs leading-6">{ar ? "بدون أي تكلفة إضافية عند شراء الحزمة." : "Included at no additional cost with your package."}</p></div> : <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800"><p className="text-xs font-bold text-slate-500 dark:text-slate-400">{ar ? "السعر" : "Price"}</p><p className="mt-1 text-lg font-black">{item.egp}</p><p className="text-sm text-slate-500 dark:text-slate-400">{item.sar}</p></div>}<a href={whatsappUrl(item)} target="_blank" rel="noopener noreferrer" className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#128C7E] px-5 py-3.5 text-sm font-extrabold text-white hover:bg-[#0B7569]"><MessageCircle size={17}/>{ar ? "اشتري الآن عبر واتساب" : "Buy now on WhatsApp"} <ArrowLeft size={16}/></a></div>
          </article>; })}
        </div>
      </div>
    </main>
  </SiteShell>;
}
