import React, { useMemo, useState } from 'react';
import { CheckCircle2, Download, FileSpreadsheet, FileText, Presentation, RotateCcw, XCircle } from 'lucide-react';

export interface GradeDownload {
  label: string;
  note?: string;
  href: string;
  kind: 'pdf' | 'pptx' | 'xlsx';
}

export interface GradeExamQuestion {
  id: string;
  /** Arabic subject label (the Grade 3/4 files use subjectAr, the preparatory file subjectTitleAr). */
  subjectAr?: string;
  subjectTitleAr?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const kindMeta = {
  pdf: { Icon: FileText, label: 'PDF' },
  pptx: { Icon: Presentation, label: 'PPTX' },
  xlsx: { Icon: FileSpreadsheet, label: 'XLSX' },
} as const;

export const GradeDownloads: React.FC<{ title: string; items: GradeDownload[] }> = ({ title, items }) => (
  <section dir="rtl" className="rounded-3xl border border-[#D9E5DF] bg-white p-5 text-[#173D3B] shadow-sm sm:p-7">
    <h3 className="text-xl font-black">{title}</h3>
    <p className="mt-1 text-sm leading-7 text-[#526F66]">ملفات مساندة من إعداد مِحور. حمّلها واقرأها أو اعرضها في الفصل.</p>
    <div className="mt-4 grid gap-3 sm:grid-cols-2">
      {items.map((item) => {
        const { Icon, label } = kindMeta[item.kind];
        return (
          <a
            key={item.href}
            href={item.href}
            download
            className="flex items-center gap-3 rounded-2xl border border-[#DCE8E2] bg-[#F5F8F6] p-4 transition hover:border-[#66B6AD] hover:bg-white"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#E5F3EF] text-[#16736D]">
              <Icon size={22} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-extrabold leading-6">{item.label}</span>
              {item.note && <span className="block text-xs leading-5 text-[#617A72]">{item.note}</span>}
            </span>
            <span className="flex shrink-0 items-center gap-1 text-xs font-black text-[#16736D]">
              <Download size={15} /> {label}
            </span>
          </a>
        );
      })}
    </div>
  </section>
);

interface ExamProps {
  title: string;
  instructions?: string;
  questions: GradeExamQuestion[];
  passingPercent?: number;
}

export const GradeExam: React.FC<ExamProps> = ({ title, instructions, questions, passingPercent }) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const answered = Object.keys(answers).length;
  const score = useMemo(
    () => questions.reduce((n, q) => (answers[q.id] === q.correctIndex ? n + 1 : n), 0),
    [answers, questions],
  );
  const done = answered === questions.length;
  const percent = Math.round((score / questions.length) * 100);

  return (
    <section dir="rtl" className="rounded-3xl border border-[#D9E5DF] bg-white p-5 text-[#173D3B] shadow-sm sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-black">{title}</h3>
          {instructions && <p className="mt-1 max-w-3xl text-sm leading-7 text-[#526F66]">{instructions}</p>}
        </div>
        <button
          type="button"
          onClick={() => setAnswers({})}
          className="inline-flex items-center gap-2 rounded-xl border border-[#D5E4DF] px-4 py-2 text-xs font-extrabold text-[#315B56] hover:border-[#66B6AD]"
        >
          <RotateCcw size={14} /> إعادة الاختبار
        </button>
      </div>

      <ol className="mt-5 space-y-5">
        {questions.map((q, qi) => {
          const chosen = answers[q.id];
          const has = chosen !== undefined;
          return (
            <li key={q.id} className="rounded-2xl border border-[#E3ECE7] bg-[#F9FBFA] p-4">
              <div className="text-xs font-black text-[#26877E]">
                {qi + 1} · {q.subjectAr ?? q.subjectTitleAr}
              </div>
              <p className="mt-1 text-sm font-bold leading-7">{q.question}</p>
              <div className="mt-3 grid gap-2">
                {q.options.map((opt, oi) => {
                  const correct = oi === q.correctIndex;
                  const picked = chosen === oi;
                  const style = !has
                    ? 'border-[#D5E4DF] bg-white hover:border-[#66B6AD]'
                    : correct
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                      : picked
                        ? 'border-rose-600 bg-rose-50 text-rose-900'
                        : 'border-[#E3ECE7] bg-white opacity-70';
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={has}
                      onClick={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-start text-sm leading-6 transition ${style}`}
                    >
                      <span>{opt}</span>
                      {has && correct && <CheckCircle2 size={18} className="shrink-0" />}
                      {has && picked && !correct && <XCircle size={18} className="shrink-0" />}
                    </button>
                  );
                })}
              </div>
              {has && <p className="mt-3 rounded-xl bg-[#EEF5F1] p-3 text-xs leading-7 text-[#355C55]">{q.explanation}</p>}
            </li>
          );
        })}
      </ol>

      <div className="mt-5 rounded-2xl bg-[#E4F2ED] p-4 text-sm font-bold text-[#17675F]" aria-live="polite">
        {done ? (
          <>
            النتيجة: {score} من {questions.length} ({percent}%)
            {passingPercent !== undefined && (percent >= passingPercent ? ' — اجتزت حد النجاح الاسترشادي.' : ` — حد النجاح الاسترشادي ${passingPercent}%، راجع الشروحات وأعد المحاولة.`)}
          </>
        ) : (
          `أجبت عن ${answered} من ${questions.length}`
        )}
      </div>
      <p className="mt-3 text-xs leading-6 text-[#617A72]">اختبار تدريبي استرشادي من مِحور وليس امتحانًا رسميًا. لا تُحفظ النتيجة.</p>
    </section>
  );
};
