import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Bot,
  CheckCircle2,
  Clock,
  Compass,
  Download,
  FileSpreadsheet,
  FileText,
  Landmark,
  Loader2,
  Map,
  Moon,
  Presentation,
  RotateCcw,
  Send,
  ShoppingCart,
  Sun,
  XCircle,
} from 'lucide-react';
import { useMihwarPlatform } from '../context/MihwarPlatformContext';
import {
  ALL_SOCIAL_QUESTIONS,
  SOCIAL_COVERAGE_MATRIX,
  SOCIAL_G5_DOWNLOADS,
  SOCIAL_G5_IMAGES,
  SOCIAL_MOCK_EXAMS,
  SOCIAL_TIMELINE_EVENTS,
  SOCIAL_UNITS,
  type SocialQuizQuestion,
  type SocialTermId,
} from '../data/socialGrade5Data';
import { MihwarBrandIcon } from './MihwarBrandIcon';
import { MihwarPlatformFooter } from './MihwarPlatformFooter';
import { PlatformLauncherBar, type PlatformMode } from './PlatformLauncherBar';
import { SubscriptionAccessBar } from './SubscriptionAccessBar';
import { SocialMapDiagram } from './ThreeSubjectsVisuals';

interface SocialStudiesGrade5ExplorerHubProps {
  onSwitchMode: (mode: PlatformMode) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onJumpToThanawiyaCountry?: (country: 'egypt' | 'ksa' | 'uae') => void;
  onJumpToMarketDivision?: (division: 'agritech' | 'students' | 'bundles') => void;
}

type SocialTab = 'overview' | 'units' | 'atlas' | 'timeline' | 'tutor' | 'exams';
type SocialTutorMode = 'explore' | 'map_drill' | 'timeline' | 'compare' | 'fact_vs_opinion';

interface SocialProgressState {
  completedUnits: string[];
  quizAnswers: Record<string, number>;
}

const PROGRESS_KEY = 'mihwar_g5_social_progress';
const LETTERS_AR = ['أ', 'ب', 'ج', 'د'];

const REGION_DETAILS: Record<string, { title: string; summary: string }> = {
  delta: {
    title: 'دلتا النيل والوجه البحري',
    summary:
      'أرض طينية خصبة مثلثة الشكل بين فرعي رشيد ودمياط؛ تضم معظم الأراضي الزراعية وكثافة سكانية عالية ومصبي النهر في البحر المتوسط.',
  },
  sinai: {
    title: 'شبه جزيرة سيناء (أرض الفيروز)',
    summary:
      'جزء مصر الآسيوي بين خليجي السويس والعقبة؛ تضم جبل سانت كاترين (أعلى قمة بمصر) ومحمية رأس محمد وطرقاً تجارية تاريخية.',
  },
  western: {
    title: 'الصحراء الغربية',
    summary:
      'أكبر الوحدات التضاريسية بمصر (ثُلثا المساحة تقريباً)؛ تتميز بالواحات كسيوة والبحرية (الحديد) وأبو طرطور (الفوسفات) وبحر الرمال العظيم ومنخفض الفيوم.',
  },
  eastern: {
    title: 'الصحراء الشرقية وساحل البحر الأحمر',
    summary:
      'تقع شرق النيل وتمتد لجبال البحر الأحمر الغنية بالذهب (السكري) والنحاس والأودية الجافة مثل وادي العلاقي ومحطة رياح جبل الزيت.',
  },
};

function loadSocialProgress(): SocialProgressState {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return { completedUnits: [], quizAnswers: {} };
    const parsed = JSON.parse(raw) as Partial<SocialProgressState>;
    return {
      completedUnits: Array.isArray(parsed.completedUnits) ? parsed.completedUnits : [],
      quizAnswers: parsed.quizAnswers && typeof parsed.quizAnswers === 'object' ? parsed.quizAnswers : {},
    };
  } catch {
    return { completedUnits: [], quizAnswers: {} };
  }
}

