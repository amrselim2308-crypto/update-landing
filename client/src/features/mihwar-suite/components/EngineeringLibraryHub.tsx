import React from 'react';
import { ArrowLeft, BookOpen, Briefcase, Calculator, CheckCircle2, Compass, Droplets, ExternalLink, FileText, Gauge, Layers3, Sprout, Wrench } from 'lucide-react';
import { Link } from 'wouter';
import type { PlatformMode } from './PlatformLauncherBar';

interface EngineeringLibraryHubProps {
  onSwitchToLiterary: () => void;
  onSwitchMode?: (mode: PlatformMode) => void;
}

const APPLIED_GUIDES = [
  {
    title: 'فواقد الاحتكاك في خطوط المياه والري',
    desc: 'معادلة دارسي–فايسباخ وأثر القطر والخشونة مع سؤال مراجعة.',
    href: '/mihwar-content/engineering-applied/pipe-friction.html',
    icon: Droplets,
  },
  {
    title: 'نقطة تشغيل المضخة',
    desc: 'تقاطع منحنى الطلمبة مع منحنى النظام وأثر الرفع والسرعة.',
    href: '/mihwar-content/engineering-applied/pump-operating-point.html',
    icon: Gauge,
  },
  {
    title: 'معادلة ماننج للصرف بالجاذبية',
    desc: 'اختيار ميل خط الصرف وموازنة التنظيف الذاتي وحدود السرعة.',
    href: '/mihwar-content/engineering-applied/sewer-manning.html',
    icon: Wrench,
  },
];

