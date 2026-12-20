import { useState, type FormEvent } from 'react';
import { CheckCircle2, Lightbulb, Sparkles } from 'lucide-react';

type LessonStarterChallengeProps = {
  lessonId: string;
  question: string;
  hint: string;
};

export default function LessonStarterChallenge({
  lessonId,
  question,
  hint,
}: LessonStarterChallengeProps) {
  const [response, setResponse] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!response.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      aria-labelledby={`starter-title-${lessonId}`}
      className="relative overflow-hidden rounded-2xl border-2 border-[#D6A84F] bg-gradient-to-br from-[#FFF8E8] via-[#FFFDF7] to-[#F3E8CF] p-5 shadow-sm dark:border-[#80652F] dark:from-[#2B2416] dark:via-[#1C2020] dark:to-[#252315] sm:p-6"
    >
      <div className="absolute -left-8 -top-8 h-28 w-28 rounded-full bg-[#E9C979]/20 blur-2xl" />
      <div className="relative space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D6A84F]/60 bg-white/70 px-3 py-1.5 text-xs font-black text-[#805B17] dark:bg-black/20 dark:text-[#F5D98E]">
            <Sparkles size={15} />
            تحدّي البداية · قبل الشرح
          </div>
          <span className="text-[11px] font-bold text-[#8B7650] dark:text-[#D4C49A]">فكّر · توقّع · ثم اكتشف</span>
        </div>

        <div className="space-y-2">
          <h4 id={`starter-title-${lessonId}`} className="text-lg font-black text-[#173D43] dark:text-[#F7EED9]">
            لو كنت مكان بطل الموقف، هتفكر إزاي؟
          </h4>
          <p className="text-sm font-bold leading-8 text-[#294A4D] dark:text-[#E6DCC5]">{question}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <label htmlFor={`starter-answer-${lessonId}`} className="block text-xs font-extrabold text-[#72551D] dark:text-[#E9CE8A]">
            اكتب توقّعك في سطر أو سطرين
          </label>
          <textarea
            id={`starter-answer-${lessonId}`}
            value={response}
            onChange={(event) => {
              setResponse(event.target.value);
              setSubmitted(false);
            }}
            rows={2}
            placeholder="أنا أتوقع أن..."
            className="w-full resize-y rounded-xl border border-[#D8C28F] bg-white/90 px-4 py-3 text-sm leading-7 text-[#173D43] outline-none transition focus:border-[#B8872D] focus:ring-2 focus:ring-[#D6A84F]/30 dark:border-[#66542E] dark:bg-[#101A1C] dark:text-[#F7EED9]"
          />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="submit"
              disabled={!response.trim()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#805B17] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#684710] disabled:cursor-not-allowed disabled:opacity-45 dark:bg-[#B88A37] dark:text-[#17130B]"
            >
              <CheckCircle2 size={15} />
              ثبّت توقّعك
            </button>
            <button
              type="button"
              onClick={() => setShowHint((value) => !value)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D6A84F] bg-white/70 px-4 py-2.5 text-xs font-extrabold text-[#72551D] hover:bg-white dark:bg-black/20 dark:text-[#F5D98E]"
            >
              <Lightbulb size={15} />
              {showHint ? 'إخفاء التلميح' : 'هات تلميح'}
            </button>
          </div>
        </form>

        {submitted && (
          <p aria-live="polite" className="rounded-xl border border-[#A8CDBB] bg-[#F0FAF3] px-4 py-3 text-xs font-bold leading-6 text-[#245C45] dark:border-[#315E48] dark:bg-[#10291D] dark:text-[#BCE7C9]">
            ممتاز! احتفظ بتوقّعك، وبعد الشرح ارجع له وشوف إيه اللي اتغيّر في فهمك.
          </p>
        )}
        {showHint && (
          <p className="rounded-xl border border-[#D6A84F]/60 bg-white/75 px-4 py-3 text-xs font-bold leading-7 text-[#72551D] dark:bg-black/20 dark:text-[#F5D98E]">
            تلميح يساعدك تبدأ: {hint}
          </p>
        )}
        <p className="text-[10px] font-semibold text-[#8B7650] dark:text-[#C6B98F]">
          إجابتك للتفكير الشخصي على هذا الجهاز؛ لا تُرسل ولا تؤثر على تقييمك.
        </p>
      </div>
    </section>
  );
}