const SocialQuizBlock: React.FC<{
  questions: SocialQuizQuestion[];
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
          className="p-4 sm:p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#191B15] border border-[#CBBBA0] dark:border-[#3D3724] space-y-3"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs font-extrabold text-[#B45309] dark:text-[#FBBF24]">
                {q.levelLabel}
              </div>
              <div className="text-sm sm:text-base font-extrabold text-[#142A2F] dark:text-white leading-relaxed">
                <span className="ml-1.5 text-[#B45309] dark:text-[#FBBF24] tabular-nums">{qIdx + 1}.</span>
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
                <span>{correct ? 'ممتاز!' : 'راجع المعلومة'}</span>
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {q.options.map((opt, idx) => {
              const isSelected = chosen === idx;
              const isRight = q.correctIndex === idx;
              let cls =
                'bg-[#EFE5D3] dark:bg-[#23251D] border-[#CBBBA0] dark:border-[#3D3724] text-[#142A2F] dark:text-[#F5ECD8] hover:border-[#B45309]';
              if (answered) {
                if (isRight) {
                  cls = 'bg-[#ECFDF5] dark:bg-[#0F352A] border-[#10B981] text-[#065F46] dark:text-[#6EE7B7] font-bold';
                } else if (isSelected && !isRight) {
                  cls = 'bg-[#FEF2F2] dark:bg-[#3B1518] border-[#EF4444] text-[#991B1B] dark:text-[#FCA5A5]';
                } else {
                  cls = 'opacity-70 border-[#CBBBA0] dark:border-[#3D3724]';
                }
              }
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSelect(q.id, idx)}
                  className={`text-right p-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer flex items-center gap-2 ${cls}`}
                >
                  <span className="w-6 h-6 rounded-md bg-[#F3ECE0] dark:bg-[#141610] border border-current/20 inline-flex items-center justify-center text-xs font-extrabold shrink-0">
                    {LETTERS_AR[idx] ?? idx + 1}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#222119] border border-[#CBBBA0] dark:border-[#3D3724] space-y-1.5 text-xs sm:text-sm">
              <div>
                <strong>الحقيقة الموثقة:</strong> {q.verifiedFactExplanation}
              </div>
              <div className="text-[#0F766E] dark:text-[#5EEAD4]">
                <strong>مهارة التفكير والتمييز:</strong> {q.criticalThinkingTip}
              </div>
            </div>
          )}
        </div>
      );
    })}
  </div>
);

