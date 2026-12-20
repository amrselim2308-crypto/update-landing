import React, { useMemo } from "react";
import { Link, useLocation, useSearch } from "wouter";
import { ArrowRight, BookOpen, GraduationCap } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "@/pages/Home";
import prepData from "@/features/mihwar-suite/data/preparatory.json";
import {
  GradeDownloads,
  GradeExam,
  type GradeDownload,
  type GradeExamQuestion,
} from "@/features/mihwar-suite/components/GradeResources";

type PrepGrade = "prep1" | "prep2" | "prep3";

interface Lesson {
  id: string;
  unitNumber: number;
  unitTitleAr: string;
  lessonTitleAr: string;
  lessonTitleEn?: string;
  letsDiscover: string;
  thinkFirstQuestion: string;
  thinkFirstHint: string;
  understandCore: string;
  keyTerms: { term: string; meaningAr: string }[];
  exploreActivity: string;
  safetyNote?: string;
  connectIdeas: string;
  practiceQuiz: { question: string; options: string[]; correctIndex: number; explanation: string }[];
  thinkBeyondChallenge: string;
  lifeConnection: string;
}
interface Subject {
  id: string;
  titleAr: string;
  overviewAr: string;
  lessons: Lesson[];
}
interface PrepExam {
  titleAr: string;
  durationMinutes: number;
  passingScorePercent: number;
  instructionsAr: string;
  questions: GradeExamQuestion[];
}

const data = prepData as unknown as {
  gradesMeta: Record<PrepGrade, { titleAr: string; shortTitleAr: string; badgeAr: string; subtitleAr: string; masterbookHref: string }>;
  subjectsByGrade: Record<PrepGrade, Subject[]>;
  examsByGrade: Record<PrepGrade, PrepExam>;
};

const gradeIds: PrepGrade[] = ["prep1", "prep2", "prep3"];

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div>
    <div className="text-xs font-black text-[#26877E]">{label}</div>
    <p className="mt-1 text-sm leading-7 text-[#355C55]">{children}</p>
  </div>
);

const LessonView: React.FC<{ lesson: Lesson }> = ({ lesson }) => (
  <div className="mt-3 space-y-3 rounded-2xl border border-[#E3ECE7] bg-[#F9FBFA] p-4">
    <Field label="هيا نكتشف">{lesson.letsDiscover}</Field>
    <Field label="فكّر أولًا">
      {lesson.thinkFirstQuestion} <span className="text-[#617A72]">(تلميح: {lesson.thinkFirstHint})</span>
    </Field>
    <Field label="نفهم الفكرة">{lesson.understandCore}</Field>
    {lesson.keyTerms.length > 0 && (
      <div>
        <div className="text-xs font-black text-[#26877E]">مصطلحات أساسية</div>
        <ul className="mt-1 space-y-1 text-sm leading-7 text-[#355C55]">
          {lesson.keyTerms.map((k) => (
            <li key={k.term}>
              <b>{k.term}:</b> {k.meaningAr}
            </li>
          ))}
        </ul>
      </div>
    )}
    <Field label="نستكشف ونجرّب">{lesson.exploreActivity}</Field>
    {lesson.safetyNote && <Field label="تنبيه أمان">{lesson.safetyNote}</Field>}
    <Field label="نربط الأفكار">{lesson.connectIdeas}</Field>
    {lesson.practiceQuiz.length > 0 && (
      <details className="rounded-xl border border-[#DCE8E2] bg-white p-3">
        <summary className="cursor-pointer text-sm font-bold text-[#16736D]">تدريب على الدرس ({lesson.practiceQuiz.length})</summary>
        <div className="mt-3">
          <GradeExam
            title="أسئلة الدرس"
            questions={lesson.practiceQuiz.map((q, i) => ({ ...q, id: `${lesson.id}-q${i}`, subjectAr: lesson.lessonTitleAr }))}
          />
        </div>
      </details>
    )}
    <Field label="فكّر فيما وراء الدرس">{lesson.thinkBeyondChallenge}</Field>
    <Field label="المعرفة في الحياة">{lesson.lifeConnection}</Field>
  </div>
);

