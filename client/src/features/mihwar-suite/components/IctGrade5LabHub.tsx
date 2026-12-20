import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Binary,
  BookOpen,
  Bot,
  CheckCircle2,
  Code2,
  Cpu,
  Download,
  FileSpreadsheet,
  FileText,
  FolderTree,
  Loader2,
  Lock,
  Moon,
  Network,
  Presentation,
  RotateCcw,
  Send,
  ShieldCheck,
  ShoppingCart,
  Sun,
  Terminal,
  XCircle,
} from 'lucide-react';
import { useMihwarPlatform } from '../context/MihwarPlatformContext';
import {
  ALL_ICT_QUESTIONS,
  ICT_AXES,
  ICT_COVERAGE_MATRIX,
  ICT_G5_DOWNLOADS,
  ICT_G5_IMAGES,
  ICT_MOCK_EXAMS,
  PHISHING_INSPECTOR_CASES,
  type IctQuizQuestion,
  type IctTermId,
} from '../data/ictGrade5Data';
import { MihwarBrandIcon } from './MihwarBrandIcon';
import { MihwarPlatformFooter } from './MihwarPlatformFooter';
import { PlatformLauncherBar, type PlatformMode } from './PlatformLauncherBar';
import { SubscriptionAccessBar } from './SubscriptionAccessBar';
import { IctDiagramVisual } from './ThreeSubjectsVisuals';

interface IctGrade5LabHubProps {
  onSwitchMode: (mode: PlatformMode) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onJumpToThanawiyaCountry?: (country: 'egypt' | 'ksa' | 'uae') => void;
  onJumpToMarketDivision?: (division: 'agritech' | 'students' | 'bundles') => void;
}

type IctTab = 'overview' | 'axes' | 'simulations' | 'safety' | 'tutor' | 'exams';
type IctTutorMode = 'troubleshoot' | 'steps_logic' | 'safety' | 'tool_practice' | 'binary_html';

interface IctProgressState {
  completedAxes: string[];
  quizAnswers: Record<string, number>;
}

const PROGRESS_KEY = 'mihwar_g5_ict_progress';
const LETTERS_AR = ['أ', 'ب', 'ج', 'د'];

function loadIctProgress(): IctProgressState {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return { completedAxes: [], quizAnswers: {} };
    const parsed = JSON.parse(raw) as Partial<IctProgressState>;
    return {
      completedAxes: Array.isArray(parsed.completedAxes) ? parsed.completedAxes : [],
      quizAnswers: parsed.quizAnswers && typeof parsed.quizAnswers === 'object' ? parsed.quizAnswers : {},
    };
  } catch {
    return { completedAxes: [], quizAnswers: {} };
  }
}

const IctQuizBlock: React.FC<{
  questions: IctQuizQuestion[];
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
          className="p-4 sm:p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E1A2D] border border-[#CBBBA0] dark:border-[#1E3A5F] space-y-3"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs font-extrabold text-[#0284C7] dark:text-[#38BDF8]">
                {q.levelLabel}
              </div>
              <div className="text-sm sm:text-base font-extrabold text-[#142A2F] dark:text-white leading-relaxed">
                <span className="ml-1.5 text-[#0284C7] dark:text-[#38BDF8] tabular-nums">{qIdx + 1}.</span>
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
                <span>{correct ? 'تنفيذ سليم!' : 'راجع الخطوة'}</span>
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {q.options.map((opt, idx) => {
              const isSelected = chosen === idx;
              const isRight = q.correctIndex === idx;
              let cls =
                'bg-[#EFE5D3] dark:bg-[#132238] border-[#CBBBA0] dark:border-[#1E3A5F] text-[#142A2F] dark:text-[#E2E8F0] hover:border-[#0284C7]';
              if (answered) {
                if (isRight) {
                  cls = 'bg-[#ECFDF5] dark:bg-[#0F352A] border-[#10B981] text-[#065F46] dark:text-[#6EE7B7] font-bold';
                } else if (isSelected && !isRight) {
                  cls = 'bg-[#FEF2F2] dark:bg-[#3B1518] border-[#EF4444] text-[#991B1B] dark:text-[#FCA5A5]';
                } else {
                  cls = 'opacity-70 border-[#CBBBA0] dark:border-[#1E3A5F]';
                }
              }
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSelect(q.id, idx)}
                  className={`text-right p-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer flex items-center gap-2 ${cls}`}
                >
                  <span className="w-6 h-6 rounded-md bg-[#F3ECE0] dark:bg-[#08111E] border border-current/20 inline-flex items-center justify-center text-xs font-extrabold shrink-0">
                    {LETTERS_AR[idx] ?? idx + 1}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#112238] border border-[#CBBBA0] dark:border-[#1E3A5F] space-y-1.5 text-xs sm:text-sm">
              <div>
                <strong>السبب التقني:</strong> {q.practicalReason}
              </div>
              <div className="text-[#059669] dark:text-[#34D399] font-bold">
                <strong>قاعدة الأمان الرقمي:</strong> {q.safetyTip}
              </div>
            </div>
          )}
        </div>
      );
    })}
  </div>
);

