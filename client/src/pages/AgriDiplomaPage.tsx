import React, { useMemo } from "react";
import { Link } from "wouter";
import { ArrowRight, Download, FileSpreadsheet, FileText, Lock, Presentation, Sprout } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "@/pages/Home";
import { trpc } from "@/lib/trpc";

const DIPLOMA_COURSE_IDS = [37, 38, 39, 40, 41, 42] as const;

type DiplomaFile = { key: string; label: string; note?: string; kind: "pdf" | "xlsx" | "pptx"; courseIds: readonly number[] };

// Must mirror server/_core/academyFiles.ts. The server is the only enforcement point;
// this list only decides which buttons to show as unlocked.
const COURSE_FILES: DiplomaFile[] = [
  { key: "agri-mih37", label: "MIH-37 الإنتاج النباتي والمحاصيل التصديرية", kind: "pdf", courseIds: [37] },
  { key: "agri-mih38", label: "MIH-38 التربة والتسميد والحقن", kind: "pdf", courseIds: [38] },
  { key: "agri-mih39", label: "MIH-39 المكافحة المتكاملة وحدود المتبقيات", kind: "pdf", courseIds: [39] },
  { key: "agri-mih40", label: "MIH-40 هندسة الري وحسابات الطلمبات", kind: "pdf", courseIds: [40] },
  { key: "agri-mih41", label: "MIH-41 هندسة الصوب والمناخ", kind: "pdf", courseIds: [41] },
  { key: "agri-mih42", label: "MIH-42 الزراعة بدون تربة والرأسية", kind: "pdf", courseIds: [42] },
];
const BUNDLE_FILES: DiplomaFile[] = [
  { key: "agri-masterbook", label: "المجلد الشامل للدبلومة (72 درسًا)", kind: "pdf", courseIds: DIPLOMA_COURSE_IDS },
  { key: "agri-workbook", label: "كراسة الحالات المحلولة والامتحانات ومفتاح الإجابة", kind: "pdf", courseIds: DIPLOMA_COURSE_IDS },
  { key: "agri-calculators", label: "حاسبات الهندسة الزراعية (Excel)", kind: "xlsx", courseIds: DIPLOMA_COURSE_IDS },
  { key: "agri-slides", label: "سلايدات المدرّب والعرض الميداني", kind: "pptx", courseIds: DIPLOMA_COURSE_IDS },
];
const icons = { pdf: FileText, xlsx: FileSpreadsheet, pptx: Presentation } as const;

function FileRow({ file, unlocked }: { file: DiplomaFile; unlocked: boolean }) {
  const Icon = icons[file.kind];
  const body = (
    <>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#E5F3EF] text-[#16736D]"><Icon size={20} /></span>
      <span className="min-w-0 flex-1 text-sm font-extrabold leading-6">{file.label}</span>
      {unlocked ? <span className="flex items-center gap-1 text-xs font-black text-[#16736D]"><Download size={15} /> تحميل</span> : <span className="flex items-center gap-1 text-xs font-black text-[#8A6A2F]"><Lock size={15} /> مقفول</span>}
    </>
  );
  const cls = "flex items-center gap-3 rounded-2xl border p-3 ";
  return unlocked
    ? <a href={`/api/academy/files/${file.key}`} className={cls + "border-[#DCE8E2] bg-[#F5F8F6] hover:border-[#66B6AD]"}>{body}</a>
    : <div className={cls + "border-[#EADFC8] bg-[#FBF7EE] opacity-90"} aria-disabled="true">{body}</div>;
}

