import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Bot,
  Box,
  Calculator,
  CheckCircle2,
  Compass,
  Download,
  Eye,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  Layers,
  Lightbulb,
  Loader2,
  Moon,
  Presentation,
  RotateCcw,
  Send,
  ShoppingCart,
  Sparkles,
  Sun,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useMihwarPlatform } from '../context/MihwarPlatformContext';
import {
  MATH_COMPETITIONS,
  MATH_COVERAGE_MATRIX,
  MATH_G5_DOWNLOADS,
  MATH_G5_PHOTOS,
  MATH_MOCK_EXAMS,
  MATH_UNITS,
  MathQuizQuestion,
  MathTermId,
  MENTAL_MATH_STRATEGIES,
  PROBLEM_SOLVING_LAB,
  WEAK_LEARNER_MATH_PATH,
} from '../data/mathGrade5Data';
import { MathDiagramParams, MathVisualDiagram } from './MathVisualDiagram';
import { MihwarBrandIcon } from './MihwarBrandIcon';
import { MihwarPlatformFooter } from './MihwarPlatformFooter';
import { PlatformLauncherBar, PlatformMode } from './PlatformLauncherBar';
import { SubscriptionAccessBar } from './SubscriptionAccessBar';

interface MathGrade5MasterbookHubProps {
  onSwitchMode: (mode: PlatformMode) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onJumpToThanawiyaCountry?: (country: 'egypt' | 'ksa' | 'uae') => void;
  onJumpToMarketDivision?: (division: 'agritech' | 'students' | 'bundles') => void;
}

type HubTab =
  | 'overview'
  | 'units'
  | 'visual_lab'
  | 'problem_solving'
  | 'competitions'
  | 'tutor'
  | 'exams';

type MathTutorMode = 'guide' | 'steps' | 'mistake' | 'another_way' | 'similar';

type VisualSandboxTool =
  | 'area_model'
  | 'decimal_place'
  | 'fraction_bars'
  | 'coordinate'
  | 'cuboid';

interface TutorChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  mode: MathTutorMode;
}

const OPTION_LETTERS_AR = ['أ', 'ب', 'ج', 'د'];

