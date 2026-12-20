import React from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, Compass, FileText, GraduationCap, Layers3, Wrench } from 'lucide-react';
import { Link } from 'wouter';
import type { PlatformMode } from './PlatformLauncherBar';

interface EngineeringLibraryHubProps {
  onSwitchToLiterary: () => void;
  onSwitchMode?: (mode: PlatformMode) => void;
}

export const EngineeringLibraryHub: React.FC<EngineeringLibraryHubProps> = ({ onSwitchToLiterary }) => (
  <main dir="rtl" className="mihwar-engineering-library-hero min-h-screen bg-[#071B27] px-4 py-12 text-white sm:py-16">
    <div className="mx-auto max-w-6xl">
      <section className="relative isolate overflow-hidden rounded-[30px] border border-[#2A6973] bg-[#0C2C39] px-6 py-10 shadow-2xl sm:px-10">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_15%,rgba(48,181,178,.28),transparent_42%),linear-gradient(120deg,rgba(4,19,30,.15),rgba(4,19,30,.92))]"/>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#75DCD1]/30 bg-[#0A4148]/70 px-4 py-2 text-xs font-black tracking-wide text-[#9AF0E5]"><Compass size={15}/> MIHWAR · PRACTICE LAB</span>
        <h1 className="mt-5 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">المعرفة مش للقراءة بس.. دي عشان تشتغل بيها.</h1>
        <p className="mt-4 max-w-2xl text-sm leading-8 text-[#C0D9DF] sm:text-base">مساحة المهارات والتطبيق: هندسة، مكتب فني، تصميم، تنفيذ، تكنولوجيا وذكاء اصطناعي. ابدأ بعينة تعليمية مفتوحة، وبعدها اختار المجال اللي عايز تتعمق فيه.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/books-suite?book=book3" className="inline-flex items-center gap-2 rounded-xl bg-[#7CE1D4] px-5 py-3 text-sm font-black text-[#06252D] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#A4F2E9]"><BookOpen size={18}/> ابدأ أول درس مفتوح <ArrowLeft size={16}/></Link>
          <Link href="/ai-engineering-office" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"><FileText size={17}/> مكتب الذكاء الاصطناعي الهندسي</Link>
        </div>
      </section>
      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <Link href="/books-suite?book=book3" className="group rounded-2xl border border-[#28535F] bg-[#0D2632] p-5 transition hover:-translate-y-1 hover:border-[#6EDBD0]"><span className="grid h-12 w-12 place-items-center rounded-xl bg-[#164B55] text-[#9AF0E5]"><BookOpen size={23}/></span><h2 className="mt-4 text-lg font-extrabold">درس تطبيقي مفتوح</h2><p className="mt-2 text-sm leading-7 text-[#AFCBD2]">ابدأ من الكتاب الهندسي «المعادلة والماسورة» وافتح الفصل الأول مباشرة.</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#8DE8DD]">ابدأ القراءة <ArrowLeft size={15}/></span></Link>
        <Link href="/ai-engineering-office" className="group rounded-2xl border border-[#28535F] bg-[#0D2632] p-5 transition hover:-translate-y-1 hover:border-[#6EDBD0]"><span className="grid h-12 w-12 place-items-center rounded-xl bg-[#164B55] text-[#9AF0E5]"><Wrench size={23}/></span><h2 className="mt-4 text-lg font-extrabold">المكتب الفني والذكاء الاصطناعي</h2><p className="mt-2 text-sm leading-7 text-[#AFCBD2]">ملفات ومخططات وBOQ وسير عمل هندسي مدعوم بالذكاء الاصطناعي.</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#8DE8DD]">افتح المساحة <ArrowLeft size={15}/></span></Link>
        <Link href="/academy" className="group rounded-2xl border border-[#28535F] bg-[#0D2632] p-5 transition hover:-translate-y-1 hover:border-[#6EDBD0]"><span className="grid h-12 w-12 place-items-center rounded-xl bg-[#164B55] text-[#9AF0E5]"><Layers3 size={23}/></span><h2 className="mt-4 text-lg font-extrabold">الكورسات والمسارات</h2><p className="mt-2 text-sm leading-7 text-[#AFCBD2]">تدرّج في المهارات من التأسيس إلى التدريب والمشروعات التطبيقية.</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#8DE8DD]">استكشف الكورسات <ArrowLeft size={15}/></span></Link>
      </section>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#28535F] bg-[#0A222D] p-4 text-sm text-[#AFCBD2]"><span className="inline-flex items-center gap-2"><CheckCircle2 size={17} className="text-[#7CE1D4]"/> فيه درس مجاني تقدر تبدأ به الآن.</span><button type="button" onClick={onSwitchToLiterary} className="font-bold text-[#8DE8DD] hover:text-white">العودة إلى مكتبة مِحور <ArrowLeft className="inline h-4 w-4"/></button></div>
    </div>
  </main>
);
