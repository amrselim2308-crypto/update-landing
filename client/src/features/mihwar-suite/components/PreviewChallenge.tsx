import React, { useMemo, useState } from 'react';
import type { CourseLesson } from '../data/academy/types';

interface PreviewChallengeProps {
  lesson: CourseLesson;
  courseTitle: string;
}

function stableIndex(value: string, length: number): number {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }
  return length > 0 ? hash % length : 0;
}

export const PreviewChallenge: React.FC<PreviewChallengeProps> = ({ lesson, courseTitle }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);
  const [reflection, setReflection] = useState('');
  const [showExample, setShowExample] = useState(false);

  const questions = useMemo(() => {
    const terms = lesson.keyTerms ?? [];
    if (terms.length < 2) return [];

    return terms.slice(0, 3).map((target, questionIndex) => {
      const correctPosition = stableIndex(`${lesson.id}-${target.term}`, terms.length);
      const distractors = terms
        .map((term, index) => ({ ...term, isCorrect: index === questionIndex }))
        .filter(option => !option.isCorrect);
      const correct = { ...target, isCorrect: true };
      const options = [...distractors];
      options.splice(correctPosition, 0, correct);
      return { target, options, correctPosition };
    });
  }, [lesson.id, lesson.keyTerms]);

  const currentQuestion = questions[step];
  const selectedOption = answers[step];
  const score = questions.reduce((total, question, index) => (
    total + (question.options[answers[index] ?? -1]?.isCorrect ? 1 : 0)
  ), 0);

  const reset = () => {
    setStep(0);
    setAnswers({});
    setFinished(false);
  };

  return (
    <section className="rounded-xl border border-[#B9DCDD] dark:border-[#28616A] bg-[#F1FAF9] dark:bg-[#102A30] p-4 sm:p-5 space-y-4" aria-label="التجربة المجانية التفاعلية">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-xs font-extrabold text-[#0B6E7A] dark:text-[#72D9DE]">تجربة مجانية تفاعلية</div>
          <h5 className="text-base font-bold text-[#084F5A] dark:text-white mt-1">اختبر فهمك قبل استكمال الكورس</h5>
        </div>
        <span className="rounded-full bg-white dark:bg-[#0B1B21] border border-[#C6DEE0] dark:border-[#28616A] px-3 py-1 text-xs font-bold text-[#0B6E7A] dark:text-[#72D9DE]">تطبيق عملي</span>
      </div>

      {questions.length > 0 ? (
        finished ? (
          <div className="rounded-lg border border-[#C6DEE0] dark:border-[#28616A] bg-white dark:bg-[#0B1B21] p-4 space-y-3" role="status">
            <div className="text-sm font-bold text-[#084F5A] dark:text-white">انتهت التجربة المجانية</div>
            <div className="text-2xl font-black text-[#0B6E7A] dark:text-[#72D9DE] tabular-nums">{score} / {questions.length}</div>
            <p className="text-sm leading-6 text-[#3F636B] dark:text-[#B4D3D8]">
              {score === questions.length
                ? 'ممتاز! ربطت المصطلحات بتعريفاتها بشكل صحيح.'
                : 'أحسنت المحاولة. راجع تعريفات المصطلحات وجرب مرة أخرى.'}
            </p>
            <button type="button" onClick={reset} className="rounded-lg bg-[#0B6E7A] px-4 py-2.5 text-sm font-bold text-white">
              إعادة التجربة
            </button>
          </div>
        ) : currentQuestion ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3 text-xs font-bold text-[#496970] dark:text-[#9FC2C7]">
              <span>السؤال {step + 1} من {questions.length}</span>
              <span>{Math.round(((step + 1) / questions.length) * 100)}٪</span>
            </div>
            <div className="h-2 rounded-full bg-[#DCEBEB] dark:bg-[#1B3A44] overflow-hidden">
              <div className="h-full rounded-full bg-[#0B6E7A] transition-all" style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
            </div>
            <p className="text-sm leading-7 text-[#23424A] dark:text-[#D5ECEE]">
              أي تعريف من التالي يعبّر عن المصطلح: <strong>{currentQuestion.target.term}</strong>؟
            </p>
            <div className="grid gap-2">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedOption === index;
                const resultStyle = selectedOption === undefined
                  ? 'border-[#C6DEE0] dark:border-[#28616A] hover:border-[#0B6E7A] dark:hover:border-[#72D9DE]'
                  : option.isCorrect
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30'
                    : isSelected
                      ? 'border-red-400 bg-red-50 dark:bg-red-950/20'
                      : 'border-[#D5E6E7] dark:border-[#1B3A44] opacity-70';
                return (
                  <button
                    key={option.term}
                    type="button"
                    disabled={selectedOption !== undefined}
                    onClick={() => setAnswers(previous => ({ ...previous, [step]: index }))}
                    className={`w-full rounded-lg border p-3 text-right text-sm leading-6 text-[#23424A] dark:text-[#D5ECEE] transition-colors disabled:cursor-default ${resultStyle}`}
                  >
                    <span className="font-bold ml-2">{(['أ', 'ب', 'ج', 'د', 'هـ', 'و', 'ز', 'ح', 'ط', 'ي'][index] ?? `${index + 1}.`)}</span>
                    {option.explanation}
                  </button>
                );
              })}
            </div>
            {selectedOption !== undefined && (
              <div className={`rounded-lg p-3 text-sm leading-6 ${currentQuestion.options[selectedOption]?.isCorrect ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200' : 'bg-[#FAF6EC] text-[#78531E] dark:bg-[#1F1D14] dark:text-[#E8D8B9]'}`} role="status">
                {currentQuestion.options[selectedOption]?.isCorrect
                  ? 'إجابة صحيحة!'
                  : `الإجابة الصحيحة: ${currentQuestion.target.explanation}`}
                <button
                  type="button"
                  onClick={() => {
                    if (step + 1 === questions.length) setFinished(true);
                    else setStep(previous => previous + 1);
                  }}
                  className="mr-3 font-bold underline underline-offset-2"
                >
                  {step + 1 === questions.length ? 'عرض النتيجة' : 'السؤال التالي'}
                </button>
              </div>
            )}
          </div>
        ) : null
      ) : (
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-[#23424A] dark:text-[#D5ECEE]" htmlFor={`preview-reflection-${lesson.id}`}>
            اكتب تطبيقًا واحدًا للفكرة التي تعلمتها في موقف عملي من واقعك.
          </label>
          <textarea
            id={`preview-reflection-${lesson.id}`}
            value={reflection}
            onChange={event => { setReflection(event.target.value); setShowExample(false); }}
            rows={3}
            maxLength={800}
            placeholder="اكتب إجابتك هنا..."
            className="w-full rounded-lg border border-[#C6DEE0] dark:border-[#28616A] bg-white dark:bg-[#0B1B21] p-3 text-sm text-[#23424A] dark:text-[#D5ECEE] outline-none focus:ring-2 focus:ring-[#2CB1B8]"
          />
          <button type="button" disabled={!reflection.trim()} onClick={() => setShowExample(true)} className="rounded-lg bg-[#0B6E7A] px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50">
            اعرض المثال التطبيقي وقارن إجابتك
          </button>
          {showExample && (
            <div className="rounded-lg border border-[#C6DEE0] dark:border-[#28616A] bg-white dark:bg-[#0B1B21] p-3 text-sm leading-7 text-[#23424A] dark:text-[#D5ECEE]" role="status">
              <strong>مثال تطبيقي للمقارنة:</strong>
              <p className="mt-1">{lesson.practicalExample || lesson.explanation}</p>
            </div>
          )}
        </div>
      )}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-xs leading-5 text-[#496970] dark:text-[#9FC2C7]">
          هذه معاينة من كورس {courseTitle}. بقية الدروس والتمارين المتقدمة متاحة بعد الاشتراك.
        </p>
        <a href="#academy-course-purchase" className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#0B6E7A] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#084F5A] transition-colors">
          افتح الكورس بالكامل
        </a>
      </div>
    </section>
  );
};
