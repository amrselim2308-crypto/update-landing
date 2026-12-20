import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Bot,
  CheckCircle2,
  Compass,
  Download,
  Eye,
  FileSpreadsheet,
  FileText,
  Layers,
  Lightbulb,
  Loader2,
  MessageSquare,
  Mic,
  Moon,
  Presentation,
  Printer,
  RotateCcw,
  Search,
  Send,
  ShoppingCart,
  Sparkles,
  Sun,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useMihwarPlatform } from '../context/MihwarPlatformContext';
import {
  COVERAGE_MATRIX,
  ENGLISH_G5_DOWNLOADS,
  ENGLISH_G5_PHOTOS,
  ENGLISH_MOCK_EXAMS,
  ENGLISH_UNITS,
  EnglishQuizQuestion,
  EnglishTermId,
  WEAK_LEARNER_FOUNDATION,
} from '../data/englishGrade5Data';
import { MihwarBrandIcon } from './MihwarBrandIcon';
import { MihwarPlatformFooter } from './MihwarPlatformFooter';
import { PlatformLauncherBar, PlatformMode } from './PlatformLauncherBar';
import { SubscriptionAccessBar } from './SubscriptionAccessBar';

interface EnglishGrade5MasterbookHubProps {
  onSwitchMode: (mode: PlatformMode) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onJumpToThanawiyaCountry?: (country: 'egypt' | 'ksa' | 'uae') => void;
  onJumpToMarketDivision?: (division: 'agritech' | 'students' | 'bundles') => void;
}

type HubSection = 'overview' | 'units' | 'foundation' | 'labs' | 'tutor' | 'exams';
type TutorMode = 'explain' | 'conversation' | 'correct' | 'reexplain';

interface TutorChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  mode: TutorMode;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