export const EngineeringLibraryHub: React.FC<EngineeringLibraryHubProps> = ({ onSwitchToLiterary }) => (
  <main dir="rtl" className="mihwar-engineering-library-hero min-h-screen bg-[#071B27] px-4 py-10 text-white sm:py-14">
    <div className="mx-auto max-w-6xl space-y-8">
      <section className="relative isolate overflow-hidden rounded-[30px] border border-[#2A6973] bg-[#0C2C39] px-6 py-10 shadow-2xl sm:px-10">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_15%,rgba(48,181,178,.28),transparent_42%),linear-gradient(120deg,rgba(4,19,30,.15),rgba(4,19,30,.92))]"/>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#75DCD1]/30 bg-[#0A4148]/70 px-4 py-2 text-xs font-black tracking-wide text-[#9AF0E5]"><Compass size={15}/> MIHWAR · PROFESSIONAL HUB</span>
        <h1 className="mt-5 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">الهندسة والزراعة والخدمات المهنية في مكان واحد.</h1>
        <p className="mt-4 max-w-2xl text-sm leading-8 text-[#C0D9DF] sm:text-base">أدوات عملية وحاسبات تفاعلية ومراجع هيدروليكا وزراعة حديثة، مع بوابة الوظائف ومكتب الذكاء الاصطناعي الهندسي.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="/mihwar-content/resource-packs/all-disciplines-toolkit/حاسبات-وجداول-كل-التخصصات-والإنجاز/01-تطبيق-الحاسبات-التفاعلية-لكل-التخصصات.html" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#7CE1D4] px-5 py-3 text-sm font-black text-[#06252D] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#A4F2E9]">
            <Calculator size={18}/> افتح الحاسبات التفاعلية <ExternalLink size={15}/>
          </a>
          <Link href="/ai-engineering-office" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10">
            <FileText size={17}/> مكتب الذكاء الاصطناعي الهندسي
          </Link>
          <Link href="/careers" className="inline-flex items-center gap-2 rounded-xl border border-amber-300/40 bg-amber-400/15 px-5 py-3 text-sm font-bold text-amber-200 transition hover:bg-amber-400/25">
            <Briefcase size={17}/> بوابة الوظائف
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="text-xs font-black tracking-wide text-[#7CE1D4]">شروحات تطبيقية مباشرة</span>
            <h2 className="mt-1 text-2xl font-black">هيدروليكا ومياه وري وصرف صحي</h2>
          </div>
          <a href="/mihwar-content/resource-packs/all-disciplines-toolkit/index.html" target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-[#9AF0E5] hover:underline">
            ملفات Excel وجداول الطباعة لكل التخصصات ↗
          </a>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {APPLIED_GUIDES.map(({ title, desc, href, icon: Icon }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-[#28535F] bg-[#0D2632] p-5 transition hover:-translate-y-1 hover:border-[#6EDBD0]">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#164B55] text-[#9AF0E5]"><Icon size={23}/></span>
              <h3 className="mt-4 text-lg font-extrabold">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#AFCBD2]">{desc}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#8DE8DD]">افتح الشرح التطبيقي <ExternalLink size={14}/></span>
            </a>
          ))}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link href="/academy/heavy-tracks" className="group rounded-2xl border border-[#28535F] bg-[#0D2632] p-5 transition hover:-translate-y-1 hover:border-[#6EDBD0]">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#164B55] text-[#9AF0E5]"><Layers3 size={21}/></span>
          <h3 className="mt-4 text-base font-extrabold">مسارات P05–P09 المتقدمة</h3>
          <p className="mt-1.5 text-xs leading-6 text-[#AFCBD2]">20 مخطط كورس في الهندسة والمياه والزراعة واللاندسكيب.</p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#8DE8DD]">استكشف الفهرس <ArrowLeft size={14}/></span>
        </Link>
        <a href="/mihwar-content/agri-labs/index.html" target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-[#28535F] bg-[#0D2632] p-5 transition hover:-translate-y-1 hover:border-[#6EDBD0]">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#164B55] text-[#9AF0E5]"><Sprout size={21}/></span>
          <h3 className="mt-4 text-base font-extrabold">مختبرات الزراعة الحديثة</h3>
          <p className="mt-1.5 text-xs leading-6 text-[#AFCBD2]">الري، الصوب المحمية، الهيدروبونيك، وتشخيص التربة والنبات.</p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#8DE8DD]">افتح المختبرات <ExternalLink size={13}/></span>
        </a>
        <Link href="/books-suite?book=book3" className="group rounded-2xl border border-[#28535F] bg-[#0D2632] p-5 transition hover:-translate-y-1 hover:border-[#6EDBD0]">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#164B55] text-[#9AF0E5]"><BookOpen size={21}/></span>
          <h3 className="mt-4 text-base font-extrabold">كتاب «المعادلة والماسورة»</h3>
          <p className="mt-1.5 text-xs leading-6 text-[#AFCBD2]">الفصل الأول مفتوح للقراءة مباشرة من تجربة الميدان.</p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#8DE8DD]">ابدأ القراءة <ArrowLeft size={14}/></span>
        </Link>
        <Link href="/resources" className="group rounded-2xl border border-[#28535F] bg-[#0D2632] p-5 transition hover:-translate-y-1 hover:border-[#6EDBD0]">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#164B55] text-[#9AF0E5]"><Compass size={21}/></span>
          <h3 className="mt-4 text-base font-extrabold">المستكشفات والأدوات التفاعلية</h3>
          <p className="mt-1.5 text-xs leading-6 text-[#AFCBD2]">الزراعة، الطب البديل والتاريخي، الوحدات الطبية، والحاسبات.</p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#8DE8DD]">افتح الصفحة <ArrowLeft size={14}/></span>
        </Link>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#28535F] bg-[#0A222D] p-4 text-sm text-[#AFCBD2]">
        <span className="inline-flex items-center gap-2"><CheckCircle2 size={17} className="text-[#7CE1D4]"/> جميع الأدلة والحاسبات أعلاه متاحة ومفتوحة مباشرة من المتصفح.</span>
        <button type="button" onClick={onSwitchToLiterary} className="font-bold text-[#8DE8DD] hover:text-white">العودة إلى مكتبة مِحور <ArrowLeft className="inline h-4 w-4"/></button>
      </div>
    </div>
  </main>
);