export default function AgriDiplomaPage(props: SharedPageProps) {
  const catalog = trpc.academy.catalog.useQuery();
  const enrollments = trpc.academy.myEnrollments.useQuery(undefined, { enabled: !!props.user });
  const owned = useMemo(() => new Set((enrollments.data ?? []).map((row) => row.courseId)), [enrollments.data]);
  const isAdmin = props.user?.role === "admin";
  const has = (ids: readonly number[]) => isAdmin || ids.every((id) => owned.has(id));
  const courses = (catalog.data ?? []).filter((c) => (DIPLOMA_COURSE_IDS as readonly number[]).includes(c.id));

  return (
    <SiteShell {...props}>
      <main dir="rtl" className="min-h-screen bg-[#F5F8F6] px-4 py-8 text-[#173D3B] sm:px-6">
        <div className="mx-auto max-w-5xl">
          <Link href="/academy" className="inline-flex items-center gap-2 text-sm font-bold text-[#247D78]"><ArrowRight size={17} /> العودة للأكاديمية</Link>
          <header className="my-7 rounded-3xl bg-gradient-to-l from-[#14532D] to-[#2F8F5B] p-7 text-white sm:p-10">
            <div className="flex items-center gap-2 text-sm font-bold text-[#D6F5E0]"><Sprout size={18} /> أكاديمية مِحور · المسار 7</div>
            <h1 className="mt-3 text-3xl font-black sm:text-4xl">دبلومة الهندسة الزراعية التطبيقية</h1>
            <p className="mt-3 max-w-3xl text-sm leading-8 text-white/90">ست كورسات (MIH-37 إلى MIH-42): إنتاج نباتي، تربة وتسميد، مكافحة متكاملة، ري، صوب، وزراعة بدون تربة. كل كورس يُشترى ويُفتح بشكل مستقل، وملفات الدبلومة الشاملة تُفتح لمن اشترك في الكورسات الستة.</p>
          </header>

          <section className="rounded-3xl border border-[#D9E5DF] bg-white p-5 shadow-sm sm:p-7">
            <h2 className="text-xl font-black">الكورسات والأسعار</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {courses.map((c) => (
                <article key={c.id} className="rounded-2xl border border-[#DCE8E2] p-4">
                  <span className="text-xs font-black text-[#26877E]">{c.code} · {c.hours} ساعة</span>
                  <h3 className="mt-1 text-sm font-extrabold leading-7">{c.titleAr}</h3>
                  <p className="mt-1 text-xs leading-6 text-[#617A72]">{c.definition}</p>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    {owned.has(c.id) || isAdmin
                      ? <span className="rounded-lg bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-800">مفتوح لك</span>
                      : c.price
                        ? <span className="flex items-baseline gap-2"><b className="text-lg tabular-nums">{c.price.launchPriceEgp.toLocaleString("en-US")} جنيه</b><s className="text-xs text-[#617A72] tabular-nums">{c.price.regularPriceEgp.toLocaleString("en-US")}</s></span>
                        : <span className="text-xs font-bold text-[#8A6A2F]">السعر قيد الاعتماد</span>}
                    <Link href="/academy" className="text-xs font-black text-[#16736D] underline">تفاصيل الكورس</Link>
                  </div>
                </article>
              ))}
            </div>
            {catalog.isError && <p className="mt-3 text-sm text-rose-700">تعذر تحميل الكورسات الآن.</p>}
          </section>

          <section className="mt-6 rounded-3xl border border-[#D9E5DF] bg-white p-5 shadow-sm sm:p-7">
            <h2 className="text-xl font-black">ملفات الدبلومة</h2>
            <p className="mt-1 text-sm leading-7 text-[#526F66]">
              {props.user ? "الملفات المفتوحة لك ظاهرة بزر التحميل، والباقي مقفول حتى تفعيل الاشتراك." : <>الملفات للمشتركين فقط. <button type="button" onClick={props.onLogin} className="font-black text-[#16736D] underline">سجّل الدخول</button> إن كان لديك اشتراك.</>}
            </p>
            <h3 className="mt-4 text-sm font-black text-[#26877E]">كتب الكورسات (كل كتاب مع اشتراك كورسه)</h3>
            <div className="mt-2 grid gap-2 md:grid-cols-2">{COURSE_FILES.map((f) => <FileRow key={f.key} file={f} unlocked={!!props.user && has(f.courseIds)} />)}</div>
            <h3 className="mt-5 text-sm font-black text-[#26877E]">الحزمة الشاملة (مع اشتراك الكورسات الستة)</h3>
            <div className="mt-2 grid gap-2 md:grid-cols-2">{BUNDLE_FILES.map((f) => <FileRow key={f.key} file={f} unlocked={!!props.user && has(f.courseIds)} />)}</div>
          </section>

          <p className="mt-7 rounded-2xl border border-[#DCE8E2] bg-[#EEF5F1] p-4 text-xs leading-7 text-[#526F66]">محتوى تدريبي من مِحور. الحسابات والجرعات والتصاميم تُراجع ميدانيًا ولا تغني عن المرشد الزراعي أو المهندس المسؤول. فتح الملفات يتم من السيرفر بعد التحقق من اشتراكك.</p>
        </div>
      </main>
    </SiteShell>
  );
}