export const SocialStudiesGrade5ExplorerHub: React.FC<SocialStudiesGrade5ExplorerHubProps> = ({
  onSwitchMode,
  isDark,
  onToggleTheme,
  onJumpToThanawiyaCountry,
  onJumpToMarketDivision,
}) => {
  const { totalCartCount, openCartDrawer } = useMihwarPlatform();
  const [activeTab, setActiveTab] = useState<SocialTab>('overview');
  const [termFilter, setTermFilter] = useState<'all' | SocialTermId>('all');
  const [activeUnitId, setActiveUnitId] = useState<string>(SOCIAL_UNITS[0].id);
  const [progress, setProgress] = useState<SocialProgressState>(loadSocialProgress);
  const [selectedExamId, setSelectedExamId] = useState<string>(SOCIAL_MOCK_EXAMS[0].id);

  // Interactive Atlas layer toggles
  const [showNileDelta, setShowNileDelta] = useState<boolean>(true);
  const [showDeserts, setShowDeserts] = useState<boolean>(true);
  const [showMinerals, setShowMinerals] = useState<boolean>(true);
  const [showTradeRoutes, setShowTradeRoutes] = useState<boolean>(false);
  const [selectedRegion, setSelectedRegion] = useState<string>('delta');

  // Gemini AI Social Tutor
  const [tutorMode, setTutorMode] = useState<SocialTutorMode>('explore');
  const [tutorUnitId, setTutorUnitId] = useState<string>(SOCIAL_UNITS[0].id);
  const [tutorInput, setTutorInput] = useState<string>('');
  const [tutorLoading, setTutorLoading] = useState<boolean>(false);
  const [tutorError, setTutorError] = useState<string | null>(null);
  const [tutorMessages, setTutorMessages] = useState<
    { id: string; role: 'user' | 'assistant'; text: string }[]
  >([
    {
      id: 'soc-tutor-welcome',
      role: 'assistant',
      text: 'مرحباً بك يا مستكشف مِحور! سنسافر معاً على خريطة مصر وعبر أزمنة التاريخ الموثقة. اختر وحدة أو اسألني لنكتشف الموقع والحدث ونفرّق بين الحقيقة المؤكدة والرأي التاريخي.',
    },
  ]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const filteredUnits = useMemo(
    () => (termFilter === 'all' ? SOCIAL_UNITS : SOCIAL_UNITS.filter((u) => u.term === termFilter)),
    [termFilter]
  );

  const activeUnit = useMemo(
    () => SOCIAL_UNITS.find((u) => u.id === activeUnitId) ?? SOCIAL_UNITS[0],
    [activeUnitId]
  );

  const activeExam = useMemo(
    () => SOCIAL_MOCK_EXAMS.find((e) => e.id === selectedExamId) ?? SOCIAL_MOCK_EXAMS[0],
    [selectedExamId]
  );

  const examQuestions = useMemo(
    () => ALL_SOCIAL_QUESTIONS.filter((q) => activeExam.questionIds.includes(q.id)),
    [activeExam]
  );

  const scoreSummary = useMemo(() => {
    let answered = 0;
    let correct = 0;
    const weakUnits: string[] = [];
    for (const u of SOCIAL_UNITS) {
      let uAns = 0;
      let uCor = 0;
      for (const q of u.questions) {
        if (progress.quizAnswers[q.id] !== undefined) {
          answered += 1;
          uAns += 1;
          if (progress.quizAnswers[q.id] === q.correctIndex) {
            correct += 1;
            uCor += 1;
          }
        }
      }
      if (uAns > 0 && uCor < uAns) {
        weakUnits.push(`${u.unitCode}: ${u.title}`);
      }
    }
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    return { answered, total: ALL_SOCIAL_QUESTIONS.length, correct, accuracy, weakUnits };
  }, [progress.quizAnswers]);

  const handleSelectQuiz = (qId: string, idx: number) => {
    setProgress((prev) => ({
      ...prev,
      quizAnswers: { ...prev.quizAnswers, [qId]: idx },
    }));
  };

  const toggleUnitCompleted = (unitId: string) => {
    setProgress((prev) => {
      const exists = prev.completedUnits.includes(unitId);
      return {
        ...prev,
        completedUnits: exists
          ? prev.completedUnits.filter((id) => id !== unitId)
          : [...prev.completedUnits, unitId],
      };
    });
  };

  const handleSendTutor = async () => {
    const trimmed = tutorInput.trim();
    if (!trimmed || tutorLoading) return;
    const chosenUnit = SOCIAL_UNITS.find((u) => u.id === tutorUnitId) ?? activeUnit;

    const nextMessages = [
      ...tutorMessages,
      { id: `u-${Date.now()}`, role: 'user' as const, text: trimmed },
    ];
    setTutorMessages(nextMessages);
    setTutorInput('');
    setTutorError(null);
    setTutorLoading(true);

    try {
      const resp = await fetch('/api/social-tutor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          mode: tutorMode,
          unitContext: `${chosenUnit.unitCode}: ${chosenUnit.title}`,
          history: nextMessages.slice(-8).map((m) => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            text: m.text,
          })),
        }),
      });
      const data = (await resp.json()) as { reply?: string; error?: string };
      if (!resp.ok || !data.reply) {
        throw new Error(data.error ?? 'تعذر الاتصال بمعلم الدراسات الذكي.');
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
    <div dir="rtl" className="min-h-screen flex flex-col bg-[#E8DEC8] dark:bg-[#11130E] text-[#142A2F] dark:text-[#F5ECD8] transition-colors">
      <header className="sticky top-0 z-30 border-b border-[#CBBBA0] dark:border-[#3D3724] bg-[#EFE5D3]/95 dark:bg-[#181A13]/95 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <MihwarBrandIcon className="w-9 h-9 shrink-0" />
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-extrabold text-[#78350F] dark:text-white truncate">
                MIHWAR SOCIAL STUDIES EXPLORER · دراسات الصف الخامس
              </h1>
              <p className="text-xs text-[#92400E] dark:text-[#FBBF24] truncate">
                الدراسات الاجتماعية – اكتشف المكان والزمان والإنسان (6 وحدات كاملة 2026–2027)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F3ECE0] dark:bg-[#2F2512] border border-[#CBBBA0] dark:border-[#4D3D1A] text-xs font-extrabold tabular-nums">
              <Compass className="w-4 h-4 text-[#B45309]" />
              <span>الإنجاز: {progress.completedUnits.length}/{SOCIAL_UNITS.length}</span>
            </div>
            {totalCartCount > 0 && (
              <button
                type="button"
                onClick={openCartDrawer}
                aria-label={`السلة (${totalCartCount})`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#B45309] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">{totalCartCount}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="تبديل الوضع الليلي والنهاري"
              className="p-2 rounded-xl border border-[#CBBBA0] dark:border-[#3D3724] bg-[#F3ECE0] dark:bg-[#191B15] cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <PlatformLauncherBar
        currentMode="social_g5"
        onSwitchMode={onSwitchMode}
        onJumpToThanawiyaCountry={onJumpToThanawiyaCountry}
        onJumpToMarketDivision={onJumpToMarketDivision}
      />

      <SubscriptionAccessBar
        isCompletelyFree
        sectionTitle="مستكشف الدراسات الاجتماعية للصف الخامس"
        openPreviewSummary="الوحدات الست، أطلس خرائط مصر التفاعلي، الخط الزمني الموثق، والملفات الثمانية مفتوحة بالكامل مجانًا."
        fullSubscriberSummary="اشترك أو سجّل دخولك لحفظ إنجازك في الخرائط والاختبارات ومتابعة المسار عبر جميع أجهزتك."
      />

      <nav className="border-b border-[#CBBBA0] dark:border-[#3D3724] bg-[#EFE5D3] dark:bg-[#181A13] mt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto py-2.5">
          {(
            [
              ['overview', 'الواجهة والملفات الـ 8', BookOpen],
              ['units', 'الوحدات الست (A–I)', Landmark],
              ['atlas', 'أطلس خرائط مصر التفاعلي', Map],
              ['timeline', 'الخط الزمني الموثق', Clock],
              ['tutor', 'معلم الدراسات الذكي AI', Bot],
              ['exams', 'الاختبارات ومصفوفة المنهج', Award],
            ] as const
          ).map(([tabKey, label, Icon]) => (
            <button
              key={tabKey}
              type="button"
              onClick={() => setActiveTab(tabKey)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer transition-colors ${
                activeTab === tabKey
                  ? 'bg-[#B45309] text-white shadow-xs'
                  : 'bg-[#DDD0B6] dark:bg-[#25241B] text-[#142A2F] dark:text-[#FDE68A] hover:bg-[#D2C2A2]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </nav>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <section className="rounded-3xl bg-gradient-to-l from-[#78350F] via-[#92400E] to-[#0F766E] text-white p-6 sm:p-8 shadow-md grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-6 items-center">
              <div className="space-y-4">
                <div className="text-xs sm:text-sm font-bold text-[#FDE68A]">
                  MIHWAR SOCIAL STUDIES EXPLORER · المنهج المصري 2026–2027 · الصف الخامس
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                  الدراسات الاجتماعية – اكتشف المكان والزمان والإنسان
                </h2>
                <p className="text-sm sm:text-base text-[#FEF3C7] leading-relaxed max-w-3xl">
                  منظومة مستقلة تعلم الطالب قراءة الخرائط بالبوصلة والمفتاح، وتسلسل التاريخ المصري من توحيد القطرين حتى العصر المعاصر مع التمييز الدقيق بين الحقيقة التاريخية المؤكدة والرأي والتفسير.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('units')}
                    className="px-5 py-2.5 rounded-xl bg-white text-[#78350F] text-sm font-extrabold hover:bg-[#FEF3C7] cursor-pointer"
                  >
                    ابدأ الوحدات الست (A–I)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('atlas')}
                    className="px-5 py-2.5 rounded-xl bg-[#0F766E] text-white text-sm font-extrabold hover:bg-[#115E59] border border-white/30 cursor-pointer"
                  >
                    افتح أطلس خرائط مصر التفاعلي
                  </button>
                </div>
              </div>
              <div className="mx-auto w-44 sm:w-56 aspect-[3/4] rounded-2xl overflow-hidden border-2 border-[#FDE68A]/60 shadow-lg bg-[#451A03]">
                <img
                  src={SOCIAL_G5_IMAGES.cover}
                  alt="غلاف أطلس ودراسات مِحور للصف الخامس الابتدائي"
                  className="w-full h-full object-cover"
                />
              </div>
            </section>

            <section className="rounded-2xl bg-[#F3ECE0] dark:bg-[#191B15] border border-[#CBBBA0] dark:border-[#3D3724] p-5 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-5 items-center">
              <img
                src={SOCIAL_G5_IMAGES.heritage}
                alt="نهر النيل والمعبد المصري والتاريخ"
                className="w-full h-44 object-cover rounded-xl border border-[#CBBBA0]"
              />
              <div className="space-y-2">
                <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-[#F5EFE6]">المكان يصنع القصة والتاريخ يُفهم ولا يُحفظ</h3>
                <p className="text-sm text-[#2A4247] dark:text-[#DEC28F] leading-relaxed">
                  تربط المنصة الجغرافيا بالاقتصاد والتاريخ بالحاضر عبر خرائط حية لمصر، ومقارنات منظمة، وخط زمني موثق يمنع الخلط بين العصور أو اختلاق أي معلومات غير مؤكدة.
                </p>
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-extrabold text-[#142A2F] dark:text-[#F5EFE6]">حزمة ملفات الدراسات الاجتماعية (8 ملفات فعلية)</h3>
                <span className="text-xs font-bold text-[#B45309] dark:text-[#FBBF24]">
                  مجلد مستقل: MIHWAR_GRADE5/SOCIAL_STUDIES/
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {SOCIAL_G5_DOWNLOADS.map((item) => {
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
                      className="p-4 rounded-2xl bg-[#F3ECE0] dark:bg-[#191B15] border border-[#CBBBA0] dark:border-[#3D3724] hover:border-[#B45309] hover:shadow-sm transition-all flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <Icon className="w-5 h-5 text-[#B45309]" />
                          <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-[#EFE5D3] dark:bg-[#2F2512] text-[#92400E] dark:text-[#FCD34D]">
                            {item.format}
                          </span>
                        </div>
                        <h4 className="text-sm font-extrabold leading-snug text-[#142A2F] dark:text-[#F5EFE6]">{item.title}</h4>
                        <p className="text-xs text-[#2A4247] dark:text-[#DEC28F] leading-relaxed">{item.description}</p>
                      </div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B45309] dark:text-[#FBBF24]">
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

        {activeTab === 'units' && (
          <div className="grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-6 items-start">
            <aside className="rounded-2xl bg-[#F3ECE0] dark:bg-[#191B15] border border-[#CBBBA0] dark:border-[#3D3724] p-4 space-y-3 lg:sticky lg:top-24">
              <div className="flex items-center gap-1.5">
                {(
                  [
                    ['all', 'الكل (6)'],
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
                        ? 'bg-[#B45309] text-white'
                        : 'bg-[#DDD0B6] dark:bg-[#25241B] text-[#142A2F] dark:text-[#FDE68A] hover:bg-[#D2C2A2]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              <div className="space-y-2">
                {filteredUnits.map((u) => {
                  const sel = u.id === activeUnit.id;
                  const done = progress.completedUnits.includes(u.id);
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => setActiveUnitId(u.id)}
                      className={`w-full text-right p-3 rounded-xl border transition-all cursor-pointer space-y-1 ${
                        sel
                          ? 'bg-[#EFE5D3] dark:bg-[#332712] border-[#B45309]'
                          : 'bg-[#EFE5D3]/60 dark:bg-[#141610] border-[#CBBBA0] dark:border-[#3D3724] hover:bg-[#EFE5D3]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-extrabold text-[#B45309] dark:text-[#FBBF24]">
                        <span>{u.unitCode} · {u.termLabel}</span>
                        {done && <CheckCircle2 className="w-4 h-4 text-[#10B981]" />}
                      </div>
                      <div className="text-sm font-extrabold leading-snug text-[#142A2F] dark:text-[#F5EFE6]">{u.title}</div>
                    </button>
                  );
                })}
              </div>
            </aside>

            <article className="space-y-5">
              <div className="p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#191B15] border border-[#CBBBA0] dark:border-[#3D3724] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-extrabold text-[#B45309] dark:text-[#FBBF24]">
                    {activeUnit.unitCode} · {activeUnit.termLabel}
                  </div>
                  <h2 className="text-2xl font-extrabold mt-1 text-[#142A2F] dark:text-[#F5EFE6]">{activeUnit.title}</h2>
                  <div className="text-xs font-bold text-[#2A4247] dark:text-[#DEC28F]" dir="ltr">
                    {activeUnit.englishSubtitle}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleUnitCompleted(activeUnit.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                    progress.completedUnits.includes(activeUnit.id)
                      ? 'bg-[#059669] text-white'
                      : 'bg-[#DDD0B6] dark:bg-[#2F2512] text-[#142A2F] dark:text-[#FDE68A] hover:bg-[#D2C2A2]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {progress.completedUnits.includes(activeUnit.id)
                      ? 'تم إنجاز الوحدة'
                      : 'تسجيل إنجاز الوحدة'}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#191B15] border border-[#CBBBA0] dark:border-[#3D3724] space-y-2">
                  <div className="text-xs font-extrabold text-[#B45309] dark:text-[#FBBF24]">
                    A. استكشف العالم (Explore the World)
                  </div>
                  <p className="text-sm leading-relaxed text-[#142A2F] dark:text-[#F5EFE6]">{activeUnit.stageAExploreWorld}</p>
                </section>
                <section className="p-5 rounded-2xl bg-[#ECFDF5] dark:bg-[#0F2A24] border border-[#10B981]/40 space-y-2">
                  <div className="text-xs font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                    B. السؤال الكبير (The Big Question)
                  </div>
                  <p className="text-sm font-extrabold leading-relaxed">{activeUnit.stageBBigQuestion}</p>
                </section>
              </div>

              {/* C. Map Detective + D. Discover the Place */}
              <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#191B15] border border-[#CBBBA0] dark:border-[#3D3724] grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
                <div className="space-y-3">
                  <div className="text-xs font-extrabold text-[#0F766E] dark:text-[#5EEAD4]">
                    C. محقق الخرائط (Map Detective)
                  </div>
                  <p className="text-sm font-bold text-[#142A2F] dark:text-[#F5EFE6]">{activeUnit.stageCMapDetective.prompt}</p>
                  <ul className="list-disc list-inside text-xs sm:text-sm space-y-1 text-[#2A4247] dark:text-[#DEC28F]">
                    {activeUnit.stageCMapDetective.compassClues.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                  <div className="p-3 rounded-xl bg-[#EFE5D3] dark:bg-[#222119] border border-[#CBBBA0] dark:border-[#3D3724] text-xs text-[#142A2F] dark:text-[#F5EFE6]">
                    <strong>D. اكتشف المكان:</strong> {activeUnit.stageDDiscoverPlace}
                  </div>
                </div>
                <SocialMapDiagram focus={activeUnit.mapFocus} />
              </section>

              {/* E. Travel Through Time + Fact vs Opinion + F. People & Society */}
              <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#191B15] border border-[#CBBBA0] dark:border-[#3D3724] space-y-3">
                <div className="text-xs font-extrabold text-[#B45309] dark:text-[#FBBF24]">
                  E. رحلة عبر الزمن (حقائق مؤكدة vs تحليل تاريخي)
                </div>
                <p className="text-sm leading-relaxed text-[#142A2F] dark:text-[#F5EFE6]">{activeUnit.stageETravelThroughTime.storyNarrative}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#23251D] border border-[#CBBBA0] dark:border-[#3D3724]">
                    <div className="font-extrabold mb-1 text-[#142A2F] dark:text-[#F5EFE6]">حقائق موثقة:</div>
                    <ul className="list-disc list-inside space-y-1 text-[#2A4247] dark:text-[#DEC28F]">
                      {activeUnit.stageETravelThroughTime.confirmedFacts.map((f, idx) => (
                        <li key={idx}>{f}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#E0F2FE] dark:bg-[#0E2936]">
                    <div className="font-extrabold mb-1">التمييز بين الحقيقة والتفسير:</div>
                    <p>{activeUnit.stageETravelThroughTime.factVsInterpretation}</p>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#2B2212] border border-[#CBBBA0] dark:border-[#3D3724] text-xs sm:text-sm text-[#142A2F] dark:text-[#F5EFE6]">
                  <strong>F. الإنسان والمجتمع في مصر:</strong> {activeUnit.stageFPeopleSociety}
                </div>
              </section>

              {/* G. Think & Compare + H. Connect Past to Today */}
              <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#191B15] border border-[#CBBBA0] dark:border-[#3D3724] space-y-3 overflow-x-auto">
                <div className="text-xs font-extrabold text-[#B45309] dark:text-[#FBBF24]">
                  G. فكّر وقارن — {activeUnit.stageGThinkCompare.tableTitle}
                </div>
                <table className="w-full text-right text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#EFE5D3] dark:bg-[#2F2512]">
                      {activeUnit.stageGThinkCompare.headers.map((h, i) => (
                        <th key={i} className="p-2.5 border border-[#CBBBA0] dark:border-[#3D3724]">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {activeUnit.stageGThinkCompare.rows.map((row, idx) => (
                      <tr key={idx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="p-2.5 border border-[#CBBBA0] dark:border-[#3D3724]">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="p-3.5 rounded-xl bg-[#ECFDF5] dark:bg-[#0F2A24] text-xs sm:text-sm">
                  <strong>H. اربط الماضي بالحاضر:</strong> {activeUnit.stageHConnectPastToday}
                </div>
              </section>

              <section className="space-y-3">
                <h3 className="text-lg font-extrabold">I. تحدي الدراسات الاجتماعية (خرائط · أدلة · ترتيب زمني)</h3>
                <SocialQuizBlock
                  questions={activeUnit.questions}
                  answers={progress.quizAnswers}
                  onSelect={handleSelectQuiz}
                />
              </section>
            </article>
          </div>
        )}

        {activeTab === 'atlas' && (
          <div className="p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#191B15] border border-[#CBBBA0] dark:border-[#3D3724] grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6 items-start">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-bold text-[#142A2F] dark:text-[#F5EFE6]">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={showNileDelta} onChange={(e) => setShowNileDelta(e.target.checked)} />
                  <span>نهر النيل والدلتا وقناة السويس</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={showDeserts} onChange={(e) => setShowDeserts(e.target.checked)} />
                  <span>الصحاري وسيناء</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={showMinerals} onChange={(e) => setShowMinerals(e.target.checked)} />
                  <span>المعادن والطاقة</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={showTradeRoutes} onChange={(e) => setShowTradeRoutes(e.target.checked)} />
                  <span>طرق التجارة التاريخية</span>
                </label>
              </div>
              <SocialMapDiagram
                focus="resources_minerals"
                options={{ showNileDelta, showDeserts, showMinerals, showTradeRoutes }}
                onSelectRegion={setSelectedRegion}
              />
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-[#F5EFE6]">بطاقة استكشاف الأقاليم المصرية (انقر أي منطقة على الخريطة)</h3>
              <div className="flex flex-wrap gap-2">
                {Object.entries(REGION_DETAILS).map(([rKey, val]) => (
                  <button
                    key={rKey}
                    type="button"
                    onClick={() => setSelectedRegion(rKey)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                      selectedRegion === rKey
                        ? 'bg-[#B45309] text-white'
                        : 'bg-[#DDD0B6] dark:bg-[#25241B] text-[#142A2F] dark:text-[#FDE68A] hover:bg-[#D2C2A2]'
                    }`}
                  >
                    {val.title}
                  </button>
                ))}
              </div>
              <div className="p-4 rounded-2xl bg-[#EFE5D3] dark:bg-[#222119] border border-[#CBBBA0] dark:border-[#3D3724] space-y-2">
                <div className="text-base font-extrabold text-[#142A2F] dark:text-[#F5EFE6]">{REGION_DETAILS[selectedRegion]?.title}</div>
                <p className="text-sm leading-relaxed text-[#2A4247] dark:text-[#DEC28F]">{REGION_DETAILS[selectedRegion]?.summary}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'timeline' && (
          <div className="space-y-4">
            <h3 className="text-xl font-extrabold text-[#142A2F] dark:text-[#F5EFE6]">الخط الزمني الموثق للحضارة المصرية (من التوحيد حتى 2026)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SOCIAL_TIMELINE_EVENTS.map((ev, idx) => (
                <div
                  key={ev.id}
                  className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#191B15] border border-[#CBBBA0] dark:border-[#3D3724] space-y-2"
                >
                  <div className="flex items-center justify-between text-xs font-extrabold text-[#B45309] dark:text-[#FBBF24]">
                    <span>{idx + 1}. {ev.eraLabel}</span>
                    <span className="tabular-nums">{ev.approxTime}</span>
                  </div>
                  <h4 className="text-base font-extrabold text-[#142A2F] dark:text-[#F5EFE6]">{ev.title}</h4>
                  <p className="text-xs sm:text-sm text-[#142A2F] dark:text-[#F5EFE6]"><strong>الحقيقة الموثقة:</strong> {ev.verifiedFact}</p>
                  <p className="text-xs text-[#2A4247] dark:text-[#DEC28F]"><strong>الدليل والأثر:</strong> {ev.scholarlyNote}</p>
                  <p className="text-xs font-bold text-[#0F766E] dark:text-[#5EEAD4]">
                    في مصر اليوم: {ev.egyptTodayLink}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'tutor' && (
          <div className="rounded-2xl bg-[#F3ECE0] dark:bg-[#191B15] border border-[#CBBBA0] dark:border-[#3D3724] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-[#F5EFE6]">MIHWAR AI Social Studies Tutor · مستكشف الدراسات الذكي</h3>
                <p className="text-xs text-[#2A4247] dark:text-[#DEC28F]">
                  يميز بدقة بين الحقيقة الموثقة والتفسير التاريخي دون اختلاق أي أحداث.
                </p>
              </div>
              <select
                value={tutorUnitId}
                onChange={(e) => setTutorUnitId(e.target.value)}
                className="px-3 py-2 rounded-xl border border-[#CBBBA0] dark:border-[#3D3724] bg-[#EFE5D3] dark:bg-[#23251D] text-xs sm:text-sm font-bold text-[#142A2F] dark:text-[#F5EFE6]"
              >
                {SOCIAL_UNITS.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.unitCode}: {u.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['explore', 'احكِ لي المشهد التاريخي'],
                  ['map_drill', 'تدريب على الخريطة والاتجاهات'],
                  ['timeline', 'ترتيب زمني للعصور'],
                  ['compare', 'جدول مقارنة جغرافي/تاريخي'],
                  ['fact_vs_opinion', 'فرّق: حقيقة أم رأي؟'],
                ] as const
              ).map(([mKey, lbl]) => (
                <button
                  key={mKey}
                  type="button"
                  onClick={() => setTutorMode(mKey)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                    tutorMode === mKey ? 'bg-[#B45309] text-white' : 'bg-[#DDD0B6] dark:bg-[#25241B] text-[#142A2F] dark:text-[#FDE68A] hover:bg-[#D2C2A2]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <div className="space-y-3 max-h-[380px] overflow-y-auto p-3 rounded-xl bg-[#EFE5D3] dark:bg-[#11130E] border border-[#CBBBA0] dark:border-[#3D3724]">
              {tutorMessages.map((m) => (
                <div
                  key={m.id}
                  className={`p-3.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                    m.role === 'user'
                      ? 'bg-[#B45309] text-white mr-8'
                      : 'bg-[#F3ECE0] dark:bg-[#191B15] border border-[#CBBBA0] dark:border-[#3D3724] ml-8 text-[#142A2F] dark:text-[#F5EFE6]'
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {tutorLoading && (
                <div className="flex items-center gap-2 text-xs font-bold text-[#B45309]">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>يبحث المستكشف في المصادر الموثقة...</span>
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
                placeholder="اسأل عن موقع، خريطة، معركة، أو مقارنة بين عصرين..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-[#CBBBA0] dark:border-[#3D3724] bg-[#EFE5D3] dark:bg-[#191B15] text-sm text-[#142A2F] dark:text-[#F5EFE6]"
              />
              <button
                type="button"
                disabled={tutorLoading}
                onClick={handleSendTutor}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#B45309] text-white text-sm font-extrabold hover:bg-[#92400E] cursor-pointer disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>إرسال</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'exams' && (
          <div className="space-y-6">
            <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#191B15] border border-[#CBBBA0] dark:border-[#3D3724] flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-[#F5EFE6]">تقرير تقدم الطالب في الدراسات الاجتماعية</h3>
                <p className="text-sm text-[#2A4247] dark:text-[#DEC28F] tabular-nums">
                  النتيجة: {scoreSummary.correct} من {scoreSummary.answered} ({scoreSummary.accuracy}%) ·{' '}
                  {scoreSummary.weakUnits.length > 0
                    ? `توصية مراجعة: ${scoreSummary.weakUnits.join(' ، ')}`
                    : 'أداء متميز في الخرائط والترتيب الزمني!'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setProgress({ completedUnits: [], quizAnswers: {} })}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#CBBBA0] bg-[#EFE5D3] dark:bg-transparent text-xs font-extrabold cursor-pointer text-[#142A2F] dark:text-[#F5EFE6]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>تصفير التقدم</span>
              </button>
            </section>

            <div className="flex flex-wrap gap-2">
              {SOCIAL_MOCK_EXAMS.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setSelectedExamId(ex.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer ${
                    selectedExamId === ex.id
                      ? 'bg-[#B45309] text-white'
                      : 'bg-[#DDD0B6] dark:bg-[#191B15] border border-[#CBBBA0] dark:border-[#3D3724] text-[#142A2F] dark:text-[#F5EFE6]'
                  }`}
                >
                  {ex.title}
                </button>
              ))}
            </div>

            <SocialQuizBlock
              questions={examQuestions}
              answers={progress.quizAnswers}
              onSelect={handleSelectQuiz}
            />

            <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#191B15] border border-[#CBBBA0] dark:border-[#3D3724] space-y-3 overflow-x-auto">
              <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-[#F5EFE6]">مصفوفة تغطية منهج الدراسات الاجتماعية (2026–2027)</h3>
              <table className="w-full text-right text-xs sm:text-sm border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-[#EFE5D3] dark:bg-[#2F2512]">
                    <th className="p-2.5 border border-[#CBBBA0] dark:border-[#3D3724]">الفصل</th>
                    <th className="p-2.5 border border-[#CBBBA0] dark:border-[#3D3724]">الوحدة</th>
                    <th className="p-2.5 border border-[#CBBBA0] dark:border-[#3D3724]">الموضوع الرسمي</th>
                    <th className="p-2.5 border border-[#CBBBA0] dark:border-[#3D3724]">حالة المراجعة</th>
                  </tr>
                </thead>
                <tbody>
                  {SOCIAL_COVERAGE_MATRIX.map((row) => (
                    <tr key={row.unitCode}>
                      <td className="p-2.5 border border-[#CBBBA0] dark:border-[#3D3724]">{row.term}</td>
                      <td className="p-2.5 border border-[#CBBBA0] dark:border-[#3D3724] font-bold">{row.unitCode}</td>
                      <td className="p-2.5 border border-[#CBBBA0] dark:border-[#3D3724]">{row.officialUnitTitle}</td>
                      <td className="p-2.5 border border-[#CBBBA0] dark:border-[#3D3724] text-xs">{row.reviewStatus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>
        )}
      </main>

      <MihwarPlatformFooter
        onSwitchMode={onSwitchMode}
        currentLabel="مستكشف دراسات الصف الخامس"
      />
    </div>
  );
};
