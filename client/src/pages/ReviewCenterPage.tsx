import React from "react";
import { ArrowLeft, BookOpen, GraduationCap, School, Tag } from "lucide-react";
import { Link } from "wouter";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "./Home";

const paths = [
  { title: "اختيار الصف الدراسي", subtitle: "ابتدائي · إعدادي · ثانوي", description: "اختر المرحلة ثم الصف لتصل إلى المواد المتاحة له فقط.", href: "/curricula", icon: School, color: "from-[#176B59] to-[#103F43]" },
  { title: "الصف الثالث الابتدائي", subtitle: "محتوى الصف الثالث", description: "مسار الصف ومواده وتدريباته في صفحة واحدة.", href: "/curricula/grade-3", icon: BookOpen, color: "from-[#1A6474] to-[#123D55]" },
  { title: "الصف الرابع الابتدائي", subtitle: "محتوى الصف الرابع", description: "مواد الصف الرابع ومساراته التعليمية.", href: "/curricula/grade-4", icon: BookOpen, color: "from-[#176B59] to-[#103F43]" },
  { title: "الصف الخامس الابتدائي", subtitle: "اختر مادة الصف الخامس", description: "العربية والإنجليزية والرياضيات والعلوم وبقية المواد.", href: "/curricula?country=egypt&stage=primary", icon: GraduationCap, color: "from-[#87612B] to-[#493A2C]" },
  { title: "المرحلة الإعدادية", subtitle: "الأول · الثاني · الثالث", description: "اختر صفك أولًا؛ محتوى كل صف وامتحانه مرتبطان باختياره.", href: "/curricula?country=egypt&stage=prep", icon: School, color: "from-[#176B59] to-[#103F43]" },
  { title: "المرحلة الثانوية", subtitle: "مسارات الثانوية المتاحة", description: "استعرض الصفوف والمواد المنشورة قبل بدء المراجعة.", href: "/curricula?country=egypt&stage=secondary", icon: GraduationCap, color: "from-[#805B91] to-[#4B2D5C]" },
  { title: "التعليم الجامعي", subtitle: "ثماني كليات ومسارات واضحة", description: "ابدأ باختيار الكلية لتظهر مقرراتها ومواردها فقط.", href: "/university", icon: GraduationCap, color: "from-[#1A6474] to-[#123D55]" },
];

export default function ReviewCenterPage({ lang, setLang, user, onLogin }: SharedPageProps) {
  const ar = lang === "ar";
  return <SiteShell lang={lang} setLang={setLang} user={user} onLogin={onLogin}>
    <main className="min-h-screen bg-[#F7F8F5] text-[#183B35]" dir={ar ? "rtl" : "ltr"}>
      <section className="bg-gradient-to-l from-[#123F38] via-[#17645A] to-[#21877A] px-5 py-12 text-white sm:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-2 text-sm font-bold text-[#D4EDE2]"><GraduationCap size={18}/> مِحور التعليمية</div>
          <h1 className="mt-4 text-3xl font-black sm:text-5xl">{ar ? "ابدأ من مسارك" : "Start with your path"}</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[#E4F2EC]">{ar ? "حدد المرحلة أو الكلية أولًا. كل وجهة تفتح المحتوى المرتبط بها بدل عرض مواد من مسارات مختلفة في الصفحة نفسها." : "Choose a stage or faculty first. Each destination opens its own focused materials."}</p>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-4 py-8">
        <nav aria-label={ar ? "اختصارات المسارات" : "Path shortcuts"} className="mb-7 flex flex-wrap gap-3">
          <Link href="/curricula" className="inline-flex items-center gap-2 rounded-full bg-[#176B59] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#125548]"><School size={17}/>{ar ? "دليل الصفوف" : "School grades"}<ArrowLeft size={15}/></Link>
          <Link href="/university" className="inline-flex items-center gap-2 rounded-full border border-[#CFE2D8] bg-white px-5 py-3 text-sm font-extrabold text-[#175451] hover:bg-[#EFF8F4]"><GraduationCap size={17}/>{ar ? "مسارات الجامعة" : "University paths"}<ArrowLeft size={15}/></Link>
          <Link href="/offers" className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-5 py-3 text-sm font-extrabold text-amber-900 hover:bg-amber-100"><Tag size={17}/>{ar ? "العروض والكورسات" : "Offers & courses"}<ArrowLeft size={15}/></Link>
        </nav>
        <section aria-labelledby="review-paths-title">
          <div className="mb-5"><span className="text-xs font-black tracking-widest text-[#23816B]">LEARNING PATHS</span><h2 id="review-paths-title" className="mt-1 text-2xl font-black">{ar ? "اختر وجهتك التعليمية" : "Choose your learning destination"}</h2></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {paths.map(({ title, subtitle, description, href, icon: Icon, color }) => <Link key={title} href={href} className={`group relative isolate flex min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br ${color} p-6 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-[#A7D8C5]`}>
              <span className="absolute -left-8 -top-8 -z-10 h-36 w-36 rounded-full border border-white/15 transition group-hover:scale-125"/>
              <span className="grid h-14 w-14 place-items-center rounded-full border border-white/20 bg-white/10"><Icon size={27}/></span>
              <div><h3 className="text-xl font-black">{title}</h3><p className="mt-1 text-sm font-bold text-white/90">{subtitle}</p><p className="mt-2 text-xs leading-6 text-white/75">{description}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-[#C4FFF1]">{ar ? "افتح المسار" : "Open path"}<ArrowLeft size={16}/></span></div>
            </Link>)}
          </div>
        </section>
      </div>
    </main>
  </SiteShell>;
}
