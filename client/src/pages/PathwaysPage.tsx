import React from "react";
import { ArrowLeft, BookOpen, BriefcaseBusiness, CircleDollarSign, Cpu, GraduationCap, Library, LockKeyhole, ShoppingBag, Sparkles, Stethoscope, University, UsersRound } from "lucide-react";
import { Link } from "wouter";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "./Home";

type Path = {
  href: string;
  visual: string;
  eyebrow: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  tone: string;
  access: "مجاني" | "مدفوع" | "مجاني ومدفوع";
  links: string;
};

const paths: Path[] = [
  { href: "/curricula", visual: "school", eyebrow: "01 · SCHOOL", title: "التعليم المدرسي", description: "اختر البلد ثم المرحلة ثم الصف. ستجد المنهج، المعاينات المجانية، الدروس والموارد في مسار واحد.", icon: GraduationCap, tone: "from-emerald-700 to-teal-900", access: "مجاني ومدفوع", links: "ابتدائي · إعدادي · ثانوي" },
  { href: "/university", visual: "university", eyebrow: "02 · UNIVERSITY", title: "مسارات الكليات", description: "ابدأ من كليتك، ثم افتح المقررات والملفات والمراجعات المرتبطة بها دون خلط بين التخصصات.", icon: University, tone: "from-indigo-700 to-slate-900", access: "مجاني ومدفوع", links: "كليات · مقررات · مراجعات" },
  { href: "/academy", visual: "discovery", eyebrow: "03 · ACADEMY", title: "الأكاديمية والكورسات", description: "كورسات تطبيقية ومسارات ثقيلة ومنهجية تعلم تربط المعرفة بالتدريب والممارسة.", icon: BookOpen, tone: "from-cyan-700 to-slate-900", access: "مدفوع", links: "كورسات · تدريب · مؤسسات" },
  { href: "/engineering-hub", visual: "engineering", eyebrow: "04 · ENGINEERING", title: "الهندسة والتكنولوجيا", description: "بوابة المهندس إلى المكتب الفني، الذكاء الاصطناعي، البرمجة، الوظائف والمراجع التطبيقية.", icon: Cpu, tone: "from-amber-700 to-stone-900", access: "مجاني ومدفوع", links: "مكتب فني · AI · وظائف" },
  { href: "/catalog/imported?tab=tools", visual: "university", eyebrow: "05 · HEALTH & PROFESSIONS", title: "الطب والصيدلة والموارد المهنية", description: "موارد تعليمية واسترشادية مرتبة للمتخصصين والطلاب. لا تمثل اعتمادًا أو مراجعة مهنية رسمية.", icon: Stethoscope, tone: "from-rose-700 to-slate-900", access: "مجاني ومدفوع", links: "طب · صيدلة · موارد" },
  { href: "/library", visual: "library", eyebrow: "06 · LIBRARY", title: "المكتبة والمعرفة", description: "كتب ومراجع ومساحات قراءة، مع فصل واضح بين المكتبة العامة، الأدب والتراث، وقصص الأنبياء التعليمية.", icon: Library, tone: "from-violet-700 to-slate-900", access: "مجاني", links: "كتب · أدب · قصص" },
  { href: "/marketplace", visual: "market", eyebrow: "07 · MARKETPLACE", title: "السوق والمنتجات", description: "انتقل من المسار التعليمي إلى المنتج أو الأداة المناسبة، مع بوابات مستقلة لسوق الطلاب وAgriTech.", icon: ShoppingBag, tone: "from-orange-700 to-stone-900", access: "مدفوع", links: "منتجات · أدوات · طلبات" },
  { href: "/discover", visual: "discovery", eyebrow: "08 · DISCOVERY", title: "التفاعلي والاستكشاف", description: "مسابقات وتجارب ومبادرات تساعدك على التعلم خارج المسار التقليدي، وتعيدك إلى المحتوى المناسب.", icon: Sparkles, tone: "from-teal-700 to-cyan-950", access: "مجاني", links: "تحديات · مبادرات · تجارب" },
];

function AccessBadge({ access }: { access: Path["access"] }) {
  const Icon = access === "مجاني" ? Sparkles : access === "مدفوع" ? LockKeyhole : CircleDollarSign;
  return <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5 text-[11px] font-extrabold text-white ring-1 ring-white/20"><Icon size={13} />{access}</span>;
}

