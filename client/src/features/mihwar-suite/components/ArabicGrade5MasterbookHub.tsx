import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  Compass,
  Download,
  Eye,
  FileText,
  HelpCircle,
  Layers,
  Lightbulb,
  Moon,
  PenTool,
  Presentation,
  Printer,
  Puzzle,
  Search,
  ShoppingCart,
  Square,
  Sun,
  XCircle,
} from 'lucide-react';
import { useMihwarPlatform } from '../context/MihwarPlatformContext';
import {
  ARABIC_G5_PHOTOS,
  ASSESSMENT_EXAMS,
  DIFFERENCE_GAMES,
  DOWNLOADABLE_ASSETS,
  GRAMMAR_MYSTERIES,
  GrammarMysteryUnit,
  POETRY_MODULES,
  QuizQuestionItem,
  READING_MODULES,
  SPELLING_LESSONS,
  TermId,
  VOCAB_FAMILIES,
  WRITING_WORKSHOPS,
} from '../data/arabicGrade5Data';
import { MihwarBrandIcon } from './MihwarBrandIcon';
import { MihwarPlatformFooter } from './MihwarPlatformFooter';
import { PlatformLauncherBar, PlatformMode } from './PlatformLauncherBar';
import { SubscriptionAccessBar } from './SubscriptionAccessBar';

interface ArabicGrade5MasterbookHubProps {
  onSwitchMode: (mode: PlatformMode) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onJumpToThanawiyaCountry?: (country: 'egypt' | 'ksa' | 'uae') => void;
  onJumpToMarketDivision?: (division: 'agritech' | 'students' | 'bundles') => void;
}

type HubSection = 'overview' | 'grammar' | 'reading' | 'skills' | 'exams';

const OPTION_LETTERS = ['أ', 'ب', 'ج', 'د'];