export const IctGrade5LabHub: React.FC<IctGrade5LabHubProps> = ({
  onSwitchMode,
  isDark,
  onToggleTheme,
  onJumpToThanawiyaCountry,
  onJumpToMarketDivision,
}) => {
  const { totalCartCount, openCartDrawer } = useMihwarPlatform();
  const [activeTab, setActiveTab] = useState<IctTab>('overview');
  const [termFilter, setTermFilter] = useState<'all' | IctTermId>('all');
  const [activeAxisId, setActiveAxisId] = useState<string>(ICT_AXES[0].id);
  const [progress, setProgress] = useState<IctProgressState>(loadIctProgress);
  const [selectedExamId, setSelectedExamId] = useState<string>(ICT_MOCK_EXAMS[0].id);

  // Interactive Simulations state
  const [decimalValue, setDecimalValue] = useState<number>(13);
  const [useEthernet, setUseEthernet] = useState<boolean>(true);
  const [htmlH1, setHtmlH1] = useState<string>('مشروع حماية نهر النيل - الصف الخامس');
  const [htmlH2, setHtmlH2] = useState<string>('مصادر موثوقة من بنك المعرفة المصري EKB');
  const [htmlPara, setHtmlPara] = useState<string>(
    'تعلّمت اليوم استخدام النظام الثنائي 0/1 وبناء صفحة ويب آمنة بلغة HTML.'
  );

  // Interactive Folder Organizer simulation
  const [filePlacements, setFilePlacements] = useState<Record<string, string>>({
    'nile_photo.jpg': 'desktop',
    'science_report.docx': 'desktop',
    'ekb_links.txt': 'desktop',
  });

  // Phishing Lab interactive state
  const [phishingVotes, setPhishingVotes] = useState<Record<string, 'safe' | 'suspicious'>>({});

  // Live Gemini AI ICT Tutor state
  const [tutorMode, setTutorMode] = useState<IctTutorMode>('troubleshoot');
  const [tutorAxisId, setTutorAxisId] = useState<string>(ICT_AXES[0].id);
  const [tutorInput, setTutorInput] = useState<string>('');
  const [tutorLoading, setTutorLoading] = useState<boolean>(false);
  const [tutorError, setTutorError] = useState<string | null>(null);
  const [tutorMessages, setTutorMessages] = useState<
    { id: string; role: 'user' | 'assistant'; text: string }[]
  >([
    {
      id: 'ict-tutor-welcome',
      role: 'assistant',
      text: 'أهلاً بك في معمل مِحور للـ ICT! اسألني عن الأعطال، أو النظام الثنائي (0/1)، أو HTML، أو كشف المواقع الاحتيالية. تذكير مهم للأمان: لا تكتب أبداً كلمة مرورك الحقيقية أو أي معلومات شخصية هنا!',
    },
  ]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota errors
    }
  }, [progress]);

  const filteredAxes = useMemo(
    () => (termFilter === 'all' ? ICT_AXES : ICT_AXES.filter((a) => a.term === termFilter)),
    [termFilter]
  );

  const activeAxis = useMemo(
    () => ICT_AXES.find((a) => a.id === activeAxisId) ?? ICT_AXES[0],
    [activeAxisId]
  );

  const activeExam = useMemo(
    () => ICT_MOCK_EXAMS.find((e) => e.id === selectedExamId) ?? ICT_MOCK_EXAMS[0],
    [selectedExamId]
  );

  const examQuestions = useMemo(
    () => ALL_ICT_QUESTIONS.filter((q) => activeExam.questionIds.includes(q.id)),
    [activeExam]
  );

  const scoreSummary = useMemo(() => {
    let answered = 0;
    let correct = 0;
    const weakAxes: string[] = [];
    for (const a of ICT_AXES) {
      let aAns = 0;
      let aCor = 0;
      for (const q of a.questions) {
        if (progress.quizAnswers[q.id] !== undefined) {
          answered += 1;
          aAns += 1;
          if (progress.quizAnswers[q.id] === q.correctIndex) {
            correct += 1;
            aCor += 1;
          }
        }
      }
      if (aAns > 0 && aCor < aAns) {
        weakAxes.push(`${a.axisCode}: ${a.title}`);
      }
    }
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    return { answered, total: ALL_ICT_QUESTIONS.length, correct, accuracy, weakAxes };
  }, [progress.quizAnswers]);

  const binaryString = useMemo(
    () => Math.max(0, Math.min(255, Math.round(decimalValue))).toString(2).padStart(8, '0'),
    [decimalValue]
  );

  const handleToggleBit = (bitWeight: number) => {
    setDecimalValue((prev) => {
      const clamped = Math.max(0, Math.min(255, Math.round(prev)));
      return clamped ^ bitWeight;
    });
  };

  const handleSelectQuiz = (qId: string, idx: number) => {
    setProgress((prev) => ({
      ...prev,
      quizAnswers: { ...prev.quizAnswers, [qId]: idx },
    }));
  };

  const toggleAxisCompleted = (axisId: string) => {
    setProgress((prev) => {
      const exists = prev.completedAxes.includes(axisId);
      return {
        ...prev,
        completedAxes: exists
          ? prev.completedAxes.filter((id) => id !== axisId)
          : [...prev.completedAxes, axisId],
      };
    });
  };

  const handleSendTutor = async () => {
    const trimmed = tutorInput.trim();
    if (!trimmed || tutorLoading) return;
    const chosenAxis = ICT_AXES.find((a) => a.id === tutorAxisId) ?? activeAxis;

    const nextMessages = [
      ...tutorMessages,
      { id: `u-${Date.now()}`, role: 'user' as const, text: trimmed },
    ];
    setTutorMessages(nextMessages);
    setTutorInput('');
    setTutorError(null);
    setTutorLoading(true);

    try {
      const resp = await fetch('/api/ict-tutor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          mode: tutorMode,
          lessonContext: `${chosenAxis.axisCode}: ${chosenAxis.title}`,
          history: nextMessages.slice(-8).map((m) => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            text: m.text,
          })),
        }),
      });
      const data = (await resp.json()) as { reply?: string; error?: string };
      if (!resp.ok || !data.reply) {
        throw new Error(data.error ?? 'تعذر الاتصال بمعلم التكنولوجيا الذكي.');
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
    <div dir="rtl" className="min-h-screen flex flex-col bg-[#E8DEC8] dark:bg-[#08111E] text-[#142A2F] dark:text-[#E2E8F0] transition-colors">
      <header className="sticky top-0 z-30 border-b border-[#CBBBA0] dark:border-[#1E3A5F] bg-[#EFE5D3]/95 dark:bg-[#0B1728]/95 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <MihwarBrandIcon className="w-9 h-9 shrink-0" />
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-extrabold text-[#0369A1] dark:text-white truncate">
                MIHWAR ICT DIGITAL SKILLS LAB · تكنولوجيا خامسة
              </h1>
              <p className="text-xs text-[#2A4247] dark:text-[#38BDF8] truncate">
                تكنولوجيا المعلومات والاتصالات – تعلم التكنولوجيا بالممارسة (4 محاور كاملة 2026–2027)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#DDD0B6] dark:bg-[#0F2942] border border-[#CBBBA0] dark:border-[#1E3A5F] text-xs font-extrabold tabular-nums">
              <Cpu className="w-4 h-4 text-[#0284C7]" />
              <span>الإنجاز: {progress.completedAxes.length}/{ICT_AXES.length}</span>
            </div>
            {totalCartCount > 0 && (
              <button
                type="button"
                onClick={openCartDrawer}
                aria-label={`السلة (${totalCartCount})`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0284C7] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">{totalCartCount}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="تبديل الوضع الليلي والنهاري"
              className="p-2 rounded-xl border border-[#CBBBA0] dark:border-[#1E3A5F] bg-[#F3ECE0] dark:bg-[#0E1A2D] cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <PlatformLauncherBar
        currentMode="ict_g5"
        onSwitchMode={onSwitchMode}
        onJumpToThanawiyaCountry={onJumpToThanawiyaCountry}
        onJumpToMarketDivision={onJumpToMarketDivision}
      />

      <SubscriptionAccessBar
        isCompletelyFree
        sectionTitle="مختبر تكنولوجيا المعلومات والاتصالات — الصف الخامس"
        openPreviewSummary="المحاور التفاعلية الأربعة ومعمل Binary و HTML ومختبر الأمان السيبراني والملفات الـ 8 مفتوحة مجاناً بالكامل."
        fullSubscriberSummary="شامل معمل تكنولوجيا الصف الخامس ضمن الباقة التعليمية المجانية لكل الطلاب على منصة مِحور."
      />

      <nav className="mt-4 border-b border-[#CBBBA0] dark:border-[#1E3A5F] bg-[#EFE5D3] dark:bg-[#0B1728]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto py-2.5">
          {(
            [
              ['overview', 'الواجهة والملفات الـ 8', BookOpen],
              ['axes', 'المحاور الأربعة (A–H)', Terminal],
              ['simulations', 'المعمل العملي (Binary / HTML / LAN)', Code2],
              ['safety', 'مختبر الأمان وكشف التصيد', ShieldCheck],
              ['tutor', 'معلم التكنولوجيا الذكي AI', Bot],
              ['exams', 'الاختبارات ومصفوفة المنهج', Award],
            ] as const
          ).map(([tabKey, label, Icon]) => (
            <button
              key={tabKey}
              type="button"
              onClick={() => setActiveTab(tabKey)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer transition-colors ${
                activeTab === tabKey
                  ? 'bg-[#0284C7] text-white shadow-xs'
                  : 'bg-[#DDD0B6] dark:bg-[#132238] text-[#142A2F] dark:text-[#7DD3FC] hover:bg-[#D2C2A2]'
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
            <section className="rounded-3xl bg-gradient-to-l from-[#0F172A] via-[#0369A1] to-[#4338CA] text-white p-6 sm:p-8 shadow-md grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-6 items-center">
              <div className="space-y-4">
                <div className="text-xs sm:text-sm font-bold text-[#7DD3FC]">
                  MIHWAR ICT DIGITAL SKILLS LAB · المنهج المصري 2026–2027 · الصف الخامس
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                  تكنولوجيا المعلومات والاتصالات – تعلّم التكنولوجيا بالممارسة
                </h2>
                <p className="text-sm sm:text-base text-[#E0F2FE] leading-relaxed max-w-3xl">
                  منظومة عملية حقيقية وليست شاشات نظرية: محاكي نظام ثنائي (0/1) فوري، محرر HTML مباشر، منظم مجلدات، ومختبر آمن لكشف الروابط الاحتيالية دون طلب أي بيانات شخصية أو كلمات سر حقيقية!
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('simulations')}
                    className="px-5 py-2.5 rounded-xl bg-white text-[#0F172A] text-sm font-extrabold hover:bg-[#E0F2FE] cursor-pointer"
                  >
                    افتح المعمل التفاعلي (Binary &amp; HTML)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('safety')}
                    className="px-5 py-2.5 rounded-xl bg-[#059669] text-white text-sm font-extrabold hover:bg-[#047857] cursor-pointer"
                  >
                    تدرب في مختبر الأمان السيبراني
                  </button>
                </div>
              </div>
              <div className="mx-auto w-44 sm:w-56 aspect-[3/4] rounded-2xl overflow-hidden border-2 border-[#7DD3FC]/60 shadow-lg bg-[#0B1728]">
                <img
                  src={ICT_G5_IMAGES.cover}
                  alt="غلاف MIHWAR ICT Lab للصف الخامس الابتدائي"
                  className="w-full h-full object-cover"
                />
              </div>
            </section>

            <section className="rounded-2xl bg-[#F3ECE0] dark:bg-[#0E1A2D] border border-[#CBBBA0] dark:border-[#1E3A5F] p-5 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-5 items-center">
              <img
                src={ICT_G5_IMAGES.peripherals}
                alt="مكونات وأدوات الحاسب والملحقات الشبكية"
                className="w-full h-44 object-cover rounded-xl border border-[#CBBBA0]"
              />
              <div className="space-y-2">
                <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-white">من الملحقات والشبكات إلى الأمان والبرمجة</h3>
                <p className="text-sm text-[#2A4247] dark:text-[#CBD5E1] leading-relaxed">
                  يغطي المختبر رحلات المستكشفين الأربعة المعتمدين في المنهج: د. فريد هيبرت (الأدوات والملفات والشبكات)، جيف كيربي (الأمان الرقمي وحقوق الملكية)، د. بيجي كيد (المواطنة وبنك المعرفة المصري)، ودييجو بونس (النظام الثنائي وإكسل وHTML).
                </p>
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-extrabold text-[#142A2F] dark:text-white">حزمة ملفات MIHWAR ICT Grade 5 (8 ملفات فعلية)</h3>
                <span className="text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]">
                  مجلد مستقل: MIHWAR_GRADE5/ICT/
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {ICT_G5_DOWNLOADS.map((item) => {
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
                      className="p-4 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E1A2D] border border-[#CBBBA0] dark:border-[#1E3A5F] hover:border-[#0284C7] hover:shadow-sm transition-all flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <Icon className="w-5 h-5 text-[#0284C7]" />
                          <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-[#EFE5D3] dark:bg-[#0F2942] text-[#0369A1] dark:text-[#7DD3FC]">
                            {item.format}
                          </span>
                        </div>
                        <h4 className="text-sm font-extrabold leading-snug text-[#142A2F] dark:text-white">{item.title}</h4>
                        <p className="text-xs text-[#2A4247] dark:text-[#CBD5E1] leading-relaxed">{item.description}</p>
                      </div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0284C7] dark:text-[#38BDF8]">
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

        {activeTab === 'axes' && (
          <div className="grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-6 items-start">
            <aside className="rounded-2xl bg-[#F3ECE0] dark:bg-[#0E1A2D] border border-[#CBBBA0] dark:border-[#1E3A5F] p-4 space-y-3 lg:sticky lg:top-24">
              <div className="flex items-center gap-1.5">
                {(
                  [
                    ['all', 'الكل (4)'],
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
                        ? 'bg-[#0284C7] text-white'
                        : 'bg-[#DDD0B6] dark:bg-[#132238] text-[#142A2F] dark:text-[#7DD3FC] hover:bg-[#D2C2A2]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                {filteredAxes.map((ax) => {
                  const sel = ax.id === activeAxis.id;
                  const done = progress.completedAxes.includes(ax.id);
                  return (
                    <button
                      key={ax.id}
                      type="button"
                      onClick={() => setActiveAxisId(ax.id)}
                      className={`w-full text-right p-3 rounded-xl border transition-all cursor-pointer space-y-1 ${
                        sel
                          ? 'bg-[#EFE5D3] dark:bg-[#132C4B] border-[#0284C7]'
                          : 'bg-[#EFE5D3]/60 dark:bg-[#0A1526] border-[#CBBBA0] dark:border-[#1E3A5F] hover:bg-[#EFE5D3]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-extrabold text-[#0284C7] dark:text-[#38BDF8]">
                        <span>{ax.axisCode} · {ax.termLabel}</span>
                        {done && <CheckCircle2 className="w-4 h-4 text-[#10B981]" />}
                      </div>
                      <div className="text-sm font-extrabold leading-snug text-[#142A2F] dark:text-white">{ax.title}</div>
                      <div className="text-xs text-[#2A4247] dark:text-[#94A3B8]">{ax.explorerIcon}</div>
                    </button>
                  );
                })}
              </div>
            </aside>

            <article className="space-y-5">
              <div className="p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E1A2D] border border-[#CBBBA0] dark:border-[#1E3A5F] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-extrabold text-[#0284C7] dark:text-[#38BDF8]">
                    {activeAxis.axisCode} · {activeAxis.explorerIcon} ({activeAxis.explorerRole})
                  </div>
                  <h2 className="text-2xl font-extrabold mt-1 text-[#142A2F] dark:text-white">{activeAxis.title}</h2>
                  <div className="text-xs text-[#2A4247] dark:text-[#94A3B8] mt-1">
                    الدروس المغطاة: {activeAxis.lessonsIncluded.join(' · ')}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleAxisCompleted(activeAxis.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                    progress.completedAxes.includes(activeAxis.id)
                      ? 'bg-[#10B981] text-white'
                      : 'bg-[#DDD0B6] dark:bg-[#132C4B] text-[#142A2F] dark:text-[#7DD3FC] hover:bg-[#D2C2A2]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {progress.completedAxes.includes(activeAxis.id)
                      ? 'تم إتقان المحور'
                      : 'تسجيل إتقان المحور'}
                  </span>
                </button>
              </div>

              {/* A & B */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <section className="p-5 rounded-2xl bg-[#EEF2FF] dark:bg-[#1A203D] border border-[#818CF8]/40 space-y-2">
                  <div className="text-xs font-extrabold text-[#4338CA] dark:text-[#A5B4FC]">
                    A. المهمة الرقمية (Digital Mission)
                  </div>
                  <p className="text-sm font-bold leading-relaxed">{activeAxis.stageAMission}</p>
                </section>
                <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E1A2D] border border-[#CBBBA0] dark:border-[#1E3A5F] space-y-2">
                  <div className="text-xs font-extrabold text-[#0284C7] dark:text-[#38BDF8]">
                    B. اكتشف الأداة (Discover the Tool) — {activeAxis.stageBDiscoverTool.toolName}
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#142A2F] dark:text-[#E2E8F0]">{activeAxis.stageBDiscoverTool.whatItDoes}</p>
                </section>
              </div>

              {/* Components + Watch & Understand + Visual Diagram */}
              <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E1A2D] border border-[#CBBBA0] dark:border-[#1E3A5F] grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
                <div className="space-y-3">
                  <div className="text-xs font-extrabold text-[#0284C7] dark:text-[#38BDF8]">
                    C. شاهد وافهم (Watch &amp; Understand)
                  </div>
                  <ul className="list-disc list-inside text-xs sm:text-sm space-y-1.5 text-[#142A2F] dark:text-[#E2E8F0]">
                    {activeAxis.stageCWatchUnderstand.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                  <div className="space-y-2">
                    {activeAxis.stageBDiscoverTool.keyComponents.map((comp, i) => (
                      <div key={i} className="p-2.5 rounded-xl bg-[#EFE5D3] dark:bg-[#132238] border border-[#CBBBA0] dark:border-[#1E3A5F] text-xs">
                        <strong dir="ltr" className="text-[#0284C7] dark:text-[#38BDF8]">{comp.name}: </strong>
                        <span>{comp.functionDesc}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <IctDiagramVisual simType={activeAxis.simType} params={{ decimalValue, useEthernet }} />
                  <div className="p-3.5 rounded-xl bg-[#ECFDF5] dark:bg-[#0F352A] text-xs sm:text-sm">
                    <strong>D. جرّب بنفسك:</strong> {activeAxis.stageDTryItYourself.labPrompt}{' '}
                    <button
                      type="button"
                      onClick={() => setActiveTab('simulations')}
                      className="underline font-extrabold text-[#047857] dark:text-[#6EE7B7] mr-1 cursor-pointer"
                    >
                      افتح المعمل التفاعلي ←
                    </button>
                  </div>
                </div>
              </section>

              {/* E. Problem Solving + F. Think Logically + G. Digital Safety */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E1A2D] border border-[#CBBBA0] dark:border-[#1E3A5F] space-y-2">
                  <div className="text-xs font-extrabold text-[#D97706] dark:text-[#FBBF24]">
                    E. حل المشكلات الرقمية (Troubleshooting)
                  </div>
                  <h4 className="text-sm font-extrabold text-[#142A2F] dark:text-white">{activeAxis.stageEProblemSolving.problemTitle}</h4>
                  <ol className="space-y-1 text-xs sm:text-sm text-[#2A4247] dark:text-[#E2E8F0]">
                    {activeAxis.stageEProblemSolving.diagnosisSteps.map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ol>
                </section>

                <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E1A2D] border border-[#CBBBA0] dark:border-[#1E3A5F] space-y-2">
                  <div className="text-xs font-extrabold text-[#0284C7] dark:text-[#38BDF8]">
                    F. التفكير المنطقي المرتب (Think Logically)
                  </div>
                  <h4 className="text-sm font-extrabold text-[#142A2F] dark:text-white">{activeAxis.stageFThinkLogically.taskName}</h4>
                  <ol className="space-y-1 text-xs sm:text-sm text-[#2A4247] dark:text-[#E2E8F0]">
                    {activeAxis.stageFThinkLogically.orderedSteps.map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ol>
                </section>
              </div>

              <section className="p-4 rounded-2xl bg-[#ECFDF5] dark:bg-[#0F352A] border border-[#10B981]/50 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm">
                  <strong>G. قاعدة الأمان الرقمي (Digital Safety):</strong> {activeAxis.stageGDigitalSafety}
                </div>
              </section>

              <section className="space-y-3">
                <h3 className="text-lg font-extrabold">H. التحدي الرقمي ({activeAxis.questions.length} أسئلة عملية)</h3>
                <IctQuizBlock
                  questions={activeAxis.questions}
                  answers={progress.quizAnswers}
                  onSelect={handleSelectQuiz}
                />
              </section>
            </article>
          </div>
        )}

        {activeTab === 'simulations' && (
          <div className="space-y-6">
            {/* 1. Interactive 8-bit Binary Converter */}
            <section className="p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E1A2D] border border-[#CBBBA0] dark:border-[#1E3A5F] grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#0284C7] dark:text-[#38BDF8]">
                  <Binary className="w-4 h-4" />
                  <span>محاكي النظام الثنائي التفاعلي (8-Bit Binary Converter)</span>
                </div>
                <h3 className="text-xl font-extrabold text-[#142A2F] dark:text-white">حوّل أي رقم من 0 إلى 255 واضغط على البتات (0 / 1)</h3>
                <div className="flex items-center gap-3">
                  <label className="text-sm font-bold">الرقم العشري:</label>
                  <input
                    type="number"
                    min={0}
                    max={255}
                    value={decimalValue}
                    onChange={(e) =>
                      setDecimalValue(Math.max(0, Math.min(255, Number(e.target.value) || 0)))
                    }
                    className="w-28 px-3 py-2 rounded-xl border border-[#CBBBA0] dark:border-[#1E3A5F] bg-[#EFE5D3] dark:bg-[#132238] text-center font-extrabold tabular-nums text-[#142A2F] dark:text-white"
                  />
                  <span className="text-sm font-extrabold text-[#0284C7] tabular-nums" dir="ltr">
                    = {binaryString}₂
                  </span>
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2" dir="ltr">
                  {[128, 64, 32, 16, 8, 4, 2, 1].map((w, idx) => {
                    const bitOn = binaryString[idx] === '1';
                    return (
                      <button
                        key={w}
                        type="button"
                        onClick={() => handleToggleBit(w)}
                        className={`p-2 rounded-xl border text-center cursor-pointer transition-colors ${
                          bitOn
                            ? 'bg-[#0284C7] text-white border-[#0369A1]'
                            : 'bg-[#EFE5D3] dark:bg-[#132238] border-[#CBBBA0] dark:border-[#1E3A5F] text-[#142A2F] dark:text-white'
                        }`}
                      >
                        <div className="text-[10px] opacity-80">{w}</div>
                        <div className="text-lg font-extrabold tabular-nums">{bitOn ? '1' : '0'}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
              <IctDiagramVisual simType="binary" params={{ decimalValue }} />
            </section>

            {/* 2. Live Safe HTML Sandbox */}
            <section className="p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E1A2D] border border-[#CBBBA0] dark:border-[#1E3A5F] grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#4F46E5] dark:text-[#A5B4FC]">
                  <Code2 className="w-4 h-4" />
                  <span>محرر صفحة الويب الحي (HTML Web Tag Lab)</span>
                </div>
                <div className="space-y-2 text-xs sm:text-sm">
                  <label className="block font-bold" dir="ltr">
                    &lt;h1&gt; العنوان الرئيسي:
                  </label>
                  <input
                    type="text"
                    value={htmlH1}
                    onChange={(e) => setHtmlH1(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#CBBBA0] dark:border-[#1E3A5F] bg-[#EFE5D3] dark:bg-[#132238] text-[#142A2F] dark:text-white"
                  />
                  <label className="block font-bold" dir="ltr">
                    &lt;h2&gt; العنوان الفرعي:
                  </label>
                  <input
                    type="text"
                    value={htmlH2}
                    onChange={(e) => setHtmlH2(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#CBBBA0] dark:border-[#1E3A5F] bg-[#EFE5D3] dark:bg-[#132238] text-[#142A2F] dark:text-white"
                  />
                  <label className="block font-bold" dir="ltr">
                    &lt;p&gt; الفقرة النصية:
                  </label>
                  <textarea
                    rows={2}
                    value={htmlPara}
                    onChange={(e) => setHtmlPara(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#CBBBA0] dark:border-[#1E3A5F] bg-[#EFE5D3] dark:bg-[#132238] text-[#142A2F] dark:text-white"
                  />
                </div>
                <pre
                  dir="ltr"
                  className="p-3 rounded-xl bg-[#0F172A] text-[#7DD3FC] text-xs overflow-x-auto leading-relaxed"
                >
                  {`<h1>${htmlH1}</h1>\n<h2>${htmlH2}</h2>\n<p>${htmlPara}</p>`}
                </pre>
              </div>

              <div className="rounded-2xl border-2 border-[#CBBBA0] dark:border-[#1E3A5F] bg-[#EFE5D3] dark:bg-[#08111E] overflow-hidden flex flex-col">
                <div className="px-4 py-2 bg-[#DDD0B6] dark:bg-[#132238] text-xs font-bold flex items-center justify-between text-[#142A2F] dark:text-white" dir="ltr">
                  <span>Browser Preview · my-grade5-page.html</span>
                  <span>HTML5</span>
                </div>
                <div className="p-5 space-y-3 flex-1">
                  <h1 className="text-2xl font-extrabold text-[#0369A1] dark:text-[#38BDF8]">{htmlH1}</h1>
                  <h2 className="text-lg font-bold text-[#0F766E] dark:text-[#2DD4BF]">{htmlH2}</h2>
                  <p className="text-sm leading-relaxed text-[#2A4247] dark:text-[#CBD5E1]">{htmlPara}</p>
                </div>
              </div>
            </section>

            {/* 3. Network & Folder Organizer Simulators */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E1A2D] border border-[#CBBBA0] dark:border-[#1E3A5F] space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold inline-flex items-center gap-2 text-[#142A2F] dark:text-white">
                    <Network className="w-5 h-5 text-[#0284C7]" />
                    <span>محاكي الشبكة (Ethernet vs Wi-Fi)</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => setUseEthernet((p) => !p)}
                    className="px-3.5 py-1.5 rounded-xl bg-[#0284C7] text-white text-xs font-extrabold cursor-pointer"
                  >
                    التبديل إلى {useEthernet ? 'Wi-Fi اللاسلكي' : 'كابل Ethernet'}
                  </button>
                </div>
                <IctDiagramVisual simType="network" params={{ useEthernet }} />
                <p className="text-xs sm:text-sm text-[#2A4247] dark:text-[#CBD5E1]">
                  {useEthernet
                    ? 'متصل بكابل Ethernet: اتصال سلكي أسرع وأكثر استقراراً عند نقل الملفات الكبيرة.'
                    : 'متصل عبر Wi-Fi: يمنحك حرية التنقل داخل الغرفة، لكنه قد يتأثر ببعد المسافة عن الراوتر.'}
                </p>
              </section>

              <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E1A2D] border border-[#CBBBA0] dark:border-[#1E3A5F] space-y-4">
                <h3 className="text-base font-extrabold inline-flex items-center gap-2 text-[#142A2F] dark:text-white">
                  <FolderTree className="w-5 h-5 text-[#0284C7]" />
                  <span>تدريب تنظيم المجلدات الرقمية (Folders)</span>
                </h3>
                <div className="space-y-2.5">
                  {Object.entries(filePlacements).map(([fileName, folder]) => (
                    <div
                      key={fileName}
                      className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-[#EFE5D3] dark:bg-[#132238] text-xs"
                    >
                      <span className="font-extrabold text-[#142A2F] dark:text-white" dir="ltr">{fileName}</span>
                      <div className="flex gap-1.5">
                        {(
                          [
                            ['desktop', 'مبعثر'],
                            ['images', 'Images/'],
                            ['reports', 'Reports/'],
                          ] as const
                        ).map(([fk, lbl]) => (
                          <button
                            key={fk}
                            type="button"
                            onClick={() =>
                              setFilePlacements((prev) => ({ ...prev, [fileName]: fk }))
                            }
                            className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                              folder === fk
                                ? 'bg-[#0284C7] text-white'
                                : 'bg-[#F3ECE0] dark:bg-[#0E1A2D] border border-[#CBBBA0] text-[#142A2F] dark:text-white'
                            }`}
                          >
                            {lbl}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 rounded-xl bg-[#ECFDF5] dark:bg-[#0F352A] text-xs font-bold">
                  {filePlacements['nile_photo.jpg'] === 'images' &&
                  filePlacements['science_report.docx'] === 'reports' &&
                  filePlacements['ekb_links.txt'] === 'reports'
                    ? 'ممتاز! كل ملف أصبح داخل مجلده الفرعي السليم لسهولة البحث والوصول.'
                    : 'رتّب الصورة داخل مجلد Images/ والملفات النصية والتقارير داخل Reports/.'}
                </div>
              </section>
            </div>
          </div>
        )}

        {activeTab === 'safety' && (
          <div className="space-y-5">
            <div className="p-5 rounded-2xl bg-[#FEF2F2] dark:bg-[#3B1518] border border-[#EF4444]/50 flex items-start gap-3">
              <Lock className="w-6 h-6 text-[#DC2626] dark:text-[#FCA5A5] shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs sm:text-sm">
                <div className="font-extrabold text-[#991B1B] dark:text-[#FCA5A5]">
                  قاعدة خصوصية وأمان مِحور الصارمة للطلاب:
                </div>
                <p>
                  هذا المختبر تدريبي بالكامل على نماذج وهمية تعليمية فقط. <strong>ممنوع تماماً</strong> كتابة كلمة مرورك الحقيقية أو رقم هاتفك أو عنوان منزلك أو اسم مدرستك في أي مربع أو محادثة!
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PHISHING_INSPECTOR_CASES.map((item) => {
                const vote = phishingVotes[item.id];
                const isCorrect =
                  (vote === 'suspicious' && item.isSuspicious) ||
                  (vote === 'safe' && !item.isSuspicious);
                return (
                  <div
                    key={item.id}
                    className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E1A2D] border border-[#CBBBA0] dark:border-[#1E3A5F] flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-[#2A4247] dark:text-[#94A3B8]" dir="ltr">
                        From: {item.senderDisplay}
                      </div>
                      <div className="p-2 rounded-lg bg-[#EFE5D3] dark:bg-[#132238] border border-[#CBBBA0] dark:border-[#1E3A5F] text-xs font-mono break-all text-[#142A2F] dark:text-white" dir="ltr">
                        {item.sampleUrl}
                      </div>
                      <p className="text-sm font-extrabold text-[#142A2F] dark:text-white">{item.messageHeadline}</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setPhishingVotes((prev) => ({ ...prev, [item.id]: 'safe' }))
                          }
                          className={`flex-1 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                            vote === 'safe'
                              ? 'bg-[#059669] text-white'
                              : 'bg-[#ECFDF5] dark:bg-[#0F352A] text-[#047857]'
                          }`}
                        >
                          موثوق وآمن
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setPhishingVotes((prev) => ({ ...prev, [item.id]: 'suspicious' }))
                          }
                          className={`flex-1 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                            vote === 'suspicious'
                              ? 'bg-[#DC2626] text-white'
                              : 'bg-[#FEF2F2] dark:bg-[#3B1518] text-[#B91C1C]'
                          }`}
                        >
                          احتيالي (Phishing)
                        </button>
                      </div>

                      {vote && (
                        <div
                          className={`p-3 rounded-xl text-xs space-y-1 ${
                            isCorrect
                              ? 'bg-[#ECFDF5] dark:bg-[#0F352A]'
                              : 'bg-[#FEF3C7] dark:bg-[#2F2512]'
                          }`}
                        >
                          <div className="font-extrabold">
                            {isCorrect ? 'كشف أمني ذكي!' : 'انتبه جيداً للتحليل:'}
                          </div>
                          <ul className="list-disc list-inside space-y-0.5">
                            {item.redFlags.map((rf, i) => (
                              <li key={i}>{rf}</li>
                            ))}
                          </ul>
                          <div className="font-bold pt-1">التصرف السليم: {item.safeAction}</div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'tutor' && (
          <div className="rounded-2xl bg-[#F3ECE0] dark:bg-[#0E1A2D] border border-[#CBBBA0] dark:border-[#1E3A5F] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-white">MIHWAR AI ICT Tutor · معلم التكنولوجيا الذكي</h3>
                <p className="text-xs text-[#2A4247] dark:text-[#94A3B8]">
                  يرشدك خطوة بخطوة في حل المشكلات والأمان والـ Binary وHTML دون طلب أي معلومات شخصية.
                </p>
              </div>
              <select
                value={tutorAxisId}
                onChange={(e) => setTutorAxisId(e.target.value)}
                className="px-3 py-2 rounded-xl border border-[#CBBBA0] dark:border-[#1E3A5F] bg-[#EFE5D3] dark:bg-[#132238] text-xs sm:text-sm font-bold text-[#142A2F] dark:text-white"
              >
                {ICT_AXES.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.axisCode}: {a.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['troubleshoot', 'شخص لي العطل الرقمي'],
                  ['steps_logic', 'رتب الخطوات منطقياً'],
                  ['safety', 'نصيحة أمان وخصوصية'],
                  ['tool_practice', 'كيف أستخدم الأداة؟'],
                  ['binary_html', 'تحدي Binary أو HTML'],
                ] as const
              ).map(([mKey, lbl]) => (
                <button
                  key={mKey}
                  type="button"
                  onClick={() => setTutorMode(mKey)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                    tutorMode === mKey ? 'bg-[#0284C7] text-white' : 'bg-[#DDD0B6] dark:bg-[#132238] text-[#142A2F] dark:text-[#7DD3FC] hover:bg-[#D2C2A2]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <div className="space-y-3 max-h-[380px] overflow-y-auto p-3 rounded-xl bg-[#EFE5D3] dark:bg-[#08111E] border border-[#CBBBA0] dark:border-[#1E3A5F]">
              {tutorMessages.map((m) => (
                <div
                  key={m.id}
                  className={`p-3.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                    m.role === 'user'
                      ? 'bg-[#0284C7] text-white mr-8'
                      : 'bg-[#F3ECE0] dark:bg-[#0E1A2D] border border-[#CBBBA0] dark:border-[#1E3A5F] ml-8 text-[#142A2F] dark:text-white'
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {tutorLoading && (
                <div className="flex items-center gap-2 text-xs font-bold text-[#0284C7]">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>يحلل المعلم التقني سؤالك...</span>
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
                placeholder="اسأل عن LAN/WAN أو Binary أو HTML أو الأمان (دون كتابة كلمات سر حقيقية)..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-[#CBBBA0] dark:border-[#1E3A5F] bg-[#EFE5D3] dark:bg-[#0E1A2D] text-sm text-[#142A2F] dark:text-white"
              />
              <button
                type="button"
                disabled={tutorLoading}
                onClick={handleSendTutor}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0284C7] text-white text-sm font-extrabold hover:bg-[#0369A1] cursor-pointer disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>إرسال</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'exams' && (
          <div className="space-y-6">
            <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E1A2D] border border-[#CBBBA0] dark:border-[#1E3A5F] flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-white">سجل تقدم الطالب في تكنولوجيا المعلومات والاتصالات</h3>
                <p className="text-sm text-[#2A4247] dark:text-[#CBD5E1] tabular-nums">
                  النتيجة: {scoreSummary.correct} من {scoreSummary.answered} ({scoreSummary.accuracy}%) ·{' '}
                  {scoreSummary.weakAxes.length > 0
                    ? `يُنصح بمراجعة: ${scoreSummary.weakAxes.join(' ، ')}`
                    : 'تحكم رائع بالمهارات الرقمية!'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setProgress({ completedAxes: [], quizAnswers: {} })}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#CBBBA0] bg-[#EFE5D3] dark:bg-transparent text-xs font-extrabold cursor-pointer text-[#142A2F] dark:text-white"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>تصفير التقدم</span>
              </button>
            </section>

            <div className="flex flex-wrap gap-2">
              {ICT_MOCK_EXAMS.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setSelectedExamId(ex.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer ${
                    selectedExamId === ex.id
                      ? 'bg-[#0284C7] text-white'
                      : 'bg-[#DDD0B6] dark:bg-[#0E1A2D] border border-[#CBBBA0] dark:border-[#1E3A5F] text-[#142A2F] dark:text-white'
                  }`}
                >
                  {ex.title}
                </button>
              ))}
            </div>

            <IctQuizBlock
              questions={examQuestions}
              answers={progress.quizAnswers}
              onSelect={handleSelectQuiz}
            />

            <section className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E1A2D] border border-[#CBBBA0] dark:border-[#1E3A5F] space-y-3 overflow-x-auto">
              <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-white">مصفوفة تغطية منهج ICT للصف الخامس الابتدائي (2026–2027)</h3>
              <table className="w-full text-right text-xs sm:text-sm border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-[#EFE5D3] dark:bg-[#0F2942]">
                    <th className="p-2.5 border border-[#CBBBA0] dark:border-[#1E3A5F]">الفصل</th>
                    <th className="p-2.5 border border-[#CBBBA0] dark:border-[#1E3A5F]">المحور</th>
                    <th className="p-2.5 border border-[#CBBBA0] dark:border-[#1E3A5F]">الموضوع والمستكشف</th>
                    <th className="p-2.5 border border-[#CBBBA0] dark:border-[#1E3A5F]">حالة المراجعة</th>
                  </tr>
                </thead>
                <tbody>
                  {ICT_COVERAGE_MATRIX.map((row) => (
                    <tr key={row.axisCode}>
                      <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1E3A5F]">{row.term}</td>
                      <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1E3A5F] font-bold">{row.axisCode}</td>
                      <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1E3A5F]">
                        {row.officialAxisTitle} · {row.explorerPersona}
                      </td>
                      <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1E3A5F] text-xs">{row.reviewStatus}</td>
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
        currentLabel="مختبر تكنولوجيا المعلومات للصف الخامس"
      />
    </div>
  );
};
