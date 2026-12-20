import React from "react";
import { Link, useLocation, useSearch } from "wouter";
import { ArrowRight, GraduationCap, Tag } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "@/pages/Home";
import library from "@/features/mihwar-suite/data/universityLibrary.json";
import {
  GradeDownloads,
  GradeExam,
  type GradeDownload,
  type GradeExamQuestion,
} from "@/features/mihwar-suite/components/GradeResources";
import { UNIVERSITY_PATHWAYS } from "@/lib/university-pathways";

interface CollegeCourse {
  code: string;
  yearLabel: string;
  semesterLabel: string;
  creditHours: number;
  titleAr: string;
  titleEn: string;
  syllabusOverview: string;
  learningOutcomes: string[];
  lectureTitles: string[];
}
interface College {
  id: string;
  code: string;
  nameAr: string;
  nameEn: string;
  sectorAr: string;
  degreeTitleAr: string;
  durationYears: string;
  totalCreditHours: string;
  overviewAr: string;
  careerPaths: string[];
  files: { masterbook: string; exams: string; slides: string; curriculum: string };
  years: { yearNumber: number; yearNameAr: string; focusAr: string }[];
  courses: CollegeCourse[];
  exams: GradeExamQuestion[];
}

const data = library as unknown as { stats: Record<string, number>; colleges: College[] };

export default function UniversityLibraryPage(props: SharedPageProps) {
  const search = useSearch();
  const [, navigate] = useLocation();
  const requestedCollege = new URLSearchParams(search).get("college");
  const collegeId = data.colleges.some((c) => c.id === requestedCollege) ? requestedCollege! : data.colleges[0].id;
  const college = data.colleges.find((c) => c.id === collegeId)!;
  const downloads: GradeDownload[] = [
    { label: `الكتاب الرئيسي — ${college.nameEn}`, href: college.files.masterbook, kind: "pdf" },
    { label: "الامتحانات ومفتاح الإجابة", href: college.files.exams, kind: "pdf" },
    { label: "سلايدات المحاضرات", href: college.files.slides, kind: "pptx" },
    { label: "جدول المقررات", href: college.files.curriculum, kind: "xlsx" },
  ];

  return (
    <SiteShell {...props}>
      <main dir="rtl" className="min-h-screen bg-[#F5F8F6] px-4 py-8 text-[#173D3B] sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link href="/university" className="inline-flex items-center gap-2 text-sm font-bold text-[#247D78]">
              <ArrowRight size={17} /> العودة لمسارات الجامعة
            </Link>
            <Link href="/offers" className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-extrabold text-amber-900 hover:bg-amber-100">
              <Tag size={16} /> العروض والكورسات
            </Link>
          </div>
          <header className="my-7 rounded-3xl bg-gradient-to-l from-[#0B5960] to-[#218D87] p-7 text-white sm:p-10">
            <div className="flex items-center gap-2 text-sm font-bold text-[#C8F2E9]">
              <GraduationCap size={18} /> مِحور · {college.sectorAr}
            </div>
            <h1 className="mt-3 text-3xl font-black sm:text-4xl">{college.nameAr.split("(")[0].trim()}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-8 text-white/85">
              {college.overviewAr}
            </p>
          </header>

          <nav aria-label="اختيار الكلية" className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {UNIVERSITY_PATHWAYS.map((pathway) => {
              const c = data.colleges.find((item) => item.id === pathway.collegeId)!;
              const Icon = pathway.icon;
              return (
              <button
                key={c.id}
                onClick={() => navigate(pathway.href)}
                aria-current={collegeId === c.id ? "page" : undefined}
                className={`flex min-h-14 items-center gap-2 rounded-2xl border px-3 py-2 text-start text-xs font-extrabold transition sm:text-sm ${collegeId === c.id ? "border-[#0B6E7A] bg-[#0B6E7A] text-white" : "border-[#D5E4DF] bg-white text-[#315B56] hover:border-[#66B6AD]"}`}
              >
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${collegeId === c.id ? "bg-white/15" : "bg-[#E5F3EA] text-[#176345]"}`}><Icon size={18}/></span>
                <span>{pathway.titleAr}</span>
              </button>
            );})}
          </nav>

          <section key={college.id} className="space-y-6">
            <div className="rounded-3xl border border-[#D9E5DF] bg-white p-5 shadow-sm sm:p-7">
              <span className="text-xs font-black tracking-widest text-[#26877E]">{college.code} · {college.sectorAr}</span>
              <h2 className="mt-1 text-2xl font-black">{college.nameAr}</h2>
              <p className="mt-1 text-sm font-bold text-[#526F66]">{college.degreeTitleAr}</p>
              <p className="mt-3 text-sm leading-8 text-[#355C55]">{college.overviewAr}</p>
              {college.careerPaths.length > 0 && (
                <div className="mt-4">
                  <div className="text-xs font-black text-[#26877E]">المسارات المهنية</div>
                  <ul className="mt-1 list-disc space-y-1 pr-5 text-sm leading-7 text-[#355C55]">
                    {college.careerPaths.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {college.courses.map((course) => (
                <article key={course.code} className="rounded-2xl border border-[#DCE8E2] bg-white p-5 shadow-sm">
                  <span className="text-xs font-black text-[#26877E]">{course.code} · {course.yearLabel} · {course.creditHours} ساعات</span>
                  <h3 className="mt-1 font-extrabold leading-7">{course.titleAr}</h3>
                  <p className="text-xs text-[#617A72]">{course.titleEn}</p>
                  <p className="mt-2 text-sm leading-7 text-[#355C55]">{course.syllabusOverview}</p>
                  <details className="mt-3 border-t border-[#E8EFEB] pt-2">
                    <summary className="cursor-pointer text-sm font-bold text-[#16736D]">نواتج التعلم والمحاضرات ({course.lectureTitles.length})</summary>
                    <ul className="mt-2 list-disc space-y-1 pr-5 text-sm leading-7 text-[#355C55]">
                      {course.learningOutcomes.map((o) => <li key={o}>{o}</li>)}
                    </ul>
                    <ol className="mt-3 list-decimal space-y-1 pr-5 text-sm leading-7 text-[#355C55]">
                      {course.lectureTitles.map((t) => <li key={t}>{t}</li>)}
                    </ol>
                  </details>
                </article>
              ))}
            </div>

            <GradeDownloads title={`ملفات ${college.nameAr.split("(")[0].trim()}`} items={downloads} />
            <GradeExam
              key={college.id}
              title={`بنك أسئلة محلولة — ${college.nameEn}`}
              instructions="اختر الإجابة لترى الحل النموذجي فورًا."
              questions={college.exams}
            />
          </section>

          <p className="mt-7 rounded-2xl border border-[#DCE8E2] bg-[#EEF5F1] p-4 text-xs leading-7 text-[#526F66]">
            مواد مِحور مساندة للتعلّم وليست كتبًا جامعية رسمية ولا بديلًا عن مقررات الجامعة. في الكليات الطبية (الطب والأسنان والصيدلة) المحتوى تعليمي فقط ولا يُستخدم في قرارات علاجية أو دوائية. الاختبارات تدريبية ولا تُحفظ نتائجها.
          </p>
        </div>
      </main>
    </SiteShell>
  );
}
