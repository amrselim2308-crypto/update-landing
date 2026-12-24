import React from "react";
import { ArrowLeft, BookOpen, Briefcase, FileText, GraduationCap, Tag } from "lucide-react";
import { Link } from "wouter";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "./Home";
import { UNIVERSITY_PATHWAYS } from "@/lib/university-pathways";

export default function UniversityPathPage({ lang, setLang, user, onLogin }: SharedPageProps) {
  const ar = lang === "ar";
  return <SiteShell lang={lang} setLang={setLang} user={user} onLogin={onLogin}>
    <main className="min-h-screen bg-[#F5F8F6] text-[#173D3B]" dir={ar ? "rtl" : "ltr"}>
      <section className="bg-gradient-to-l from-[#0B3438] via-[#0D5960] to-[#218D87] px-5 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-[#D5F5EC]"><ArrowLeft size={16}/>{ar ? "العودة للرئيسية" : "Back home"}</Link>
          <span className="mt-7 flex items-center gap-2 text-sm font-black tracking-wide text-[#BDEFE4]"><GraduationCap size={18}/> MIHWAR · UNIVERSITY PATH</span>
          <h1 className="mt-3 text-3xl font-black sm:text-5xl">{ar ? "ابدأ من كليتك" : "Start with your faculty"}</h1>
          <p className="mt-4 max-w-3xl text-sm leading-8 text-white/85 sm:text-base">{ar ? "اختر كليتك من البداية. ستفتح لك صفحة مخصصة لمقرراتها وملفاتها وامتحاناتها، من غير خلط بمحتوى كليات أخرى." : "Choose your faculty first. Its page contains its own courses, files and practice exams—without mixing in unrelated faculties."}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav aria-label={ar ? "اختصارات" : "Quick links"} className="mb-8 flex flex-wrap gap-3">
          <Link href="/careers" className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-5 py-3 text-sm font-extrabold text-amber-900 ring-1 ring-amber-200 transition hover:bg-amber-200"><Briefcase size={17}/>{ar ? "بوابة الوظائف" : "Jobs portal"}<ArrowLeft size={15}/></Link>
          <Link href="/offers/com-04" className="inline-flex items-center gap-2 rounded-full border border-[#C9DCD7] bg-white px-5 py-3 text-sm font-extrabold text-[#175451] transition hover:bg-[#EFF8F4]"><FileText size={17}/>{ar ? "مشاريع التخرج والسيرة الذاتية" : "Graduation projects & CV"}<ArrowLeft size={15}/></Link>
          <Link href="/academy" className="inline-flex items-center gap-2 rounded-full border border-[#C9DCD7] bg-white px-5 py-3 text-sm font-extrabold text-[#175451] transition hover:bg-[#EFF8F4]"><BookOpen size={17}/>{ar ? "الأكاديمية التطبيقية" : "Applied academy"}<ArrowLeft size={15}/></Link>
          <Link href="/offers" className="inline-flex items-center gap-2 rounded-full border border-[#C9DCD7] bg-white px-5 py-3 text-sm font-extrabold text-[#175451] transition hover:bg-[#EFF8F4]"><Tag size={17}/>{ar ? "العروض والكورسات" : "Offers & courses"}<ArrowLeft size={15}/></Link>
        </nav>

        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-xs font-black tracking-[.18em] text-[#258A80]">CHOOSE YOUR FACULTY</span>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">{ar ? "مسارات الكليات المتاحة" : "Available faculty paths"}</h2>
            <p className="mt-2 text-sm leading-7 text-[#627A78]">{ar ? "ثماني كليات، وكل أيقونة تفتح مسارًا مباشرًا بمحتواه الخاص." : "Eight faculties. Each icon opens a focused path with its own materials."}</p>
          </div>
          <span className="rounded-full bg-[#E1F1EB] px-4 py-2 text-xs font-extrabold text-[#17645A]">{UNIVERSITY_PATHWAYS.length} {ar ? "كليات" : "faculties"}</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {UNIVERSITY_PATHWAYS.map(({ collegeId, titleAr, titleEn, subtitleAr, subtitleEn, courseCount, href, icon: Icon }) => <Link key={collegeId} href={href} className="group flex min-h-52 flex-col items-center rounded-3xl border border-[#D9E7DF] bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-[#86C9B9] hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-[#B5E2D5]">
            <span className="grid h-16 w-16 place-items-center rounded-full border border-[#BFE2D4] bg-gradient-to-br from-[#E6F6EF] to-[#D7EFE8] text-[#176B59] transition group-hover:scale-105"><Icon size={29} strokeWidth={1.8}/></span>
            <strong className="mt-4 text-lg font-black text-[#173D3B]">{ar ? titleAr : titleEn}</strong>
            <span className="mt-1 text-xs font-bold text-[#607A71]">{ar ? subtitleAr : subtitleEn}</span>
            <span className="mt-auto inline-flex items-center gap-2 pt-4 text-xs font-extrabold text-[#17756B]">{courseCount} {ar ? "مقررات متاحة · افتح المسار" : "courses · open path"}<ArrowLeft size={14}/></span>
          </Link>)}
        </div>

        <section className="mt-9 rounded-3xl border border-amber-200 bg-gradient-to-l from-amber-50 to-white p-5 sm:p-6" aria-labelledby="graduates-path-title">
          <span className="text-xs font-black text-amber-700">{ar ? "للخريجين وسوق العمل" : "FOR GRADUATES & CAREERS"}</span>
          <h2 id="graduates-path-title" className="mt-1 text-xl font-black text-[#173D3B]">{ar ? "من مشروع التخرج إلى أول وظيفة" : "From graduation project to your first role"}</h2>
          <p className="mt-1 text-sm leading-7 text-[#5A6F67]">{ar ? "انتقل مباشرةً إلى فرص العمل المجمّعة، وحقيبة مشاريع التخرج وبناء السيرة الذاتية المتوافقة مع أنظمة الفرز (ATS) وأسئلة المقابلات." : "Jump directly to curated job listings, graduation project ideas, ATS CV guides, and interview prep."}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/careers" className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-black text-white transition hover:bg-amber-600"><Briefcase size={16}/>{ar ? "افتح بوابة الوظائف" : "Open jobs portal"}<ArrowLeft size={15}/></Link>
            <Link href="/offers/com-04" className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-white px-5 py-3 text-sm font-extrabold text-amber-900 transition hover:bg-amber-100"><FileText size={16}/>{ar ? "حقيبة التخرج وATS CV" : "Graduation & ATS CV pack"}<ArrowLeft size={15}/></Link>
            <Link href="/curricula/university-library" className="inline-flex items-center gap-2 rounded-xl border border-[#C9DCD7] bg-white px-5 py-3 text-sm font-bold text-[#175451] transition hover:border-[#72BEB1]"><BookOpen size={16}/>{ar ? "مكتبة الكليات الثماني" : "8-faculty library"}</Link>
          </div>
        </section>

        <section className="mt-6 rounded-3xl border border-[#DCE8E2] bg-[#EDF5F1] p-5 sm:p-6">
          <h2 className="text-lg font-black">{ar ? "مساحات ومراجع جامعية إضافية" : "More university resources"}</h2>
          <p className="mt-1 text-sm leading-7 text-[#60736A]">{ar ? "هذه موارد إضافية مستقلة عن صفحات الكليات، حتى يظل مسار كل طالب واضحًا." : "These are separate resources; each faculty page stays focused on its own content."}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/curricula/mihwar?tab=university" className="rounded-xl border border-[#C9DCD7] bg-white px-4 py-3 text-sm font-bold text-[#175451] hover:border-[#72BEB1]">{ar ? "مسارات ومقررات أكاديمية إضافية" : "Additional academic tracks"}</Link>
            <Link href="/catalog/imported" className="rounded-xl border border-[#C9DCD7] bg-white px-4 py-3 text-sm font-bold text-[#175451] hover:border-[#72BEB1]">{ar ? "دليل المقررات والموارد التخصصية" : "Specialist courses & resources"}</Link>
            <Link href="/catalog/imported?tab=attachments" className="rounded-xl border border-[#C9DCD7] bg-white px-4 py-3 text-sm font-bold text-[#175451] hover:border-[#72BEB1]">{ar ? "مكتبة الملفات والحزم" : "Files & resource packs"}</Link>
            <Link href="/catalog/imported?tab=agri" className="rounded-xl border border-[#C9DCD7] bg-white px-4 py-3 text-sm font-bold text-[#175451] hover:border-[#72BEB1]">{ar ? "الدبلومة الزراعية التطبيقية" : "Applied agriculture diploma"}</Link>
          </div>
        </section>
      </div>
    </main>
  </SiteShell>;
}
