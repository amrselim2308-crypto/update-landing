import React from "react";
import { ArrowLeft, BookOpen, GraduationCap, Leaf, Library, Sparkles, Stethoscope, Wrench } from "lucide-react";
import { Link } from "wouter";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "./Home";

const questions = [
  { question: "إزاي أفهم اللي بيحصل جوّه جسم الإنسان؟", label: "علوم وصحة", title: "علوم الحياة والطب", description: "من الأحياء ووظائف الجسم إلى التخصصات الطبية ومفاتيح الفهم.", href: "/curricula/mihwar?tab=medical", icon: Stethoscope, tone: "rose" },
  { question: "إزاي فكرة تتحول لتصميم أو مشروع حقيقي؟", label: "هندسة وتطبيق", title: "الهندسة والمهارات العملية", description: "مكتب فني، تصميم، تنفيذ، تكنولوجيا وذكاء اصطناعي.", href: "/engineering-hub", icon: Wrench, tone: "blue" },
  { question: "إزاي نزرع وننتج ونحافظ على الموارد؟", label: "طبيعة واستدامة", title: "الزراعة والبيئة", description: "الري واللاندسكيب والزراعة الذكية والأنظمة المستدامة.", href: "/curricula/mihwar?tab=agritech", icon: Leaf, tone: "green" },
  { question: "إيه اللي محتاجه علشان أنجح في جامعتي؟", label: "تعليم جامعي", title: "الكليات والمقررات", description: "اختار الكلية وشوف المقررات والمفاهيم والتطبيقات المتاحة.", href: "/curricula/mihwar?tab=university", icon: GraduationCap, tone: "gold" },
  { question: "عايز أبدأ أتعلم أو أراجع مادة دراسية", label: "تعليم مدرسي", title: "المدرسة والمراجعات", description: "بوابات واضحة للمرحلة الإعدادية والثانوية والابتدائية.", href: "/reviews", icon: BookOpen, tone: "teal" },
  { question: "عايز أقرأ وأتعمق في فكرة جديدة", label: "قراءة ومعرفة", title: "المكتبة وإصدارات مِحور", description: "كتب ومراجع وقراءات تفاعلية تفتح لك مسارات تفكير جديدة.", href: "/books-suite", icon: Library, tone: "purple" },
];

export default function DiscoverPage({ lang, setLang, user, onLogin }: SharedPageProps) {
  const ar = lang === "ar";
  return <SiteShell lang={lang} setLang={setLang} user={user} onLogin={onLogin}>
    <main className="mihwar-discover-page min-h-screen bg-[#071722] text-white" dir={ar ? "rtl" : "ltr"}>
      <section className="mihwar-discover-hero mihwar-image-hero relative overflow-hidden px-5 py-16 sm:py-24">
        <div className="mihwar-glow mihwar-glow-one" aria-hidden="true"/><div className="mihwar-glow mihwar-glow-two" aria-hidden="true"/>
        <div className="relative mx-auto max-w-6xl"><Link href="/" className="mihwar-discover-back"><ArrowLeft size={16}/> الرئيسية</Link><span className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#8FE4D7]/30 bg-[#0B343B]/70 px-4 py-2 text-xs font-black tracking-widest text-[#9AF0E5]"><Sparkles size={14}/> MIHWAR · CURIOSITY LAB</span><h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">مختبر الفضول</h1><p className="mt-4 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">مش لازم تعرف اسم الكورس. ابدأ بسؤال شاغل بالك، وإحنا نوصلك للمجال اللي يساعدك تفهمه.</p></div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"><div className="mb-7 flex flex-wrap items-end justify-between gap-3"><div><span className="text-xs font-black tracking-widest text-[#80DCCF]">FOLLOW YOUR QUESTION</span><h2 className="mt-2 text-2xl font-black sm:text-3xl">إيه اللي نفسك تفهمه؟</h2></div><p className="max-w-xl text-sm leading-7 text-[#A8C2CC]">كل سؤال يفتح بابًا لمحتوى موجود في مكانه الصحيح داخل مِحور.</p></div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{questions.map(({question,label,title,description,href,icon:Icon})=><Link key={title} href={href} className="group rounded-3xl border border-white/10 bg-gradient-to-br from-[#102C3B] to-[#0A1E2B] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#70D9CD]/60 hover:shadow-xl hover:shadow-black/20"><div className="flex items-center justify-between gap-3"><span className="rounded-full border border-[#80DCCF]/20 bg-[#0B4147]/60 px-3 py-1 text-[11px] font-extrabold text-[#9AF0E5]">{label}</span><span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-[#A2EEE3]"><Icon size={24}/></span></div><p className="mt-5 text-sm font-bold leading-7 text-[#A9D7D5]">«{question}»</p><h3 className="mt-2 text-xl font-black">{title}</h3><p className="mt-2 text-sm leading-7 text-[#A8C2CC]">{description}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-[#8FE8DC]">افتح العالم <ArrowLeft size={16} className="transition group-hover:-translate-x-1"/></span></Link>)}</div>
      </section>
      <section className="mx-auto mb-12 flex max-w-7xl flex-col items-start justify-between gap-4 rounded-3xl border border-[#27545B] bg-[#0D2632] p-6 sm:flex-row sm:items-center"><div><h2 className="text-xl font-black">مش لاقي سؤالك؟</h2><p className="mt-1 text-sm leading-7 text-[#A8C2CC]">اكتب اسم المادة أو الموضوع أو المهارة اللي بتدور عليها.</p></div><Link href="/teachers" className="inline-flex items-center gap-2 rounded-xl bg-[#76DED1] px-5 py-3 text-sm font-black text-[#08272F]">ابحث في مِحور <ArrowLeft size={16}/></Link></section>
    </main>
  </SiteShell>;
}