const MathQuizBlock: React.FC<{
  questions: MathQuizQuestion[];
  answers: Record<string, number>;
  onSelectAnswer: (qId: string, optionIdx: number) => void;
}> = ({ questions, answers, onSelectAnswer }) => {
  return (
    <div className="space-y-4">
      {questions.map((q, qIdx) => {
        const chosen = answers[q.id];
        const isAnswered = chosen !== undefined;
        const isCorrect = isAnswered && chosen === q.correctIndex;
        const badgeClass =
          q.level === 1
            ? 'bg-[#ECFDF5] text-[#047857] dark:bg-[#0F352A] dark:text-[#6EE7B7]'
            : q.level === 2
              ? 'bg-[#E0F2FE] text-[#0369A1] dark:bg-[#0F2F45] dark:text-[#7DD3FC]'
              : q.level === 3
                ? 'bg-[#FEF3C7] text-[#92400E] dark:bg-[#362712] dark:text-[#FCD34D]'
                : 'bg-[#EDE9FE] text-[#5B21B6] dark:bg-[#281C45] dark:text-[#C4B5FD]';

        return (
          <div
            key={q.id}
            className="p-4 sm:p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <span
                  className={`inline-block text-xs font-extrabold px-2.5 py-0.5 rounded-md ${badgeClass}`}
                >
                  {q.levelLabel}
                </span>
                <div className="text-sm sm:text-base font-extrabold text-[#142A2F] dark:text-white leading-relaxed">
                  <span className="ml-1.5 text-[#0B6E7A] dark:text-[#56C8CE] tabular-nums">
                    {qIdx + 1}.
                  </span>
                  {q.question}
                </div>
              </div>

              {isAnswered && (
                <span
                  className={`inline-flex items-center gap-1 text-xs font-extrabold px-2.5 py-1 rounded-lg shrink-0 ${
                    isCorrect
                      ? 'bg-[#ECFDF5] text-[#047857] dark:bg-[#0F352A] dark:text-[#6EE7B7]'
                      : 'bg-[#FEF2F2] text-[#B91C1C] dark:bg-[#3B1518] dark:text-[#FCA5A5]'
                  }`}
                >
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>أحسنت!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>راجع الخطوات</span>
                    </>
                  )}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {q.options.map((opt, optIdx) => {
                const isThisSelected = chosen === optIdx;
                const isRightOption = q.correctIndex === optIdx;
                let btnStyle =
                  'bg-[#EFE5D3] dark:bg-[#11272F] border-[#CBBBA0] dark:border-[#1E404C] text-[#142A2F] dark:text-[#E5F2F3] hover:border-[#0B6E7A]';

                if (isAnswered) {
                  if (isRightOption) {
                    btnStyle =
                      'bg-[#ECFDF5] dark:bg-[#0F352A] border-[#10B981] text-[#065F46] dark:text-[#6EE7B7] font-bold';
                  } else if (isThisSelected && !isRightOption) {
                    btnStyle =
                      'bg-[#FEF2F2] dark:bg-[#3B1518] border-[#EF4444] text-[#991B1B] dark:text-[#FCA5A5]';
                  } else {
                    btnStyle =
                      'bg-[#EFE5D3]/60 dark:bg-[#11272F]/50 border-[#CBBBA0] dark:border-[#1B3A44] opacity-70';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => onSelectAnswer(q.id, optIdx)}
                    className={`text-right p-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer flex items-center gap-2 ${btnStyle}`}
                  >
                    <span className="w-6 h-6 rounded-md bg-[#F3ECE0]/90 dark:bg-[#081418]/70 border border-current/20 inline-flex items-center justify-center text-xs font-extrabold shrink-0">
                      {OPTION_LETTERS_AR[optIdx] ?? optIdx + 1}
                    </span>
                    <span className="tabular-nums">{opt}</span>
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#132227] border border-[#CBBBA0] dark:border-[#2E464D] space-y-1.5 text-xs sm:text-sm">
                <div className="text-[#084F5A] dark:text-[#7AD7DC]">
                  <strong>خطوات الحل:</strong> {q.stepByStepSolution}
                </div>
                <div className="text-[#047857] dark:text-[#6EE7B7]">
                  <strong>لماذا هذه الإجابة صحيحة؟</strong> {q.whyRight}
                </div>
                <div className="text-[#B45309] dark:text-[#FCD34D]">
                  <strong>فخ متوقع:</strong> {q.commonMistakeTrap}
                </div>
                <div className="text-[#0B6E7A] dark:text-[#56C8CE] font-bold">
                  <strong>التحقق المنطقي:</strong> {q.verificationCheck}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export const MathGrade5MasterbookHub: React.FC<MathGrade5MasterbookHubProps> = ({
  onSwitchMode,
  isDark,
  onToggleTheme,
  onJumpToThanawiyaCountry,
  onJumpToMarketDivision,
}) => {
  const { totalCartCount, openCartDrawer } = useMihwarPlatform();
  const [activeTab, setActiveTab] = useState<HubTab>('overview');
  const [activeTermFilter, setActiveTermFilter] = useState<'all' | MathTermId>('all');
  const [activeUnitId, setActiveUnitId] = useState<string>(MATH_UNITS[0].id);
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [revealedThinkBeyond, setRevealedThinkBeyond] = useState<Record<string, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [compAnswers, setCompAnswers] = useState<Record<string, number>>({});
  const [compClues, setCompClues] = useState<Record<string, boolean>>({});
  const [rescueAnswersVisible, setRescueAnswersVisible] = useState<Record<string, boolean>>({});
  const [caseSolutionsVisible, setCaseSolutionsVisible] = useState<Record<string, boolean>>({
    'ps-1': true,
  });
  const [selectedExamId, setSelectedExamId] = useState<string>(MATH_MOCK_EXAMS[0].id);

  // Interactive Visual Math Lab state
  const [sandboxTool, setSandboxTool] = useState<VisualSandboxTool>('area_model');
  const [factorA, setFactorA] = useState<number>(24);
  const [factorB, setFactorB] = useState<number>(13);
  const [decimalPreset, setDecimalPreset] = useState<string>('24.375');
  const [shiftMode, setShiftMode] = useState<'mul10' | 'mul100' | 'div10'>('mul10');
  const [fracANum, setFracANum] = useState<number>(1);
  const [fracADen, setFracADen] = useState<number>(3);
  const [fracBNum, setFracBNum] = useState<number>(1);
  const [fracBDen, setFracBDen] = useState<number>(4);
  const [coordX, setCoordX] = useState<number>(6);
  const [coordY, setCoordY] = useState<number>(4);
  const [cuboidL, setCuboidL] = useState<number>(5);
  const [cuboidW, setCuboidW] = useState<number>(4);
  const [cuboidH, setCuboidH] = useState<number>(3);

  // Live Gemini AI Math Tutor state
  const [tutorMode, setTutorMode] = useState<MathTutorMode>('guide');
  const [tutorUnitId, setTutorUnitId] = useState<string>(MATH_UNITS[0].id);
  const [tutorInput, setTutorInput] = useState<string>('');
  const [tutorLoading, setTutorLoading] = useState<boolean>(false);
  const [tutorError, setTutorError] = useState<string | null>(null);
  const [tutorMessages, setTutorMessages] = useState<TutorChatMessage[]>([
    {
      id: 'welcome-math-tutor',
      role: 'assistant',
      mode: 'guide',
      text: 'أهلاً بك يا بطل الرياضيات في معمل مِحور الذكي! أنا لا أعطيك الإجابة جاهزة بسرعة — بل نفكر معاً خطوة بخطوة حتى تكتشفها بنفسك. اكتب أي مسألة من منهج الصف الخامس أو اسألني عن أي خطوة صعبة.',
    },
  ]);

  const filteredUnits = useMemo(
    () =>
      activeTermFilter === 'all'
        ? MATH_UNITS
        : MATH_UNITS.filter((u) => u.term === activeTermFilter),
    [activeTermFilter]
  );

  const activeUnit = useMemo(
    () => MATH_UNITS.find((u) => u.id === activeUnitId) ?? MATH_UNITS[0],
    [activeUnitId]
  );

  const activeExam = useMemo(
    () => MATH_MOCK_EXAMS.find((e) => e.id === selectedExamId) ?? MATH_MOCK_EXAMS[0],
    [selectedExamId]
  );

  const handleSelectAnswer = (qId: string, optionIdx: number) => {
    setQuizAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const sandboxConfig = useMemo<{
    visualType:
      | 'area_model_mult'
      | 'place_value_decimal'
      | 'decimal_shift'
      | 'fraction_bars'
      | 'coordinate_plane'
      | 'cuboid_volume';
    params: MathDiagramParams;
    summary: string;
  }>(() => {
    if (sandboxTool === 'area_model') {
      const aT = Math.floor(factorA / 10) * 10;
      const aO = factorA % 10;
      const bT = Math.floor(factorB / 10) * 10;
      const bO = factorB % 10;
      return {
        visualType: 'area_model_mult',
        params: { factorA, factorB },
        summary: `${factorA} × ${factorB} = (${aT}+${aO}) × (${bT}+${bO}) = ${aT * bT} + ${aO * bT} + ${aT * bO} + ${aO * bO} = ${factorA * factorB}`,
      };
    }
    if (sandboxTool === 'decimal_place') {
      return {
        visualType: 'place_value_decimal',
        params: { decimalDigits: decimalPreset },
        summary: `العدد ${decimalPreset} موزعاً على أعمدة المئات والعشرات والآحاد والأجزاء العشرية.`,
      };
    }
    if (sandboxTool === 'fraction_bars') {
      return {
        visualType: 'fraction_bars',
        params: { fracANum, fracADen, fracBNum, fracBDen },
        summary: `توحيد مقامي ${fracANum}/${fracADen} و ${fracBNum}/${fracBDen} على حائط الكسور لمعرفة مساحة كل قطعة قبل الجمع.`,
      };
    }
    if (sandboxTool === 'coordinate') {
      return {
        visualType: 'coordinate_plane',
        params: { coordX, coordY },
        summary: `النقطة P(${coordX}, ${coordY}): تحرك ${coordX} خطوات يميناً على محور X، ثم اصعد ${coordY} خطوات لأعلى على محور Y.`,
      };
    }
    return {
      visualType: 'cuboid_volume',
      params: { cuboidL, cuboidW, cuboidH },
      summary: `الطبقة الواحدة = ${cuboidL} × ${cuboidW} = ${cuboidL * cuboidW} مكعبات. ومع ${cuboidH} طبقات يصبح الحجم الكلي = ${cuboidL * cuboidW * cuboidH} وحدة مكعبة.`,
    };
  }, [
    sandboxTool,
    factorA,
    factorB,
    decimalPreset,
    fracANum,
    fracADen,
    fracBNum,
    fracBDen,
    coordX,
    coordY,
    cuboidL,
    cuboidW,
    cuboidH,
  ]);

  const sendToTutor = async (customPrompt?: string) => {
    const promptText = (customPrompt ?? tutorInput).trim();
    if (!promptText || tutorLoading) return;

    const unitObj = MATH_UNITS.find((u) => u.id === tutorUnitId) ?? MATH_UNITS[0];
    const userMsg: TutorChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: promptText,
      mode: tutorMode,
    };

    setTutorMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setTutorInput('');
    setTutorError(null);
    setTutorLoading(true);

    try {
      const response = await fetch('/api/math-tutor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: promptText,
          unitTitle: `${unitObj.termLabel} — ${unitObj.unitTitle}`,
          mode: tutorMode,
        }),
      });
      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'تعذر الاتصال بمعلم الرياضيات الذكي.');
      }

      setTutorMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply!,
          mode: tutorMode,
        },
      ]);
    } catch (err) {
      setTutorError(err instanceof Error ? err.message : 'حدث خطأ غير متوقع أثناء الاتصال بالخادم.');
    } finally {
      setTutorLoading(false);
    }
  };

  const askTutorAboutCurrentUnit = (questionText: string) => {
    setTutorUnitId(activeUnit.id);
    setTutorMode('guide');
    setActiveTab('tutor');
    setTutorInput(questionText);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getDownloadIcon = (format: string) => {
    if (format === 'PPTX') return <Presentation className="w-5 h-5" aria-hidden="true" />;
    if (format === 'XLSX') return <FileSpreadsheet className="w-5 h-5" aria-hidden="true" />;
    if (format === 'JSON') return <Compass className="w-5 h-5" aria-hidden="true" />;
    return <FileText className="w-5 h-5" aria-hidden="true" />;
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen flex flex-col bg-[#E8DEC8] text-[#142A2F] dark:bg-[#081418] dark:text-[#E5F2F3] transition-colors duration-200"
    >
      {/* Top Sticky Suite Header */}
      <header className="no-print sticky top-0 z-40 border-b border-[#CBBBA0] dark:border-[#1B3A44] bg-[#EFE5D3]/95 dark:bg-[#081418]/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <MihwarBrandIcon className="w-10 h-10 shrink-0" />
            <div className="min-w-0">
              <div className="text-sm sm:text-base font-extrabold text-[#142A2F] dark:text-white truncate">
                MIHWAR MATH MASTERBOOK · الرياضيات بلا خوف (خامسة ابتدائي 2026–2027)
              </div>
              <div className="text-xs text-[#2A4247] dark:text-[#A5C6CA] truncate">
                Think Before You Calculate · 12 وحدة (الترمان) + مختبر بصري تفاعلي + 9 ملفات للتنزيل
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {totalCartCount > 0 && (
              <button
                type="button"
                onClick={openCartDrawer}
                aria-label={`السلة (${totalCartCount})`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B6E7A] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">{totalCartCount}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onSwitchMode('literary')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#CBBBA0] dark:border-[#1B3A44] bg-[#DDD0B6] dark:bg-[#0E2027] text-xs font-bold text-[#142A2F] dark:text-[#7AD7DC] hover:bg-[#D2C2A2] hover:border-[#0B6E7A] cursor-pointer"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>المكتبة الأدبية</span>
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="تبديل المظهر الفاتح أو الداكن"
              className="w-9 h-9 rounded-lg border border-[#CBBBA0] dark:border-[#1B3A44] bg-[#DDD0B6] dark:bg-[#0E2027] text-[#142A2F] dark:text-[#7AD7DC] hover:bg-[#D2C2A2] inline-flex items-center justify-center cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <PlatformLauncherBar
        currentMode="math_g5"
        onSwitchMode={onSwitchMode}
        onJumpToThanawiyaCountry={onJumpToThanawiyaCountry}
        onJumpToMarketDivision={onJumpToMarketDivision}
      />

      <SubscriptionAccessBar
        isCompletelyFree
        sectionTitle="كتاب الرياضيات للصف الخامس الابتدائي"
        openPreviewSummary="الوحدات التفاعلية، المختبر البصري، والمسائل الكلامية متاحة للجميع"
        fullSubscriberSummary="جميع الوحدات الـ 12 والمعلم الذكي والملفات القابلة للطباعة مجانية بالكامل"
      />

      {/* Suite Section Tabs */}
      <nav
        aria-label="أقسام منظومة رياضيات الصف الخامس"
        className="no-print border-b border-[#CBBBA0] dark:border-[#1B3A44] bg-[#EFE5D3] dark:bg-[#0B1B21] mt-4"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-2 overflow-x-auto">
          {(
            [
              { id: 'overview', label: 'الغلاف والتحميلات (9)', Icon: Download },
              { id: 'units', label: 'الدروس الـ 12 (10 مراحل)', Icon: Layers },
              { id: 'visual_lab', label: 'المختبر البصري التفاعلي', Icon: Box },
              { id: 'problem_solving', label: 'فهم المسائل والحساب الذهني', Icon: Lightbulb },
              { id: 'competitions', label: 'تحدّيات وألغاز', Icon: Trophy },
              { id: 'tutor', label: 'المعلم الذكي بالخطوات (AI)', Icon: Bot },
              { id: 'exams', label: 'الامتحانات وخريطة المنهج', Icon: Award },
            ] as const
          ).map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#084F5A] text-white shadow-xs'
                    : 'bg-[#DDD0B6] dark:bg-[#10252C] text-[#142A2F] dark:text-[#B4D3D8] border border-[#CBBBA0] dark:border-[#1B3A44] hover:bg-[#D2C2A2] dark:hover:bg-[#15313A]'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* ==================== 1. OVERVIEW & DOWNLOADABLES ==================== */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <section className="rounded-3xl overflow-hidden border border-[#CFE4E6] dark:border-[#1B3A44] bg-gradient-to-l from-[#063841] via-[#084F5A] to-[#0B6E7A] text-white p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#F59E0B] text-[#1F1604] text-xs font-extrabold">
                    <span>MIHWAR MATH MASTERBOOK · الصف الخامس الابتدائي 2026–2027</span>
                  </div>
                  <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                    الرياضيات بلا خوف — فكّر، اكتشف، ثم احسب!
                  </h1>
                  <p className="text-sm sm:text-base text-[#D5F3F5] leading-relaxed">
                    منظومة مِحور التعليمية لتحويل الرياضيات من حفظ قوانين جافة إلى متعة فهم العالم: 12 وحدة
                    متكاملة عبر الترمين الأول والثاني، تبدأ بموقف حياتي حقيقي ولغز تفاعلي وتصل بالطالب إلى
                    الحل البصري، اكتشاف الفخاخ، والقدرة على مواجهة أي مسألة جديدة.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveTab('units')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F59E0B] text-[#1F1604] text-sm font-extrabold hover:bg-[#FBBF24] cursor-pointer"
                    >
                      <GraduationCap className="w-4 h-4" aria-hidden="true" />
                      <span>ابدأ دراسة الوحدات الـ 12</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('visual_lab')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 border border-white/30 text-white text-sm font-extrabold hover:bg-white/25 cursor-pointer"
                    >
                      <Box className="w-4 h-4" aria-hidden="true" />
                      <span>جرّب المختبر البصري التفاعلي</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('tutor')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#047857] text-white text-sm font-extrabold hover:bg-[#059669] cursor-pointer"
                    >
                      <Bot className="w-4 h-4" aria-hidden="true" />
                      <span>اسأل المعلم الذكي</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="max-w-[300px] mx-auto rounded-2xl overflow-hidden border-2 border-white/30 shadow-xl bg-[#062E35]">
                    <img
                      src={MATH_G5_PHOTOS.cover}
                      alt="غلاف كتاب مِحور للرياضيات الصف الخامس"
                      className="w-full aspect-[3/4] object-cover"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Transparent Curriculum Verification Note */}
            <div className="p-4 rounded-2xl bg-[#FFFBEB] dark:bg-[#231C0F] border border-[#FCD34D] dark:border-[#6B4E16] flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#B45309] dark:text-[#FBBF24] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs sm:text-sm text-[#78350F] dark:text-[#FDE68A] leading-relaxed">
                <strong>عن هذه المادة:</strong> مواد مِحور مساندة للتعلّم، مرتّبة على اثنتي عشرة وحدة
                (الفصل الأول: الوحدات 1–6، والفصل الثاني: الوحدات 7–12). وهي ليست كتابًا مدرسيًا رسميًا
                ولا تغني عن كتاب المدرسة وتوجيهات المعلم.
              </div>
            </div>

            {/* 3 Philosophy Pillars */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-2">
                <div className="text-sm font-extrabold text-[#142A2F] dark:text-[#7AD7DC]">
                  1. فكّر قبل أن تحسب (Think Before You Calculate)
                </div>
                <p className="text-xs sm:text-sm text-[#2A4247] dark:text-[#B4D3D8] leading-relaxed">
                  كل درس يبدأ بحكاية من واقع الطفل ولغز يدفعه للتخمين وتعدد الحلول قبل عرض القانون الرسمي.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-2">
                <div className="text-sm font-extrabold text-[#142A2F] dark:text-[#7AD7DC]">
                  2. الرياضيات بالعين أولاً (Visual Math)
                </div>
                <p className="text-xs sm:text-sm text-[#2A4247] dark:text-[#B4D3D8] leading-relaxed">
                  نستخدم جداول القيمة المكانية، مساحة المستطيل، حائط الكسور، المستوى الإحداثي، والطبقات
                  المكعبة للحجم ليفهم الطفل «لماذا» تنجح الخوارزمية.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-2">
                <div className="text-sm font-extrabold text-[#142A2F] dark:text-[#7AD7DC]">
                  3. التوجيه الذكي بلا إجابات جاهزة
                </div>
                <p className="text-xs sm:text-sm text-[#2A4247] dark:text-[#B4D3D8] leading-relaxed">
                  المعلم الذكي يشخّص الخطأ، يقترح طريقة بديلة، ويقود الطالب بالسؤال لاكتشاف الحل وتعميمه.
                </p>
              </div>
            </section>

            {/* All 9 Deliverable Downloads */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-xl font-extrabold text-[#142A2F] dark:text-white">
                    مكتبة التحميلات الكاملة (PDF · PPTX · Excel · Source Pack)
                  </h2>
                  <p className="text-xs sm:text-sm text-[#2A4247] dark:text-[#A5C6CA]">
                    جميع الكتب والشرائح التعليمية والاختبارات ومصفوفة التغطية جاهزة للتنزيل الفوري
                  </p>
                </div>
                <span className="text-xs font-extrabold text-[#047857] dark:text-[#6EE7B7] bg-[#ECFDF5] dark:bg-[#0F352A] px-3 py-1 rounded-md border border-[#A7F3D0] dark:border-[#1E6B52] tabular-nums">
                  {MATH_G5_DOWNLOADS.filter((item) => !item.unavailable).length} حزم جاهزة للتنزيل
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {MATH_G5_DOWNLOADS.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 sm:p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] flex flex-col justify-between gap-4 hover:border-[#0B6E7A] transition-colors"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#084F5A] dark:text-[#7AD7DC] bg-[#EFE5D3] dark:bg-[#102B33] border border-[#CBBBA0] dark:border-transparent px-2.5 py-1 rounded-md">
                          {getDownloadIcon(item.format)}
                          <span>{item.format}</span>
                        </span>
                        <span className="text-xs font-bold text-[#92400E] dark:text-[#FCD34D] bg-[#FEF3C7] dark:bg-[#362712] px-2 py-0.5 rounded">
                          {item.scopeBadge}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-extrabold text-[#142A2F] dark:text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#2A4247] dark:text-[#B4D3D8] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {item.unavailable ? (
                      <div className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-xl bg-[#EFE5D3] dark:bg-[#102B33] text-[#6B5A3E] dark:text-[#94B4B9] border border-dashed border-[#CBBBA0] dark:border-[#244752] text-xs sm:text-sm font-extrabold">
                        <span>غير مرفق في هذه النسخة</span>
                      </div>
                    ) : (
                      <a
                        href={item.href}
                        download={item.format === 'JSON' ? undefined : item.fileName}
                        target={item.format === 'JSON' ? '_blank' : undefined}
                        rel={item.format === 'JSON' ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-xl bg-[#084F5A] text-white text-xs sm:text-sm font-extrabold hover:bg-[#0B6E7A] transition-colors"
                      >
                        <Download className="w-4 h-4" aria-hidden="true" />
                        <span>
                          {item.format === 'JSON' ? 'فتح ملف المصدر JSON' : `تحميل ${item.fileName}`}
                        </span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ==================== 2. UNITS (10-STAGE PEDAGOGY) ==================== */}
        {activeTab === 'units' && (
          <div className="space-y-6">
            {/* Term Filter & Unit Picker */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg sm:text-xl font-extrabold text-[#142A2F] dark:text-white">
                  اختر الوحدة التعليمية (منهج الترمين الأول والثاني — 12 وحدة)
                </h2>
                <div className="flex items-center gap-2">
                  {(
                    [
                      ['all', 'الكل (12 وحدة)'],
                      ['term1', 'الترم الأول (1–6)'],
                      ['term2', 'الترم الثاني (7–12)'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveTermFilter(key)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
                        activeTermFilter === key
                          ? 'bg-[#084F5A] text-white'
                          : 'bg-[#DDD0B6] dark:bg-[#10252C] text-[#142A2F] dark:text-[#B4D3D8] hover:bg-[#D2C2A2]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {filteredUnits.map((u) => {
                  const isSel = u.id === activeUnit.id;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => setActiveUnitId(u.id)}
                      className={`text-right p-3 rounded-xl border-2 transition-all cursor-pointer ${
                        isSel
                          ? 'bg-[#EFE5D3] dark:bg-[#12363F] border-[#0B6E7A] dark:border-[#56C8CE]'
                          : 'bg-[#DDD0B6]/70 dark:bg-[#0B1B21] border-[#CBBBA0] dark:border-[#1B3A44] hover:border-[#0B6E7A]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-[#0B6E7A] dark:text-[#56C8CE]">
                        <span>{u.termLabel}</span>
                        <span className="tabular-nums">وحدة {u.unitNumber}</span>
                      </div>
                      <div className="text-sm font-extrabold text-[#142A2F] dark:text-white mt-0.5 leading-snug">
                        {u.unitTitle}
                      </div>
                      <div className="text-xs text-[#2A4247] dark:text-[#A5C6CA] line-clamp-1 mt-0.5">
                        {u.arabicSubtitle}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Unit 10-Stage Content */}
            <article className="space-y-6">
              {/* Unit Header Banner */}
              <div className="rounded-3xl bg-gradient-to-l from-[#084F5A] to-[#0B6E7A] text-white p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="space-y-2 max-w-3xl">
                  <div className="text-xs sm:text-sm font-extrabold text-[#FDE68A]">
                    {activeUnit.termLabel} · {activeUnit.themeTitle} · متطلب سابق: {activeUnit.prerequisiteSkill}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold">{activeUnit.unitTitle}</h2>
                  <p className="text-sm sm:text-base text-[#D5F3F5]">{activeUnit.arabicSubtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    askTutorAboutCurrentUnit(
                      `أريد فهماً أعمق لـ ${activeUnit.unitTitle}: ${activeUnit.mysteryQuestion.question}`
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F59E0B] text-[#1F1604] text-xs sm:text-sm font-extrabold hover:bg-[#FBBF24] shrink-0 cursor-pointer"
                >
                  <Bot className="w-4 h-4" aria-hidden="true" />
                  <span>ناقش هذه الوحدة مع المعلم الذكي</span>
                </button>
              </div>

              {/* A. Real Life Math + Photo */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-8 p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-[#084F5A] text-white text-xs font-extrabold">
                    A · الموقف الحياتي (Real Life Math)
                  </span>
                  <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-white">
                    {activeUnit.realLifeMath.storyTitle}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#142A2F] dark:text-[#D5ECEE]">
                    {activeUnit.realLifeMath.scenario}
                  </p>
                  <div className="p-3 rounded-xl bg-[#EFE5D3] dark:bg-[#10252C] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-1.5 text-xs sm:text-sm">
                    <div className="font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                      المعطيات المهمة التي سنحتاجها:
                    </div>
                    <ul className="list-disc pr-5 space-y-1">
                      {activeUnit.realLifeMath.knownFacts.map((f, idx) => (
                        <li key={idx}>{f}</li>
                      ))}
                    </ul>
                    {activeUnit.realLifeMath.extraDistractorFact && (
                      <div className="pt-1.5 text-[#B45309] dark:text-[#FCD34D] font-bold">
                        معلومة زائدة لا نحتاجها (تدرّب على تجاهلها):{' '}
                        {activeUnit.realLifeMath.extraDistractorFact}
                      </div>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-4 p-4 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] flex flex-col justify-between gap-3">
                  <img
                    src={activeUnit.photo}
                    alt={activeUnit.photoCaption}
                    className="w-full aspect-[4/3] object-cover rounded-xl"
                  />
                  <div className="text-xs font-bold text-[#2A4247] dark:text-[#A5C6CA]">
                    {activeUnit.photoCaption}
                  </div>
                </div>
              </div>

              {/* B. Mystery Question & C. Think & Try */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-5 rounded-2xl bg-[#FFFBEB] dark:bg-[#231C0F] border border-[#FCD34D] dark:border-[#6B4E16] space-y-3">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-[#B45309] text-white text-xs font-extrabold">
                    B · سؤال اللغز (Mystery Question)
                  </span>
                  <p className="text-base font-extrabold text-[#78350F] dark:text-[#FDE68A]">
                    {activeUnit.mysteryQuestion.question}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedHints((prev) => ({
                        ...prev,
                        [activeUnit.id]: !prev[activeUnit.id],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#92400E] dark:text-[#FCD34D] underline cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{revealedHints[activeUnit.id] ? 'إخفاء التلميح' : 'اكشف التلميح الذكي'}</span>
                  </button>
                  {revealedHints[activeUnit.id] && (
                    <div className="p-3 rounded-xl bg-[#F3ECE0]/90 dark:bg-[#17120A] text-xs sm:text-sm font-bold text-[#78350F] dark:text-[#FDE68A]">
                      {activeUnit.mysteryQuestion.hint}
                    </div>
                  )}
                </div>

                <div className="p-5 rounded-2xl bg-[#EFE5D3] dark:bg-[#102B33] border border-[#0B6E7A]/40 dark:border-[#245966] space-y-3">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-[#0B6E7A] text-white text-xs font-extrabold">
                    C · فكّر وجرّب (Think &amp; Try)
                  </span>
                  <p className="text-sm font-bold text-[#142A2F] dark:text-white">
                    {activeUnit.thinkAndTry.prompt}
                  </p>
                  <div className="space-y-2">
                    {activeUnit.thinkAndTry.possiblePaths.map((path, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-[#F3ECE0] dark:bg-[#0B1C22] border border-[#CBBBA0] dark:border-[#1B3A44] text-xs sm:text-sm"
                      >
                        <div className="font-extrabold text-[#142A2F] dark:text-[#7AD7DC]">
                          {path.methodTitle}
                        </div>
                        <div className="text-[#2A4247] dark:text-[#B4D3D8] mt-0.5">
                          {path.preview}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* D. Discover Concept */}
              <div className="p-5 rounded-2xl bg-[#ECFDF5] dark:bg-[#0F352A] border border-[#6EE7B7] dark:border-[#1E6B52] space-y-2">
                <span className="inline-block px-2.5 py-1 rounded-md bg-[#047857] text-white text-xs font-extrabold">
                  D · اكتشف المفهوم والقاعدة الذهبية
                </span>
                <div className="text-sm sm:text-base text-[#065F46] dark:text-[#D1FAE5]">
                  <strong>ما اكتشفناه:</strong> {activeUnit.discoverConcept.discoverySentence}
                </div>
                <div className="text-sm font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                  المصطلح الرسمي: {activeUnit.discoverConcept.officialTerm}
                </div>
                <div className="p-3 rounded-xl bg-[#F3ECE0]/90 dark:bg-[#081F18] text-sm font-extrabold text-[#064E3B] dark:text-[#A7F3D0]">
                  القاعدة الذهبية: {activeUnit.discoverConcept.goldenRule}
                </div>
              </div>

              {/* E. Visual Explanation (SVG) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-[#084F5A] text-white text-xs font-extrabold">
                    E · التمثيل البصري والهندسي (Visual Model)
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('visual_lab')}
                    className="text-xs font-extrabold text-[#0B6E7A] dark:text-[#56C8CE] hover:underline cursor-pointer"
                  >
                    جرّب تغيير الأرقام في المختبر البصري ←
                  </button>
                </div>
                <MathVisualDiagram
                  visualType={activeUnit.visualType}
                  caption={activeUnit.visualCaption}
                />
              </div>

              {/* F. Step-by-Step Solving */}
              <div className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
                <span className="inline-block px-2.5 py-1 rounded-md bg-[#084F5A] text-white text-xs font-extrabold">
                  F · الحل خطوة بخطوة والتحقق المنطقي
                </span>
                <div className="p-3 rounded-xl bg-[#EFE5D3] dark:bg-[#10252C] border border-[#CBBBA0] dark:border-[#1B3A44] text-sm sm:text-base font-extrabold text-[#142A2F] dark:text-white">
                  المسألة: {activeUnit.stepByStepSolving.problemStatement}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-right border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#084F5A] text-white">
                        <th className="p-2.5 border border-[#0B6E7A]">الخطوة</th>
                        <th className="p-2.5 border border-[#0B6E7A]">ماذا نفعل؟</th>
                        <th className="p-2.5 border border-[#0B6E7A]">لماذا نفعل ذلك؟</th>
                        <th className="p-2.5 border border-[#0B6E7A]">كيف نتحقق؟</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeUnit.stepByStepSolving.steps.map((st) => (
                        <tr
                          key={st.stepNumber}
                          className="odd:bg-[#F3ECE0] even:bg-[#EFE5D3] dark:odd:bg-[#0E2027] dark:even:bg-[#11272F]"
                        >
                          <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1B3A44] font-extrabold tabular-nums">
                            {st.stepNumber}
                          </td>
                          <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1B3A44] font-bold">
                            {st.whatWeDo}
                          </td>
                          <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1B3A44]">
                            {st.whyWeDoIt}
                          </td>
                          <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1B3A44] text-[#047857] dark:text-[#6EE7B7]">
                            {st.howToCheck}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="p-3 rounded-xl bg-[#EFE5D3] dark:bg-[#132227] border border-[#CBBBA0] dark:border-[#2E464D]">
                    <strong>طريقة أخرى للحل:</strong> {activeUnit.stepByStepSolving.alternativeMethod}
                  </div>
                  <div className="p-3 rounded-xl bg-[#ECFDF5] dark:bg-[#0F352A] border border-[#6EE7B7] dark:border-[#1E6B52] font-extrabold text-[#065F46] dark:text-[#6EE7B7]">
                    الناتج النهائي: {activeUnit.stepByStepSolving.finalAnswer}
                  </div>
                </div>
              </div>

              {/* G. Common Mistakes & I. Exam Detective */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-5 rounded-2xl bg-[#FEF2F2] dark:bg-[#2B1215] border border-[#FCA5A5] dark:border-[#7F1D1D] space-y-3">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-[#B91C1C] text-white text-xs font-extrabold">
                    G · الأخطاء الشائعة وكيف نكشفها
                  </span>
                  {activeUnit.commonMistakes.map((m, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#F3ECE0]/90 dark:bg-[#1C0B0D] space-y-1 text-xs sm:text-sm"
                    >
                      <div className="font-extrabold text-[#991B1B] dark:text-[#FCA5A5]">
                        الخطأ: {m.wrongExample}
                      </div>
                      <div>
                        <strong>لماذا يحدث؟</strong> {m.whyItHappens}
                      </div>
                      <div className="text-[#047857] dark:text-[#6EE7B7] font-bold">
                        كيف نكتشفه ونصلحه؟ {m.howToCatchAndFix}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-5 rounded-2xl bg-[#FFFBEB] dark:bg-[#231C0F] border border-[#FCD34D] dark:border-[#6B4E16] space-y-3">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-[#B45309] text-white text-xs font-extrabold">
                    I · مُحقِّق الامتحان (Exam Detective)
                  </span>
                  <div className="space-y-2 text-xs sm:text-sm">
                    <div className="p-3 rounded-xl bg-[#F3ECE0]/90 dark:bg-[#17120A]">
                      <strong className="text-[#B91C1C] dark:text-[#FCA5A5]">تنبيه الفخ:</strong>{' '}
                      {activeUnit.examDetective.trapAlert}
                    </div>
                    <div className="p-3 rounded-xl bg-[#F3ECE0]/90 dark:bg-[#17120A]">
                      <strong className="text-[#084F5A] dark:text-[#7AD7DC]">
                        اسأل عن العلاقة لا الكلمة:
                      </strong>{' '}
                      {activeUnit.examDetective.relationshipQuestion}
                    </div>
                    <div className="p-3 rounded-xl bg-[#F3ECE0]/90 dark:bg-[#17120A]">
                      <strong>تحذير الكلمات المضللة:</strong>{' '}
                      {activeUnit.examDetective.misleadingKeywordWarning}
                    </div>
                  </div>
                </div>
              </div>

              {/* H. Practice Ladder */}
              <section className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#142A2F] dark:text-white">
                    H · سُلّم التدريبات المتدرج (4 مستويات تفكير)
                  </h3>
                  <span className="text-xs font-bold text-[#2A4247] dark:text-[#A5C6CA]">
                    فهم ← تطبيق ← تحليل ← تحدٍّ جديد
                  </span>
                </div>
                <MathQuizBlock
                  questions={activeUnit.practiceLadder}
                  answers={quizAnswers}
                  onSelectAnswer={handleSelectAnswer}
                />
              </section>

              {/* J. Think Beyond */}
              <div className="p-5 rounded-2xl bg-gradient-to-l from-[#EFE5D3] to-[#F3ECE0] dark:from-[#102B33] dark:to-[#0E2027] border-2 border-[#0B6E7A]/40 space-y-3">
                <span className="inline-block px-2.5 py-1 rounded-md bg-[#084F5A] text-white text-xs font-extrabold">
                  J · فكّر أبعد (Think Beyond — تحدّي التميّز)
                </span>
                <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-white">
                  {activeUnit.thinkBeyond.challengeTitle}
                </h3>
                <p className="text-sm sm:text-base font-medium">{activeUnit.thinkBeyond.prompt}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedThinkBeyond((prev) => ({
                        ...prev,
                        [activeUnit.id]: !prev[activeUnit.id],
                      }))
                    }
                    className="px-4 py-2 rounded-xl bg-[#084F5A] text-white text-xs font-extrabold cursor-pointer"
                  >
                    {revealedThinkBeyond[activeUnit.id] ? 'إخفاء الحل النموذجي' : 'اعرض طريقة الحل والتحقق'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      askTutorAboutCurrentUnit(
                        `ساعدني بالخطوات في تحدي التميز للوحدة ${activeUnit.unitNumber}: ${activeUnit.thinkBeyond.prompt}`
                      )
                    }
                    className="px-4 py-2 rounded-xl bg-[#DDD0B6] dark:bg-[#0B1C22] border border-[#0B6E7A] text-[#142A2F] dark:text-[#7AD7DC] text-xs font-extrabold hover:bg-[#D2C2A2] cursor-pointer"
                  >
                    جرّب حله مع المعلم الذكي
                  </button>
                </div>
                {revealedThinkBeyond[activeUnit.id] && (
                  <div className="p-4 rounded-xl bg-[#F3ECE0] dark:bg-[#0B1C22] border border-[#6EE7B7] text-xs sm:text-sm font-bold text-[#065F46] dark:text-[#6EE7B7]">
                    {activeUnit.thinkBeyond.solutionSummary}
                  </div>
                )}
              </div>
            </article>
          </div>
        )}

        {/* ==================== 3. INTERACTIVE VISUAL MATH LAB ==================== */}
        {activeTab === 'visual_lab' && (
          <div className="space-y-6">
            <div className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold text-[#142A2F] dark:text-white">
                    المختبر البصري التفاعلي للرياضيات (Interactive Visual Math Lab)
                  </h2>
                  <p className="text-xs sm:text-sm text-[#2A4247] dark:text-[#A5C6CA]">
                    غيّر الأبعاد والأرقام وشاهد النموذج البصري والمعادلة يتحدثان لحظياً أمام عينيك
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ['area_model', 'نموذج المساحة للضرب'],
                      ['decimal_place', 'القيمة المكانية العشرية'],
                      ['fraction_bars', 'حائط الكسور والمقام المشترك'],
                      ['coordinate', 'المستوى الإحداثي (x, y)'],
                      ['cuboid', 'طبقات الحجم ثلاثي الأبعاد'],
                    ] as const
                  ).map(([toolKey, label]) => (
                    <button
                      key={toolKey}
                      type="button"
                      onClick={() => setSandboxTool(toolKey)}
                      className={`px-3 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                        sandboxTool === toolKey
                          ? 'bg-[#084F5A] text-white'
                          : 'bg-[#DDD0B6] dark:bg-[#10252C] border border-[#CBBBA0] dark:border-[#1B3A44] text-[#142A2F] dark:text-[#B4D3D8] hover:bg-[#D2C2A2]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tool-specific live controls */}
              {sandboxTool === 'area_model' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#11242B] border border-[#CBBBA0] dark:border-[#1B3A44]">
                  <label className="space-y-1.5 text-xs sm:text-sm font-bold">
                    <span>
                      العامل الأول (<span className="tabular-nums">{factorA}</span> ={' '}
                      <span className="tabular-nums">{Math.floor(factorA / 10) * 10}</span> +{' '}
                      <span className="tabular-nums">{factorA % 10}</span>)
                    </span>
                    <input
                      type="range"
                      min={11}
                      max={89}
                      value={factorA}
                      onChange={(e) => setFactorA(Number(e.target.value))}
                      className="w-full accent-[#0B6E7A]"
                    />
                  </label>
                  <label className="space-y-1.5 text-xs sm:text-sm font-bold">
                    <span>
                      العامل الثاني (<span className="tabular-nums">{factorB}</span> ={' '}
                      <span className="tabular-nums">{Math.floor(factorB / 10) * 10}</span> +{' '}
                      <span className="tabular-nums">{factorB % 10}</span>)
                    </span>
                    <input
                      type="range"
                      min={11}
                      max={69}
                      value={factorB}
                      onChange={(e) => setFactorB(Number(e.target.value))}
                      className="w-full accent-[#D97706]"
                    />
                  </label>
                </div>
              )}

              {sandboxTool === 'decimal_place' && (
                <div className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#11242B] border border-[#CBBBA0] dark:border-[#1B3A44] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {['24.375', '108.059', '3.45', '34.5', '345.0'].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setDecimalPreset(num)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-extrabold tabular-nums cursor-pointer ${
                          decimalPreset === num
                            ? 'bg-[#0B6E7A] text-white'
                            : 'bg-[#DDD0B6] dark:bg-[#0B1C22] border border-[#CBBBA0] dark:border-[#1B3A44] text-[#142A2F] dark:text-[#D5ECEE] hover:bg-[#D2C2A2]'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    {(
                      [
                        ['mul10', 'قوة × 10'],
                        ['mul100', 'قوة × 100'],
                        ['div10', 'قسمة ÷ 10'],
                      ] as const
                    ).map(([mKey, mLabel]) => (
                      <button
                        key={mKey}
                        type="button"
                        onClick={() => setShiftMode(mKey)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
                          shiftMode === mKey
                            ? 'bg-[#D97706] text-white'
                            : 'bg-[#DDD0B6] dark:bg-[#0B1C22] border border-[#FCD34D] text-[#142A2F] dark:text-[#FDE68A] hover:bg-[#D2C2A2]'
                        }`}
                      >
                        {mLabel}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {sandboxTool === 'fraction_bars' && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#11242B] border border-[#CBBBA0] dark:border-[#1B3A44] text-xs sm:text-sm font-bold">
                  <label className="space-y-1">
                    <span>بسط الأول ({fracANum})</span>
                    <input
                      type="range"
                      min={1}
                      max={Math.max(1, fracADen - 1)}
                      value={fracANum}
                      onChange={(e) => setFracANum(Number(e.target.value))}
                      className="w-full accent-[#0284C7]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span>مقام الأول ({fracADen})</span>
                    <input
                      type="range"
                      min={2}
                      max={8}
                      value={fracADen}
                      onChange={(e) => {
                        const d = Number(e.target.value);
                        setFracADen(d);
                        if (fracANum >= d) setFracANum(d - 1);
                      }}
                      className="w-full accent-[#0284C7]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span>بسط الثاني ({fracBNum})</span>
                    <input
                      type="range"
                      min={1}
                      max={Math.max(1, fracBDen - 1)}
                      value={fracBNum}
                      onChange={(e) => setFracBNum(Number(e.target.value))}
                      className="w-full accent-[#D97706]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span>مقام الثاني ({fracBDen})</span>
                    <input
                      type="range"
                      min={2}
                      max={8}
                      value={fracBDen}
                      onChange={(e) => {
                        const d = Number(e.target.value);
                        setFracBDen(d);
                        if (fracBNum >= d) setFracBNum(d - 1);
                      }}
                      className="w-full accent-[#D97706]"
                    />
                  </label>
                </div>
              )}

              {sandboxTool === 'coordinate' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#11242B] border border-[#CBBBA0] dark:border-[#1B3A44] text-xs sm:text-sm font-bold">
                  <label className="space-y-1">
                    <span>الإحداثي الأفقي X = {coordX}</span>
                    <input
                      type="range"
                      min={0}
                      max={8}
                      value={coordX}
                      onChange={(e) => setCoordX(Number(e.target.value))}
                      className="w-full accent-[#0284C7]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span>الإحداثي الرأسي Y = {coordY}</span>
                    <input
                      type="range"
                      min={0}
                      max={6}
                      value={coordY}
                      onChange={(e) => setCoordY(Number(e.target.value))}
                      className="w-full accent-[#059669]"
                    />
                  </label>
                </div>
              )}

              {sandboxTool === 'cuboid' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#11242B] border border-[#CBBBA0] dark:border-[#1B3A44] text-xs sm:text-sm font-bold">
                  <label className="space-y-1">
                    <span>الطول L = {cuboidL}</span>
                    <input
                      type="range"
                      min={1}
                      max={6}
                      value={cuboidL}
                      onChange={(e) => setCuboidL(Number(e.target.value))}
                      className="w-full accent-[#0284C7]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span>العرض W = {cuboidW}</span>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      value={cuboidW}
                      onChange={(e) => setCuboidW(Number(e.target.value))}
                      className="w-full accent-[#D97706]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span>الارتفاع (عدد الطبقات) H = {cuboidH}</span>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      value={cuboidH}
                      onChange={(e) => setCuboidH(Number(e.target.value))}
                      className="w-full accent-[#059669]"
                    />
                  </label>
                </div>
              )}

              <MathVisualDiagram
                visualType={sandboxConfig.visualType}
                params={sandboxConfig.params}
                caption={sandboxConfig.summary}
              />

              {sandboxTool === 'decimal_place' && (
                <MathVisualDiagram
                  visualType="decimal_shift"
                  params={{ shiftMode }}
                  caption="حركة الأرقام يساراً عند الضرب في 10 أو 100، ويميناً عند القسمة على 10"
                />
              )}
            </div>
          </div>
        )}

        {/* ==================== 4. PROBLEM SOLVING + MENTAL MATH + RESCUE TRACK ==================== */}
        {activeTab === 'problem_solving' && (
          <div className="space-y-8">
            {/* 8-Step System */}
            <section className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
              <h2 className="text-xl font-extrabold text-[#142A2F] dark:text-white">
                نظام مِحور لحل أي مسألة كلامية (8 خطوات ثابتة)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {PROBLEM_SOLVING_LAB.eightSteps.map((s) => (
                  <div
                    key={s.step}
                    className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#11242B] border border-[#CBBBA0] dark:border-[#2E464D] space-y-1.5"
                  >
                    <div className="text-xs font-extrabold text-[#0B6E7A] dark:text-[#56C8CE] tabular-nums">
                      خطوة {s.step}
                    </div>
                    <div className="text-sm font-extrabold text-[#142A2F] dark:text-white">
                      {s.title}
                    </div>
                    <div className="text-xs text-[#2A4247] dark:text-[#B4D3D8] leading-relaxed">
                      {s.detail}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Real Multi-Step & Distractor Cases */}
            <section className="space-y-4">
              <h2 className="text-xl font-extrabold text-[#142A2F] dark:text-white">
                تطبيق عملي: مسائل متعددة الخطوات وبمعطيات زائدة
              </h2>
              <div className="space-y-4">
                {PROBLEM_SOLVING_LAB.cases.map((c) => (
                  <div
                    key={c.id}
                    className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base sm:text-lg font-extrabold text-[#142A2F] dark:text-white">
                        {c.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          setCaseSolutionsVisible((prev) => ({
                            ...prev,
                            [c.id]: !prev[c.id],
                          }))
                        }
                        className="px-3 py-1.5 rounded-lg bg-[#084F5A] text-white text-xs font-extrabold cursor-pointer"
                      >
                        {caseSolutionsVisible[c.id] ? 'إخفاء التحليل' : 'تحليل بـ 8 خطوات'}
                      </button>
                    </div>
                    <p className="text-sm sm:text-base font-bold text-[#142A2F] dark:text-[#D5ECEE]">
                      {c.problem}
                    </p>
                    {caseSolutionsVisible[c.id] && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm pt-2">
                        <div className="p-3 rounded-xl bg-[#FEF2F2] dark:bg-[#2B1215] text-[#991B1B] dark:text-[#FCA5A5]">
                          <strong>المعلومة الزائدة/الفخ:</strong> {c.trapWords}
                        </div>
                        <div className="p-3 rounded-xl bg-[#EFE5D3] dark:bg-[#102B33] border border-[#CBBBA0] dark:border-[#1B3A44]">
                          <strong>المعطيات والمطلوب:</strong> {c.whatWeKnow} ← المطلوب: {c.whatWeWant}
                        </div>
                        <div className="p-3 rounded-xl bg-[#EFE5D3] dark:bg-[#132227] border border-[#CBBBA0] dark:border-[#1B3A44]">
                          <strong>العلاقة الرياضية:</strong> {c.relationship}
                        </div>
                        <div className="p-3 rounded-xl bg-[#ECFDF5] dark:bg-[#0F352A] text-[#065F46] dark:text-[#6EE7B7] font-bold">
                          <strong>الحل والتحقق:</strong> {c.solution} ({c.reasonablenessCheck})
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Mental Math Strategies */}
            <section className="space-y-4">
              <h2 className="text-xl font-extrabold text-[#142A2F] dark:text-white">
                استراتيجيات الحساب الذهني الذكي (Mental Math)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MENTAL_MATH_STRATEGIES.map((m) => (
                  <div
                    key={m.id}
                    className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-2 text-xs sm:text-sm"
                  >
                    <h3 className="text-base font-extrabold text-[#142A2F] dark:text-white">
                      {m.name}
                    </h3>
                    <div
                      dir="ltr"
                      className="p-2.5 rounded-xl bg-[#EFE5D3] dark:bg-[#102B33] border border-[#CBBBA0] dark:border-[#1B3A44] font-extrabold text-[#084F5A] dark:text-[#7AD7DC] text-center tabular-nums"
                    >
                      {m.example}
                    </div>
                    <div>
                      <strong>لماذا تنجح؟</strong> {m.whyItWorks}
                    </div>
                    <div className="text-[#047857] dark:text-[#6EE7B7]">
                      <strong>متى نستخدمها؟</strong> {m.whenUseful}
                    </div>
                    <div className="text-[#B45309] dark:text-[#FCD34D]">
                      <strong>متى نتجنبها؟</strong> {m.whenNotUseful}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Weak Learner Parallel Rescue Track */}
            <section className="p-5 sm:p-6 rounded-2xl bg-[#ECFDF5] dark:bg-[#0F352A] border border-[#6EE7B7] dark:border-[#1E6B52] space-y-4">
              <div className="space-y-1">
                <h2 className="text-xl font-extrabold text-[#064E3B] dark:text-white">
                  المسار التأسيسي الموازي (دعم الطالب الذي يخاف الرياضيات)
                </h2>
                <p className="text-xs sm:text-sm font-bold text-[#047857] dark:text-[#6EE7B7]">
                  {WEAK_LEARNER_MATH_PATH.philosophy}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {WEAK_LEARNER_MATH_PATH.foundations.map((f) => (
                  <div
                    key={f.id}
                    className="p-4 rounded-xl bg-[#F3ECE0] dark:bg-[#081F18] border border-[#A7F3D0] dark:border-[#1E6B52] space-y-2 text-xs sm:text-sm"
                  >
                    <h3 className="font-extrabold text-[#142A2F] dark:text-white">{f.title}</h3>
                    <div>
                      <strong>المتطلب الأساسي:</strong> {f.prereq}
                    </div>
                    <div>
                      <strong>التدرج البصري:</strong> {f.concreteToAbstract}
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#EFE5D3] dark:bg-[#102B24] border border-[#CBBBA0] dark:border-[#1E6B52] space-y-1">
                      <div className="font-bold">تحدٍّ تأسيسي: {f.miniDrill}</div>
                      <button
                        type="button"
                        onClick={() =>
                          setRescueAnswersVisible((prev) => ({
                            ...prev,
                            [f.id]: !prev[f.id],
                          }))
                        }
                        className="text-xs font-extrabold text-[#047857] dark:text-[#6EE7B7] underline cursor-pointer"
                      >
                        {rescueAnswersVisible[f.id] ? 'إخفاء الإجابة' : 'اكشف الشرح المبسط'}
                      </button>
                      {rescueAnswersVisible[f.id] && (
                        <div className="text-[#047857] dark:text-[#A7F3D0] font-bold">
                          {f.miniAnswer}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ==================== 5. MATH COMPETITIONS & PUZZLES ==================== */}
        {activeTab === 'competitions' && (
          <div className="space-y-5">
            <div className="p-5 rounded-2xl bg-gradient-to-l from-[#084F5A] to-[#0B6E7A] text-white space-y-2">
              <h2 className="text-2xl font-extrabold flex items-center gap-2">
                <Trophy className="w-6 h-6 text-[#FDE68A]" aria-hidden="true" />
                <span>تحدّيات وألغاز التفكير الرياضي (Math Competitions)</span>
              </h2>
              <p className="text-sm text-[#D5F3F5]">
                مسائل أنماط ومنطق وألغاز غير نمطية لتدريب عقلك على التفكير خارج الصندوق.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MATH_COMPETITIONS.map((comp) => {
                const chosen = compAnswers[comp.id];
                const isDone = chosen !== undefined;
                const isRight = isDone && chosen === comp.correctIndex;
                return (
                  <div
                    key={comp.id}
                    className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-md bg-[#FEF3C7] text-[#92400E] dark:bg-[#362712] dark:text-[#FCD34D]">
                        {comp.category}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setCompClues((prev) => ({ ...prev, [comp.id]: !prev[comp.id] }))
                        }
                        className="text-xs font-extrabold text-[#0B6E7A] dark:text-[#56C8CE] underline cursor-pointer"
                      >
                        {compClues[comp.id] ? 'إخفاء التلميح' : 'تلميح ذكي'}
                      </button>
                    </div>
                    <h3 className="text-base font-extrabold text-[#142A2F] dark:text-white">
                      {comp.title}
                    </h3>
                    <p className="text-sm font-bold">{comp.puzzle}</p>
                    {compClues[comp.id] && (
                      <div className="p-2.5 rounded-xl bg-[#FFFBEB] dark:bg-[#231C0F] text-xs font-bold text-[#92400E] dark:text-[#FDE68A]">
                        {comp.clue}
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-2">
                      {comp.options.map((opt, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setCompAnswers((prev) => ({ ...prev, [comp.id]: idx }))
                          }
                          className={`p-2.5 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer ${
                            isDone && idx === comp.correctIndex
                              ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
                              : isDone && chosen === idx
                                ? 'bg-[#FEF2F2] border-[#EF4444] text-[#991B1B]'
                                : 'bg-[#EFE5D3] dark:bg-[#11272F] border-[#CBBBA0] dark:border-[#1B3A44] text-[#142A2F] dark:text-[#D5ECEE] hover:bg-[#DDD0B6]'
                          }`}
                        >
                          {OPTION_LETTERS_AR[idx]}) {opt}
                        </button>
                      ))}
                    </div>
                    {isDone && (
                      <div
                        className={`p-3 rounded-xl text-xs sm:text-sm font-bold ${
                          isRight
                            ? 'bg-[#ECFDF5] text-[#065F46] dark:bg-[#0F352A] dark:text-[#6EE7B7]'
                            : 'bg-[#FEF3C7] text-[#78350F] dark:bg-[#362712] dark:text-[#FDE68A]'
                        }`}
                      >
                        {comp.fullExplanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== 6. LIVE AI MATH TUTOR ==================== */}
        {activeTab === 'tutor' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <aside className="lg:col-span-4 space-y-4">
              <div className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
                <div className="flex items-center gap-2 text-[#142A2F] dark:text-white font-extrabold">
                  <Calculator className="w-5 h-5 text-[#0B6E7A]" aria-hidden="true" />
                  <span>إعدادات المعلم الذكي</span>
                </div>

                <label className="block space-y-1.5 text-xs font-bold">
                  <span>اختر الوحدة المرتبطة بسؤالك:</span>
                  <select
                    value={tutorUnitId}
                    onChange={(e) => setTutorUnitId(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#EFE5D3] dark:bg-[#0B1B21] border border-[#CBBBA0] dark:border-[#1B3A44] text-xs sm:text-sm font-bold"
                  >
                    {MATH_UNITS.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.termLabel} — {u.unitTitle}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="space-y-2">
                  <div className="text-xs font-bold">اختر أسلوب المساعدة:</div>
                  {(
                    [
                      ['guide', 'وجّهني خطوة بخطوة دون إجابة جاهزة'],
                      ['steps', 'اشرح لي خطوات الحل ولماذا'],
                      ['mistake', 'اكشف لي أين أخطأت في حلي'],
                      ['another_way', 'علّمني طريقة حل ثانية أو ذهنية'],
                      ['similar', 'أعطني مسألة شبيهة لأتدرب عليها'],
                    ] as const
                  ).map(([modeKey, label]) => (
                    <button
                      key={modeKey}
                      type="button"
                      onClick={() => setTutorMode(modeKey)}
                      className={`w-full text-right px-3 py-2 rounded-xl text-xs font-extrabold border cursor-pointer transition-colors ${
                        tutorMode === modeKey
                          ? 'bg-[#084F5A] text-white border-[#084F5A]'
                          : 'bg-[#DDD0B6] dark:bg-[#0B1B21] border-[#CBBBA0] dark:border-[#1B3A44] text-[#142A2F] dark:text-[#D5ECEE] hover:bg-[#D2C2A2]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="space-y-1.5 pt-2 border-t border-[#CBBBA0] dark:border-[#1B3A44]">
                  <div className="text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                    أسئلة سريعة للبدء:
                  </div>
                  {[
                    'كيف أقارن بين 0.4 و 0.39 بدون أن أنخدع؟',
                    'لماذا نوحد المقامات عند جمع 1/3 + 1/4؟',
                    'كيف أعرف هل أضرب أم أقسم في المسائل الكلامية؟',
                  ].map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendToTutor(q)}
                      className="w-full text-right p-2 rounded-lg bg-[#EFE5D3] dark:bg-[#10252C] border border-[#CBBBA0] dark:border-[#1B3A44] text-xs font-medium hover:bg-[#DDD0B6] cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            <section className="lg:col-span-8 flex flex-col rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] overflow-hidden min-h-[540px]">
              <div className="p-4 border-b border-[#CBBBA0] dark:border-[#1B3A44] bg-[#EFE5D3] dark:bg-[#0B1B21] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-extrabold text-sm text-[#142A2F] dark:text-white">
                  <Sparkles className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                  <span>MIHWAR AI Math Tutor · سقراطي خطوة بخطوة</span>
                </div>
                <button
                  type="button"
                  onClick={() => setTutorMessages((prev) => prev.slice(0, 1))}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#2A4247] dark:text-[#A5C6CA] hover:text-[#142A2F] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>محادثة جديدة</span>
                </button>
              </div>

              <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-[440px]">
                {tutorMessages.map((m) => (
                  <div
                    key={m.id}
                    className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                      m.role === 'user'
                        ? 'bg-[#084F5A] text-white mr-8'
                        : 'bg-[#EFE5D3] dark:bg-[#11242B] border border-[#CBBBA0] dark:border-[#2E464D] ml-8'
                    }`}
                  >
                    {m.text}
                  </div>
                ))}
                {tutorLoading && (
                  <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#EFE5D3] dark:bg-[#102B33] border border-[#CBBBA0] dark:border-[#1B3A44] text-xs font-bold text-[#084F5A] dark:text-[#7AD7DC]">
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>يفكر معك في الخطوة المناسبة...</span>
                  </div>
                )}
              </div>

              {tutorError && (
                <div className="mx-4 mb-2 p-3 rounded-xl bg-[#FEF2F2] dark:bg-[#3B1518] border border-[#FCA5A5] text-xs font-bold text-[#991B1B] dark:text-[#FCA5A5]">
                  {tutorError}
                </div>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendToTutor();
                }}
                className="p-3.5 border-t border-[#CBBBA0] dark:border-[#1B3A44] flex items-center gap-2"
              >
                <input
                  type="text"
                  value={tutorInput}
                  onChange={(e) => setTutorInput(e.target.value)}
                  placeholder="اكتب المسألة أو خطوتك التي تشك فيها هنا..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#EFE5D3] dark:bg-[#0B1B21] border border-[#CBBBA0] dark:border-[#1B3A44] text-sm"
                />
                <button
                  type="submit"
                  disabled={tutorLoading || !tutorInput.trim()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#084F5A] text-white text-sm font-extrabold hover:bg-[#0B6E7A] disabled:opacity-50 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>إرسال</span>
                </button>
              </form>
            </section>
          </div>
        )}

        {/* ==================== 7. MOCK EXAMS & COVERAGE MATRIX ==================== */}
        {activeTab === 'exams' && (
          <div className="space-y-8">
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-extrabold text-[#142A2F] dark:text-white">
                  النماذج الامتحانية الأصلية (الترم الأول · الترم الثاني · التراكمي)
                </h2>
                <div className="flex flex-wrap gap-2">
                  {MATH_MOCK_EXAMS.map((ex) => (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => setSelectedExamId(ex.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                        selectedExamId === ex.id
                          ? 'bg-[#084F5A] text-white'
                          : 'bg-[#DDD0B6] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] text-[#142A2F] dark:text-[#D5ECEE] hover:bg-[#D2C2A2]'
                      }`}
                    >
                      {ex.durationBadge}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
                <div>
                  <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-white">
                    {activeExam.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2A4247] dark:text-[#A5C6CA]">
                    {activeExam.scope}
                  </p>
                </div>

                <MathQuizBlock
                  questions={activeExam.questions}
                  answers={quizAnswers}
                  onSelectAnswer={handleSelectAnswer}
                />
              </div>
            </section>

            {/* Full 12-Unit Coverage Matrix */}
            <section className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold text-[#142A2F] dark:text-white">
                    خريطة التغطية المنهجية الكاملة (Curriculum Coverage Matrix)
                  </h2>
                  <p className="text-xs sm:text-sm text-[#2A4247] dark:text-[#A5C6CA]">
                    ربط مباشر لجميع الوحدات الـ 12 بالمهارات، التمثيلات البصرية، واستراتيجيات الحل
                  </p>
                </div>
                <a
                  href="/downloads/math-g5/MIHWAR_Math_Grade5_Coverage.xlsx"
                  download="MIHWAR_Math_Grade5_Coverage.xlsx"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#047857] text-white text-xs font-extrabold"
                >
                  <FileSpreadsheet className="w-4 h-4" aria-hidden="true" />
                  <span>تحميل جدول التغطية Excel</span>
                </a>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-right border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#084F5A] text-white">
                      <th className="p-2.5 border border-[#0B6E7A]">الفصل</th>
                      <th className="p-2.5 border border-[#0B6E7A]">الوحدة</th>
                      <th className="p-2.5 border border-[#0B6E7A]">المهارات الأساسية</th>
                      <th className="p-2.5 border border-[#0B6E7A]">التمثيل البصري</th>
                      <th className="p-2.5 border border-[#0B6E7A]">استراتيجية التفكير</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MATH_COVERAGE_MATRIX.map((row) => (
                      <tr
                        key={row.unit}
                        className="odd:bg-[#F3ECE0] even:bg-[#EFE5D3] dark:odd:bg-[#0E2027] dark:even:bg-[#11272F]"
                      >
                        <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1B3A44] font-bold whitespace-nowrap">
                          {row.term}
                        </td>
                        <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1B3A44] font-extrabold text-[#142A2F] dark:text-[#7AD7DC]">
                          {row.unit}
                        </td>
                        <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1B3A44]">
                          {row.coreSkills}
                        </td>
                        <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1B3A44]">
                          {row.visualRepresentation}
                        </td>
                        <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1B3A44]">
                          {row.mentalStrategy}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}
      </main>

      <MihwarPlatformFooter
        onSwitchMode={onSwitchMode}
        currentLabel="كتاب الرياضيات للصف الخامس"
      />
    </div>
  );
};
