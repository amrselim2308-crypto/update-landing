import React, { useMemo, useState } from 'react';
import LessonStarterChallenge from './LessonStarterChallenge';
import {
  Award,
  CheckCircle2,
  Layers,
  Moon,
  Printer,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  GRADE4_ENRICHMENT_PROGRAMS,
  GRADE4_HERO_IMAGE,
  GRADE4_OVERVIEW,
  GRADE4_SCIENCE_IMAGE,
  GRADE4_SUBJECTS,
} from '../data/grade4Data';
import { MIHWAR_IDENTITY, MIHWAR_LESSON_STAGES } from '../data/mihwarCoreIdentity';
import { useMihwarPlatform } from '../context/MihwarPlatformContext';
import { MihwarBrandIcon } from './MihwarBrandIcon';
import { GradeDownloads, GradeExam, type GradeExamQuestion } from './GradeResources';
import grade4ExamsRaw from '../data/grade4Exams.json';
import { MihwarPlatformFooter } from './MihwarPlatformFooter';
import { PlatformLauncherBar, type PlatformMode } from './PlatformLauncherBar';
import { SubscriptionAccessBar } from './SubscriptionAccessBar';

interface Grade4HubProps {
  onSwitchMode: (mode: PlatformMode) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Grade4Hub: React.FC<Grade4HubProps> = ({
  onSwitchMode,
  isDark,
  onToggleTheme,
}) => {
  const {
    totalCartCount,
    openCartDrawer,
    openCatalogItemModal,
    addToCart,
    understandingProfile,
    recordLessonProgress,
    addProfileReflection,
  } = useMihwarPlatform();

  const [sectionTab, setSectionTab] = useState<'subjects' | 'enrichment'>('subjects');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(GRADE4_SUBJECTS[0].id);
  const [selectedLessonIndex, setSelectedLessonIndex] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [enrichmentAnswers, setEnrichmentAnswers] = useState<Record<string, number>>({});
  const [reflectionDraft, setReflectionDraft] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const activeSubject = useMemo(
    () => GRADE4_SUBJECTS.find((s) => s.id === selectedSubjectId) ?? GRADE4_SUBJECTS[0],
    [selectedSubjectId]
  );

  const activeLesson =
    activeSubject.lessons[selectedLessonIndex] ?? activeSubject.lessons[0];
  const isLessonDone = understandingProfile.completedLessonIds.includes(activeLesson.id);

  const handleSaveReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflectionDraft.trim()) return;
    addProfileReflection(activeLesson.lessonTitleAr, reflectionDraft);
    setReflectionDraft('');
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen flex flex-col bg-[#E8DEC8] text-[#142A2F] dark:bg-[#081418] dark:text-[#EDE4D3] transition-colors duration-200"
    >
      <header className="no-print sticky top-0 z-40 border-b border-[#CBBBA0] dark:border-[#1B3A44] bg-[#EFE5D3]/95 dark:bg-[#0B1B21]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSwitchMode('literary')}
            className="inline-flex items-center gap-2.5 text-[#084F5A] dark:text-[#E5F2F3] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MihwarBrandIcon className="w-9 h-9" />
            <span className="font-editorial font-bold text-xl sm:text-2xl">
              مِحور · رابعة ابتدائي
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-5 text-sm font-bold text-[#143D46] dark:text-[#CBE6EA]">
            <button
              type="button"
              onClick={() => setSectionTab('subjects')}
              className={`whitespace-nowrap cursor-pointer ${
                sectionTab === 'subjects'
                  ? 'text-[#0B6E7A] dark:text-[#56C8CE] underline underline-offset-8'
                  : ''
              }`}
            >
              المواد الدراسية السبعة (2026–2027)
            </button>
            <button
              type="button"
              onClick={() => setSectionTab('enrichment')}
              className={`whitespace-nowrap cursor-pointer ${
                sectionTab === 'enrichment'
                  ? 'text-[#0B6E7A] dark:text-[#56C8CE] underline underline-offset-8'
                  : ''
              }`}
            >
              الإثراء التحليلي والاستدامة
            </button>
            <button
              type="button"
              onClick={() => onSwitchMode('account')}
              className="whitespace-nowrap cursor-pointer hover:text-[#0B6E7A] dark:hover:text-[#7AD7DC]"
            >
              ملف الفهم ({understandingProfile.completedLessonIds.length})
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
              className="w-10 h-10 rounded-lg border border-[#CBBBA0] dark:border-[#1E404C] bg-[#F3ECE0] dark:bg-[#0E2027] text-[#084F5A] dark:text-[#7AD7DC] inline-flex items-center justify-center cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={openCartDrawer}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg bg-[#0B6E7A] text-white hover:bg-[#085964] cursor-pointer whitespace-nowrap"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>السلة ({totalCartCount})</span>
            </button>
          </div>
        </div>
      </header>

      <PlatformLauncherBar currentMode="grade4" onSwitchMode={onSwitchMode} />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-[#CBBBA0] dark:border-[#1B3A44] bg-[#EFE5D3] dark:from-[#0B1B21] dark:via-[#081418] dark:to-[#0C202E] dark:bg-gradient-to-l">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs sm:text-sm font-extrabold text-[#0284C7] dark:text-[#38BDF8]">
                {MIHWAR_IDENTITY.taglineAr} · {GRADE4_OVERVIEW.productNameEn} ({GRADE4_OVERVIEW.academicYear})
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#084F5A] dark:text-white leading-tight">
                {GRADE4_OVERVIEW.productNameAr} — من الملاحظة إلى التحليل بالدليل
              </h1>
              <p className="text-base text-[#1D4B54] dark:text-[#C5E4E8] leading-relaxed">
                {GRADE4_OVERVIEW.philosophyAr}
              </p>

              <div className="p-4 rounded-xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1E404C] space-y-1.5 text-xs sm:text-sm">
                <div className="flex items-center gap-2 font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>عن مواد الصف الرابع الابتدائي</span>
                </div>
                <p className="text-[#274F57] dark:text-[#B4D3D8] leading-relaxed">
                  مواد مِحور مساندة للتعلّم وليست كتبًا مدرسية رسمية، ولا تغني عن الكتاب المدرسي ولا عن توجيهات المدرسة.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openCatalogItemModal('prod-g4-full-bundle')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0284C7] text-white text-sm font-extrabold hover:bg-[#0369A1] cursor-pointer whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>عرض باقة رابعة الكاملة وطلبها</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSectionTab(sectionTab === 'subjects' ? 'enrichment' : 'subjects')
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#2CB1B8] text-[#084F5A] dark:text-[#7AD7DC] text-sm font-extrabold cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {sectionTab === 'subjects'
                      ? 'برامج الإثراء التحليلي والاستدامة'
                      : 'العودة للمواد الأساسية السبعة'}
                  </span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#CFE4E6] dark:border-[#1E404C] shadow-sm">
                <img
                  src={sectionTab === 'subjects' ? GRADE4_HERO_IMAGE : GRADE4_SCIENCE_IMAGE}
                  alt="منهج الصف الرابع الابتدائي التحليلي في مِحور"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <SubscriptionAccessBar
          sectionTitle="مِحور · رابعة ابتدائي"
          openPreviewSummary="استكشف دروس المواد السبعة التفاعلية ومعاينات الاستدامة وتحليل البيانات مجانًا."
          fullSubscriberSummary="اطلب الباقة الكاملة لرابعة ابتدائي أو اشترك للوصول الكامل للمذكرات والملفات وحفظ التقدم."
          onUnlockBundle={() => openCatalogItemModal('prod-g4-full-bundle')}
          unlockBundleLabel="باقة رابعة الكاملة"
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F3ECE0] dark:bg-[#0E2027] p-4 rounded-2xl border border-[#CBBBA0] dark:border-[#1B3A44]">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSectionTab('subjects')}
                className={`px-4 py-2 rounded-xl text-sm font-extrabold cursor-pointer whitespace-nowrap ${
                  sectionTab === 'subjects'
                    ? 'bg-[#0284C7] text-white'
                    : 'bg-[#DDD0B6] dark:bg-[#112A32] text-[#274F57] dark:text-[#B4D3D8]'
                }`}
              >
                المواد الدراسية السبعة (2026–2027)
              </button>
              <button
                type="button"
                onClick={() => setSectionTab('enrichment')}
                className={`px-4 py-2 rounded-xl text-sm font-extrabold cursor-pointer whitespace-nowrap ${
                  sectionTab === 'enrichment'
                    ? 'bg-[#059669] text-white'
                    : 'bg-[#E8DEC8] dark:bg-[#112A32] text-[#047857] dark:text-[#6EE7B7]'
                }`}
              >
                برامج الإثراء المستقلة (البيانات والاستدامة)
              </button>
            </div>
            <div className="text-xs font-bold text-[#4C6D75] dark:text-[#9FC2C7]">
              العمق المعرفي: تحليل الدليل + ربط المواد + تجربة تطبيقية آمنة
            </div>
          </div>

          {sectionTab === 'subjects' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <aside className="no-print lg:col-span-4 space-y-3">
                {GRADE4_SUBJECTS.map((subj) => {
                  const isActive = subj.id === activeSubject.id;
                  const doneInSubj = subj.lessons.filter((l) =>
                    understandingProfile.completedLessonIds.includes(l.id)
                  ).length;
                  return (
                    <button
                      key={subj.id}
                      type="button"
                      onClick={() => {
                        setSelectedSubjectId(subj.id);
                        setSelectedLessonIndex(0);
                      }}
                      className={`w-full text-right p-4 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
                        isActive
                          ? 'bg-[#F3ECE0] dark:bg-[#0E2027] border-2 border-[#0284C7] dark:border-[#38BDF8] shadow-sm'
                          : 'bg-[#F3ECE0]/80 dark:bg-[#0E2027]/70 border-[#CBBBA0] dark:border-[#1B3A44] hover:border-[#38BDF8]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]">
                        <span>{subj.code}</span>
                        <span className="tabular-nums">
                          {doneInSubj}/{subj.lessons.length} دروس · {subj.categoryLabelAr}
                        </span>
                      </div>
                      <h2 className="text-base font-extrabold text-[#084F5A] dark:text-white">
                        {subj.titleAr}
                      </h2>
                      <p className="text-xs text-[#35565E] dark:text-[#B4D3D8] leading-relaxed">
                        {subj.cognitiveDepthNoteAr}
                      </p>
                    </button>
                  );
                })}
              </aside>

              <div className="lg:col-span-8 space-y-6">
                <div className="p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1">
                      <h2 className="text-2xl font-extrabold text-[#084F5A] dark:text-white">
                        {activeSubject.titleAr}
                      </h2>
                      <p className="text-sm text-[#274F57] dark:text-[#C5E4E8]">
                        {activeSubject.overviewAr}
                      </p>
                      <p className="text-xs font-bold text-[#0284C7] dark:text-[#7DD3FC]">
                        {activeSubject.trackNoteAr}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => openCatalogItemModal(activeSubject.linkedProductId)}
                        className="px-3.5 py-2 rounded-xl border border-[#0284C7] text-[#0284C7] dark:text-[#7DD3FC] text-xs font-extrabold cursor-pointer whitespace-nowrap"
                      >
                        تفاصيل المنتج
                      </button>
                      <button
                        type="button"
                        onClick={() => addToCart(activeSubject.linkedProductId, false, true)}
                        className="px-3.5 py-2 rounded-xl bg-[#0284C7] text-white text-xs font-extrabold cursor-pointer whitespace-nowrap"
                      >
                        اطلب الحزمة
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {activeSubject.unitsOutline.map((u, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#081418] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-1.5"
                      >
                        <div className="text-xs font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                          {u.unitTitleAr}
                        </div>
                        <ul className="space-y-1 text-xs sm:text-sm text-[#274F57] dark:text-[#B4D3D8]">
                          {u.objectivesAr.map((obj, i) => (
                            <li key={i}>· {obj}</li>
                          ))}
                        </ul>
                        <div className="text-[11px] font-semibold text-[#047857] dark:text-[#6EE7B7]">
                          {u.statusNote}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lesson Switcher Pills */}
                {activeSubject.lessons.length > 1 && (
                  <div className="no-print flex flex-wrap gap-2">
                    {activeSubject.lessons.map((l, idx) => {
                      const done = understandingProfile.completedLessonIds.includes(l.id);
                      return (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => setSelectedLessonIndex(idx)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                            selectedLessonIndex === idx
                              ? 'bg-[#0284C7] text-white border-[#0284C7]'
                              : 'bg-[#F3ECE0] dark:bg-[#0E2027] border-[#CBBBA0] dark:border-[#1B3A44]'
                          }`}
                        >
                          {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />}
                          <span>
                            الدرس {idx + 1}: {l.lessonTitleAr}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Analytical 8-Stage Lesson Card */}
                <article className="p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#CBBBA0] dark:border-[#1B3A44] pb-4">
                    <div>
                      <div className="text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]">
                        {activeLesson.unitTitleAr}
                      </div>
                      <h3 className="text-xl font-extrabold text-[#084F5A] dark:text-white mt-1">
                        {activeLesson.lessonTitleAr}
                      </h3>
                    </div>
                    <div className="no-print flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#CFE4E6] dark:border-[#244954] text-xs font-bold text-[#084F5A] dark:text-[#7AD7DC] cursor-pointer whitespace-nowrap"
                      >
                        <Printer className="w-4 h-4" />
                        <span>طباعة الدرس</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          recordLessonProgress(
                            activeLesson.id,
                            activeLesson.lessonTitleAr,
                            activeLesson.understandingDimensionId
                          )
                        }
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer whitespace-nowrap ${
                          isLessonDone
                            ? 'bg-[#ECFDF5] dark:bg-[#0F352A] text-[#047857] dark:text-[#6EE7B7] border border-[#10B981]'
                            : 'bg-[#0284C7] text-white hover:bg-[#0369A1]'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {isLessonDone ? 'موثّق في ملف الفهم' : 'تسجيل إتمام الدرس التحليلي'}
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-[#FFFBEB] dark:bg-[#241E11] border border-[#F59E0B]/40 space-y-1">
                      <div className="text-xs font-extrabold text-[#B45309] dark:text-[#FCD34D]">
                        1. {MIHWAR_LESSON_STAGES[0].titleAr}
                      </div>
                      <p className="text-sm leading-relaxed">{activeLesson.letsDiscover}</p>
                    </div>

                    <LessonStarterChallenge
                      key={activeLesson.id}
                      lessonId={activeLesson.id}
                      question={activeLesson.thinkFirstQuestion}
                      hint={activeLesson.thinkFirstHint}
                    />

                    <div className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#081418] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3">
                      <div className="text-xs font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                        3. {MIHWAR_LESSON_STAGES[2].titleAr}
                      </div>
                      <p className="text-sm leading-relaxed">{activeLesson.understandCore}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {activeLesson.keyTerms.map((kt, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-lg bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] text-xs"
                          >
                            <div className="font-extrabold text-[#0284C7] dark:text-[#38BDF8]">
                              {kt.term}
                            </div>
                            <div className="text-[#35565E] dark:text-[#B4D3D8] mt-0.5">
                              {kt.meaningAr}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-[#ECFDF5] dark:bg-[#0E2B22] border border-[#A7F3D0]/60 dark:border-[#1E6B52] space-y-1">
                        <div className="text-xs font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                          4. {MIHWAR_LESSON_STAGES[3].titleAr}
                        </div>
                        <p className="text-sm leading-relaxed">{activeLesson.exploreActivity}</p>
                        {activeLesson.safetyNote && (
                          <div className="text-xs font-bold text-[#B45309] dark:text-[#FCD34D] pt-1">
                            ملاحظة أمان: {activeLesson.safetyNote}
                          </div>
                        )}
                      </div>

                      <div className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#10262E] border border-[#CBBBA0] dark:border-[#1E404C] space-y-1">
                        <div className="text-xs font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                          5. {MIHWAR_LESSON_STAGES[4].titleAr}
                        </div>
                        <p className="text-sm leading-relaxed">{activeLesson.connectIdeas}</p>
                      </div>
                    </div>

                    {/* Quiz */}
                    <div className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#081418] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3">
                      <div className="text-xs font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                        6. {MIHWAR_LESSON_STAGES[5].titleAr}
                      </div>
                      {activeLesson.practiceQuiz.map((q, qIdx) => {
                        const qKey = `${activeLesson.id}-${qIdx}`;
                        const chosen = quizAnswers[qKey];
                        const isAnswered = chosen !== undefined;
                        return (
                          <div key={qKey} className="space-y-2">
                            <div className="text-sm font-bold">{q.question}</div>
                            <div className="flex flex-wrap gap-2">
                              {q.options.map((opt, optIdx) => {
                                const isSelected = chosen === optIdx;
                                const isCorrect = q.correctIndex === optIdx;
                                return (
                                  <button
                                    key={optIdx}
                                    type="button"
                                    onClick={() => {
                                      setQuizAnswers((prev) => ({
                                        ...prev,
                                        [qKey]: optIdx,
                                      }));
                                      if (isCorrect) {
                                        recordLessonProgress(
                                          activeLesson.id,
                                          activeLesson.lessonTitleAr,
                                          activeLesson.understandingDimensionId
                                        );
                                      }
                                    }}
                                    className={`px-3.5 py-2 rounded-lg text-xs font-bold border cursor-pointer ${
                                      isAnswered && isSelected
                                        ? isCorrect
                                          ? 'bg-[#059669] text-white border-[#059669]'
                                          : 'bg-[#FEF3C7] dark:bg-[#362712] text-[#92400E] dark:text-[#FCD34D] border-[#F59E0B]'
                                        : 'bg-[#F3ECE0] dark:bg-[#0E2027] border-[#CBBBA0] dark:border-[#244954]'
                                    }`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                            {isAnswered && (
                              <div className="text-xs font-semibold text-[#047857] dark:text-[#6EE7B7]">
                                {chosen === q.correctIndex
                                  ? `تحليل ممتاز! ${q.explanation}`
                                  : `محاولة تحليلية جيدة — التفسير: ${q.explanation}`}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#0B1B21] border border-[#CBBBA0] dark:border-[#1E404C] space-y-1">
                        <div className="text-xs font-extrabold text-[#B45309] dark:text-[#FCD34D]">
                          7. {MIHWAR_LESSON_STAGES[6].titleAr}
                        </div>
                        <p className="text-sm leading-relaxed">
                          {activeLesson.thinkBeyondChallenge}
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-[#E3F6F7] dark:bg-[#12313A] border border-[#2CB1B8]/50 space-y-1">
                        <div className="text-xs font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                          8. {MIHWAR_LESSON_STAGES[7].titleAr}
                        </div>
                        <p className="text-sm leading-relaxed">{activeLesson.lifeConnection}</p>
                      </div>
                    </div>

                    <form
                      onSubmit={handleSaveReflection}
                      className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#081418] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-2"
                    >
                      <label
                        htmlFor="g4-reflection"
                        className="block text-xs font-extrabold text-[#084F5A] dark:text-[#7AD7DC]"
                      >
                        استنتاجك أو سؤالك التحليلي (يُحفظ في ملف الفهم):
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          id="g4-reflection"
                          type="text"
                          value={reflectionDraft}
                          onChange={(e) => setReflectionDraft(e.target.value)}
                          placeholder="اكتب قاعدة اكتشفتها أو رابطًا بين العلوم والدراسات..."
                          className="flex-1 rounded-lg border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#0E2027] px-3 py-2 text-sm"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-lg bg-[#0284C7] text-white text-xs font-extrabold cursor-pointer whitespace-nowrap"
                        >
                          إضافة للملف
                        </button>
                      </div>
                      {savedNotice && (
                        <div className="text-xs font-bold text-[#047857] dark:text-[#6EE7B7]">
                          تم حفظ استنتاجك في ملف الفهم الإيجابي.
                        </div>
                      )}
                    </form>
                  </div>
                </article>
              </div>
            </div>
          ) : (
            /* SEPARATE GRADE 4 ENRICHMENT PROGRAMS */
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-[#ECFDF5] dark:bg-[#0F352A] border border-[#10B981]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                    إثراء تطبيقي مستقل — غير مدمج ضمن المقررات الوزارية
                  </div>
                  <h2 className="text-xl font-extrabold text-[#084F5A] dark:text-white">
                    برامج التفكير بالبيانات ومختبر النيل والاستدامة — الصف الرابع
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => openCatalogItemModal('prod-g4-enrichment-bundle')}
                  className="px-4 py-2.5 rounded-xl bg-[#059669] text-white text-xs sm:text-sm font-extrabold cursor-pointer whitespace-nowrap"
                >
                  تفاصيل باقة الإثراء وطلبها
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {GRADE4_ENRICHMENT_PROGRAMS.map((prog) => {
                  const chosen = enrichmentAnswers[prog.id];
                  const isAnswered = chosen !== undefined;
                  return (
                    <article
                      key={prog.id}
                      className="p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-xs font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                          <Layers className="w-4 h-4" />
                          <span>
                            {prog.titleEn} · {prog.separationNoticeAr}
                          </span>
                        </div>
                        <h3 className="text-xl font-extrabold text-[#084F5A] dark:text-white">
                          {prog.titleAr}
                        </h3>
                        <p className="text-xs font-bold text-[#0284C7] dark:text-[#7DD3FC]">
                          المهارة المستهدفة: {prog.focusSkillAr}
                        </p>
                        <p className="text-sm text-[#274F57] dark:text-[#C5E4E8] leading-relaxed">
                          {prog.projectPromptAr}
                        </p>
                        <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm text-[#173038] dark:text-[#D5ECEE]">
                          {prog.analyticalStepsAr.map((st, i) => (
                            <li key={i}>{st}</li>
                          ))}
                        </ol>
                        <div className="p-3 rounded-xl bg-[#EFE5D3] dark:bg-[#081418] text-xs font-semibold text-[#084F5A] dark:text-[#7AD7DC]">
                          التحويل للحياة الواقعية: {prog.realLifeTransferAr}
                        </div>

                        {/* Interactive Enrichment Check */}
                        <div className="p-3.5 rounded-xl bg-[#E4DAC3] dark:bg-[#0F2638] border border-[#CBBBA0] space-y-2">
                          <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0369A1] dark:text-[#7DD3FC]">
                            <Award className="w-4 h-4" />
                            <span>تحقق تحليلي سريع</span>
                          </div>
                          <p className="text-xs font-bold">{prog.miniCheck.question}</p>
                          <div className="space-y-1.5">
                            {prog.miniCheck.options.map((opt, idx) => {
                              const isRight = idx === prog.miniCheck.correctIndex;
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => {
                                    setEnrichmentAnswers((prev) => ({
                                      ...prev,
                                      [prog.id]: idx,
                                    }));
                                    if (isRight) {
                                      recordLessonProgress(
                                        prog.id,
                                        prog.titleAr,
                                        'thinking_analysis'
                                      );
                                    }
                                  }}
                                  className={`w-full text-right px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                                    isAnswered && chosen === idx
                                      ? isRight
                                        ? 'bg-[#059669] text-white border-[#059669]'
                                        : 'bg-[#FEF3C7] dark:bg-[#362712] text-[#92400E] dark:text-[#FCD34D] border-[#F59E0B]'
                                      : 'bg-[#F3ECE0] dark:bg-[#0E2027] border-[#CBBBA0] dark:border-[#244954]'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          {isAnswered && (
                            <p className="text-xs font-semibold text-[#047857] dark:text-[#6EE7B7]">
                              {prog.miniCheck.explanation}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-3 border-t border-[#CBBBA0] dark:border-[#1B3A44]">
                        <button
                          type="button"
                          onClick={() => addToCart(prog.linkedProductId, false, true)}
                          className="flex-1 px-4 py-2.5 rounded-xl bg-[#0B6E7A] text-white text-xs font-extrabold cursor-pointer"
                        >
                          اطلب حقيبة الإثراء
                        </button>
                        <button
                          type="button"
                          onClick={() => onSwitchMode('account')}
                          className="px-4 py-2.5 rounded-xl border border-[#0B6E7A] text-[#084F5A] dark:text-[#7AD7DC] text-xs font-extrabold cursor-pointer"
                        >
                          ملف الفهم
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </section>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 space-y-6">
          <GradeDownloads
            title="الكتب والملفات المساندة"
            items={[
              { label: 'الكتاب الرئيسي', note: 'جميع المواد والدروس', href: '/downloads/grade4/MIHWAR_Grade4_Masterbook.pdf', kind: 'pdf' },
              { label: 'كراسة التدريبات والامتحانات ومفتاح الإجابة', href: '/api/library/files/grade4/MIHWAR_Grade4_Workbook_Exams_AnswerKey.pdf', kind: 'pdf' },
              { label: 'عرض الدروس', note: 'شرائح للعرض في الفصل', href: '/downloads/grade4/MIHWAR_Grade4_Lessons.pptx', kind: 'pptx' },
              { label: 'جدول تغطية المحتوى', href: '/downloads/grade4/MIHWAR_Grade4_Coverage.xlsx', kind: 'xlsx' },
            ]}
          />
          <GradeExam
            title="اختبار تدريبي تفاعلي"
            instructions="سبعة أسئلة تدريبية من مواد الصف الرابع الابتدائي. اختر الإجابة لترى التعليل فورًا."
            questions={grade4ExamsRaw as GradeExamQuestion[]}
          />
        </section>
      </main>

      <MihwarPlatformFooter
        onSwitchMode={onSwitchMode}
        currentLabel="مِحور · رابعة ابتدائي"
      />
    </div>
  );
};