export default function PreparatoryCurriculumPage(props: SharedPageProps) {
  const search = useSearch();
  const [, navigate] = useLocation();
  const requestedGrade = new URLSearchParams(search).get("grade") as PrepGrade | null;
  const gradeId: PrepGrade = requestedGrade && gradeIds.includes(requestedGrade) ? requestedGrade : "prep1";
  const meta = data.gradesMeta[gradeId];
  const subjects = data.subjectsByGrade[gradeId];
  const exam = data.examsByGrade[gradeId];
  const totalLessons = useMemo(() => subjects.reduce((n, s) => n + s.lessons.length, 0), [subjects]);
  const downloads = useMemo<GradeDownload[]>(
    () => [{ label: `الكتاب الرئيسي — ${meta.shortTitleAr}`, note: "مواد ودروس الصف المحدد", href: meta.masterbookHref, kind: "pdf" }],
    [meta],
  );

  return (
    <SiteShell {...props}>
      <main dir="rtl" className="min-h-screen bg-[#F5F8F6] px-4 py-8 text-[#173D3B] sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Link href="/curricula?country=egypt&stage=prep" className="inline-flex items-center gap-2 text-sm font-bold text-[#247D78]">
            <ArrowRight size={17} /> العودة لاختيار الصف
          </Link>
          <header className="my-7 rounded-3xl bg-gradient-to-l from-[#0B5960] to-[#218D87] p-7 text-white sm:p-10">
            <div className="flex items-center gap-2 text-sm font-bold text-[#C8F2E9]">
              <GraduationCap size={18} /> مِحور · التعليم الإعدادي
            </div>
            <h1 className="mt-3 text-3xl font-black sm:text-4xl">{meta.titleAr}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-8 text-white/85">
              ثلاث سنوات دراسية، ومواد مترابطة، ودروس تنطلق من السؤال والفهم والتطبيق، مع كتب وسلايدات وامتحانات تدريبية.
            </p>
          </header>

          <div className="mb-6 flex flex-wrap gap-2">
            {gradeIds.map((id) => (
              <button
                key={id}
                onClick={() => navigate(`/curricula/preparatory?grade=${id}`)}
                aria-pressed={gradeId === id}
                className={`rounded-xl px-5 py-3 text-sm font-extrabold transition ${gradeId === id ? "bg-[#0B6E7A] text-white" : "border border-[#D5E4DF] bg-white text-[#315B56] hover:border-[#66B6AD]"}`}
              >
                {data.gradesMeta[id].shortTitleAr}
              </button>
            ))}
          </div>

          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-xs font-black tracking-widest text-[#26877E]">
                {meta.badgeAr}
              </span>
              <h2 className="mt-1 text-2xl font-black">{meta.titleAr}</h2>
              <p className="mt-1 text-sm text-[#526F66]">{meta.subtitleAr}</p>
            </div>
            <div className="rounded-xl bg-[#E4F2ED] px-4 py-2 text-sm font-bold text-[#17675F]">
              {subjects.length} مواد · {totalLessons} درسًا
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {subjects.map((s) => (
              <article key={s.id} className="rounded-2xl border border-[#DCE8E2] bg-white p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#E5F3EF] text-[#16736D]">
                    <BookOpen size={20} />
                  </span>
                  <div>
                    <h3 className="font-extrabold leading-7">{s.titleAr}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#617A72]">{s.overviewAr}</p>
                  </div>
                </div>
                <div className="mt-4 space-y-2 border-t border-[#E8EFEB] pt-3">
                  {s.lessons.map((lesson, i) => (
                    <details key={lesson.id} className="rounded-xl border border-[#E8EFEB] px-3 py-2">
                      <summary className="cursor-pointer text-sm font-bold leading-7 text-[#16736D]">
                        {i + 1}. {lesson.lessonTitleAr}
                      </summary>
                      <LessonView lesson={lesson} />
                    </details>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 space-y-6">
            <GradeDownloads title="الكتب والملفات المساندة" items={downloads} />
            <GradeExam
              key={gradeId}
              title={exam.titleAr}
              instructions={`${exam.instructionsAr} المدة الاسترشادية ${exam.durationMinutes} دقيقة.`}
              questions={exam.questions}
              passingPercent={exam.passingScorePercent}
            />
          </div>

          <p className="mt-7 rounded-2xl border border-[#DCE8E2] bg-[#EEF5F1] p-4 text-xs leading-7 text-[#526F66]">
            مواد مِحور مساندة للتعلّم وليست كتبًا مدرسية رسمية، ولا تغني عن الكتاب المدرسي ولا عن توجيهات المدرسة. الاختبارات تدريبية استرشادية ولا تُحفظ نتائجها.
          </p>
        </div>
      </main>
    </SiteShell>
  );
}
