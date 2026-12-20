import React, { useEffect, useMemo, useState } from 'react';
import {
  Atom,
  Award,
  BookOpen,
  Bot,
  CheckCircle2,
  Compass,
  Download,
  FileSpreadsheet,
  FileText,
  FlaskConical,
  Loader2,
  Microscope,
  Moon,
  Presentation,
  RotateCcw,
  Send,
  ShieldCheck,
  ShoppingCart,
  Sun,
  XCircle,
} from 'lucide-react';
import { useMihwarPlatform } from '../context/MihwarPlatformContext';
import {
  ALL_SCIENCE_QUESTIONS,
  SCIENCE_CONCEPTS,
  SCIENCE_COVERAGE_MATRIX,
  SCIENCE_EXPERIMENTS_CATALOG,
  SCIENCE_G5_DOWNLOADS,
  SCIENCE_G5_IMAGES,
  SCIENCE_MOCK_EXAMS,
  type SciencePracticeQuestion,
  type ScienceTermId,
} from '../data/scienceGrade5Data';
import { MihwarBrandIcon } from './MihwarBrandIcon';
import { MihwarPlatformFooter } from './MihwarPlatformFooter';
import { PlatformLauncherBar, type PlatformMode } from './PlatformLauncherBar';
import { SubscriptionAccessBar } from './SubscriptionAccessBar';
import { ScienceVisualDiagram } from './ThreeSubjectsVisuals';

interface ScienceGrade5LabHubProps {
  onSwitchMode: (mode: PlatformMode) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onJumpToThanawiyaCountry?: (country: 'egypt' | 'ksa' | 'uae') => void;
  onJumpToMarketDivision?: (division: 'agritech' | 'students' | 'bundles') => void;
}

type ScienceHubTab = 'overview' | 'concepts' | 'simulators' | 'experiments' | 'tutor' | 'exams';
type ScienceTutorMode = 'inquiry' | 'experiment' | 'compare' | 'egypt_link' | 'mistake';
type ScienceSimTool = 'plant' | 'food_web' | 'matter' | 'gravity';

interface ScienceProgressState {
  completedConcepts: string[];
  quizAnswers: Record<string, number>;
}

const PROGRESS_KEY = 'mihwar_g5_science_progress';
const LETTERS_AR = ['أ', 'ب', 'ج', 'د'];

function loadScienceProgress(): ScienceProgressState {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return { completedConcepts: [], quizAnswers: {} };
    const parsed = JSON.parse(raw) as Partial<ScienceProgressState>;
    return {
      completedConcepts: Array.isArray(parsed.completedConcepts) ? parsed.completedConcepts : [],
      quizAnswers: parsed.quizAnswers && typeof parsed.quizAnswers === 'object' ? parsed.quizAnswers : {},
    };
  } catch {
    return { completedConcepts: [], quizAnswers: {} };
  }
}