export default function PathwaysPage({ lang, setLang, user, onLogin }: SharedPageProps) {
  const ar = lang === "ar";
  return <SiteShell lang={lang} setLang={setLang} user={user} onLogin={onLogin}>
    <main dir={ar ? "rtl" : "ltr"} className="min-h-screen bg-[#050f22] text-[#f0f8ff]">
      <section className="bg-[radial-gradient(ellipse_at_50%_45%,#155268_0%,#0b2b44_45%,#050f22_85%)] px-5 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-[#D5F5EC]"><ArrowLeft size={16} />{ar ? "العودة للرئيسية" : "Back home"}</Link>
          <div className="mt-8 flex items-center gap-2 text-sm font-black tracking-wide text-[#BDEFE4]"><Sparkles size={18} /> MIHWAR · ONE CLEAR MAP</div>
          <h1 className="mt-3 max-w-4xl text-3xl font-black leading-tight sm:text-5xl">كل محتوى مِحور في مسار واضح</h1>
          <p className="mt-4 max-w-3xl text-sm leading-8 text-white/85 sm:text-base">ابدأ من هويتك أو هدفك، ثم انتقل بين الكورس والمكتبة والتفاعلي والسوق من دون أن تضيع بين صفحات منفصلة. المجاني والمدفوع ظاهر بوضوح داخل كل مسار.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/offers" className="inline-flex items-center gap-2 rounded-xl bg-[#E7C982] px-5 py-3 text-sm font-black text-[#243D36]">تصفح الكورسات والعروض <ArrowLeft size={16} /></Link>
            <Link href="/catalog/imported" className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-black text-white">افتح فهرس الموارد <BookOpen size={16} /></Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
        <section className="mb-8 grid gap-4 md:grid-cols-3" aria-label="اختيار سريع">
          {[
            { title: "أتعلم", description: "ابدأ بالمدرسة أو الكلية أو الكورس", href: "/curricula", icon: GraduationCap },
            { title: "أطبق مهارة", description: "اذهب إلى الهندسة أو الأدوات أو الأكاديمية", href: "/engineering-hub", icon: BriefcaseBusiness },
            { title: "أقرأ أو أكتشف", description: "افتح المكتبة والقصص والتفاعلي", href: "/library", icon: Library },
          ].map(({ title, description, href, icon: I }) => <Link key={href} href={href} className="group flex items-center gap-4 rounded-2xl border border-[#D7E5DE] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#79BDAE] hover:shadow-md"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#E6F4ED] text-[#176B59]"><I size={24} /></span><span><strong className="block text-lg font-black">{title}</strong><small className="mt-1 block text-xs leading-6 text-[#64776F]">{description}</small></span><ArrowLeft className="ms-auto text-[#2A8A7B]" size={18} /></Link>)}
        </section>

        <section className="mb-9 rounded-3xl border border-[#D7E5DE] bg-[#EAF5EF] p-5 sm:p-6" aria-labelledby="country-paths-title">
          <div className="flex flex-wrap items-end justify-between gap-3"><div><span className="text-xs font-black tracking-[.18em] text-[#258A80]">CURRICULUM PORTALS</span><h2 id="country-paths-title" className="mt-2 text-2xl font-black">بوابات المناهج حسب البلد</h2><p className="mt-2 text-sm leading-7 text-[#60736A]">كل بلد له مدخل بصري ومسار مستقل؛ بعدها تختار المرحلة والصف.</p></div><BookOpen className="text-[#2A8A7B]" size={24} /></div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[{ href: "/curricula/uae/resources", visual: "uae", title: "المنهج الإماراتي", note: "الحلقات والمصادر والموارد المساندة" }, { href: "/curricula/saudi/resources", visual: "saudi", title: "المنهج السعودي", note: "المراحل والمسارات والموارد المساندة" }].map(({ href, visual, title, note }) => <Link key={href} href={href} className="group flex items-center gap-4 rounded-2xl border border-[#CFE3D8] bg-white p-4 transition hover:-translate-y-1 hover:shadow-md"><img src={`/pathways/${visual}.svg`} alt="" className="h-20 w-24 rounded-xl object-cover" /><span><strong className="block text-lg font-black text-[#173D35]">{title}</strong><small className="mt-1 block text-xs leading-6 text-[#64776F]">{note}</small><span className="mt-2 inline-flex items-center gap-1 text-xs font-extrabold text-[#21877A]">افتح البوابة <ArrowLeft size={14} /></span></span></Link>)}
          </div>
        </section>

        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div><span className="text-xs font-black tracking-[.18em] text-[#258A80]">CHOOSE A PATH</span><h2 className="mt-2 text-2xl font-black sm:text-3xl">اختَر الباب الأقرب لك</h2><p className="mt-2 text-sm leading-7 text-[#60736A]">كل بطاقة تشرح ما ستجده وأين تكمل رحلتك بعد الدخول.</p></div>
          <span className="rounded-full bg-[#E1F1EB] px-4 py-2 text-xs font-extrabold text-[#17645A]">{paths.length} مسارات رئيسية</span>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {paths.map(({ href, visual, eyebrow, title, description, tone, access, links }) => <Link key={href} href={href} className={`group flex min-h-[300px] flex-col rounded-3xl bg-gradient-to-br ${tone} p-5 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl`}>
            <div className="flex items-start justify-between gap-3"><span className="text-[10px] font-black tracking-[.15em] text-white/75">{eyebrow}</span><span className="grid h-16 w-16 place-items-center overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/25"><img src={`/pathways/${visual}.svg`} alt="" className="h-full w-full object-cover transition duration-300 group-hover:scale-110" /></span></div>
            <h3 className="mt-7 text-xl font-black leading-8">{title}</h3><p className="mt-2 text-xs leading-7 text-white/80">{description}</p>
            <div className="mt-auto flex flex-wrap items-center gap-2 pt-5"><AccessBadge access={access} /><span className="text-[11px] font-bold text-white/70">{links}</span><ArrowLeft className="ms-auto transition group-hover:-translate-x-1" size={17} /></div>
          </Link>)}
        </div>

        <section className="mt-9 rounded-3xl border border-[#D7E5DE] bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between"><div><div className="flex items-center gap-2 text-sm font-black text-[#176B59]"><UsersRound size={18} /> مسار المستخدم</div><h2 className="mt-2 text-2xl font-black">من الصفحة الرئيسية إلى المحتوى الكامل</h2><p className="mt-2 max-w-2xl text-sm leading-8 text-[#60736A]">يمكنك العودة لهذه الصفحة في أي وقت. من هنا تنتقل إلى المحتوى، ثم إلى العرض أو المنتج أو المكتبة المرتبطة به، بدل أن تكون كل مساحة جزيرة منفصلة.</p></div><Link href="/" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#176B59] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#125548]">العودة إلى البوصلة الرئيسية <ArrowLeft size={16} /></Link></div>
        </section>
      </div>
    </main>
  </SiteShell>;
}