const EnglishQuizBlock: React.FC<{
  questions: EnglishQuizQuestion[];
  answers: Record<string, number>;
  onSelectAnswer: (qId: string, optionIdx: number) => void;
}> = ({ questions, answers, onSelectAnswer }) => {
  return (
    <div className="space-y-4" dir="ltr">
      {questions.map((q, qIdx) => {
        const chosen = answers[q.id];
        const isAnswered = chosen !== undefined;
        const isCorrect = isAnswered && chosen === q.correctIndex;
        const tierBadge =
          q.tier === 'easy'
            ? 'bg-[#ECFDF5] text-[#047857] dark:bg-[#0F352A] dark:text-[#6EE7B7]'
            : q.tier === 'medium'
              ? 'bg-[#E0F2FE] text-[#0369A1] dark:bg-[#0F2F45] dark:text-[#7DD3FC]'
              : q.tier === 'challenge'
                ? 'bg-[#FEF3C7] text-[#92400E] dark:bg-[#362712] dark:text-[#FCD34D]'
                : 'bg-[#EDE9FE] text-[#5B21B6] dark:bg-[#281C45] dark:text-[#C4B5FD]';

        return (
          <div
            key={q.id}
            className="p-4 sm:p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <span className={`inline-block text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-md ${tierBadge}`}>
                  {q.tier}
                </span>
                <div className="text-sm sm:text-base font-extrabold text-[#142A2F] dark:text-white leading-relaxed">
                  <span className="mr-1.5 text-[#0B6E7A] dark:text-[#56C8CE] tabular-nums">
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
                      <span>Great!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Check Tip</span>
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
                    className={`text-left px-3.5 py-2.5 rounded-xl border-2 text-sm transition-all cursor-pointer flex items-center gap-2 ${btnStyle}`}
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
              <div className="p-3 rounded-xl bg-[#EFE5D3] dark:bg-[#12262E] border-l-4 border-[#0B6E7A] text-xs sm:text-sm text-[#142A2F] dark:text-[#C5E4E8] space-y-1">
                <div>
                  <strong className="text-[#047857] dark:text-[#6EE7B7]">Why it works: </strong>
                  {q.explanation}
                </div>
                <div className="text-[#991B1B] dark:text-[#FCA5A5]">
                  <strong>Why distractors fail: </strong>
                  {q.whyOthersWrong}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export const EnglishGrade5MasterbookHub: React.FC<EnglishGrade5MasterbookHubProps> = ({
  onSwitchMode,
  isDark,
  onToggleTheme,
  onJumpToThanawiyaCountry,
  onJumpToMarketDivision,
}) => {
  const { totalCartCount, openCartDrawer } = useMihwarPlatform();
  const [activeSection, setActiveSection] = useState<HubSection>('overview');
  const [termFilter, setTermFilter] = useState<'all' | EnglishTermId>('all');
  const [selectedUnitId, setSelectedUnitId] = useState<string>(ENGLISH_UNITS[0].id);

  // Interactive states inside Units Studio
  const [revealedDiscovery, setRevealedDiscovery] = useState<Record<string, boolean>>({});
  const [revealedVocabAnswers, setRevealedVocabAnswers] = useState<Record<string, boolean>>({});
  const [revealedGrammarQs, setRevealedGrammarQs] = useState<Record<string, boolean>>({});
  const [revealedContextClues, setRevealedContextClues] = useState<Record<string, boolean>>({});
  const [scrambleSelection, setScrambleSelection] = useState<Record<string, number[]>>({});
  const [scrambleChecked, setScrambleChecked] = useState<Record<string, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [missionDrafts, setMissionDrafts] = useState<Record<string, string>>({});

  // Labs state (Flashcards & Grammar filter)
  const [grammarSearch, setGrammarSearch] = useState('');
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);
  const [flashcardStatus, setFlashcardStatus] = useState<Record<string, 'known' | 'review'>>({});

  // Mock Exam selector
  const [selectedExamId, setSelectedExamId] = useState<string>(ENGLISH_MOCK_EXAMS[0].id);

  // Real Gemini TTS state
  const [ttsLoadingKey, setTtsLoadingKey] = useState<string | null>(null);
  const [ttsError, setTtsError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Real Gemini AI Tutor state
  const [tutorMode, setTutorMode] = useState<TutorMode>('explain');
  const [tutorUnitId, setTutorUnitId] = useState<string>('u1');
  const [tutorInput, setTutorInput] = useState('');
  const [tutorLoading, setTutorLoading] = useState(false);
  const [tutorError, setTutorError] = useState<string | null>(null);
  const [tutorMessages, setTutorMessages] = useState<TutorChatMessage[]>([
    {
      id: 'welcome-1',
      role: 'assistant',
      mode: 'explain',
      text: 'أهلاً بك يا بطل في مُعلم مِحور الذكي للإنجليزية! اسألني عن أي كلمة، اطلب مني التحدث معك بالإنجليزية في موقف حقيقي، أو اكتب جملتك لأراجعها معك خطوة بخطوة بلا خوف.',
    },
  ]);

  const filteredUnits = useMemo(() => {
    if (termFilter === 'all') return ENGLISH_UNITS;
    return ENGLISH_UNITS.filter((u) => u.term === termFilter);
  }, [termFilter]);

  const activeUnit = useMemo(() => {
    return (
      filteredUnits.find((u) => u.id === selectedUnitId) ??
      filteredUnits[0] ??
      ENGLISH_UNITS[0]
    );
  }, [filteredUnits, selectedUnitId]);

  const allFlashcards = useMemo(() => {
    return ENGLISH_UNITS.flatMap((u) =>
      u.vocabularyExplorer.map((v) => ({
        ...v,
        unitNumber: u.unitNumber,
        unitTitle: u.unitTitle,
        key: `${u.id}-${v.word}`,
      }))
    );
  }, []);

  const currentFlashcard = allFlashcards[flashcardIndex] ?? allFlashcards[0];

  const knownCount = useMemo(
    () => Object.values(flashcardStatus).filter((s) => s === 'known').length,
    [flashcardStatus]
  );

  const filteredGrammarUnits = useMemo(() => {
    const q = grammarSearch.trim().toLowerCase();
    if (!q) return ENGLISH_UNITS;
    return ENGLISH_UNITS.filter(
      (u) =>
        u.unitTitle.toLowerCase().includes(q) ||
        u.grammarDiscovery.grammarTitle.toLowerCase().includes(q) ||
        u.grammarDiscovery.egyptianArabicExplanation.toLowerCase().includes(q)
    );
  }, [grammarSearch]);

  const activeExam = useMemo(
    () => ENGLISH_MOCK_EXAMS.find((e) => e.id === selectedExamId) ?? ENGLISH_MOCK_EXAMS[0],
    [selectedExamId]
  );

  const handleSelectAnswer = (qId: string, optionIdx: number) => {
    setQuizAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const playGeminiTts = async (text: string, key: string, slow = false) => {
    setTtsError(null);
    setTtsLoadingKey(key);
    try {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      const res = await fetch('/api/english-tutor/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, slow }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || `TTS HTTP ${res.status}`);
      }
      if (!data?.audioBase64) {
        throw new Error('لم يصل ملف صوتي من الخادم.');
      }
      const audio = new Audio(`data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`);
      audioRef.current = audio;
      await audio.play();
    } catch (err) {
      setTtsError(
        err instanceof Error
          ? `تعذر تشغيل الصوت من الخادم: ${err.message}`
          : 'تعذر تشغيل الصوت من الخادم.'
      );
    } finally {
      setTtsLoadingKey(null);
    }
  };

  const sendToTutor = async (customText?: string, overrideMode?: TutorMode) => {
    const promptText = (customText ?? tutorInput).trim();
    if (!promptText || tutorLoading) return;

    const chosenMode = overrideMode ?? tutorMode;
    const unitObj = ENGLISH_UNITS.find((u) => u.id === tutorUnitId);

    const userMsg: TutorChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      mode: chosenMode,
      text: promptText,
    };

    const nextMessages = [...tutorMessages, userMsg];
    setTutorMessages(nextMessages);
    if (!customText) setTutorInput('');
    setTutorError(null);
    setTutorLoading(true);

    try {
      const res = await fetch('/api/english-tutor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: promptText,
          mode: chosenMode,
          unitContext: unitObj ? `${unitObj.unitTitle} (${unitObj.grammarDiscovery.grammarTitle})` : undefined,
          history: nextMessages.slice(-8).map((m) => ({
            role: m.role === 'user' ? 'user' : 'model',
            text: m.text,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || `Tutor HTTP ${res.status}`);
      }
      setTutorMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: 'assistant',
          mode: chosenMode,
          text: data.reply || 'حاول مرة أخرى بجملة واضحة وسأساعدك فوراً.',
        },
      ]);
    } catch (err) {
      setTutorError(
        err instanceof Error
          ? `تعذر الاتصال بمعلم مِحور الذكي: ${err.message}`
          : 'تعذر الاتصال بمعلم مِحور الذكي.'
      );
    } finally {
      setTutorLoading(false);
    }
  };

  const openTutorWithDraft = (draftText: string, mode: TutorMode = 'correct') => {
    setTutorMode(mode);
    setTutorUnitId(activeUnit.id);
    setTutorInput(draftText);
    setActiveSection('tutor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderScrambleWidget = (puzzleId: string, jumbled: string[], answer: string, tip: string) => {
    const pickedIndices = scrambleSelection[puzzleId] ?? [];
    const builtSentence = pickedIndices.map((idx) => jumbled[idx]).join(' ').replace(/\s+([.?])/g, '$1');
    const isChecked = Boolean(scrambleChecked[puzzleId]);
    const isMatch = builtSentence.trim() === answer.trim();

    return (
      <div className="p-4 rounded-xl bg-[#FFFBEB] dark:bg-[#2B200E] border border-[#FDE68A] dark:border-[#785319] space-y-3" dir="ltr">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-[#92400E] dark:text-[#FCD34D]">
            Sentence Scramble Builder (Tap words in order):
          </span>
          <button
            type="button"
            onClick={() => {
              setScrambleSelection((prev) => ({ ...prev, [puzzleId]: [] }));
              setScrambleChecked((prev) => ({ ...prev, [puzzleId]: false }));
            }}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#084F5A] dark:text-[#7AD7DC] hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {jumbled.map((word, idx) => {
            const alreadyUsed = pickedIndices.includes(idx);
            return (
              <button
                key={`${puzzleId}-${idx}`}
                type="button"
                disabled={alreadyUsed}
                onClick={() =>
                  setScrambleSelection((prev) => ({
                    ...prev,
                    [puzzleId]: [...(prev[puzzleId] ?? []), idx],
                  }))
                }
                className={`px-3 py-1.5 rounded-lg border text-sm font-bold transition-all cursor-pointer ${
                  alreadyUsed
                    ? 'opacity-35 bg-[#DDD0B6] dark:bg-[#1B2B31] border-transparent cursor-not-allowed'
                    : 'bg-[#F3ECE0] dark:bg-[#0E2027] border-[#F59E0B] text-[#142A2F] dark:text-white hover:bg-[#FEF3C7]'
                }`}
              >
                {word}
              </button>
            );
          })}
        </div>

        <div className="min-h-[44px] px-3 py-2 rounded-lg bg-[#F3ECE0] dark:bg-[#0E2027] border border-dashed border-[#0B6E7A] flex items-center justify-between gap-2">
          <span className="text-sm font-extrabold text-[#142A2F] dark:text-[#F0FAFA]">
            {builtSentence || 'Tap the words above to build your sentence...'}
          </span>
          {pickedIndices.length > 0 && (
            <button
              type="button"
              onClick={() =>
                setScrambleSelection((prev) => ({
                  ...prev,
                  [puzzleId]: (prev[puzzleId] ?? []).slice(0, -1),
                }))
              }
              className="text-xs font-bold text-[#B91C1C] dark:text-[#FCA5A5] hover:underline cursor-pointer shrink-0"
            >
              Undo
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setScrambleChecked((prev) => ({ ...prev, [puzzleId]: true }))}
            className="px-3.5 py-1.5 rounded-lg bg-[#084F5A] text-white text-xs font-bold hover:bg-[#0B6E7A] cursor-pointer"
          >
            Check Sentence
          </button>
          <span className="text-xs text-[#78350F] dark:text-[#FDE68A]">{tip}</span>
        </div>

        {isChecked && (
          <div
            className={`p-2.5 rounded-lg text-xs font-bold ${
              isMatch
                ? 'bg-[#ECFDF5] text-[#047857] dark:bg-[#0F352A] dark:text-[#6EE7B7]'
                : 'bg-[#FEF2F2] text-[#B91C1C] dark:bg-[#3B1518] dark:text-[#FCA5A5]'
            }`}
          >
            {isMatch ? `✓ Perfect! "${answer}"` : `Model answer: "${answer}"`}
          </div>
        )}
      </div>
    );
  };

  const tabs: Array<{ id: HubSection; label: string; Icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'overview', label: 'النظرة الشاملة والتنزيلات (8)', Icon: Compass },
    { id: 'units', label: 'استوديو الوحدات الـ 12', Icon: BookOpen },
    { id: 'foundation', label: 'مسار إنقاذ الطالب المبتدئ', Icon: Lightbulb },
    { id: 'labs', label: 'معمل القواعد والفلاش كاردز', Icon: Layers },
    { id: 'tutor', label: 'مُعلم مِحور الذكي + الصوت', Icon: Bot },
    { id: 'exams', label: 'الامتحانات وخريطة التغطية', Icon: Award },
  ];

  return (
    <div
      dir="rtl"
      className="min-h-screen flex flex-col bg-[#E8DEC8] text-[#142A2F] dark:bg-[#081418] dark:text-[#E5F2F3] transition-colors duration-200"
    >
      {/* Top Sticky Brand Header */}
      <header className="no-print sticky top-0 z-40 border-b border-[#CBBBA0] dark:border-[#1B3A44] bg-[#EFE5D3]/95 dark:bg-[#081418]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <MihwarBrandIcon className="w-9 h-9 shrink-0" />
            <div className="min-w-0">
              <div className="text-sm sm:text-base font-extrabold text-[#142A2F] dark:text-white truncate">
                MIHWAR ENGLISH MASTERBOOK · الصف الخامس (Connect 5)
              </div>
              <div className="text-xs font-medium text-[#2A4247] dark:text-[#A5C6CA] truncate">
                English Without Fear · المنهج المصري 2026–2027 (الترمين 1 &amp; 2)
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {totalCartCount > 0 && (
              <button
                type="button"
                onClick={openCartDrawer}
                aria-label={`السلة (${totalCartCount})`}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0B6E7A] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">{totalCartCount}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
              className="w-10 h-10 rounded-xl bg-[#DDD0B6] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1E404C] text-[#142A2F] dark:text-[#7AD7DC] hover:bg-[#D2C2A2] inline-flex items-center justify-center cursor-pointer"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#DDD0B6] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1E404C] text-xs font-bold text-[#142A2F] dark:text-[#E5F2F3] hover:bg-[#D2C2A2] cursor-pointer"
            >
              <Printer className="w-4 h-4 text-[#0B6E7A]" aria-hidden="true" />
              <span>طباعة</span>
            </button>
          </div>
        </div>
      </header>

      <PlatformLauncherBar
        currentMode="english_g5"
        onSwitchMode={onSwitchMode}
        onJumpToThanawiyaCountry={onJumpToThanawiyaCountry}
        onJumpToMarketDivision={onJumpToMarketDivision}
      />

      <SubscriptionAccessBar
        isCompletelyFree
        sectionTitle="كتاب اللغة الإنجليزية للصف الخامس (Connect 5)"
        openPreviewSummary="استكشف الوحدات، البطاقات، والمحادثات الصوتية بحرية"
        fullSubscriberSummary="جميع الوحدات الـ 12 والمختبرات والمعلم الذكي متاحة مجاناً بالكامل"
      />

      {/* Global TTS Audio Error Toast if any */}
      {ttsError && (
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-3">
          <div className="p-3 rounded-xl bg-[#FEF2F2] dark:bg-[#3B1518] border border-[#FCA5A5] text-xs sm:text-sm font-bold text-[#991B1B] dark:text-[#FCA5A5] flex items-center justify-between gap-3">
            <span>{ttsError}</span>
            <button type="button" onClick={() => setTtsError(null)} className="underline cursor-pointer">
              إغلاق
            </button>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="no-print border-b border-[#CBBBA0] dark:border-[#1B3A44] bg-[#EFE5D3] dark:bg-[#0B1B21] mt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.Icon;
            const active = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSection(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-l from-[#084F5A] to-[#0B6E7A] text-white shadow-sm'
                    : 'bg-[#DDD0B6] dark:bg-[#0E2027] text-[#142A2F] dark:text-[#C5E4E8] hover:bg-[#D2C2A2] border border-[#CBBBA0] dark:border-[#1B3A44]'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-7 space-y-8">
        {/* ==================== 1. OVERVIEW & DOWNLOADS ==================== */}
        {activeSection === 'overview' && (
          <div className="space-y-8">
            <section className="rounded-3xl overflow-hidden border border-[#CFE4E6] dark:border-[#1B3A44] bg-gradient-to-bl from-[#063841] via-[#084F5A] to-[#0B6E7A] text-white shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-9 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white/15 border border-[#F59E0B] text-[#FDE68A] text-xs font-extrabold">
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    <span>Special Edition: English Without Fear · Connect 5</span>
                  </div>
                  <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight text-white">
                    MIHWAR ENGLISH MASTERBOOK
                    <span className="block text-lg sm:text-2xl text-[#99E2E8] mt-1">
                      الصف الخامس الابتدائي — المنهج المصري 2026–2027
                    </span>
                  </h1>
                  <p className="text-sm sm:text-base text-[#E2F7F8] leading-relaxed">
                    منظومة تعليمية رقمية متكاملة لا تعتمد على حفظ قوائم الكلمات الصماء:
                    <strong className="text-[#FDE68A] mx-1" dir="ltr">
                      Understand → Discover → Practice → Communicate → Create
                    </strong>
                    تبدأ بموقف واقعي وصورة حية، تكتشف القاعدة وتنطق الكلمات بصوت طبيعي، ثم تمارس
                    القراءة والكتابة والتحدث مع معلم مِحور الذكي.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveSection('units')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F59E0B] text-[#1F1604] font-extrabold text-sm hover:bg-[#FBBF24] cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" aria-hidden="true" />
                      <span>افتح الوحدات الـ 12 الآن</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSection('tutor')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 border border-white/30 text-white font-bold text-sm hover:bg-white/25 cursor-pointer"
                    >
                      <Bot className="w-4 h-4" aria-hidden="true" />
                      <span>تحدّث مع المُعلم الذكي</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSection('foundation')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#047857] text-white font-bold text-sm hover:bg-[#059669] cursor-pointer"
                    >
                      <Lightbulb className="w-4 h-4" aria-hidden="true" />
                      <span>مسار إنقاذ الطالب المبتدئ</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-2xl overflow-hidden border-2 border-white/25 shadow-xl aspect-[4/3] bg-[#042A30]">
                    <img
                      src={ENGLISH_G5_PHOTOS.cover}
                      alt="MIHWAR English Grade 5 Masterbook cover artwork"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Transparent Curriculum Verification Notice */}
            <div className="p-4 rounded-2xl bg-[#FFFBEB] dark:bg-[#2A200D] border border-[#FDE68A] dark:border-[#6B4E1B] flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs sm:text-sm text-[#78350F] dark:text-[#FDE68A] leading-relaxed">
                <strong>توثيق المرجعية المنهجية: </strong>
                تم بناء المحتوى وفق الوحدات الـ 12 المعتمدة لمنهج <strong>Connect 5 (Primary 5)</strong> الرسمي
                المصري (الترم الأول Units 1–6 والترم الثاني Units 7–12). وفي حال رفع ملفات PDF محدثة للطبعة
                الجديدة من وزارة التربية والتعليم، يمكن تحديث خريطة التغطية (<span dir="ltr">Coverage Matrix</span>) فورًا لمطابقتها حرفياً.
              </div>
            </div>

            {/* 8 Tangible Download Deliverables */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#142A2F] dark:text-white">
                    حزمة الإصدارات والملفات الجاهزة للتنزيل (8 منتجات ملموسة)
                  </h2>
                  <p className="text-sm text-[#2A4247] dark:text-[#B4D3D8]">
                    كتب PDF للطباعة والمذاكرة + عرض PowerPoint 52 شريحة + جدول Excel رسمي + ملفات المصدر JSON/HTML
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {ENGLISH_G5_DOWNLOADS.map((item) => {
                  const badgeColor =
                    item.format === 'PDF'
                      ? 'bg-[#FEF2F2] text-[#B91C1C] dark:bg-[#3B1518] dark:text-[#FCA5A5]'
                      : item.format === 'PPTX'
                        ? 'bg-[#FFFBEB] text-[#B45309] dark:bg-[#362712] dark:text-[#FCD34D]'
                        : item.format === 'XLSX'
                          ? 'bg-[#ECFDF5] text-[#047857] dark:bg-[#0F352A] dark:text-[#6EE7B7]'
                          : 'bg-[#E0F2FE] text-[#0369A1] dark:bg-[#0F2F45] dark:text-[#7DD3FC]';
                  const FormatIcon =
                    item.format === 'PPTX'
                      ? Presentation
                      : item.format === 'XLSX'
                        ? FileSpreadsheet
                        : FileText;

                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] flex flex-col justify-between gap-3 hover:border-[#0B6E7A] transition-all"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`px-2.5 py-0.5 rounded-md text-xs font-extrabold ${badgeColor}`}>
                            {item.format}
                          </span>
                          <span className="text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                            {item.scopeBadge}
                          </span>
                        </div>
                        <div className="flex items-start gap-2">
                          <FormatIcon className="w-5 h-5 text-[#084F5A] dark:text-[#7AD7DC] shrink-0 mt-0.5" />
                          <h3 className="text-sm font-extrabold text-[#142A2F] dark:text-white leading-snug">
                            {item.title}
                          </h3>
                        </div>
                        <p className="text-xs text-[#2A4247] dark:text-[#B4D3D8] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      {item.unavailable ? (
                        <div className="inline-flex items-center justify-center gap-2 w-full py-2 px-3 rounded-xl bg-[#EFE5D3] dark:bg-[#102B33] text-[#6B5A3E] dark:text-[#94B4B9] border border-dashed border-[#CBBBA0] dark:border-[#244752] text-xs font-extrabold">
                          <span>غير مرفق في هذه النسخة</span>
                        </div>
                      ) : (
                        <a
                          href={item.href}
                          download={item.fileName}
                          className="inline-flex items-center justify-center gap-2 w-full py-2 px-3 rounded-xl bg-[#DDD0B6] dark:bg-[#102B33] text-[#142A2F] dark:text-[#7AD7DC] hover:bg-[#084F5A] hover:text-white text-xs font-extrabold transition-colors"
                        >
                          <Download className="w-4 h-4" aria-hidden="true" />
                          <span>تحميل {item.format}</span>
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ==================== 2. INTERACTIVE 12-UNIT 10-STAGE STUDIO ==================== */}
        {activeSection === 'units' && (
          <div className="space-y-6">
            {/* Term Filter & Unit Picker */}
            <div className="p-4 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg sm:text-xl font-extrabold text-[#142A2F] dark:text-white">
                  استوديو الوحدات الـ 12 (10 مراحل تعليمية متكاملة لكل وحدة)
                </h2>
                <div className="flex items-center gap-2">
                  {(
                    [
                      ['all', 'كل الوحدات (1–12)'],
                      ['term1', 'الترم الأول (1–6)'],
                      ['term2', 'الترم الثاني (7–12)'],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setTermFilter(val)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
                        termFilter === val
                          ? 'bg-[#084F5A] text-white'
                          : 'bg-[#DDD0B6] dark:bg-[#122931] text-[#142A2F] dark:text-[#C5E4E8] hover:bg-[#D2C2A2]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2" dir="ltr">
                {filteredUnits.map((u) => {
                  const active = u.id === activeUnit.id;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => setSelectedUnitId(u.id)}
                      className={`text-left p-2.5 rounded-xl border-2 transition-all cursor-pointer ${
                        active
                          ? 'border-[#084F5A] bg-[#EFE5D3] dark:bg-[#11343D] dark:border-[#56C8CE]'
                          : 'border-[#CBBBA0] dark:border-[#1B3A44] bg-[#DDD0B6]/70 dark:bg-[#0B1B21] hover:border-[#2CB1B8]'
                      }`}
                    >
                      <div className="text-xs font-extrabold text-[#0B6E7A] dark:text-[#56C8CE]">
                        Unit {u.unitNumber} · {u.term === 'term1' ? 'T1' : 'T2'}
                      </div>
                      <div className="text-xs font-bold text-[#142A2F] dark:text-white truncate">
                        {u.unitTitle.replace(/^Unit \d+:\s*/, '')}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Unit Banner */}
            <div className="rounded-3xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] overflow-hidden shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 bg-[#063841]">
                  <img
                    src={activeUnit.photo}
                    alt={activeUnit.photoCaption}
                    className="w-full h-full min-h-[240px] max-h-[340px] object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-lg bg-[#EFE5D3] dark:bg-[#12363F] border border-[#CBBBA0] dark:border-transparent text-[#084F5A] dark:text-[#7AD7DC] text-xs font-extrabold" dir="ltr">
                      {activeUnit.termLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        openTutorWithDraft(`Explain Unit ${activeUnit.unitNumber}: ${activeUnit.grammarDiscovery.grammarTitle} in simple steps`, 'explain')
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#084F5A] text-white text-xs font-bold hover:bg-[#0B6E7A] cursor-pointer"
                    >
                      <Bot className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>اسأل المعلم الذكي عن هذه الوحدة</span>
                    </button>
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#142A2F] dark:text-white" dir="ltr">
                    {activeUnit.unitTitle}
                  </h2>
                  <p className="text-sm font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                    {activeUnit.arabicSubtitle}
                  </p>
                  <p className="text-xs text-[#2A4247] dark:text-[#A5C6CA]" dir="ltr">
                    {activeUnit.photoCaption}
                  </p>
                </div>
              </div>
            </div>

            {/* Stage 1 & 2: Real Life Starter + Discover the Language */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <section className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
                <div className="inline-block px-3 py-1 rounded-lg bg-[#084F5A] text-white text-xs font-extrabold" dir="ltr">
                  1 · REAL LIFE STARTER
                </div>
                <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-white" dir="ltr">
                  {activeUnit.realLifeStarter.situationTitle}
                </h3>
                <p className="text-sm text-[#2A4247] dark:text-[#C5E4E8] leading-relaxed">
                  {activeUnit.realLifeStarter.arabicSetup}
                </p>
                <div className="space-y-2.5">
                  {activeUnit.realLifeStarter.dialogue.map((d, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#EFE5D3] dark:bg-[#112830] border border-[#CBBBA0] dark:border-[#1E404C] space-y-1"
                    >
                      <div className="flex items-start justify-between gap-2" dir="ltr">
                        <div className="text-sm font-bold text-[#142A2F] dark:text-white">
                          <span className="text-[#0B6E7A] dark:text-[#56C8CE] mr-1">{d.speaker}:</span>
                          {d.line}
                        </div>
                        <button
                          type="button"
                          onClick={() => playGeminiTts(d.line, `dlg-${activeUnit.id}-${idx}`)}
                          aria-label={`Listen to ${d.speaker}`}
                          className="p-1.5 rounded-lg bg-[#DDD0B6] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1E404C] text-[#084F5A] dark:text-[#7AD7DC] shrink-0 cursor-pointer"
                        >
                          {ttsLoadingKey === `dlg-${activeUnit.id}-${idx}` ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Volume2 className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      <div className="text-xs text-[#2A4247] dark:text-[#A5C6CA]">{d.arGloss}</div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="p-5 sm:p-6 rounded-2xl bg-[#FFFBEB] dark:bg-[#271E0E] border border-[#FDE68A] dark:border-[#785319] space-y-4">
                <div className="inline-block px-3 py-1 rounded-lg bg-[#D97706] text-white text-xs font-extrabold" dir="ltr">
                  2 · DISCOVER THE LANGUAGE
                </div>
                <p className="text-sm sm:text-base font-extrabold text-[#78350F] dark:text-[#FDE68A] leading-relaxed">
                  {activeUnit.discoverTheLanguage.noticePrompt}
                </p>
                <div className="flex flex-wrap gap-2" dir="ltr">
                  {activeUnit.discoverTheLanguage.highlightPhrases.map((phrase) => (
                    <span
                      key={phrase}
                      className="px-3 py-1 rounded-lg bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#F59E0B] text-xs font-extrabold text-[#142A2F] dark:text-[#FDE68A]"
                    >
                      {phrase}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setRevealedDiscovery((prev) => ({
                      ...prev,
                      [activeUnit.id]: !prev[activeUnit.id],
                    }))
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#D97706] text-white text-xs font-extrabold cursor-pointer"
                >
                  <Eye className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {revealedDiscovery[activeUnit.id] ? 'إخفاء الاكتشاف' : 'اكتشف القاعدة الذهبية'}
                  </span>
                </button>
                {revealedDiscovery[activeUnit.id] && (
                  <div className="p-3.5 rounded-xl bg-[#ECFDF5] dark:bg-[#0F352A] border border-[#6EE7B7] text-sm font-bold text-[#065F46] dark:text-[#6EE7B7]">
                    ★ {activeUnit.discoverTheLanguage.discoveryTakeaway}
                  </div>
                )}
              </section>
            </div>

            {/* Stage 3: Vocabulary Explorer */}
            <section className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="inline-block px-3 py-1 rounded-lg bg-[#084F5A] text-white text-xs font-extrabold mb-1" dir="ltr">
                    3 · VOCABULARY EXPLORER
                  </div>
                  <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-white">
                    مفردات السياق والنطق الصوتي (IPA + نطق عربي + استرجاع نشط)
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeUnit.vocabularyExplorer.map((v) => {
                  const vKey = `${activeUnit.id}-${v.word}`;
                  const revealed = Boolean(revealedVocabAnswers[vKey]);
                  return (
                    <div
                      key={v.word}
                      className="p-4 rounded-2xl bg-[#EFE5D3] dark:bg-[#11272F] border border-[#CBBBA0] dark:border-[#1E404C] space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2" dir="ltr">
                        <div>
                          <span className="text-lg font-extrabold text-[#142A2F] dark:text-white">
                            {v.word}
                          </span>
                          <span className="ml-2 text-xs font-semibold text-[#0B6E7A] dark:text-[#56C8CE]">
                            {v.ipa}
                          </span>
                          <span className="ml-2 text-xs text-[#2A4247] dark:text-[#A5C6CA]">
                            ({v.partOfSpeech})
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => playGeminiTts(`${v.word}. ${v.naturalExample}`, `voc-${vKey}`)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#DDD0B6] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1E404C] text-xs font-bold text-[#142A2F] dark:text-[#7AD7DC] cursor-pointer"
                        >
                          {ttsLoadingKey === `voc-${vKey}` ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                          <span>استمع</span>
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="px-2.5 py-1 rounded-md bg-[#E5F7F8] dark:bg-[#12363F] font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                          المعنى: {v.arabicMeaning}
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-[#DDD0B6] dark:bg-[#242117] font-bold text-[#78350F] dark:text-[#DEC28F]">
                          النطق السهل: {v.arabicPronunciation}
                        </span>
                      </div>

                      <div className="text-sm text-[#142A2F] dark:text-[#E5F2F3]" dir="ltr">
                        <strong>Example:</strong> {v.naturalExample}
                      </div>
                      <div className="text-xs text-[#2A4247] dark:text-[#A5C6CA]">
                        {v.exampleArabicHint}
                      </div>

                      <div className="pt-2 border-t border-[#CBBBA0] dark:border-[#1E404C] flex items-center justify-between gap-2" dir="ltr">
                        <span className="text-xs font-medium text-[#142A2F] dark:text-[#C5E4E8]">
                          Recall: {v.retrievalPrompt}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedVocabAnswers((prev) => ({ ...prev, [vKey]: !prev[vKey] }))
                          }
                          className="px-2.5 py-1 rounded-md bg-[#047857] text-white text-xs font-bold shrink-0 cursor-pointer"
                        >
                          {revealed ? v.retrievalAnswer : 'Check'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Stage 4: Grammar Discovery */}
            <section className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="inline-block px-3 py-1 rounded-lg bg-[#084F5A] text-white text-xs font-extrabold mb-1" dir="ltr">
                    4 · GRAMMAR DISCOVERY
                  </div>
                  <h3 className="text-xl font-extrabold text-[#142A2F] dark:text-white" dir="ltr">
                    {activeUnit.grammarDiscovery.grammarTitle}
                  </h3>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-[#EFE5D3] dark:bg-[#11272F] border border-[#CBBBA0] dark:border-[#1E404C] text-xs font-extrabold text-[#084F5A] dark:text-[#7AD7DC]" dir="ltr">
                  {activeUnit.grammarDiscovery.formulaPattern}
                </div>
              </div>

              {/* Discovery Qs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3" dir="ltr">
                {activeUnit.grammarDiscovery.discoveryQuestions.map((dq, idx) => {
                  const dqKey = `${activeUnit.id}-dq-${idx}`;
                  const shown = Boolean(revealedGrammarQs[dqKey]);
                  return (
                    <div
                      key={dqKey}
                      className="p-3.5 rounded-xl bg-[#FFFBEB] dark:bg-[#271E0E] border border-[#FDE68A] dark:border-[#785319] space-y-2"
                    >
                      <div className="text-sm font-extrabold text-[#78350F] dark:text-[#FDE68A]">
                        Discovery Q{idx + 1}: {dq.prompt}
                      </div>
                      <div className="text-xs italic text-[#92400E] dark:text-[#FCD34D]">Clue: {dq.clue}</div>
                      <button
                        type="button"
                        onClick={() => setRevealedGrammarQs((prev) => ({ ...prev, [dqKey]: !prev[dqKey] }))}
                        className="px-2.5 py-1 rounded-md bg-[#D97706] text-white text-xs font-bold cursor-pointer"
                      >
                        {shown ? `→ ${dq.answer}` : 'Reveal Discovery'}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#11272F] border-r-4 border-[#084F5A] text-sm sm:text-base leading-relaxed">
                <strong className="text-[#084F5A] dark:text-[#7AD7DC]">الشرح المصري المبسط: </strong>
                {activeUnit.grammarDiscovery.egyptianArabicExplanation}
              </div>

              <div className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#14252B] border border-[#CBBBA0] dark:border-[#1E404C] text-sm" dir="ltr">
                <strong className="text-[#084F5A] dark:text-[#7AD7DC]">Official Rule: </strong>
                {activeUnit.grammarDiscovery.officialRuleSummary}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3" dir="ltr">
                <div className="p-4 rounded-xl bg-[#ECFDF5] dark:bg-[#0F352A] border border-[#A7F3D0] dark:border-[#1E6B52] space-y-1.5">
                  <div className="text-xs font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                    DIFFERENCE CHECK: {activeUnit.grammarDiscovery.differenceCheck.title}
                  </div>
                  <div className="text-sm font-bold">• {activeUnit.grammarDiscovery.differenceCheck.formA}</div>
                  <div className="text-xs opacity-85">{activeUnit.grammarDiscovery.differenceCheck.useA}</div>
                  <div className="text-sm font-bold pt-1">• {activeUnit.grammarDiscovery.differenceCheck.formB}</div>
                  <div className="text-xs opacity-85">{activeUnit.grammarDiscovery.differenceCheck.useB}</div>
                  <div className="text-xs font-extrabold text-[#084F5A] dark:text-[#7AD7DC] pt-1">
                    ★ Exam Clue: {activeUnit.grammarDiscovery.differenceCheck.examClue}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#FEF2F2] dark:bg-[#3B1518] border border-[#FCA5A5] dark:border-[#7F1D1D] space-y-1.5">
                  <div className="text-xs font-extrabold text-[#B91C1C] dark:text-[#FCA5A5]">
                    COMMON EXAM MISTAKE TRAP
                  </div>
                  <div className="text-sm line-through text-[#991B1B] dark:text-[#FCA5A5]">
                    ✗ {activeUnit.grammarDiscovery.commonMistake.wrong}
                  </div>
                  <div className="text-sm font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                    ✓ {activeUnit.grammarDiscovery.commonMistake.right}
                  </div>
                  <div className="text-xs">{activeUnit.grammarDiscovery.commonMistake.why}</div>
                </div>
              </div>
            </section>

            {/* Stage 5 & 6: Listening Lab + Speaking Lab */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <section className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
                <div className="flex items-center justify-between gap-2" dir="ltr">
                  <span className="px-3 py-1 rounded-lg bg-[#047857] text-white text-xs font-extrabold">
                    5 · LISTENING &amp; PHONICS LAB
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => playGeminiTts(activeUnit.listeningLab.audioScript, `lst-${activeUnit.id}`, false)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#084F5A] text-white text-xs font-extrabold cursor-pointer"
                    >
                      {ttsLoadingKey === `lst-${activeUnit.id}` ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      <span>Listen (Normal)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => playGeminiTts(activeUnit.listeningLab.audioScript, `lst-slow-${activeUnit.id}`, true)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#DDD0B6] dark:bg-[#12363F] text-[#142A2F] dark:text-[#7AD7DC] text-xs font-extrabold cursor-pointer"
                    >
                      <span>Slow</span>
                    </button>
                  </div>
                </div>

                <div className="text-sm font-bold text-[#142A2F] dark:text-white" dir="ltr">
                  {activeUnit.listeningLab.title}
                </div>
                <div className="text-xs bg-[#ECFDF5] dark:bg-[#0F352A] p-3 rounded-xl text-[#065F46] dark:text-[#6EE7B7]" dir="ltr">
                  <strong>Phonics:</strong> {activeUnit.listeningLab.phonicsFocus}
                  <div className="mt-1 font-bold">{activeUnit.listeningLab.phonicsExamples.join(' · ')}</div>
                </div>

                <p className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#12262E] text-sm italic border border-[#CBBBA0] dark:border-[#1E404C]" dir="ltr">
                  “{activeUnit.listeningLab.audioScript}”
                </p>

                <EnglishQuizBlock
                  questions={[activeUnit.listeningLab.comprehensionQuestion]}
                  answers={quizAnswers}
                  onSelectAnswer={handleSelectAnswer}
                />
              </section>

              <section className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
                <div className="flex items-center justify-between gap-2" dir="ltr">
                  <span className="px-3 py-1 rounded-lg bg-[#084F5A] text-white text-xs font-extrabold">
                    6 · SPEAKING LAB
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      openTutorWithDraft(
                        `Let's practice speaking for Unit ${activeUnit.unitNumber}! Ask me the first roleplay question.`,
                        'conversation'
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F59E0B] text-[#1F1604] text-xs font-extrabold cursor-pointer"
                  >
                    <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Practice Live with AI</span>
                  </button>
                </div>

                <p className="text-sm font-extrabold text-[#142A2F] dark:text-white" dir="ltr">
                  {activeUnit.speakingLab.roleplayPrompt}
                </p>

                <div className="space-y-2.5" dir="ltr">
                  {activeUnit.speakingLab.questionAndAnswerPairs.map((qa, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-[#EFE5D3] dark:bg-[#11272F] border border-[#CBBBA0] dark:border-[#1E404C] space-y-1">
                      <div className="text-sm font-bold text-[#142A2F] dark:text-[#7AD7DC]">Q: {qa.q}</div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-sm">Sample A: {qa.sampleA}</div>
                        <button
                          type="button"
                          onClick={() => playGeminiTts(`${qa.q} ${qa.sampleA}`, `spk-${activeUnit.id}-${idx}`)}
                          className="p-1.5 rounded-lg bg-[#DDD0B6] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1E404C] text-[#084F5A] dark:text-[#7AD7DC] shrink-0 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-3 rounded-xl bg-[#EFE5D3] dark:bg-[#12262E] border border-[#CBBBA0] dark:border-[#1E404C] text-xs space-y-1.5" dir="ltr">
                  <div><strong>Photo Description Starter:</strong> {activeUnit.speakingLab.photoDescriptionStarter}</div>
                  <div><strong>Opinion Frame:</strong> {activeUnit.speakingLab.opinionStarter}</div>
                </div>
              </section>
            </div>

            {/* Stage 7 & 8: Reading Detective + Writing Workshop */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <section className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
                <div className="inline-block px-3 py-1 rounded-lg bg-[#084F5A] text-white text-xs font-extrabold" dir="ltr">
                  7 · READING DETECTIVE
                </div>
                <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-white" dir="ltr">
                  {activeUnit.readingDetective.passageTitle}
                </h3>
                <div className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#132227] border border-[#CBBBA0] dark:border-[#2E464D] space-y-2 text-sm leading-relaxed" dir="ltr">
                  {activeUnit.readingDetective.passageParagraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2" dir="ltr">
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedContextClues((prev) => ({
                        ...prev,
                        [activeUnit.id]: !prev[activeUnit.id],
                      }))
                    }
                    className="px-3 py-1.5 rounded-lg bg-[#FFFBEB] dark:bg-[#271E0E] border border-[#F59E0B] text-xs font-extrabold text-[#92400E] dark:text-[#FCD34D] cursor-pointer"
                  >
                    Guess Context Word: "{activeUnit.readingDetective.contextWordClue.word}"
                  </button>
                  {revealedContextClues[activeUnit.id] && (
                    <span className="text-xs font-bold text-[#047857] dark:text-[#6EE7B7]">
                      → {activeUnit.readingDetective.contextWordClue.inferredMeaning}
                    </span>
                  )}
                </div>
                <EnglishQuizBlock
                  questions={activeUnit.readingDetective.comprehensionQuestions}
                  answers={quizAnswers}
                  onSelectAnswer={handleSelectAnswer}
                />
              </section>

              <section className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
                <div className="inline-block px-3 py-1 rounded-lg bg-[#D97706] text-white text-xs font-extrabold" dir="ltr">
                  8 · WRITING WORKSHOP
                </div>
                <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-white" dir="ltr">
                  {activeUnit.writingWorkshop.taskTitle}
                </h3>
                <p className="text-sm text-[#2A4247] dark:text-[#C5E4E8]">
                  {activeUnit.writingWorkshop.taskGoalArabic}
                </p>

                {renderScrambleWidget(
                  `unit-${activeUnit.id}`,
                  activeUnit.writingWorkshop.scrambleExercise.jumbledWords,
                  activeUnit.writingWorkshop.scrambleExercise.correctSentence,
                  activeUnit.writingWorkshop.scrambleExercise.punctuationTip
                )}

                <div className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#11272F] border border-[#CBBBA0] dark:border-[#1E404C] text-xs space-y-1">
                  <strong className="text-[#084F5A] dark:text-[#7AD7DC]">خطوات الكتابة الموجهة:</strong>
                  {activeUnit.writingWorkshop.guidedStepsArabic.map((st, idx) => (
                    <div key={idx}>{st}</div>
                  ))}
                </div>

                <div className="p-3.5 rounded-xl bg-[#ECFDF5] dark:bg-[#0F352A] border border-[#A7F3D0] text-sm" dir="ltr">
                  <strong className="text-[#047857] dark:text-[#6EE7B7] block mb-1">Model Paragraph:</strong>
                  {activeUnit.writingWorkshop.modelParagraph}
                </div>
              </section>
            </div>

            {/* Stage 9 & 10: Practice Zone + Real Communication Mission */}
            <section className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-5">
              <div>
                <div className="inline-block px-3 py-1 rounded-lg bg-[#084F5A] text-white text-xs font-extrabold mb-1" dir="ltr">
                  9 &amp; 10 · PRACTICE ZONE &amp; REAL COMMUNICATION MISSION
                </div>
                <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-white">
                  تدريبات متدرجة + مهمة تواصل واقعية مع تصحيح الذكاء الاصطناعي
                </h3>
              </div>

              <EnglishQuizBlock
                questions={activeUnit.practiceAndExam}
                answers={quizAnswers}
                onSelectAnswer={handleSelectAnswer}
              />

              <div className="p-4 rounded-2xl bg-[#EFE5D3] dark:bg-[#12363F] border border-[#0B6E7A]/40 dark:border-[#1E6B74] space-y-3">
                <div className="text-sm font-extrabold text-[#142A2F] dark:text-white">
                  مهمة التواصل الواقعية: {activeUnit.realCommunicationChallenge.missionTitle}
                </div>
                <p className="text-xs sm:text-sm text-[#2A4247] dark:text-[#C5E4E8]">
                  {activeUnit.realCommunicationChallenge.scenarioArabic}
                </p>
                <div className="flex flex-wrap gap-2" dir="ltr">
                  {activeUnit.realCommunicationChallenge.starterFrames.map((f) => (
                    <span
                      key={f}
                      className="px-2.5 py-1 rounded-md bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-transparent text-xs font-bold text-[#0B6E7A] dark:text-[#7AD7DC]"
                    >
                      {f}
                    </span>
                  ))}
                </div>
                <textarea
                  dir="ltr"
                  rows={2}
                  value={missionDrafts[activeUnit.id] ?? ''}
                  onChange={(e) =>
                    setMissionDrafts((prev) => ({ ...prev, [activeUnit.id]: e.target.value }))
                  }
                  placeholder="Write your English sentences here..."
                  className="w-full p-3 rounded-xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1E404C] text-sm text-[#142A2F] dark:text-white"
                />
                <button
                  type="button"
                  onClick={() =>
                    openTutorWithDraft(
                      missionDrafts[activeUnit.id] || activeUnit.realCommunicationChallenge.starterFrames[0],
                      'correct'
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#084F5A] text-white text-xs font-extrabold cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>صحّح جملتي مع معلم مِحور الذكي</span>
                </button>
              </div>
            </section>
          </div>
        )}

        {/* ==================== 3. STRUGGLING STUDENT FOUNDATION PATH ==================== */}
        {activeSection === 'foundation' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-gradient-to-l from-[#047857] to-[#084F5A] text-white space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white/15 text-xs font-extrabold">
                <Lightbulb className="w-4 h-4" aria-hidden="true" />
                <span>مسار بناء الثقة للطالب المبتدئ أو المتعثر</span>
              </div>
              <h2 className="text-2xl font-extrabold">
                تعلّم القراءة والنطق وترتيب الجملة من الصفر بدون أي إحباط
              </h2>
              <p className="text-sm text-[#D1FAE5]">
                استمع لكل كلمة بالصوت الصحيح، وتعلّم كيف تفهم أسئلة الامتحان وتبني جملة إنجليزية بيدك خطوة بخطوة.
              </p>
            </div>

            {/* Phonics Rescue */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4" dir="ltr">
              {WEAK_LEARNER_FOUNDATION.phonicsRescue.map((p, idx) => (
                <div
                  key={p.group}
                  className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-extrabold text-[#142A2F] dark:text-white">{p.group}</h3>
                    <button
                      type="button"
                      onClick={() => playGeminiTts(p.examples.join('. '), `ph-${idx}`, true)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#ECFDF5] dark:bg-[#0F352A] text-[#047857] dark:text-[#6EE7B7] text-xs font-extrabold cursor-pointer"
                    >
                      {ttsLoadingKey === `ph-${idx}` ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      <span>Hear Sounds</span>
                    </button>
                  </div>
                  <p className="text-sm text-[#2A4247] dark:text-[#C5E4E8]">{p.rule}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.examples.map((ex) => (
                      <span
                        key={ex}
                        className="px-2.5 py-1 rounded-lg bg-[#EFE5D3] dark:bg-[#11272F] border border-[#CBBBA0] dark:border-[#1E404C] text-xs font-extrabold text-[#142A2F] dark:text-[#7AD7DC]"
                      >
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </section>

            {/* 12 Survival Words */}
            <section className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
              <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-white">
                أهم 12 كلمة مفتاحية للعام كله (Survival Words)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {WEAK_LEARNER_FOUNDATION.survivalWords.map((sw) => (
                  <div
                    key={sw.word}
                    className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#11272F] border border-[#CBBBA0] dark:border-[#1E404C] flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="text-base font-extrabold text-[#142A2F] dark:text-white" dir="ltr">
                        {sw.word}
                      </div>
                      <div className="text-xs font-bold text-[#047857] dark:text-[#6EE7B7]">
                        {sw.ar} — <span className="opacity-80">{sw.cue}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => playGeminiTts(sw.word, `sw-${sw.word}`, true)}
                      className="p-2 rounded-lg bg-[#DDD0B6] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1E404C] text-[#084F5A] dark:text-[#7AD7DC] cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Instructions Decoder */}
            <section className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3">
              <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-white">
                فك شفرة رأس السؤال في الامتحان (Exam Instructions Decoder)
              </h3>
              <div className="space-y-2.5">
                {WEAK_LEARNER_FOUNDATION.instructionsDecoder.map((inst) => (
                  <div
                    key={inst.en}
                    className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#12262E] border border-[#CBBBA0] dark:border-[#1E404C] space-y-1"
                  >
                    <div className="text-sm font-extrabold text-[#142A2F] dark:text-[#7AD7DC]" dir="ltr">
                      {inst.en}
                    </div>
                    <div className="text-sm font-bold text-[#047857] dark:text-[#6EE7B7]">
                      {inst.ar}
                    </div>
                    <div className="text-xs text-[#2A4247] dark:text-[#A5C6CA]">
                      💡 {inst.tip}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Sentence Starter Builder Puzzles */}
            <section className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
              <h3 className="text-lg font-extrabold text-[#142A2F] dark:text-white">
                لعبة تكوين الجملة البسيطة (Tap Words to Build English Sentences)
              </h3>
              {WEAK_LEARNER_FOUNDATION.sentenceStarterPuzzles.map((pz, idx) => (
                <div key={idx}>
                  {renderScrambleWidget(`rescue-${idx}`, pz.jumbled, pz.answer, pz.hintArabic)}
                </div>
              ))}
            </section>
          </div>
        )}

        {/* ==================== 4. GRAMMAR & VOCABULARY FLASHCARD LABS ==================== */}
        {activeSection === 'labs' && (
          <div className="space-y-8">
            {/* Self-Tracking Flashcards */}
            <section className="p-6 rounded-3xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold text-[#142A2F] dark:text-white">
                    بطاقات الاسترجاع الذكي للمفردات (Flashcard Mastery Deck)
                  </h2>
                  <p className="text-xs sm:text-sm text-[#2A4247] dark:text-[#A5C6CA]">
                    اضغط لقلب البطاقة، استمع للنطق الصحيح، وسجّل هل أتقنت الكلمة أم تحتاج لمراجعتها.
                  </p>
                </div>
                <div className="px-3.5 py-2 rounded-xl bg-[#ECFDF5] dark:bg-[#0F352A] text-xs font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                  أُتقِن: {knownCount} / {allFlashcards.length}
                </div>
              </div>

              {currentFlashcard && (
                <div className="max-w-xl mx-auto space-y-4">
                  <div
                    onClick={() => setFlashcardFlipped((p) => !p)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && setFlashcardFlipped((p) => !p)}
                    className="p-7 rounded-2xl bg-gradient-to-br from-[#F3ECE0] to-[#EFE5D3] dark:from-[#123039] dark:to-[#0E2027] border-2 border-[#0B6E7A] text-center space-y-3 cursor-pointer shadow-sm min-h-[220px] flex flex-col items-center justify-center"
                  >
                    <span className="text-xs font-extrabold text-[#0B6E7A] dark:text-[#56C8CE]" dir="ltr">
                      Unit {currentFlashcard.unitNumber} · Card {flashcardIndex + 1} of {allFlashcards.length}
                    </span>

                    {!flashcardFlipped ? (
                      <>
                        <div className="text-3xl font-extrabold text-[#142A2F] dark:text-white" dir="ltr">
                          {currentFlashcard.word}
                        </div>
                        <div className="text-sm font-semibold text-[#0B6E7A] dark:text-[#7AD7DC]" dir="ltr">
                          {currentFlashcard.ipa} · ({currentFlashcard.partOfSpeech})
                        </div>
                        <div className="text-xs text-[#2A4247] dark:text-[#A5C6CA]">
                          اضغط على البطاقة لإظهار المعنى والمثال
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-2xl font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                          {currentFlashcard.arabicMeaning}
                        </div>
                        <div className="text-xs font-bold text-[#78350F] dark:text-[#DEC28F]">
                          النطق: {currentFlashcard.arabicPronunciation}
                        </div>
                        <div className="text-sm font-bold text-[#142A2F] dark:text-white" dir="ltr">
                          {currentFlashcard.naturalExample}
                        </div>
                        <div className="text-xs text-[#2A4247] dark:text-[#C5E4E8]">
                          {currentFlashcard.exampleArabicHint}
                        </div>
                      </>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        playGeminiTts(
                          `${currentFlashcard.word}. ${currentFlashcard.naturalExample}`,
                          `fc-${currentFlashcard.key}`
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#084F5A] text-white text-xs font-extrabold cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>نطق الكلمة</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setFlashcardStatus((prev) => ({ ...prev, [currentFlashcard.key]: 'known' }));
                        setFlashcardFlipped(false);
                        setFlashcardIndex((i) => (i + 1) % allFlashcards.length);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-[#047857] text-white text-xs font-extrabold cursor-pointer"
                    >
                      ✓ عرفتها تماماً
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setFlashcardStatus((prev) => ({ ...prev, [currentFlashcard.key]: 'review' }));
                        setFlashcardFlipped(false);
                        setFlashcardIndex((i) => (i + 1) % allFlashcards.length);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-[#F59E0B] text-[#1F1604] text-xs font-extrabold cursor-pointer"
                    >
                      ↻ تحتاج مراجعة
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setFlashcardFlipped(false);
                        setFlashcardIndex((i) => (i + 1) % allFlashcards.length);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-[#DDD0B6] dark:bg-[#11272F] text-[#142A2F] dark:text-[#C5E4E8] border border-[#CBBBA0] dark:border-transparent text-xs font-extrabold cursor-pointer hover:bg-[#D2C2A2]"
                    >
                      التالي ←
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* Quick Grammar Finder across all 12 Units */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-extrabold text-[#142A2F] dark:text-white">
                  ملخص كل قواعد الصف الخامس (12 وحدة في مكان واحد)
                </h2>
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-[#2A4247] absolute right-3 top-3" aria-hidden="true" />
                  <input
                    type="text"
                    value={grammarSearch}
                    onChange={(e) => setGrammarSearch(e.target.value)}
                    placeholder="ابحث عن قاعدة (Past / some / While...)"
                    className="w-full pr-9 pl-3 py-2 rounded-xl bg-[#EFE5D3] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] text-sm text-[#142A2F] dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredGrammarUnits.map((u) => (
                  <div
                    key={u.id}
                    className="p-4 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-2"
                  >
                    <div className="text-xs font-extrabold text-[#0B6E7A] dark:text-[#56C8CE]" dir="ltr">
                      {u.unitTitle}
                    </div>
                    <h3 className="text-base font-extrabold text-[#142A2F] dark:text-white" dir="ltr">
                      {u.grammarDiscovery.grammarTitle}
                    </h3>
                    <div className="text-xs font-bold bg-[#EFE5D3] dark:bg-[#11272F] border border-[#CBBBA0] dark:border-transparent p-2 rounded-lg text-[#142A2F] dark:text-[#7AD7DC]" dir="ltr">
                      {u.grammarDiscovery.formulaPattern}
                    </div>
                    <p className="text-xs text-[#2A4247] dark:text-[#C5E4E8]">
                      {u.grammarDiscovery.egyptianArabicExplanation}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ==================== 5. LIVE GEMINI AI ENGLISH TUTOR & TTS LAB ==================== */}
        {activeSection === 'tutor' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-4">
              <div className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#084F5A] to-[#2CB1B8] text-white flex items-center justify-center">
                    <Bot className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-extrabold text-[#142A2F] dark:text-white">
                      مُعلم مِحور الذكي للإنجليزية
                    </h2>
                    <p className="text-xs text-[#2A4247] dark:text-[#A5C6CA]">
                      مرتبط مباشرة بنموذج Gemini التفاعلي والصوت الحقيقي
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-[#142A2F] dark:text-[#7AD7DC]">
                    وضع المساعدة الحالي:
                  </label>
                  <div className="grid grid-cols-1 gap-2">
                    {(
                      [
                        ['explain', 'شرح كلمة أو قاعدة ببساطة (Explain)'],
                        ['conversation', 'تدريب محادثة إنجليزي قصير (Speak)'],
                        ['correct', 'صحّح جملتي بأسلوب مشجع (Correct)'],
                        ['reexplain', 'اشرح لي بطريقة تانية أسهل (Re-explain)'],
                      ] as const
                    ).map(([m, label]) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setTutorMode(m)}
                        className={`text-right px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                          tutorMode === m
                            ? 'bg-[#084F5A] dark:bg-[#12363F] border-[#084F5A] text-white'
                            : 'bg-[#DDD0B6] dark:bg-[#0B1B21] border-[#CBBBA0] dark:border-[#1B3A44] text-[#142A2F] dark:text-[#C5E4E8] hover:bg-[#D2C2A2]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-[#142A2F] dark:text-[#7AD7DC]">
                    ربط المحادثة بالوحدة:
                  </label>
                  <select
                    value={tutorUnitId}
                    onChange={(e) => setTutorUnitId(e.target.value)}
                    dir="ltr"
                    className="w-full p-2.5 rounded-xl bg-[#EFE5D3] dark:bg-[#0B1B21] border border-[#CBBBA0] dark:border-[#1B3A44] text-xs font-bold text-[#142A2F] dark:text-white"
                  >
                    {ENGLISH_UNITS.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.unitTitle}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#CBBBA0] dark:border-[#1B3A44]">
                  <div className="text-xs font-extrabold text-[#142A2F] dark:text-[#7AD7DC]">
                    أسئلة سريعة للتجربة:
                  </div>
                  {[
                    ['Explain the difference between some and any with easy examples.', 'explain'],
                    ['Let’s do a short market roleplay! Start as the shopkeeper.', 'conversation'],
                    ['Check my sentence: Yesterday I goed to the desert and see a fox.', 'correct'],
                    ['I still get confused between While and When. Explain it like a game!', 'reexplain'],
                  ].map(([txt, m], idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setTutorMode(m as TutorMode);
                        sendToTutor(txt, m as TutorMode);
                      }}
                      dir="ltr"
                      className="w-full text-left p-2 rounded-lg bg-[#EFE5D3] dark:bg-[#11272F] hover:bg-[#DDD0B6] border border-[#CBBBA0] dark:border-transparent text-xs font-medium text-[#142A2F] dark:text-[#C5E4E8] cursor-pointer"
                    >
                      • {txt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] overflow-hidden min-h-[540px]">
              <div className="p-4 border-b border-[#CBBBA0] dark:border-[#1B3A44] bg-[#EFE5D3] dark:bg-[#11272F] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#142A2F] dark:text-white">
                  <MessageSquare className="w-4 h-4 text-[#0B6E7A]" aria-hidden="true" />
                  <span>جلسة التدريب التفاعلية</span>
                </div>
                <span className="text-xs font-bold text-[#047857] dark:text-[#6EE7B7]">
                  {tutorMode.toUpperCase()} MODE
                </span>
              </div>

              <div className="flex-1 p-4 sm:p-5 space-y-4 overflow-y-auto max-h-[460px]">
                {tutorMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed space-y-2 ${
                        msg.role === 'user'
                          ? 'bg-[#084F5A] text-white'
                          : 'bg-[#EFE5D3] dark:bg-[#122931] border border-[#CBBBA0] dark:border-[#1E404C] text-[#142A2F] dark:text-[#E5F2F3]'
                      }`}
                    >
                      <div className="whitespace-pre-wrap">{msg.text}</div>
                      {msg.role === 'assistant' && (
                        <button
                          type="button"
                          onClick={() => playGeminiTts(msg.text, `ai-tts-${msg.id}`)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#DDD0B6] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1E404C] text-xs font-bold text-[#084F5A] dark:text-[#7AD7DC] cursor-pointer"
                        >
                          {ttsLoadingKey === `ai-tts-${msg.id}` ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                          <span>اسمع الرد بالصوت</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
                {tutorLoading && (
                  <div className="flex justify-end">
                    <div className="px-4 py-2.5 rounded-xl bg-[#EFE5D3] dark:bg-[#122931] text-xs font-bold text-[#0B6E7A] flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>جاري التفكير وكتابة الشرح المبسط...</span>
                    </div>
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
                  placeholder="اكتب سؤالك بالعربية أو جملتك بالإنجليزية هنا..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#EFE5D3] dark:bg-[#0B1B21] border border-[#CBBBA0] dark:border-[#1B3A44] text-sm text-[#142A2F] dark:text-white"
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
            </div>
          </div>
        )}

        {/* ==================== 6. MOCK EXAMS & CURRICULUM COVERAGE MATRIX ==================== */}
        {activeSection === 'exams' && (
          <div className="space-y-8">
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-extrabold text-[#142A2F] dark:text-white">
                  اختبارات محاكاة مواصفات الامتحان الرسمي (الترم الأول &amp; الثاني)
                </h2>
                <div className="flex gap-2">
                  {ENGLISH_MOCK_EXAMS.map((ex) => (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => setSelectedExamId(ex.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                        selectedExamId === ex.id
                          ? 'bg-[#084F5A] text-white'
                          : 'bg-[#DDD0B6] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] text-[#142A2F] dark:text-[#C5E4E8] hover:bg-[#D2C2A2]'
                      }`}
                    >
                      {ex.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-5">
                <div className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#132227] border border-[#CBBBA0] dark:border-[#2E464D] space-y-2" dir="ltr">
                  <div className="text-xs font-extrabold text-[#78350F] dark:text-[#DEC28F]">
                    READING COMPREHENSION · {activeExam.readingPassageTitle}
                  </div>
                  <p className="text-sm leading-relaxed text-[#142A2F] dark:text-white">{activeExam.readingPassage}</p>
                </div>

                <EnglishQuizBlock
                  questions={activeExam.questions}
                  answers={quizAnswers}
                  onSelectAnswer={handleSelectAnswer}
                />
              </div>
            </section>

            {/* Curriculum Coverage Matrix */}
            <section className="p-5 sm:p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold text-[#142A2F] dark:text-white">
                    خريطة تغطية المنهج الرسمية (Curriculum Coverage Matrix)
                  </h2>
                  <p className="text-xs sm:text-sm text-[#2A4247] dark:text-[#A5C6CA]">
                    تغطية كاملة لوحدات Connect 5 الـ 12 مع ملف Excel مخصص للمراجعة المدرسية
                  </p>
                </div>
                <a
                  href="/downloads/english-g5/MIHWAR_English_Grade5_Coverage.xlsx"
                  download="MIHWAR_English_Grade5_Coverage.xlsx"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#047857] text-white text-xs font-extrabold"
                >
                  <FileSpreadsheet className="w-4 h-4" aria-hidden="true" />
                  <span>تحميل جدول التغطية Excel</span>
                </a>
              </div>

              <div className="overflow-x-auto" dir="ltr">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#084F5A] text-white">
                      <th className="p-2.5 border border-[#0B6E7A]">Term</th>
                      <th className="p-2.5 border border-[#0B6E7A]">Unit</th>
                      <th className="p-2.5 border border-[#0B6E7A]">Grammar Focus</th>
                      <th className="p-2.5 border border-[#0B6E7A]">Core Vocab</th>
                      <th className="p-2.5 border border-[#0B6E7A]">Phonics &amp; Listening</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COVERAGE_MATRIX.map((row) => (
                      <tr
                        key={row.unit}
                        className="odd:bg-[#F3ECE0] even:bg-[#EFE5D3] dark:odd:bg-[#0E2027] dark:even:bg-[#11272F]"
                      >
                        <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1B3A44] font-bold">
                          {row.term}
                        </td>
                        <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1B3A44] font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                          {row.unit}
                        </td>
                        <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1B3A44]">
                          {row.grammarFocus}
                        </td>
                        <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1B3A44]">
                          {row.vocabularyTopic}
                        </td>
                        <td className="p-2.5 border border-[#CBBBA0] dark:border-[#1B3A44]">
                          {row.phonicsAndListening}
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
        currentLabel="كتاب اللغة الإنجليزية للصف الخامس"
      />
    </div>
  );
};