const ScienceQuizBlock: React.FC<{
  questions: SciencePracticeQuestion[];
  answers: Record<string, number>;
  onSelect: (qId: string, idx: number) => void;
}> = ({ questions, answers, onSelect }) => (
  <div className="space-y-4">
    {questions.map((q, qIdx) => {
      const chosen = answers[q.id];
      const answered = chosen !== undefined;
      const correct = answered && chosen === q.correctIndex;
      return (
        <div
          key={q.id}
          className="p-4 sm:p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40] space-y-3"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                {q.levelLabel} · {q.questionType === 'experiment_analysis' ? 'تحليل تجربة' : q.questionType === 'cause_effect' ? 'سبب ونتيجة' : 'تطبيق علمي'}
              </div>
              <div className="text-sm sm:text-base font-extrabold text-[#142A2F] dark:text-white leading-relaxed">
                <span className="ml-1.5 text-[#059669] dark:text-[#34D399] tabular-nums">{qIdx + 1}.</span>
                {q.question}
              </div>
            </div>
            {answered && (
              <span
                className={`inline-flex items-center gap-1 text-xs font-extrabold px-2.5 py-1 rounded-lg shrink-0 ${
                  correct
                    ? 'bg-[#ECFDF5] text-[#047857] dark:bg-[#0F352A] dark:text-[#6EE7B7]'
                    : 'bg-[#FEF2F2] text-[#B91C1C] dark:bg-[#3B1518] dark:text-[#FCA5A5]'
                }`}
              >
                {correct ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                <span>{correct ? 'اكتشاف صحيح!' : 'راجع التفسير'}</span>
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {q.options.map((opt, idx) => {
              const isSelected = chosen === idx;
              const isRight = q.correctIndex === idx;
              let cls =
                'bg-[#EFE5D3] dark:bg-[#112A23] border-[#CBBBA0] dark:border-[#1E4F40] text-[#142A2F] dark:text-[#E5F7F0] hover:border-[#059669]';
              if (answered) {
                if (isRight) {
                  cls = 'bg-[#ECFDF5] dark:bg-[#0F352A] border-[#10B981] text-[#065F46] dark:text-[#6EE7B7] font-bold';
                } else if (isSelected && !isRight) {
                  cls = 'bg-[#FEF2F2] dark:bg-[#3B1518] border-[#EF4444] text-[#991B1B] dark:text-[#FCA5A5]';
                } else {
                  cls = 'bg-[#EFE5D3]/60 dark:bg-[#112A23]/50 border-[#CBBBA0] dark:border-[#1E4F40] opacity-70';
                }
              }
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSelect(q.id, idx)}
                  className={`text-right p-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer flex items-center gap-2 ${cls}`}
                >
                  <span className="w-6 h-6 rounded-md bg-[#F3ECE0] dark:bg-[#071713] border border-current/20 inline-flex items-center justify-center text-xs font-extrabold shrink-0">
                    {LETTERS_AR[idx] ?? idx + 1}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#10261F] border border-[#CBBBA0] dark:border-[#1E4F40] space-y-1.5 text-xs sm:text-sm">
              <div className="text-[#064E3B] dark:text-[#A7F3D0]">
                <strong>التفسير العلمي:</strong> {q.scientificReason}
              </div>
              <div className="text-[#B45309] dark:text-[#FCD34D]">
                <strong>انتبه للفهم الخطأ:</strong> {q.misconceptionTrap}
              </div>
              <div className="text-[#047857] dark:text-[#6EE7B7]">
                <strong>الربط بواقع مصر:</strong> {q.egyptLink}
              </div>
            </div>
          )}
        </div>
      );
    })}
  </div>
);

export const ScienceGrade5LabHub: React.FC<ScienceGrade5LabHubProps> = ({
  onSwitchMode,
  isDark,
  onToggleTheme,
  onJumpToThanawiyaCountry,
  onJumpToMarketDivision,
}) => {
  const { totalCartCount, openCartDrawer } = useMihwarPlatform();
  const [activeTab, setActiveTab] = useState<ScienceHubTab>('overview');
  const [termFilter, setTermFilter] = useState<'all' | ScienceTermId>('all');
  const [activeConceptId, setActiveConceptId] = useState<string>(SCIENCE_CONCEPTS[0].id);
  const [predictAnswers, setPredictAnswers] = useState<Record<string, number>>({});
  const [thinkAnswersVisible, setThinkAnswersVisible] = useState<Record<string, boolean>>({});
  const [progress, setProgress] = useState<ScienceProgressState>(loadScienceProgress);
  const [selectedExamId, setSelectedExamId] = useState<string>(SCIENCE_MOCK_EXAMS[0].id);

  // Interactive Science Simulator state
  const [simTool, setSimTool] = useState<ScienceSimTool>('plant');
  const [sunlightLevel, setSunlightLevel] = useState<number>(85);
  const [waterLevel, setWaterLevel] = useState<number>(75);
  const [removeProducers, setRemoveProducers] = useState<boolean>(false);
  const [temperatureC, setTemperatureC] = useState<number>(25);
  const [gravityScale, setGravityScale] = useState<number>(1.0);

  // Live Gemini AI Science Tutor
  const [tutorMode, setTutorMode] = useState<ScienceTutorMode>('inquiry');
  const [tutorConceptId, setTutorConceptId] = useState<string>(SCIENCE_CONCEPTS[0].id);
  const [tutorInput, setTutorInput] = useState<string>('');
  const [tutorLoading, setTutorLoading] = useState<boolean>(false);
  const [tutorError, setTutorError] = useState<string | null>(null);
  const [tutorMessages, setTutorMessages] = useState<
    { id: string; role: 'user' | 'assistant'; text: string }[]
  >([
    {
      id: 'sci-tutor-welcome',
      role: 'assistant',
      text: 'أهلاً بك يا عالِم المستقبل في مختبر مِحور للعلوم! لن نسألك أن تحفظ تعريفات صماء — أخبرني بما تلاحظه أو اسألني أي لغز علمي في منهج الصف الخامس وسنستكشفه معاً بتجارب منزلية آمنة.',
    },
  ]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const filteredConcepts = useMemo(
    () =>
      termFilter === 'all'
        ? SCIENCE_CONCEPTS
        : SCIENCE_CONCEPTS.filter((c) => c.term === termFilter),
    [termFilter]
  );

  const activeConcept = useMemo(
    () => SCIENCE_CONCEPTS.find((c) => c.id === activeConceptId) ?? SCIENCE_CONCEPTS[0],
    [activeConceptId]
  );

  const activeExam = useMemo(
    () => SCIENCE_MOCK_EXAMS.find((e) => e.id === selectedExamId) ?? SCIENCE_MOCK_EXAMS[0],
    [selectedExamId]
  );

  const examQuestions = useMemo(
    () => ALL_SCIENCE_QUESTIONS.filter((q) => activeExam.questionIds.includes(q.id)),
    [activeExam]
  );

  const scoreSummary = useMemo(() => {
    let answered = 0;
    let correct = 0;
    const weakConcepts: string[] = [];
    for (const c of SCIENCE_CONCEPTS) {
      let cAns = 0;
      let cCor = 0;
      for (const q of c.questions) {
        if (progress.quizAnswers[q.id] !== undefined) {
          answered += 1;
          cAns += 1;
          if (progress.quizAnswers[q.id] === q.correctIndex) {
            correct += 1;
            cCor += 1;
          }
        }
      }
      if (cAns > 0 && cCor < cAns) {
        weakConcepts.push(`${c.code}: ${c.title}`);
      }
    }
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    return { answered, total: ALL_SCIENCE_QUESTIONS.length, correct, accuracy, weakConcepts };
  }, [progress.quizAnswers]);

  const handleSelectQuizAnswer = (qId: string, optIdx: number) => {
    setProgress((prev) => ({
      ...prev,
      quizAnswers: { ...prev.quizAnswers, [qId]: optIdx },
    }));
  };

  const toggleConceptCompleted = (conceptId: string) => {
    setProgress((prev) => {
      const exists = prev.completedConcepts.includes(conceptId);
      return {
        ...prev,
        completedConcepts: exists
          ? prev.completedConcepts.filter((id) => id !== conceptId)
          : [...prev.completedConcepts, conceptId],
      };
    });
  };

  const handleSendTutor = async (customText?: string) => {
    const trimmed = (customText ?? tutorInput).trim();
    if (!trimmed || tutorLoading) return;
    const chosenConcept = SCIENCE_CONCEPTS.find((c) => c.id === tutorConceptId) ?? activeConcept;

    const nextMessages = [
      ...tutorMessages,
      { id: `u-${Date.now()}`, role: 'user' as const, text: trimmed },
    ];
    setTutorMessages(nextMessages);
    if (!customText) setTutorInput('');
    setTutorError(null);
    setTutorLoading(true);

    try {
      const resp = await fetch('/api/science-tutor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          mode: tutorMode,
          conceptContext: `${chosenConcept.code} — ${chosenConcept.title} (${chosenConcept.englishTitle})`,
          history: nextMessages.slice(-8).map((m) => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            text: m.text,
          })),
        }),
      });
      const data = (await resp.json()) as { reply?: string; error?: string };
      if (!resp.ok || !data.reply) {
        throw new Error(data.error ?? 'تعذر الاتصال بمعلم العلوم الذكي.');
      }
      setTutorMessages((prev) => [
        ...prev,
        { id: `m-${Date.now()}`, role: 'assistant', text: data.reply as string },
      ]);
    } catch (err) {
      setTutorError(err instanceof Error ? err.message : 'حدث خطأ غير متوقع.');
    } finally {
      setTutorLoading(false);
    }
  };

  return (
    <div dir="rtl" className="min-h-screen flex flex-col bg-[#E8DEC8] dark:bg-[#071511] text-[#142A2F] dark:text-[#E6F6F0] transition-colors">
      {/* Top Science Header */}
      <header className="sticky top-0 z-30 border-b border-[#CBBBA0] dark:border-[#1B4A3B] bg-[#EFE5D3]/95 dark:bg-[#091D17]/95 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <MihwarBrandIcon className="w-9 h-9 shrink-0" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-extrabold text-[#064E3B] dark:text-white truncate">
                  MIHWAR SCIENCE LAB · علوم الصف الخامس
                </h1>
              </div>
              <p className="text-xs text-[#047857] dark:text-[#6EE7B7] truncate">
                العلوم – اكتشف كيف يعمل العالم · المنهج المصري 2026–2027 (12 مفهوماً كاملاً)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F3ECE0] dark:bg-[#0F352A] border border-[#CBBBA0] dark:border-[#1E6B52] text-xs font-extrabold tabular-nums">
              <FlaskConical className="w-4 h-4 text-[#059669]" />
              <span>الإنجاز: {progress.completedConcepts.length}/{SCIENCE_CONCEPTS.length}</span>
            </div>
            {totalCartCount > 0 && (
              <button
                type="button"
                onClick={openCartDrawer}
                aria-label={`السلة (${totalCartCount})`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#059669] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">{totalCartCount}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="تبديل الوضع الليلي والنهاري"
              className="p-2 rounded-xl border border-[#CBBBA0] dark:border-[#1E4F40] bg-[#F3ECE0] dark:bg-[#0C211B] text-[#064E3B] dark:text-[#A7F3D0] hover:border-[#059669] cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <PlatformLauncherBar
        currentMode="science_g5"
        onSwitchMode={onSwitchMode}
        onJumpToThanawiyaCountry={onJumpToThanawiyaCountry}
        onJumpToMarketDivision={onJumpToMarketDivision}
      />

      <SubscriptionAccessBar
        isCompletelyFree
        sectionTitle="موسوعة علوم الصف الخامس التفاعلية"
        openPreviewSummary="جميع المفاهيم الاثنا عشر، مختبر المحاكاة العلمي، التجارب المنزلية الآمنة، والملفات الثمانية مفتوحة بالكامل مجانًا."
        fullSubscriberSummary="سجّل دخولك كمستخدم في مِحور لحفظ تقدمك العلمي ونتائج المحاكاة عبر كل الأجهزة."
      />

      {/* Navigation Tabs */}
      <nav className="border-b border-[#CBBBA0] dark:border-[#1B4A3B] bg-[#EFE5D3] dark:bg-[#091D17] mt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto py-2.5">
          {(
            [
              ['overview', 'الواجهة والملفات الـ 8', BookOpen],
              ['concepts', 'المفاهيم الـ 12 (A–J)', Microscope],
              ['simulators', 'مختبر المحاكاة التفاعلي', Atom],
              ['experiments', 'التجارب الآمنة بالمنزل', FlaskConical],
              ['tutor', 'معلم العلوم الذكي AI', Bot],
              ['exams', 'الاختبارات ومصفوفة المنهج', Award],
            ] as const
          ).map(([tabKey, label, Icon]) => {
            const active = activeTab === tabKey;
            return (
              <button
                key={tabKey}
                type="button"
                onClick={() => setActiveTab(tabKey)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#059669] text-white shadow-xs'
                    : 'bg-[#DDD0B6] dark:bg-[#0F2820] text-[#142A2F] dark:text-[#A7F3D0] hover:bg-[#D2C2A2] dark:hover:bg-[#16382E]'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Hero Cover & Value Card */}
            <section className="rounded-3xl bg-gradient-to-l from-[#064E3B] via-[#065F46] to-[#047857] text-white p-6 sm:p-8 shadow-md grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-6 items-center">
              <div className="space-y-4">
                <div className="text-xs sm:text-sm font-bold text-[#A7F3D0]">
                  MIHWAR SCIENCE LAB · المنهج المصري 2026–2027 · الصف الخامس الابتدائي
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                  العلوم – اكتشف كيف يعمل العالم دون حفظ أعمى
                </h2>
                <p className="text-sm sm:text-base text-[#D1FAE5] leading-relaxed max-w-3xl">
                  منتج تعليمي مستقل بالكامل يتبع المنهجية الاستكشافية العشرية لكل مفهوم (لغز علمي ← لاحظ ← توقع ← جرب بأمان ← اكتشف ← افهم ← خرائط بصرية ← واقع مصر ← فكر كعالم ← تدريبات 4 مستويات).
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('concepts')}
                    className="px-5 py-2.5 rounded-xl bg-white text-[#064E3B] text-sm font-extrabold hover:bg-[#ECFDF5] cursor-pointer"
                  >
                    ابدأ استكشاف المفاهيم (12)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('simulators')}
                    className="px-5 py-2.5 rounded-xl bg-[#10B981] text-white text-sm font-extrabold hover:bg-[#059669] border border-white/30 cursor-pointer"
                  >
                    افتح مختبر المحاكاة العلمي
                  </button>
                </div>
              </div>
              <div className="mx-auto w-44 sm:w-56 aspect-[3/4] rounded-2xl overflow-hidden border-2 border-[#6EE7B7]/60 shadow-lg bg-[#043629]">
                <img
                  src={SCIENCE_G5_IMAGES.cover}
                  alt="غلاف MIHWAR SCIENCE LAB للصف الخامس الابتدائي"
                  className="w-full h-full object-cover"
                />
              </div>
            </section>

            {/* Student Live Progress Strip */}
            <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40]">
                <div className="text-xs font-bold text-[#047857] dark:text-[#6EE7B7]">المفاهيم المنجزة</div>
                <div className="text-2xl font-extrabold mt-1 tabular-nums">
                  {progress.completedConcepts.length} / {SCIENCE_CONCEPTS.length}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40]">
                <div className="text-xs font-bold text-[#047857] dark:text-[#6EE7B7]">الأسئلة المجابة</div>
                <div className="text-2xl font-extrabold mt-1 tabular-nums">
                  {scoreSummary.answered} / {scoreSummary.total}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40]">
                <div className="text-xs font-bold text-[#047857] dark:text-[#6EE7B7]">دقة الإجابات العلمية</div>
                <div className="text-2xl font-extrabold mt-1 tabular-nums">{scoreSummary.accuracy}%</div>
              </div>
              <div className="p-4 rounded-2xl bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40]">
                <div className="text-xs font-bold text-[#047857] dark:text-[#6EE7B7]">ملفات المطبعة والتدريب</div>
                <div className="text-2xl font-extrabold mt-1 tabular-nums">{SCIENCE_G5_DOWNLOADS.length} ملفات</div>
              </div>
            </section>

            {/* Ecosystem Illustration Banner */}
            <section className="rounded-2xl bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40] p-5 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-5 items-center">
              <img
                src={SCIENCE_G5_IMAGES.ecosystem}
                alt="نموذج بصري للنظام البيئي المصري ونهر النيل"
                className="w-full h-44 object-cover rounded-xl border border-[#CBBBA0] dark:border-[#1E4F40]"
              />
              <div className="space-y-2">
                <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-white">
                  ربط العلوم بالبيئة المصرية الحقيقية
                </h3>
                <p className="text-sm text-[#2A4247] dark:text-[#B4D3D8] leading-relaxed">
                  كل مفهوم علمي هنا مربوط بواقع مصر: مزارع المانجو في الإسماعيلية، الشعاب المرجانية في البحر الأحمر، ملاحات بورسعيد، الصحراء البيضاء بالفرافرة، ومحطة بنبان بأسوان، ومرصد القطامية الفلكي.
                </p>
              </div>
            </section>

            {/* 8 Production Deliverables */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-extrabold text-[#142A2F] dark:text-white">
                  حزمة ملفات MIHWAR Science Grade 5 (8 ملفات فعلية جاهزة للتنزيل)
                </h3>
                <span className="text-xs font-bold text-[#047857] dark:text-[#6EE7B7]">
                  مجلد مستقل: MIHWAR_GRADE5/SCIENCE/
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {SCIENCE_G5_DOWNLOADS.map((item) => {
                  const Icon =
                    item.format === 'PPTX'
                      ? Presentation
                      : item.format === 'XLSX'
                        ? FileSpreadsheet
                        : FileText;
                  return (
                    <a
                      key={item.id}
                      href={item.url}
                      download={item.fileName}
                      className="p-4 rounded-2xl bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40] hover:border-[#059669] hover:shadow-sm transition-all flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <Icon className="w-5 h-5 text-[#059669]" />
                          <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-[#EFE5D3] dark:bg-[#0F352A] text-[#047857] dark:text-[#6EE7B7]">
                            {item.format}
                          </span>
                        </div>
                        <h4 className="text-sm font-extrabold text-[#142A2F] dark:text-white leading-snug">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#2A4247] dark:text-[#B4D3D8] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#059669] dark:text-[#34D399]">
                        <Download className="w-3.5 h-3.5" />
                        <span>تحميل مباشر</span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'concepts' && (
          <div className="grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-6 items-start">
            {/* Sidebar Concepts List */}
            <aside className="rounded-2xl bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40] p-4 space-y-3 lg:sticky lg:top-24">
              <div className="flex items-center gap-1.5">
                {(
                  [
                    ['all', 'الكل (12)'],
                    ['term1', 'الترم الأول'],
                    ['term2', 'الترم الثاني'],
                  ] as const
                ).map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setTermFilter(k)}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-extrabold cursor-pointer ${
                      termFilter === k
                        ? 'bg-[#059669] text-white'
                        : 'bg-[#DDD0B6] dark:bg-[#112A23] text-[#142A2F] dark:text-[#A7F3D0]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              <div className="space-y-2 max-h-[68vh] overflow-y-auto pl-1">
                {filteredConcepts.map((c) => {
                  const isSel = c.id === activeConcept.id;
                  const isDone = progress.completedConcepts.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setActiveConceptId(c.id)}
                      className={`w-full text-right p-3 rounded-xl border transition-all cursor-pointer space-y-1 ${
                        isSel
                          ? 'bg-[#ECFDF5] dark:bg-[#12382D] border-[#059669] shadow-xs'
                          : 'bg-[#EFE5D3] dark:bg-[#091A15] border-[#CBBBA0] dark:border-[#1A4236] hover:border-[#10B981]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                        <span>{c.code} · {c.termLabel}</span>
                        {isDone && <CheckCircle2 className="w-4 h-4 text-[#10B981]" />}
                      </div>
                      <div className="text-sm font-extrabold text-[#142A2F] dark:text-white leading-snug">
                        {c.title}
                      </div>
                      <div className="text-xs text-[#2A4247] dark:text-[#96C2B5]" dir="ltr">
                        {c.englishTitle}
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Active 10-Stage Inquiry Lesson */}
            <article className="space-y-5">
              <div className="p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-extrabold text-[#059669] dark:text-[#6EE7B7]">
                      {activeConcept.themeTitle} · {activeConcept.code}
                    </div>
                    <h2 className="text-2xl font-extrabold text-[#142A2F] dark:text-white mt-1">
                      {activeConcept.title}
                    </h2>
                    <div className="text-xs font-bold text-[#2A4247] dark:text-[#96C2B5]" dir="ltr">
                      {activeConcept.englishTitle}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleConceptCompleted(activeConcept.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                      progress.completedConcepts.includes(activeConcept.id)
                        ? 'bg-[#10B981] text-white'
                        : 'bg-[#EFE5D3] dark:bg-[#112A23] text-[#047857] dark:text-[#6EE7B7] border border-[#CBBBA0] dark:border-[#1E4F40]'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {progress.completedConcepts.includes(activeConcept.id)
                        ? 'تم إنجاز المفهوم'
                        : 'سجِّل المفهوم كمُنجز'}
                    </span>
                  </button>
                </div>
              </div>

              {/* A. Science Mystery + B. Observe */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <section className="p-5 rounded-2xl bg-[#FFFBEB] dark:bg-[#231D0E] border border-[#FCD34D]/60 space-y-2">
                  <div className="text-xs font-extrabold text-[#B45309] dark:text-[#FCD34D]">
                    A. اللغز العلمي (Science Mystery)
                  </div>
                  <p className="text-sm sm:text-base font-bold leading-relaxed text-[#451A03] dark:text-[#FEF3C7]">
                    {activeConcept.stageAMystery}
                  </p>
                </section>

                <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40] space-y-2">
                  <div className="text-xs font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                    B. لاحظ (Observe Real Phenomena)
                  </div>
                  <ul className="space-y-1.5 text-sm leading-relaxed list-disc list-inside">
                    {activeConcept.stageBObserve.map((obs, i) => (
                      <li key={i}>{obs}</li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* C. Predict Interactive Gate */}
              <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40] space-y-3">
                <div className="text-xs font-extrabold text-[#0284C7] dark:text-[#38BDF8]">
                  C. توقع قبل التجربة (Predict)
                </div>
                <p className="text-sm sm:text-base font-extrabold">{activeConcept.stageCPredictPrompt}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {activeConcept.stageCPredictOptions.map((opt, idx) => {
                    const chosen = predictAnswers[activeConcept.id];
                    const answered = chosen !== undefined;
                    const right = idx === activeConcept.stageCCorrectPredictIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          setPredictAnswers((prev) => ({ ...prev, [activeConcept.id]: idx }))
                        }
                        className={`text-right p-3 rounded-xl border text-xs sm:text-sm cursor-pointer transition-colors ${
                          answered
                            ? right
                              ? 'bg-[#ECFDF5] dark:bg-[#0F352A] border-[#10B981] font-bold'
                              : chosen === idx
                                ? 'bg-[#FEF2F2] dark:bg-[#3B1518] border-[#EF4444]'
                                : 'opacity-70 border-[#CBBBA0] dark:border-[#1E4F40]'
                            : 'bg-[#EFE5D3] dark:bg-[#112A23] border-[#CBBBA0] dark:border-[#1E4F40] hover:border-[#059669]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {predictAnswers[activeConcept.id] !== undefined && (
                  <p className="p-3 rounded-xl bg-[#ECFDF5] dark:bg-[#0F352A] text-xs sm:text-sm font-bold text-[#065F46] dark:text-[#6EE7B7]">
                    {activeConcept.stageCPredictFeedback}
                  </p>
                )}
              </section>

              {/* D. Safe Home Experiment + E. Discover */}
              <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-extrabold text-[#059669] dark:text-[#34D399]">
                    D. جرّب بنفسك بأمان (Safe Home Experiment)
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#047857] dark:text-[#6EE7B7]">
                    <ShieldCheck className="w-4 h-4" />
                    {activeConcept.stageDExperiment.safetyNote}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold">{activeConcept.stageDExperiment.title}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#112A23] space-y-1.5">
                    <div className="font-extrabold text-xs text-[#047857] dark:text-[#6EE7B7]">الأدوات المنزلية الآمنة:</div>
                    <ul className="list-disc list-inside space-y-1">
                      {activeConcept.stageDExperiment.safeMaterials.map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#112A23] space-y-1.5">
                    <div className="font-extrabold text-xs text-[#047857] dark:text-[#6EE7B7]">الخطوات:</div>
                    <ol className="list-decimal list-inside space-y-1">
                      {activeConcept.stageDExperiment.steps.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ol>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#E0F2FE] dark:bg-[#0E2936] text-xs sm:text-sm">
                  <strong>E. الاكتشاف العلمي:</strong> {activeConcept.stageEDiscover}
                </div>
              </section>

              {/* F. Understand + G. Visual Science + H. Real Life Egypt */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40] space-y-3">
                  <div className="text-xs font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                    F. الفهم المنظم والمصطلحات (Understand)
                  </div>
                  <p className="text-sm leading-relaxed">{activeConcept.stageFUnderstand.coreExplanation}</p>
                  <div className="space-y-2">
                    {activeConcept.stageFUnderstand.keyTerms.map((t, i) => (
                      <div key={i} className="p-2.5 rounded-xl bg-[#EFE5D3] dark:bg-[#112A23] text-xs sm:text-sm">
                        <div className="font-extrabold">
                          {t.ar} <span className="text-[#059669] dark:text-[#34D399]" dir="ltr">({t.en})</span>
                        </div>
                        <div className="text-[#2A4247] dark:text-[#B4D3D8]">{t.meaning}</div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 rounded-xl bg-[#FEF2F2] dark:bg-[#311618] text-xs">
                    <strong>تصحيح فهم شائع خطأ:</strong> {activeConcept.stageFUnderstand.commonMisconception} ←{' '}
                    <strong>الصواب:</strong> {activeConcept.stageFUnderstand.correction}
                  </div>
                </section>

                <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40] space-y-3">
                  <div className="text-xs font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                    G. العلوم البصرية (Visual Science Diagram)
                  </div>
                  <ScienceVisualDiagram
                    diagramKey={activeConcept.diagramKey}
                    caption={activeConcept.stageGVisualCaption}
                  />
                  <div className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#172821] border border-[#CBBBA0] dark:border-[#244954] text-xs sm:text-sm">
                    <strong className="text-[#92400E] dark:text-[#FCD34D]">H. في واقع مصر:</strong>{' '}
                    {activeConcept.stageHRealLifeEgypt}
                  </div>
                </section>
              </div>

              {/* I. Think Like a Scientist */}
              <section className="p-5 rounded-2xl bg-gradient-to-l from-[#ECFDF5] to-[#F3ECE0] dark:from-[#0F352A] dark:to-[#0C211B] border border-[#6EE7B7]/60 space-y-2.5">
                <div className="text-xs font-extrabold text-[#065F46] dark:text-[#6EE7B7]">
                  I. فكّر كعالم (Think Like a Scientist)
                </div>
                <p className="text-sm sm:text-base font-extrabold">{activeConcept.stageIThinkLikeScientist.challengeQuestion}</p>
                <button
                  type="button"
                  onClick={() =>
                    setThinkAnswersVisible((prev) => ({
                      ...prev,
                      [activeConcept.id]: !prev[activeConcept.id],
                    }))
                  }
                  className="text-xs font-extrabold text-[#059669] dark:text-[#34D399] underline cursor-pointer"
                >
                  {thinkAnswersVisible[activeConcept.id] ? 'إخفاء تحليل العالم' : 'اعرض تحليل العالم النموذجي'}
                </button>
                {thinkAnswersVisible[activeConcept.id] && (
                  <p className="text-sm p-3 rounded-xl bg-[#F3ECE0] dark:bg-[#071713] border border-[#CBBBA0] dark:border-[#1E4F40]">
                    {activeConcept.stageIThinkLikeScientist.modelAnswer}
                  </p>
                )}
              </section>

              {/* J. Practice & Challenge */}
              <section className="space-y-3">
                <h3 className="text-lg font-extrabold">J. التدريب والتحدي ({activeConcept.questions.length} أسئلة متدرجة)</h3>
                <ScienceQuizBlock
                  questions={activeConcept.questions}
                  answers={progress.quizAnswers}
                  onSelect={handleSelectQuizAnswer}
                />
              </section>
            </article>
          </div>
        )}

        {activeTab === 'simulators' && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['plant', 'محاكي البناء الضوئي'],
                  ['food_web', 'محاكي توازن الشبكة الغذائية'],
                  ['matter', 'محاكي حالات المادة والـ °C'],
                  ['gravity', 'محاكي الجاذبية والمدار'],
                ] as const
              ).map(([toolKey, label]) => (
                <button
                  key={toolKey}
                  type="button"
                  onClick={() => setSimTool(toolKey)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer ${
                    simTool === toolKey
                      ? 'bg-[#059669] text-white'
                      : 'bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40] grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
              <div className="space-y-4">
                {simTool === 'plant' && (
                  <>
                    <h3 className="text-xl font-extrabold">محاكي احتياجات النبات والبناء الضوئي</h3>
                    <div className="space-y-2">
                      <label className="flex justify-between text-sm font-bold">
                        <span>شدة ضوء الشمس (%):</span>
                        <span className="tabular-nums text-[#D97706]">{sunlightLevel}%</span>
                      </label>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={sunlightLevel}
                        onChange={(e) => setSunlightLevel(Number(e.target.value))}
                        className="w-full accent-[#059669]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="flex justify-between text-sm font-bold">
                        <span>توافر الماء في التربة (%):</span>
                        <span className="tabular-nums text-[#0284C7]">{waterLevel}%</span>
                      </label>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={waterLevel}
                        onChange={(e) => setWaterLevel(Number(e.target.value))}
                        className="w-full accent-[#0284C7]"
                      />
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#ECFDF5] dark:bg-[#0F352A] text-sm font-bold">
                      الاستنتاج اللحظي: حيوية الورقة = {Math.round((sunlightLevel + waterLevel) / 2)}%.{' '}
                      {sunlightLevel < 25 || waterLevel < 25
                        ? 'تحذير: نقص الضوء أو الماء يعطل تكوين الجلوكوز في البلاستيدات!'
                        : 'النبات يصنع الجلوكوز بنشاط ويطلق الأكسجين عبر الثغور.'}
                    </div>
                  </>
                )}

                {simTool === 'food_web' && (
                  <>
                    <h3 className="text-xl font-extrabold">محاكي أثر اختفاء المنتجات / المرجان في الشبكة</h3>
                    <p className="text-sm text-[#274F57] dark:text-[#B4D3D8]">
                      جرّب محاكاة اختفاء الكائنات المنتجة (النباتات والطحالب) لتشاهد ما يحدث لباقي مستويات الشبكة الغذائية.
                    </p>
                    <button
                      type="button"
                      onClick={() => setRemoveProducers((p) => !p)}
                      className={`px-5 py-2.5 rounded-xl text-sm font-extrabold cursor-pointer ${
                        removeProducers ? 'bg-[#059669] text-white' : 'bg-[#DC2626] text-white'
                      }`}
                    >
                      {removeProducers ? 'أعِد الكائنات المنتجة للشبكة' : 'محاكاة: اختفاء المنتجات / الطحالب'}
                    </button>
                    <div className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#10261F] text-sm">
                      {removeProducers
                        ? 'عند اختفاء المنتج يتوقف تدفق الطاقة الشمسية للشبكة، فتهلك المستهلكات الأولية أو تهاجر، ثم تتأثر المفترسات العليا.'
                        : 'الشبكة متوازنة: الشمس تغذي المنتج، والمنتج يغذي المستهلكات، والمحللات تعيد المغذيات للتربة.'}
                    </div>
                  </>
                )}

                {simTool === 'matter' && (
                  <>
                    <h3 className="text-xl font-extrabold">محاكي درجة الحرارة وحالات الماء الثلاث</h3>
                    <div className="space-y-2">
                      <label className="flex justify-between text-sm font-bold">
                        <span>درجة الحرارة (°C):</span>
                        <span className="tabular-nums text-[#0284C7]">{temperatureC}°C</span>
                      </label>
                      <input
                        type="range"
                        min={-20}
                        max={125}
                        value={temperatureC}
                        onChange={(e) => setTemperatureC(Number(e.target.value))}
                        className="w-full accent-[#0284C7]"
                      />
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#E0F2FE] dark:bg-[#0F2F45] text-sm font-bold">
                      {temperatureC <= 0
                        ? 'الحالة الصلبة (جليد): الجسيمات متقاربة جداً وتهتز في أماكنها بشبكة ثابتة.'
                        : temperatureC < 100
                          ? 'الحالة السائلة (ماء): الجسيمات تنزلق حول بعضها بحجم ثابت وشكل متغير.'
                          : 'الحالة الغازية (بخار ماء): الجسيمات سريعة ومتباعدة جداً وتنتشر لملء الفراغ.'}
                    </div>
                  </>
                )}

                {simTool === 'gravity' && (
                  <>
                    <h3 className="text-xl font-extrabold">محاكي الجاذبية ومدار الكواكب</h3>
                    <div className="space-y-2">
                      <label className="flex justify-between text-sm font-bold">
                        <span>معامل الجاذبية النسبي (x):</span>
                        <span className="tabular-nums text-[#D97706]">{gravityScale.toFixed(1)}x</span>
                      </label>
                      <input
                        type="range"
                        min={0.2}
                        max={2.4}
                        step={0.1}
                        value={gravityScale}
                        onChange={(e) => setGravityScale(Number(e.target.value))}
                        className="w-full accent-[#D97706]"
                      />
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#10261F] text-sm">
                      إذا زادت الكتلة زادت الجاذبية؛ وإذا ابتعد الكوكب عن الشمس ضعفت قوة سحب الجاذبية له وطال زمن دورانه المداري.
                    </div>
                  </>
                )}
              </div>

              <div>
                <ScienceVisualDiagram
                  diagramKey={
                    simTool === 'plant'
                      ? 'plant_needs'
                      : simTool === 'food_web'
                        ? 'food_web'
                        : simTool === 'matter'
                          ? 'matter_states'
                          : 'solar_gravity'
                  }
                  params={{
                    sunlightLevel,
                    waterLevel,
                    removeProducers,
                    temperatureC,
                    gravityScale,
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'experiments' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SCIENCE_EXPERIMENTS_CATALOG.map((exp) => (
              <div
                key={exp.id}
                className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40] space-y-2.5"
              >
                <div className="text-xs font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                  {exp.safetyBadge}
                </div>
                <h3 className="text-base sm:text-lg font-extrabold">{exp.title}</h3>
                <div className="text-xs sm:text-sm">
                  <strong>الأدوات الآمنة:</strong> {exp.materials.join(' · ')}
                </div>
                <ol className="list-decimal list-inside text-xs sm:text-sm space-y-1 text-[#2A4247] dark:text-[#B4D3D8]">
                  {exp.steps.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ol>
                <div className="p-2.5 rounded-xl bg-[#ECFDF5] dark:bg-[#0F352A] text-xs font-bold">
                  الملاحظة المتوقعة: {exp.expectedObservation}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'tutor' && (
          <div className="rounded-2xl bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold">MIHWAR AI Science Tutor · معلم العلوم الذكي</h3>
                <p className="text-xs text-[#2A4247] dark:text-[#B4D3D8]">
                  يشرح بالاستكشاف دون حرق الإجابة، ويقترح تجارب آمنة فقط 100%.
                </p>
              </div>
              <select
                value={tutorConceptId}
                onChange={(e) => setTutorConceptId(e.target.value)}
                className="px-3 py-2 rounded-xl border border-[#CBBBA0] dark:border-[#1E4F40] bg-[#EFE5D3] dark:bg-[#112A23] text-xs sm:text-sm font-bold"
              >
                {SCIENCE_CONCEPTS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code}: {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['inquiry', 'اسألني كمحقق علمي'],
                  ['experiment', 'فكرة تجربة منزلية آمنة'],
                  ['compare', 'قارن بين مفهومين'],
                  ['egypt_link', 'اربطه بمصر'],
                  ['mistake', 'صحح فهمي الخطأ'],
                ] as const
              ).map(([mKey, label]) => (
                <button
                  key={mKey}
                  type="button"
                  onClick={() => setTutorMode(mKey)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                    tutorMode === mKey
                      ? 'bg-[#059669] text-white'
                      : 'bg-[#DDD0B6] dark:bg-[#112A23] text-[#142A2F] dark:text-[#A7F3D0]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="space-y-3 max-h-[380px] overflow-y-auto p-3 rounded-xl bg-[#EFE5D3] dark:bg-[#071511] border border-[#CBBBA0] dark:border-[#1E4F40]">
              {tutorMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-3.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#059669] text-white mr-8'
                      : 'bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40] ml-8'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              {tutorLoading && (
                <div className="flex items-center gap-2 text-xs font-bold text-[#059669]">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>يفكر المعلم العلمي...</span>
                </div>
              )}
            </div>

            {tutorError && (
              <div className="p-3 rounded-xl bg-[#FEF2F2] text-[#991B1B] text-xs font-bold">{tutorError}</div>
            )}

            <div className="flex gap-2">
              <input
                type="text"
                value={tutorInput}
                onChange={(e) => setTutorInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendTutor();
                }}
                placeholder="اكتب سؤالك العلمي أو ظاهرتك هنا..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-[#CBBBA0] dark:border-[#1E4F40] bg-[#EFE5D3] dark:bg-[#091D17] text-sm"
              />
              <button
                type="button"
                disabled={tutorLoading}
                onClick={() => handleSendTutor()}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#059669] text-white text-sm font-extrabold hover:bg-[#047857] cursor-pointer disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>إرسال</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'exams' && (
          <div className="space-y-6">
            {/* Personal Progress & Recommendation */}
            <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40] flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold">سجل تقدم الطالب في العلوم وتوصيات المراجعة</h3>
                <p className="text-sm text-[#2A4247] dark:text-[#B4D3D8] tabular-nums">
                  النتيجة التراكمية: {scoreSummary.correct} من {scoreSummary.answered} ({scoreSummary.accuracy}%) ·{' '}
                  {scoreSummary.weakConcepts.length > 0
                    ? `يُنصح بمراجعة: ${scoreSummary.weakConcepts.join(' ، ')}`
                    : 'أداء ممتاز — استمر في حل التحديات!'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setProgress({ completedConcepts: [], quizAnswers: {} })}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#CBBBA0] dark:border-[#1E4F40] bg-[#EFE5D3] dark:bg-[#112A23] text-xs font-extrabold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>تصفير التقدم</span>
              </button>
            </section>

            {/* Exam selector */}
            <div className="flex flex-wrap gap-2">
              {SCIENCE_MOCK_EXAMS.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setSelectedExamId(ex.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer ${
                    selectedExamId === ex.id
                      ? 'bg-[#059669] text-white'
                      : 'bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40]'
                  }`}
                >
                  {ex.title}
                </button>
              ))}
            </div>

            <ScienceQuizBlock
              questions={examQuestions}
              answers={progress.quizAnswers}
              onSelect={handleSelectQuizAnswer}
            />

            {/* Coverage Matrix Table */}
            <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0C211B] border border-[#CBBBA0] dark:border-[#1E4F40] space-y-3 overflow-x-auto">
              <h3 className="text-lg font-extrabold">مصفوفة تغطية منهج العلوم للصف الخامس الابتدائي (2026–2027)</h3>
              <table className="w-full text-right text-xs sm:text-sm border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-[#DDD0B6] dark:bg-[#0F352A] text-[#142A2F] dark:text-[#6EE7B7]">
                    <th className="p-2.5 border border-[#CBBBA0] dark:border-[#1E4F40]">الفصل</th>
                    <th className="p-2.5 border border-[#CBBBA0] dark:border-[#1E4F40]">الكود</th>
                    <th className="p-2.5 border border-[#CBBBA0] dark:border-[#1E4F40]">المفهوم العلمي</th>
                    <th className="p-2.5 border border-[#CBBBA0] dark:border-[#1E4F40]">الأسئلة</th>
                    <th className="p-2.5 border border-[#CBBBA0] dark:border-[#1E4F40]">حالة المراجعة</th>
                  </tr>
                </thead>
                <tbody>
                  {SCIENCE_COVERAGE_MATRIX.map((row) => (
                    <tr key={row.conceptCode} className="hover:bg-[#EFE5D3] dark:hover:bg-[#112A23]">
                      <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1E4F40]">{row.term}</td>
                      <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1E4F40] font-bold">{row.conceptCode}</td>
                      <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1E4F40]">{row.officialTopic}</td>
                      <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1E4F40] tabular-nums">{row.practiceCount}</td>
                      <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1E4F40] text-xs">{row.reviewStatus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>
        )}
      </main>

      <MihwarPlatformFooter onSwitchMode={onSwitchMode} currentLabel="مختبر علوم الصف الخامس" />
    </div>
  );
};