const InteractiveQuizBlock: React.FC<{
  questions: QuizQuestionItem[];
  answers: Record<string, number>;
  onSelectAnswer: (qId: string, optionIdx: number) => void;
  accentLabel?: string;
}> = ({ questions, answers, onSelectAnswer, accentLabel }) => {
  return (
    <div className="space-y-4">
      {accentLabel && (
        <div className="text-sm font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
          {accentLabel}
        </div>
      )}
      {questions.map((q, qIdx) => {
        const chosen = answers[q.id];
        const isAnswered = chosen !== undefined;
        const isCorrect = isAnswered && chosen === q.correctIndex;
        return (
          <div
            key={q.id}
            className="p-4 sm:p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="text-sm sm:text-base font-extrabold text-[#142A2F] dark:text-white leading-relaxed">
                <span className="inline-block ml-1.5 text-[#084F5A] dark:text-[#56C8CE] tabular-nums">
                  {qIdx + 1}.
                </span>
                {q.question}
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
                      <span>أحسنت</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>راجع السبب</span>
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
                  }
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => onSelectAnswer(q.id, optIdx)}
                    className={`text-right px-3.5 py-2.5 rounded-xl border-2 text-sm transition-all cursor-pointer flex items-center gap-2 ${btnStyle}`}
                  >
                    <span className="font-extrabold shrink-0">
                      {OPTION_LETTERS[optIdx] ?? optIdx + 1})
                    </span>
                    <span className="flex-1">{opt}</span>
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="p-3 rounded-xl bg-[#EFE5D3] dark:bg-[#12262E] border-r-4 border-[#0B6E7A] text-xs sm:text-sm text-[#2A4247] dark:text-[#C5E4E8] leading-relaxed">
                <strong className="text-[#084F5A] dark:text-[#7AD7DC]">التفسير الذكي: </strong>
                {q.explanation}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

const SentenceFlowVisual: React.FC<{ unit: GrammarMysteryUnit }> = ({ unit }) => {
  const words = useMemo(
    () =>
      unit.sampleSentence
        .replace(/[،.؟!—–\-]/g, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 4),
    [unit.sampleSentence]
  );

  const badgeColors = [
    'border-[#084F5A] bg-[#E5F7F8] text-[#084F5A] dark:bg-[#11343D] dark:text-[#7AD7DC] dark:border-[#56C8CE]',
    'border-[#059669] bg-[#ECFDF5] text-[#065F46] dark:bg-[#0F352A] dark:text-[#6EE7B7] dark:border-[#34D399]',
    'border-[#D97706] bg-[#FFFBEB] text-[#92400E] dark:bg-[#362712] dark:text-[#FCD34D] dark:border-[#FBBF24]',
    'border-[#7C3AED] bg-[#F5F3FF] text-[#5B21B6] dark:bg-[#281C45] dark:text-[#C4B5FD] dark:border-[#A78BFA]',
  ];

  return (
    <div className="p-4 rounded-2xl bg-[#EFE5D3] dark:bg-[#0B1D23] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3">
      <div className="text-xs font-extrabold text-[#0B6E7A] dark:text-[#56C8CE]">
        المخطط البصري لتشريح الجملة
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {words.map((word, idx) => {
          const step = unit.discoverySteps[idx] ?? unit.discoverySteps[unit.discoverySteps.length - 1];
          const colorCls = badgeColors[idx % badgeColors.length];
          return (
            <div
              key={`${unit.id}-word-${idx}`}
              className={`p-3 rounded-xl border-2 text-center space-y-1.5 ${colorCls}`}
            >
              <div className="font-editorial text-xl font-extrabold">{word}</div>
              <div className="text-xs font-bold opacity-90">{step?.grammaticalLabel}</div>
              <div className="text-xs font-medium opacity-80">{step?.caseSign}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const ArabicGrade5MasterbookHub: React.FC<ArabicGrade5MasterbookHubProps> = ({
  onSwitchMode,
  isDark,
  onToggleTheme,
  onJumpToThanawiyaCountry,
  onJumpToMarketDivision,
}) => {
  const { totalCartCount, openCartDrawer } = useMihwarPlatform();
  const [activeSection, setActiveSection] = useState<HubSection>('overview');
  const [termFilter, setTermFilter] = useState<'all' | TermId>('all');
  const [selectedGrammarId, setSelectedGrammarId] = useState<string>(GRAMMAR_MYSTERIES[0].id);
  const [revealedStepsByUnit, setRevealedStepsByUnit] = useState<Record<string, number>>({});
  const [selectedGameId, setSelectedGameId] = useState<string>(DIFFERENCE_GAMES[0].id);
  const [selectedReadingId, setSelectedReadingId] = useState<string>(READING_MODULES[0].id);
  const [revealedClues, setRevealedClues] = useState<Record<string, boolean>>({});
  const [selectedPoetryId, setSelectedPoetryId] = useState<string>(POETRY_MODULES[0].id);
  const [selectedWorkshopId, setSelectedWorkshopId] = useState<string>(WRITING_WORKSHOPS[0].id);
  const [workshopDrafts, setWorkshopDrafts] = useState<Record<string, string>>({});
  const [workshopChecks, setWorkshopChecks] = useState<Record<string, boolean>>({});
  const [selectedExamId, setSelectedExamId] = useState<string>(ASSESSMENT_EXAMS[0].id);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const handleSelectAnswer = (qId: string, optionIdx: number) => {
    setQuizAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const filteredGrammar = useMemo(() => {
    if (termFilter === 'all') return GRAMMAR_MYSTERIES;
    return GRAMMAR_MYSTERIES.filter((g) => g.term === termFilter);
  }, [termFilter]);

  const activeGrammar = useMemo(() => {
    return (
      filteredGrammar.find((g) => g.id === selectedGrammarId) ??
      filteredGrammar[0] ??
      GRAMMAR_MYSTERIES[0]
    );
  }, [filteredGrammar, selectedGrammarId]);

  const activeRevealedCount = revealedStepsByUnit[activeGrammar.id] ?? 1;

  const activeGame = useMemo(
    () => DIFFERENCE_GAMES.find((g) => g.id === selectedGameId) ?? DIFFERENCE_GAMES[0],
    [selectedGameId]
  );

  const activeReading = useMemo(
    () => READING_MODULES.find((r) => r.id === selectedReadingId) ?? READING_MODULES[0],
    [selectedReadingId]
  );

  const activePoetry = useMemo(
    () => POETRY_MODULES.find((p) => p.id === selectedPoetryId) ?? POETRY_MODULES[0],
    [selectedPoetryId]
  );

  const activeWorkshop = useMemo(
    () => WRITING_WORKSHOPS.find((w) => w.id === selectedWorkshopId) ?? WRITING_WORKSHOPS[0],
    [selectedWorkshopId]
  );

  const activeExam = useMemo(
    () => ASSESSMENT_EXAMS.find((e) => e.id === selectedExamId) ?? ASSESSMENT_EXAMS[0],
    [selectedExamId]
  );

  const examStats = useMemo(() => {
    const total = activeExam.questions.length;
    let answered = 0;
    let correct = 0;
    for (const q of activeExam.questions) {
      if (quizAnswers[q.id] !== undefined) {
        answered += 1;
        if (quizAnswers[q.id] === q.correctIndex) correct += 1;
      }
    }
    return { total, answered, correct };
  }, [activeExam, quizAnswers]);

  const navTabs: Array<{ id: HubSection; label: string; Icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'overview', label: 'الكتاب والملفات الـ 5', Icon: BookOpen },
    { id: 'grammar', label: 'مختبر النحو بلا خوف', Icon: Search },
    { id: 'reading', label: 'القراءة والنصوص', Icon: Compass },
    { id: 'skills', label: 'المفردات والتعبير والإملاء', Icon: PenTool },
    { id: 'exams', label: 'الامتحانات التفاعلية', Icon: Award },
  ];

  return (
    <div
      id="arabic-g5-top"
      dir="rtl"
      className="min-h-screen flex flex-col bg-[#E8DEC8] text-[#142A2F] dark:bg-[#081418] dark:text-[#E5F2F3] font-sans transition-colors duration-200"
    >
      {/* Top Bar */}
      <header className="no-print sticky top-0 z-40 bg-[#EFE5D3]/95 dark:bg-[#0B1B21]/95 backdrop-blur-md border-b border-[#CBBBA0] dark:border-[#1B3A44]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSwitchMode('literary')}
            title="العودة للرئيسية"
            className="inline-flex items-center gap-2.5 text-[#084F5A] dark:text-[#E5F2F3] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MihwarBrandIcon className="w-9 h-9" />
            <span className="font-editorial font-bold text-2xl tracking-tight">مِحور</span>
          </button>

          <nav
            aria-label="أقسام كتاب اللغة العربية للصف الخامس"
            className="hidden lg:flex items-center gap-2 text-sm font-bold"
          >
            {navTabs.map((t) => {
              const Icon = t.Icon;
              const isActive = activeSection === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveSection(t.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#084F5A] text-white dark:bg-[#2CB1B8] dark:text-[#042126]'
                      : 'text-[#142A2F] dark:text-[#C5E4E8] hover:bg-[#DDD0B6] dark:hover:bg-[#13333D]'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {totalCartCount > 0 && (
              <button
                type="button"
                onClick={openCartDrawer}
                aria-label={`السلة (${totalCartCount})`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0B6E7A] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">{totalCartCount}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              title="طباعة الصفحة الحالية"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#CBBBA0] dark:border-[#1E404C] bg-[#F3ECE0] dark:bg-[#0E2027] text-xs font-bold text-[#142A2F] dark:text-[#7AD7DC] hover:border-[#0B6E7A] cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>طباعة</span>
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
              className="w-10 h-10 rounded-xl border border-[#CBBBA0] dark:border-[#1E404C] bg-[#F3ECE0] dark:bg-[#0E2027] text-[#142A2F] dark:text-[#7AD7DC] inline-flex items-center justify-center hover:border-[#0B6E7A] cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <PlatformLauncherBar
        currentMode="arabic_g5"
        onSwitchMode={onSwitchMode}
        onJumpToThanawiyaCountry={onJumpToThanawiyaCountry}
        onJumpToMarketDivision={onJumpToMarketDivision}
      />

      <SubscriptionAccessBar
        isCompletelyFree
        sectionTitle="كتاب اللغة العربية التفاعلي — الصف الخامس (النحو بلا خوف)"
        openPreviewSummary="مختبر النحو في 9 مهمات، ورحلات القراءة والنصوص، والتعبير، والإملاء، والامتحانات، والملفات الـ 5 متاحة مجاناً بالكامل."
        fullSubscriberSummary="شامل كتاب اللغة العربية للصف الخامس ضمن الباقة التعليمية المجانية لكل الطلاب على منصة مِحور."
      />

      {/* Mobile / Tablet Section Switcher */}
      <div className="no-print mt-4 lg:hidden border-b border-[#CBBBA0] dark:border-[#1B3A44] bg-[#EFE5D3] dark:bg-[#0B1B21]">
        <div className="max-w-7xl mx-auto px-3 py-2 flex items-center gap-2 overflow-x-auto">
          {navTabs.map((t) => {
            const Icon = t.Icon;
            const isActive = activeSection === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveSection(t.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#084F5A] text-white'
                    : 'bg-[#DDD0B6] dark:bg-[#0E2027] text-[#142A2F] dark:text-[#C5E4E8]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* SECTION 1: OVERVIEW & 5 DOWNLOADABLE FILES */}
        {activeSection === 'overview' && (
          <div className="space-y-8">
            {/* Hero */}
            <section className="rounded-3xl overflow-hidden border border-[#CFE4E6] dark:border-[#1B3A44] bg-gradient-to-l from-[#063841] via-[#084F5A] to-[#0B6E7A] text-white shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="text-xs sm:text-sm font-extrabold text-[#A5F3FC]">
                    MIHWAR ARABIC MASTERBOOK · المنهج المصري 2026–2027 · إصدار: النحو بلا خوف
                  </div>
                  <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight text-balance">
                    اللغة العربية للصف الخامس الابتدائي — تجربة مِحور التفاعلية
                  </h1>
                  <p className="text-sm sm:text-base text-[#E0F7FA] leading-relaxed">
                    لا تبدأ بالتعريفات الجافة ولا بالحفظ الأعمى! في هذا الكتاب الرقمي المستقل، يتحوّل
                    النحو إلى لعبة تحقيق من 5 خطوات بسيطة، وتُعرض القراءة والنصوص والتعبير والإملاء
                    بلغة مصرية قريبة للطفل مع التزام كامل بمنهج الوزارة (الترمين الأول والثاني).
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveSection('grammar')}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F59E0B] text-[#1F1604] font-extrabold text-sm sm:text-base hover:bg-[#FBBF24] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Search className="w-4 h-4" aria-hidden="true" />
                      <span>ابدأ مختبر «النحو بلا خوف»</span>
                    </button>
                    <a
                      href="#downloads-center"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/15 border border-white/30 text-white font-extrabold text-sm sm:text-base hover:bg-white/25 transition-colors whitespace-nowrap"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>تنزيل الكتب PDF و PPTX (5 ملفات)</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-2xl overflow-hidden border-2 border-white/25 bg-[#04282F] shadow-lg aspect-[4/3]">
                    <img
                      src={ARABIC_G5_PHOTOS.cover}
                      alt="غلاف كتاب مِحور للغة العربية الصف الخامس الابتدائي"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 5 Tangible Downloadable Deliverables Center */}
            <section id="downloads-center" className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#142A2F] dark:text-white">
                    مركز التنزيلات الرسمية (PDF للطباعة + PowerPoint للشرح الأونلاين)
                  </h2>
                  <p className="text-sm text-[#2A4247] dark:text-[#B4D3D8] mt-1">
                    الكتب الخمسة مُصدَّرة فعلياً بدعم كامل للغة العربية (RTL) والرسوم البصرية وملاحظات المدرس.
                  </p>
                </div>
                <span className="text-xs font-bold text-[#047857] dark:text-[#6EE7B7]">
                  5 ملفات جاهزة للتنزيل المباشر
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {DOWNLOADABLE_ASSETS.map((asset) => {
                  const isPptx = asset.format === 'PPTX';
                  return (
                    <div
                      key={asset.id}
                      className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] flex flex-col justify-between gap-4 shadow-2xs"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 text-xs font-extrabold px-2.5 py-1 rounded-md ${
                              isPptx
                                ? 'bg-[#FFF7ED] text-[#C2410C] dark:bg-[#3A2010] dark:text-[#FDBA74]'
                                : 'bg-[#ECFDF5] text-[#047857] dark:bg-[#0F352A] dark:text-[#6EE7B7]'
                            }`}
                          >
                            {isPptx ? (
                              <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
                            ) : (
                              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                            <span>{asset.format}</span>
                          </span>
                          <span className="text-xs font-bold text-[#2A4247] dark:text-[#9FC2C7]">
                            {asset.pageOrSlideEstimate}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-extrabold text-[#142A2F] dark:text-white">
                          {asset.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#2A4247] dark:text-[#B4D3D8] leading-relaxed">
                          {asset.description}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-[#CBBBA0] dark:border-[#1B3A44] flex items-center justify-between gap-2">
                        <span className="text-xs font-mono text-[#2A4247] dark:text-[#8FB9C0] truncate" dir="ltr">
                          {asset.fileName}
                        </span>
                        <a
                          href={asset.href}
                          download={asset.fileName}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B6E7A] text-white text-xs font-extrabold hover:bg-[#085964] transition-colors shrink-0 whitespace-nowrap"
                        >
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>تحميل</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* MIHWAR Philosophy & Curriculum Overview */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
                <div className="flex items-center gap-2 text-[#084F5A] dark:text-[#7AD7DC]">
                  <Lightbulb className="w-5 h-5" aria-hidden="true" />
                  <h2 className="text-lg font-extrabold">خطة المحقق النحوي في 5 أسئلة</h2>
                </div>
                <p className="text-sm text-[#2A4247] dark:text-[#B4D3D8]">
                  بدلاً من حفظ التعريفات الصعبة، علّمنا الطالب أن يتعامل مع أي جملة جديدة بهذه الأسئلة الخمسة:
                </p>
                <ol className="space-y-2.5 text-sm">
                  {[
                    ['1. الجملة بدأت بإيه؟', 'لتحديد هل هي جملة اسمية أم فعلية.'],
                    ['2. مين اللي عمل الفعل؟', 'لاكتشاف الفاعل (أو المبتدأ في الجملة الاسمية).'],
                    ['3. الفعل وقع على إيه؟', 'لاكتشاف المفعول به (أو الخبر الذي يكمل المعنى).'],
                    ['4. عدد الكلمة إيه؟', 'مفرد، مثنى، أم نوع من أنواع الجموع الثلاثة؟'],
                    ['5. علامة الإعراب المناسبة إيه؟', 'رفع (ضمة/ألف/واو) · نصب (فتحة/ياء/كسرة) · جر (كسرة/ياء).'],
                  ].map(([q, ans]) => (
                    <li
                      key={q}
                      className="p-3 rounded-xl bg-[#EFE5D3] dark:bg-[#11272F] border border-[#CBBBA0] dark:border-[#1E404C]"
                    >
                      <strong className="text-[#084F5A] dark:text-[#7AD7DC]">{q}</strong>{' '}
                      <span className="text-[#2A4247] dark:text-[#C5E4E8]">← {ans}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
                <div className="flex items-center gap-2 text-[#059669] dark:text-[#6EE7B7]">
                  <Layers className="w-5 h-5" aria-hidden="true" />
                  <h2 className="text-lg font-extrabold">التغطية الرسمية لمنهج الصف الخامس 2026–2027</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div className="p-3.5 rounded-xl bg-[#E5F7F8] dark:bg-[#11333C] border border-[#B2DFE3] dark:border-[#1F5461]">
                    <div className="font-extrabold text-[#084F5A] dark:text-[#7AD7DC] mb-1">
                      النحو — الترم الأول (5 مهمات)
                    </div>
                    <ul className="space-y-1 text-xs sm:text-sm text-[#173B42] dark:text-[#D5ECEE]">
                      <li>• الجملة الاسمية والفعلية</li>
                      <li>• الفاعل والمفعول به</li>
                      <li>• المثنى وعلاماته</li>
                      <li>• أنواع الجموع الثلاثة</li>
                      <li>• علامات الرفع (الضمة/الألف/الواو)</li>
                    </ul>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#ECFDF5] dark:bg-[#0F352A] border border-[#A7F3D0] dark:border-[#1E6B52]">
                    <div className="font-extrabold text-[#065F46] dark:text-[#6EE7B7] mb-1">
                      النحو — الترم الثاني (4 مهمات)
                    </div>
                    <ul className="space-y-1 text-xs sm:text-sm text-[#173B42] dark:text-[#D5ECEE]">
                      <li>• علامات نصب المفعول به (بما فيها الكسرة!)</li>
                      <li>• حروف الجر والاسم المجرور</li>
                      <li>• المفعول المطلق (مؤكد / مبين)</li>
                      <li>• المضاف والمضاف إليه</li>
                    </ul>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#14252B] border border-[#CBBBA0] dark:border-[#243E47] text-xs sm:text-sm text-[#2A4247] dark:text-[#C5E4E8]">
                  <strong>بقية الفروع مدمجة بالكامل:</strong> 4 رحلات قراءة وفهم، 3 نصوص شعرية، 3
                  عائلات مفردات، 3 ورش تعبير كتابي، 4 قواعد إملاء، و3 امتحانات شاملة.
                </div>
              </div>
            </section>
          </div>
        )}

        {/* SECTION 2: GRAMMAR DETECTIVE LAB */}
        {activeSection === 'grammar' && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142A2F] dark:text-white">
                  مختبر «النحو بلا خوف» — 9 مهمات تحقيق
                </h1>
                <p className="text-sm text-[#2A4247] dark:text-[#B4D3D8] mt-1">
                  اختر المهمة، اقرأ الحكاية، اكشف خطوات التحقيق خطوة بخطوة، ثم قارن بين القاعدة الرسمية وشرح مِحور.
                </p>
              </div>

              <div className="flex items-center gap-2">
                {(
                  [
                    ['all', 'كل الترمين (9)'],
                    ['term1', 'الترم الأول (5)'],
                    ['term2', 'الترم الثاني (4)'],
                  ] as const
                ).map(([tId, label]) => (
                  <button
                    key={tId}
                    type="button"
                    onClick={() => setTermFilter(tId)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer whitespace-nowrap ${
                      termFilter === tId
                        ? 'bg-[#084F5A] text-white'
                        : 'bg-[#DDD0B6] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] text-[#142A2F] dark:text-[#C5E4E8] hover:bg-[#D2C2A2]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* 9 Missions Selector Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {filteredGrammar.map((unit) => {
                const isSelected = activeGrammar.id === unit.id;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => setSelectedGrammarId(unit.id)}
                    className={`text-right p-3.5 rounded-xl border-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#F3ECE0] dark:bg-[#0E2027] border-[#0B6E7A] dark:border-[#56C8CE] shadow-xs'
                        : 'bg-[#EFE5D3] dark:bg-[#0B1B21] border-[#CBBBA0] dark:border-[#1B3A44] hover:border-[#2CB1B8]'
                    }`}
                  >
                    <div className="text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                      المهمة {unit.order} · {unit.term === 'term1' ? 'الترم الأول' : 'الترم الثاني'}
                    </div>
                    <div className="text-sm font-extrabold text-[#142A2F] dark:text-white mt-0.5">
                      {unit.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Grammar Mission Workspace */}
            <article className="space-y-6">
              {/* Hook Story & Puzzle */}
              <div className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                  <div className={`${activeGrammar.hookImage ? 'lg:col-span-8' : 'lg:col-span-12'} space-y-3`}>
                    <div className="text-xs font-extrabold text-[#0B6E7A] dark:text-[#56C8CE]">
                      {activeGrammar.termLabel} · {activeGrammar.mysteryTitle}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#142A2F] dark:text-white">
                      {activeGrammar.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#142A2F] dark:text-[#D5ECEE] leading-relaxed bg-[#EFE5D3] dark:bg-[#11272F] p-4 rounded-xl border-r-4 border-[#0B6E7A]">
                      {activeGrammar.mihwarHookStory}
                    </p>
                    <div className="p-3.5 rounded-xl bg-[#FFFBEB] dark:bg-[#362712] border border-[#FCD34D] dark:border-[#92400E] text-sm font-extrabold text-[#92400E] dark:text-[#FCD34D]">
                      لغز المحقق: {activeGrammar.puzzleQuestion}
                    </div>
                  </div>
                  {activeGrammar.hookImage && (
                    <div className="lg:col-span-4 space-y-1.5">
                      <div className="rounded-2xl overflow-hidden border border-[#CBBBA0] dark:border-[#1B3A44] aspect-[4/3]">
                        <img
                          src={activeGrammar.hookImage}
                          alt={activeGrammar.hookImageCaption ?? activeGrammar.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      {activeGrammar.hookImageCaption && (
                        <p className="text-xs text-[#2A4247] dark:text-[#9FC2C7] text-center">
                          {activeGrammar.hookImageCaption}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-[#063841] text-white text-center font-editorial text-2xl sm:text-3xl font-bold">
                  «{activeGrammar.sampleSentence}»
                </div>

                <SentenceFlowVisual unit={activeGrammar} />
              </div>

              {/* Interactive Step-by-Step Discovery */}
              <div className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-white">
                    تحقيق الجملة خطوة بخطوة (اكتشف بنفسك)
                  </h3>
                  <div className="flex items-center gap-2">
                    {activeRevealedCount < activeGrammar.discoverySteps.length && (
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedStepsByUnit((prev) => ({
                            ...prev,
                            [activeGrammar.id]: activeRevealedCount + 1,
                          }))
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B6E7A] text-white text-xs font-extrabold hover:bg-[#085964] cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>اكشف الخطوة التالية</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedStepsByUnit((prev) => ({
                          ...prev,
                          [activeGrammar.id]: activeGrammar.discoverySteps.length,
                        }))
                      }
                      className="px-3.5 py-2 rounded-xl bg-[#DDD0B6] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1E404C] text-xs font-extrabold text-[#142A2F] dark:text-[#7AD7DC] hover:bg-[#D2C2A2] dark:hover:bg-[#13333D] cursor-pointer"
                    >
                      عرض كل الخطوات
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {activeGrammar.discoverySteps.slice(0, activeRevealedCount).map((step, sIdx) => (
                    <div
                      key={sIdx}
                      className="grid grid-cols-1 md:grid-cols-12 gap-3 p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#11252C] border border-[#CBBBA0] dark:border-[#1E404C] items-center"
                    >
                      <div className="md:col-span-4 space-y-1">
                        <div className="text-xs font-extrabold text-[#0B6E7A] dark:text-[#56C8CE]">
                          الخطوة {sIdx + 1} · سؤال المحقق
                        </div>
                        <div className="text-sm font-extrabold text-[#142A2F] dark:text-white">
                          {step.questionPrompt}
                        </div>
                      </div>
                      <div className="md:col-span-3 text-xs text-[#2A4247] dark:text-[#B4D3D8]">
                        <strong>تلميح:</strong> {step.studentHint}
                      </div>
                      <div className="md:col-span-3 text-sm font-extrabold text-[#065F46] dark:text-[#6EE7B7]">
                        الاكتشاف: {step.discoveredAnswer}
                      </div>
                      <div className="md:col-span-2 text-left md:text-right">
                        <div className="text-xs font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                          {step.grammaticalLabel}
                        </div>
                        <div className="text-xs text-[#059669] dark:text-[#6EE7B7] font-bold">
                          {step.caseSign}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official MOE Rule vs MIHWAR Method */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border-2 border-[#084F5A] dark:border-[#56C8CE] space-y-2">
                  <div className="text-xs font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                    القاعدة الرسمية (منهج وزارة التربية والتعليم 2026–2027)
                  </div>
                  <p className="text-sm sm:text-base font-bold text-[#142A2F] dark:text-white leading-relaxed">
                    {activeGrammar.officialMoeRule}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#ECFDF5] dark:bg-[#0F352A] border-2 border-[#059669] dark:border-[#34D399] space-y-2">
                  <div className="text-xs font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                    أسلوب مِحور المبتكر (بالعامية المصرية البسيطة)
                  </div>
                  <p className="text-sm sm:text-base text-[#064E3B] dark:text-[#D1FAE5] leading-relaxed">
                    {activeGrammar.mihwarSimpleExplanation}
                  </p>
                </div>
              </div>

              {/* Examples Table */}
              <div className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3 overflow-x-auto">
                <h3 className="text-base sm:text-lg font-extrabold text-[#142A2F] dark:text-white">
                  أمثلة واقعية مُحلَّلة (إعراب دون خوف)
                </h3>
                <table className="w-full text-right text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#084F5A] text-white">
                      <th className="p-3 rounded-tr-xl">الجملة</th>
                      <th className="p-3">الكلمة</th>
                      <th className="p-3">الوظيفة النحوية</th>
                      <th className="p-3">العلامة</th>
                      <th className="p-3 rounded-tl-xl">لماذا اخترناها؟</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeGrammar.examples.map((ex, i) => (
                      <tr
                        key={i}
                        className="border-b border-[#CBBBA0] dark:border-[#1B3A44] odd:bg-[#F3ECE0] even:bg-[#EFE5D3] dark:odd:bg-[#0E2027] dark:even:bg-[#11252D]"
                      >
                        <td className="p-3 font-editorial text-base font-bold text-[#142A2F] dark:text-white">{ex.sentence}</td>
                        <td className="p-3 font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                          {ex.targetWord}
                        </td>
                        <td className="p-3 font-bold text-[#142A2F] dark:text-white">{ex.wordRole}</td>
                        <td className="p-3 font-extrabold text-[#059669] dark:text-[#6EE7B7]">
                          {ex.caseMark}
                        </td>
                        <td className="p-3 text-xs sm:text-sm text-[#2A4247] dark:text-[#B4D3D8]">
                          {ex.whyThisMark}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Trap & Comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#FFF7ED] dark:bg-[#2F1D10] border border-[#EA580C]/50 space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C2410C] dark:text-[#FDBA74]">
                    <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                    <span>فخ الامتحان المشهور وكيف تتفاداه</span>
                  </div>
                  <div className="text-sm text-[#991B1B] dark:text-[#FCA5A5] line-through">
                    {activeGrammar.commonMistakeTrap.wrongSentence}
                  </div>
                  <div className="text-xs sm:text-sm text-[#7C2D12] dark:text-[#FED7AA]">
                    <strong>السبب:</strong> {activeGrammar.commonMistakeTrap.whyStudentsFallForIt}
                  </div>
                  <div className="text-sm font-extrabold text-[#065F46] dark:text-[#6EE7B7]">
                    الصواب: {activeGrammar.commonMistakeTrap.correctSentence} (
                    {activeGrammar.commonMistakeTrap.quickRuleFix})
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#F5F3FF] dark:bg-[#1E1633] border border-[#7C3AED]/40 space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#6D28D9] dark:text-[#C4B5FD]">
                    <Puzzle className="w-4 h-4" aria-hidden="true" />
                    <span>{activeGrammar.comparisonPair.title}</span>
                  </div>
                  <div className="text-sm">
                    <strong>أ)</strong> {activeGrammar.comparisonPair.exampleA} ←{' '}
                    <span className="font-bold text-[#084F5A] dark:text-[#7AD7DC]">
                      {activeGrammar.comparisonPair.roleA}
                    </span>
                  </div>
                  <div className="text-sm">
                    <strong>ب)</strong> {activeGrammar.comparisonPair.exampleB} ←{' '}
                    <span className="font-bold text-[#059669] dark:text-[#6EE7B7]">
                      {activeGrammar.comparisonPair.roleB}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm text-[#5B21B6] dark:text-[#DDD6FE] font-bold pt-1">
                    الفيصل: {activeGrammar.comparisonPair.clueToDistinguish}
                  </div>
                </div>
              </div>

              {/* Exercises for this Grammar Unit */}
              <InteractiveQuizBlock
                questions={activeGrammar.exercises}
                answers={quizAnswers}
                onSelectAnswer={handleSelectAnswer}
                accentLabel={`تدريبات تفاعلية على المهمة ${activeGrammar.order}:`}
              />
            </article>

            {/* 6 Difference Comparison Games */}
            <section className="pt-6 border-t border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#142A2F] dark:text-white">
                  ألعاب اكتشاف الفروق الستة (لا خلط بعد اليوم)
                </h2>
                <p className="text-sm text-[#2A4247] dark:text-[#B4D3D8] mt-1">
                  اختر أي لعبة للمقارنة المباشرة وحل التحدي السريع.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {DIFFERENCE_GAMES.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedGameId(g.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer ${
                      activeGame.id === g.id
                        ? 'bg-[#6D28D9] text-white'
                        : 'bg-[#DDD0B6] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] text-[#142A2F] dark:text-[#C5E4E8] hover:bg-[#D2C2A2]'
                    }`}
                  >
                    {g.title}
                  </button>
                ))}
              </div>

              <div className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
                <div className="text-sm font-bold text-[#2A4247] dark:text-[#B4D3D8]">
                  {activeGame.subtitle}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#ECFAFB] dark:bg-[#11333C] border border-[#8AD4DB] dark:border-[#1E5966] space-y-1.5">
                    <div className="font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                      {activeGame.leftConcept.name}
                    </div>
                    <div className="text-xs sm:text-sm">
                      <strong>كيف تصيده؟</strong> {activeGame.leftConcept.howToSpot}
                    </div>
                    <div className="text-sm font-editorial font-bold pt-1">
                      «{activeGame.leftConcept.example}» · الكلمة:{' '}
                      <span className="underline">{activeGame.leftConcept.highlightWord}</span>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-[#ECFDF5] dark:bg-[#0F352A] border border-[#6EE7B7] dark:border-[#1E6B52] space-y-1.5">
                    <div className="font-extrabold text-[#065F46] dark:text-[#6EE7B7]">
                      {activeGame.rightConcept.name}
                    </div>
                    <div className="text-xs sm:text-sm">
                      <strong>كيف تصيده؟</strong> {activeGame.rightConcept.howToSpot}
                    </div>
                    <div className="text-sm font-editorial font-bold pt-1">
                      «{activeGame.rightConcept.example}» · الكلمة:{' '}
                      <span className="underline">{activeGame.rightConcept.highlightWord}</span>
                    </div>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#13252C] border-r-4 border-[#B45309] text-sm font-bold text-[#78350F] dark:text-[#FCD34D]">
                  القاعدة الذهبية الفاصلة: {activeGame.middleRule}
                </div>

                <InteractiveQuizBlock
                  questions={activeGame.miniChallenges}
                  answers={quizAnswers}
                  onSelectAnswer={handleSelectAnswer}
                />
              </div>
            </section>
          </div>
        )}

        {/* SECTION 3: READING & POETRY */}
        {activeSection === 'reading' && (
          <div className="space-y-10">
            {/* Reading Modules */}
            <section className="space-y-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142A2F] dark:text-white">
                  القراءة والفهم والاستنتاج من السياق
                </h1>
                <p className="text-sm text-[#2A4247] dark:text-[#B4D3D8] mt-1">
                  رحلات ومواقف حقيقية بالصور، مع تدريب الطفل على تخمين معنى الكلمة من الجملة قبل كشف الإجابة.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {READING_MODULES.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedReadingId(r.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer ${
                      activeReading.id === r.id
                        ? 'bg-[#084F5A] text-white'
                        : 'bg-[#DDD0B6] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] text-[#142A2F] dark:text-[#C5E4E8] hover:bg-[#D2C2A2]'
                    }`}
                  >
                    {r.lessonTitle}
                  </button>
                ))}
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-5">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                  <div className="lg:col-span-5 space-y-1.5">
                    <div className="rounded-2xl overflow-hidden border border-[#CBBBA0] dark:border-[#1B3A44] aspect-[4/3]">
                      <img
                        src={activeReading.image}
                        alt={activeReading.imageCaption}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <p className="text-xs text-center text-[#2A4247] dark:text-[#9FC2C7]">
                      {activeReading.imageCaption}
                    </p>
                  </div>
                  <div className="lg:col-span-7 space-y-3">
                    <div className="text-xs font-extrabold text-[#0B6E7A] dark:text-[#56C8CE]">
                      {activeReading.axisTitle} · {activeReading.lessonType}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#142A2F] dark:text-white">
                      {activeReading.lessonTitle}
                    </h2>
                    <p className="text-sm text-[#142A2F] dark:text-[#C5E4E8] leading-relaxed bg-[#EFE5D3] dark:bg-[#11272F] p-3.5 rounded-xl border border-[#CBBBA0] dark:border-[#1E404C]">
                      {activeReading.mihwarJourneyIntro}
                    </p>
                    <div className="font-editorial text-base sm:text-lg leading-loose space-y-3 text-[#142A2F] dark:text-[#E5F2F3]">
                      {activeReading.passageParagraphs.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Context Clues Interactive Cards */}
                <div className="space-y-3">
                  <h3 className="text-base font-extrabold text-[#142A2F] dark:text-white">
                    مفاتيح السياق (خَمّن المعنى بنفسك أولاً ثم اضغط للكشف)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activeReading.contextClues.map((clue) => {
                      const clueKey = `${activeReading.id}-${clue.word}`;
                      const isShown = !!revealedClues[clueKey];
                      return (
                        <div
                          key={clue.word}
                          className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#11252C] border border-[#CBBBA0] dark:border-[#1E404C] space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-base font-extrabold text-[#142A2F] dark:text-[#7AD7DC]">
                              «{clue.word}»
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedClues((prev) => ({ ...prev, [clueKey]: !prev[clueKey] }))
                              }
                              className="px-2.5 py-1 rounded-lg bg-[#0B6E7A] text-white text-xs font-bold cursor-pointer"
                            >
                              {isShown ? 'إخفاء' : 'اكشف المعنى'}
                            </button>
                          </div>
                          <div className="text-xs text-[#2A4247] dark:text-[#B4D3D8]">
                            الجملة: {clue.sentenceInText}
                          </div>
                          {isShown && (
                            <div className="p-2.5 rounded-lg bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1E404C] text-xs sm:text-sm space-y-1">
                              <div>
                                <strong className="text-[#059669] dark:text-[#6EE7B7]">المعنى:</strong>{' '}
                                {clue.meaning}
                                {clue.opposite ? ` · المضاد: ${clue.opposite}` : ''}
                              </div>
                              <div className="text-[#2A4247] dark:text-[#9FC2C7]">
                                <strong>سر الاستنتاج:</strong> {clue.discoveryTip}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Main Idea & Supporting Details */}
                <div className="p-4 rounded-xl bg-[#ECFDF5] dark:bg-[#0F352A] border border-[#A7F3D0] dark:border-[#1E6B52] space-y-2">
                  <div className="text-sm font-extrabold text-[#065F46] dark:text-[#6EE7B7]">
                    الفكرة الرئيسية: {activeReading.mainIdea}
                  </div>
                  <ul className="list-disc pr-5 text-xs sm:text-sm text-[#1F4E43] dark:text-[#D1FAE5] space-y-1">
                    {activeReading.supportingDetails.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>

                <InteractiveQuizBlock
                  questions={activeReading.questions}
                  answers={quizAnswers}
                  onSelectAnswer={handleSelectAnswer}
                  accentLabel="أسئلة الفهم والاستنتاج:"
                />
              </div>
            </section>

            {/* Poetry Modules */}
            <section className="pt-6 border-t border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#142A2F] dark:text-white">
                  النصوص الأدبية والشعر
                </h2>
                <p className="text-sm text-[#2A4247] dark:text-[#B4D3D8] mt-1">
                  تذوّق الأبيات والصور الجمالية بلغة بسيطة تلامس خيال الطفل.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {POETRY_MODULES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPoetryId(p.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer ${
                      activePoetry.id === p.id
                        ? 'bg-[#059669] text-white'
                        : 'bg-[#DDD0B6] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] text-[#142A2F] dark:text-[#C5E4E8] hover:bg-[#D2C2A2]'
                    }`}
                  >
                    {p.title}
                  </button>
                ))}
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-extrabold text-[#142A2F] dark:text-white">
                    {activePoetry.title}
                  </h3>
                  <span className="text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                    {activePoetry.poetOrSource}
                  </span>
                </div>

                <div className="space-y-3">
                  {activePoetry.verses.map((v, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#11252C] border border-[#CBBBA0] dark:border-[#1E404C] space-y-2"
                    >
                      <div className="font-editorial text-lg sm:text-xl font-bold text-[#142A2F] dark:text-[#7AD7DC]">
                        {v.line}
                      </div>
                      <div className="text-sm text-[#142A2F] dark:text-[#E5F2F3]">
                        <strong>الشرح البسيط:</strong> {v.kidFriendlyMeaning}
                      </div>
                      <div className="text-xs sm:text-sm text-[#059669] dark:text-[#6EE7B7] font-bold">
                        الصورة الجمالية: {v.beautyImage}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#11333C] border border-[#CBBBA0] dark:border-[#1E5966] text-sm font-extrabold text-[#142A2F] dark:text-[#7AD7DC]">
                  المغزى والرسالة: {activePoetry.overallMoral}
                </div>

                <InteractiveQuizBlock
                  questions={activePoetry.questions}
                  answers={quizAnswers}
                  onSelectAnswer={handleSelectAnswer}
                />
              </div>
            </section>
          </div>
        )}

        {/* SECTION 4: VOCABULARY, WRITING & SPELLING */}
        {activeSection === 'skills' && (
          <div className="space-y-10">
            {/* Vocabulary Families */}
            <section className="space-y-4">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142A2F] dark:text-white">
                المفردات والتراكيب · التعبير الكتابي · الإملاء الذكي
              </h1>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {VOCAB_FAMILIES.map((fam) => (
                  <div
                    key={fam.id}
                    className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3"
                  >
                    <div className="text-sm font-extrabold text-[#142A2F] dark:text-[#7AD7DC]">
                      عائلة الجذر: «{fam.rootWord}»
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {fam.familyMembers.map((m) => (
                        <span
                          key={m.word}
                          className="text-xs px-2.5 py-1 rounded-lg bg-[#EFE5D3] dark:bg-[#122B33] border border-[#CBBBA0] dark:border-[#1E404C]"
                        >
                          <strong>{m.word}</strong> ({m.roleInSentence})
                        </span>
                      ))}
                    </div>
                    <div className="text-xs text-[#2A4247] dark:text-[#B4D3D8]">
                      <strong>المرادف والمضاد:</strong> «{fam.synonymPair.word}» ={' '}
                      {fam.synonymPair.synonym} × {fam.synonymPair.antonym}
                    </div>
                    {fam.contextChallenges.map((c, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-[#EFE5D3] dark:bg-[#11252C] border border-[#CBBBA0] dark:border-[#1E404C] text-xs space-y-1"
                      >
                        <div className="font-extrabold text-[#0B6E7A] dark:text-[#56C8CE]">
                          معنى «{c.sharedWord}» حسب السياق:
                        </div>
                        <div>• {c.sentenceA} ← {c.meaningA}</div>
                        <div>• {c.sentenceB} ← {c.meaningB}</div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </section>

            {/* Writing Workshops */}
            <section className="space-y-4 pt-4 border-t border-[#CBBBA0] dark:border-[#1B3A44]">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#142A2F] dark:text-white">
                ورش التعبير والكتابة الإبداعية (3 موضوعات مقررة)
              </h2>
              <div className="flex flex-wrap gap-2">
                {WRITING_WORKSHOPS.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setSelectedWorkshopId(w.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer ${
                      activeWorkshop.id === w.id
                        ? 'bg-[#B45309] text-white'
                        : 'bg-[#DDD0B6] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] text-[#142A2F] dark:text-[#C5E4E8] hover:bg-[#D2C2A2]'
                    }`}
                  >
                    {w.title}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3">
                  <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-white">
                    {activeWorkshop.modelTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2A4247] dark:text-[#B4D3D8]">
                    {activeWorkshop.goal}
                  </p>
                  <div className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#11252C] border-r-4 border-[#084F5A] space-y-2 text-sm leading-relaxed">
                    {activeWorkshop.modelText.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3">
                  <div className="text-base font-extrabold text-[#059669] dark:text-[#6EE7B7]">
                    مساحة كتابتك الموجهة
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeWorkshop.requiredElements.map((el) => {
                      const key = `${activeWorkshop.id}-${el}`;
                      const checked = !!workshopChecks[key];
                      return (
                        <button
                          key={el}
                          type="button"
                          onClick={() =>
                            setWorkshopChecks((prev) => ({ ...prev, [key]: !prev[key] }))
                          }
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                            checked
                              ? 'bg-[#ECFDF5] dark:bg-[#0F352A] border-[#10B981] text-[#065F46] dark:text-[#6EE7B7]'
                              : 'bg-[#DDD0B6] dark:bg-[#11272F] border-[#CBBBA0] dark:border-[#1E404C] text-[#142A2F] dark:text-[#C5E4E8]'
                          }`}
                        >
                          {checked ? (
                            <CheckSquare className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <Square className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          <span>{el}</span>
                        </button>
                      );
                    })}
                  </div>
                  <textarea
                    rows={6}
                    value={workshopDrafts[activeWorkshop.id] ?? ''}
                    onChange={(e) =>
                      setWorkshopDrafts((prev) => ({
                        ...prev,
                        [activeWorkshop.id]: e.target.value,
                      }))
                    }
                    placeholder={activeWorkshop.guidedPromptPlaceholder}
                    className="w-full p-3.5 rounded-xl border border-[#CBBBA0] dark:border-[#1E404C] bg-[#EFE5D3] dark:bg-[#0B1B21] text-sm text-[#142A2F] dark:text-white leading-relaxed focus:outline-none focus:border-[#0B6E7A]"
                  />
                </div>
              </div>
            </section>

            {/* Spelling Detective */}
            <section className="space-y-4 pt-4 border-t border-[#CBBBA0] dark:border-[#1B3A44]">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#142A2F] dark:text-white">
                الإملاء الذكي (اكتشف الخطأ بنفسك)
              </h2>
              <div className="space-y-4">
                {SPELLING_LESSONS.map((sp) => (
                  <div
                    key={sp.id}
                    className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-white">
                        {sp.title}
                      </h3>
                      <span className="text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                        {sp.term === 'term1' ? 'الترم الأول' : 'الترم الثاني'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-xl bg-[#FFF7ED] dark:bg-[#2F1D10] border border-[#EA580C]/40 text-sm space-y-1">
                        <div>
                          <strong>خطأ شائع:</strong>{' '}
                          <span className="line-through text-[#B91C1C] dark:text-[#FCA5A5]">
                            {sp.errorHuntPair.wrong}
                          </span>
                        </div>
                        <div className="text-[#065F46] dark:text-[#6EE7B7] font-extrabold">
                          الصواب: {sp.errorHuntPair.right}
                        </div>
                        <div className="text-xs text-[#7C2D12] dark:text-[#FED7AA]">
                          {sp.errorHuntPair.whyRight}
                        </div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#ECFDF5] dark:bg-[#0F352A] border border-[#10B981]/40 text-sm space-y-1">
                        <div>
                          <strong>القاعدة:</strong> {sp.officialRule}
                        </div>
                        <div className="text-xs sm:text-sm font-extrabold text-[#065F46] dark:text-[#6EE7B7]">
                          حيلة مِحور: {sp.mihwarTrick}
                        </div>
                      </div>
                    </div>

                    <InteractiveQuizBlock
                      questions={sp.questions}
                      answers={quizAnswers}
                      onSelectAnswer={handleSelectAnswer}
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* SECTION 5: INTERACTIVE EXAMS */}
        {activeSection === 'exams' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142A2F] dark:text-white">
                  الامتحانات التفاعلية الشاملة (نمط الوزارة 2026–2027)
                </h1>
                <p className="text-sm text-[#2A4247] dark:text-[#B4D3D8] mt-1">
                  اختبر نفسك في 3 تقييمات متكاملة مع التصحيح التلقائي والتفسير الفوري لكل إجابة.
                </p>
              </div>
              <div className="px-4 py-2 rounded-xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] text-sm font-extrabold text-[#142A2F] dark:text-[#7AD7DC] tabular-nums">
                الدرجة الحالية: {examStats.correct} / {examStats.total} (أجبت {examStats.answered})
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {ASSESSMENT_EXAMS.map((exam) => (
                <button
                  key={exam.id}
                  type="button"
                  onClick={() => setSelectedExamId(exam.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer ${
                    activeExam.id === exam.id
                      ? 'bg-[#084F5A] text-white'
                      : 'bg-[#DDD0B6] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] text-[#142A2F] dark:text-[#C5E4E8] hover:bg-[#D2C2A2]'
                  }`}
                >
                  {exam.title} · {exam.scopeLabel}
                </button>
              ))}
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-extrabold text-[#142A2F] dark:text-white">
                  {activeExam.readingPassageTitle}
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                  <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>الزمن المقترح: {activeExam.durationMinutes} دقيقة</span>
                </span>
              </div>
              <p className="font-editorial text-base sm:text-lg leading-loose p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#11252C] border border-[#CBBBA0] dark:border-[#1E404C]">
                {activeExam.readingPassage}
              </p>
            </div>

            <InteractiveQuizBlock
              questions={activeExam.questions}
              answers={quizAnswers}
              onSelectAnswer={handleSelectAnswer}
            />
          </div>
        )}
      </main>

      <MihwarPlatformFooter
        onSwitchMode={onSwitchMode}
        currentLabel="كتاب اللغة العربية للصف الخامس"
      />
    </div>
  );
};
