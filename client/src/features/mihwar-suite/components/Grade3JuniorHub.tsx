import React, { useMemo, useState } from 'react';
import LessonStarterChallenge from './LessonStarterChallenge';
import {
  Award,
  CheckCircle2,
  FlaskConical,
  Moon,
  Printer,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  GRADE3_ENRICHMENT_IMAGE,
  GRADE3_ENRICHMENT_TRACKS,
  GRADE3_HERO_IMAGE,
  GRADE3_OVERVIEW,
  GRADE3_SUBJECTS,
  type Grade3TrackFilter,
} from '../data/grade3Data';
import { MIHWAR_IDENTITY, MIHWAR_LESSON_STAGES } from '../data/mihwarCoreIdentity';
import { useMihwarPlatform } from '../context/MihwarPlatformContext';
import { MihwarBrandIcon } from './MihwarBrandIcon';
import { GradeDownloads, GradeExam, type GradeExamQuestion } from './GradeResources';
import grade3ExamsRaw from '../data/grade3Exams.json';
import { MihwarPlatformFooter } from './MihwarPlatformFooter';
import { PlatformLauncherBar, type PlatformMode } from './PlatformLauncherBar';
import { SubscriptionAccessBar } from './SubscriptionAccessBar';

interface Grade3JuniorHubProps {
  onSwitchMode: (mode: PlatformMode) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Grade3JuniorHub: React.FC<Grade3JuniorHubProps> = ({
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

  const [sectionTab, setSectionTab] = useState<'core' | 'enrichment'>('core');
  const [trackFilter, setTrackFilter] = useState<Grade3TrackFilter>('all');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(GRADE3_SUBJECTS[0].id);
  const [selectedLessonIndex, setSelectedLessonIndex] = useState<number>(0);
  const [activeQuizAnswers, setActiveQuizAnswers] = useState<Record<string, number>>({});
  const [reflectionDraft, setReflectionDraft] = useState('');
  const [reflectionSavedMsg, setReflectionSavedMsg] = useState(false);

  const [selectedEnrichmentId, setSelectedEnrichmentId] = useState<string>(
    GRADE3_ENRICHMENT_TRACKS[0].id
  );
  const [enrichmentAnswers, setEnrichmentAnswers] = useState<Record<string, number>>({});

  const visibleSubjects = useMemo(() => {
    if (trackFilter === 'all') return GRADE3_SUBJECTS;
    if (trackFilter === 'general') {
      return GRADE3_SUBJECTS.filter((s) => s.trackType !== 'languages_only');
    }
    return GRADE3_SUBJECTS;
  }, [trackFilter]);

  const activeSubject = useMemo(
    () => visibleSubjects.find((s) => s.id === selectedSubjectId) ?? visibleSubjects[0],
    [visibleSubjects, selectedSubjectId]
  );

  const activeLesson =
    activeSubject.lessons[selectedLessonIndex] ?? activeSubject.lessons[0];

  const activeEnrichment =
    GRADE3_ENRICHMENT_TRACKS.find((t) => t.id === selectedEnrichmentId) ??
    GRADE3_ENRICHMENT_TRACKS[0];

  const isLessonCompleted = understandingProfile.completedLessonIds.includes(activeLesson.id);

  const handleSaveReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflectionDraft.trim()) return;
    addProfileReflection(activeLesson.lessonTitleAr, reflectionDraft);
    setReflectionDraft('');
    setReflectionSavedMsg(true);
    window.setTimeout(() => setReflectionSavedMsg(false), 2200);
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen flex flex-col bg-[#E8DEC8] text-[#142A2F] dark:bg-[#081418] dark:text-[#EDE4D3] transition-colors duration-200"
    >
      {/* Top 3-Zone Header */}
      <header className="no-print sticky top-0 z-40 border-b border-[#CBBBA0] dark:border-[#1B3A44] bg-[#EFE5D3]/95 dark:bg-[#0B1B21]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSwitchMode('literary')}
            className="inline-flex items-center gap-2.5 text-[#084F5A] dark:text-[#E5F2F3] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MihwarBrandIcon className="w-9 h-9" />
            <span className="font-editorial font-bold text-xl sm:text-2xl">
              مِحور جونيور · ثالثة ابتدائي
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-5 text-sm font-bold text-[#143D46] dark:text-[#CBE6EA]">
            <button
              type="button"
              onClick={() => setSectionTab('core')}
              className={`whitespace-nowrap cursor-pointer ${
                sectionTab === 'core'
                  ? 'text-[#0B6E7A] dark:text-[#56C8CE] underline underline-offset-8'
                  : ''
              }`}
            >
              المواد الرسمية (2026–2027)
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
              مسارات الإثراء المستقلة (A–H)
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

      <PlatformLauncherBar currentMode="grade3" onSwitchMode={onSwitchMode} />

      <main className="flex-1">
        {/* Grade 3 Junior Hero & Official Alignment Banner */}
        <section className="border-b border-[#CBBBA0] dark:border-[#1B3A44] bg-[#EFE5D3] dark:from-[#0B1B21] dark:via-[#081418] dark:to-[#1B2014] dark:bg-gradient-to-l">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs sm:text-sm font-extrabold text-[#B45309] dark:text-[#FCD34D]">
                {MIHWAR_IDENTITY.taglineAr} · {GRADE3_OVERVIEW.productNameEn} ({GRADE3_OVERVIEW.academicYear})
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#084F5A] dark:text-white leading-tight">
                {GRADE3_OVERVIEW.productNameAr} — نتعلم لنفهم الحياة بلا خوف
              </h1>
              <p className="text-base text-[#1D4B54] dark:text-[#C5E4E8] leading-relaxed">
                {GRADE3_OVERVIEW.philosophyAr}
              </p>

              {/* Strict MOE Grade 3 Compliance Transparency Box */}
              <div className="p-4 rounded-xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1E404C] space-y-1.5 text-xs sm:text-sm">
                <div className="flex items-center gap-2 font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>عن مواد الصف الثالث الابتدائي</span>
                </div>
                <p className="text-[#274F57] dark:text-[#B4D3D8] leading-relaxed">
                  مواد مِحور مساندة للتعلّم وليست كتبًا مدرسية رسمية، ولا تغني عن الكتاب المدرسي ولا عن توجيهات المدرسة.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openCatalogItemModal('prod-g3-full-bundle')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B6E7A] text-white text-sm font-extrabold hover:bg-[#085964] cursor-pointer whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>عرض باقة ثالثة ابتدائي وطلبها</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSectionTab(sectionTab === 'core' ? 'enrichment' : 'core')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FEF3C7] dark:bg-[#362712] border border-[#F59E0B]/60 text-[#92400E] dark:text-[#FCD34D] text-sm font-extrabold cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {sectionTab === 'core'
                      ? 'استكشف مسارات الإثراء A–H (خارج المنهج)'
                      : 'العودة للمواد الوزارية الرسمية'}
                  </span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#CFE4E6] dark:border-[#1E404C] shadow-sm">
                <img
                  src={sectionTab === 'core' ? GRADE3_HERO_IMAGE : GRADE3_ENRICHMENT_IMAGE}
                  alt="تعليم تفاعلي دافئ للصف الثالث الابتدائي في مِحور جونيور"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <SubscriptionAccessBar
          sectionTitle="مِحور جونيور · ثالثة ابتدائي"
          openPreviewSummary="الدروس التفاعلية الثمانية ومعاينة مسارات الإثراء A–H متاحة مجانًا للاستكشاف والتطبيق."
          fullSubscriberSummary="اشترك أو اطلب باقة الصف الثالث الكاملة لفتح المطبوعات والأدلة وحزم الإثراء الشاملة."
          onUnlockBundle={() => openCatalogItemModal('prod-g3-full-bundle')}
          unlockBundleLabel="اطلب باقة ثالثة ابتدائي"
        />

        {/* Workspace Section Switcher */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 bg-[#F3ECE0] dark:bg-[#0E2027] p-4 rounded-2xl border border-[#CBBBA0] dark:border-[#1B3A44]">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSectionTab('core')}
                className={`px-4 py-2 rounded-xl text-sm font-extrabold cursor-pointer whitespace-nowrap ${
                  sectionTab === 'core'
                    ? 'bg-[#0B6E7A] text-white'
                    : 'bg-[#DDD0B6] dark:bg-[#112A32] text-[#274F57] dark:text-[#B4D3D8]'
                }`}
              >
                المواد الرسمية (التعليم العام واللغات)
              </button>
              <button
                type="button"
                onClick={() => setSectionTab('enrichment')}
                className={`px-4 py-2 rounded-xl text-sm font-extrabold cursor-pointer whitespace-nowrap ${
                  sectionTab === 'enrichment'
                    ? 'bg-[#B45309] text-white'
                    : 'bg-[#E8DEC8] dark:bg-[#112A32] text-[#92400E] dark:text-[#FCD34D]'
                }`}
              >
                الإثراء المستقل: Beyond the Curriculum (A–H)
              </button>
            </div>

            {sectionTab === 'core' && (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold text-[#4C6D75] dark:text-[#9FC2C7]">نوع المدرسة:</span>
                {(
                  [
                    ['all', 'كل المسارات'],
                    ['general', 'التعليم العام (عربي)'],
                    ['languages', 'اللغات والخاصة (+ Connect Plus)'],
                  ] as const
                ).map(([tKey, tLabel]) => (
                  <button
                    key={tKey}
                    type="button"
                    onClick={() => {
                      setTrackFilter(tKey);
                      setSelectedLessonIndex(0);
                    }}
                    className={`px-3 py-1.5 rounded-lg font-bold border cursor-pointer whitespace-nowrap ${
                      trackFilter === tKey
                        ? 'bg-[#E3F6F7] dark:bg-[#133843] border-[#0B6E7A] text-[#084F5A] dark:text-[#7AD7DC]'
                        : 'bg-[#E8DEC8] dark:bg-[#081418] border-[#CBBBA0] dark:border-[#1E404C]'
                    }`}
                  >
                    {tLabel}
                  </button>
                ))}
              </div>
            )}
          </div>

          {sectionTab === 'core' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Subject List Sidebar */}
              <aside className="no-print lg:col-span-4 space-y-3">
                {visibleSubjects.map((subj) => {
                  const isActive = subj.id === activeSubject.id;
                  const completedInSubj = subj.lessons.filter((l) =>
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
                          ? 'bg-[#F3ECE0] dark:bg-[#0E2027] border-2 border-[#0B6E7A] dark:border-[#56C8CE] shadow-sm'
                          : 'bg-[#F3ECE0]/80 dark:bg-[#0E2027]/70 border-[#CBBBA0] dark:border-[#1B3A44] hover:border-[#2CB1B8]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                        <span>{subj.code}</span>
                        <span className="tabular-nums">
                          {completedInSubj}/{subj.lessons.length} دروس
                        </span>
                      </div>
                      <h2 className="text-base font-extrabold text-[#084F5A] dark:text-white">
                        {subj.titleAr}
                      </h2>
                      <p className="text-xs text-[#35565E] dark:text-[#B4D3D8] leading-relaxed">
                        {subj.trackNoteAr}
                      </p>
                    </button>
                  );
                })}
              </aside>

              {/* Active Subject & 8-Stage Lesson Canvas */}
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
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => openCatalogItemModal(activeSubject.linkedProductId)}
                        className="px-3.5 py-2 rounded-xl border border-[#0B6E7A] text-[#084F5A] dark:text-[#7AD7DC] text-xs font-extrabold cursor-pointer whitespace-nowrap"
                      >
                        تفاصيل الحزمة
                      </button>
                      <button
                        type="button"
                        onClick={() => addToCart(activeSubject.linkedProductId, false, true)}
                        className="px-3.5 py-2 rounded-xl bg-[#0B6E7A] text-white text-xs font-extrabold cursor-pointer whitespace-nowrap"
                      >
                        اطلب الحزمة
                      </button>
                    </div>
                  </div>

                  {/* Units Outline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {activeSubject.unitsOutline.map((u, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#081418] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-1.5"
                      >
                        <div className="text-xs font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                          {u.unitTitleAr}
                        </div>
                        <ul className="space-y-1 text-xs text-[#274F57] dark:text-[#B4D3D8]">
                          {u.topicsAr.map((t, i) => (
                            <li key={i}>· {t}</li>
                          ))}
                        </ul>
                        <div className="text-[11px] font-semibold text-[#047857] dark:text-[#6EE7B7]">
                          {u.statusNote}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lesson Selector */}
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
                              ? 'bg-[#0B6E7A] text-white border-[#0B6E7A]'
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

                {/* 8-Stage Interactive MIHWAR Lesson Player */}
                <article className="p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#CBBBA0] dark:border-[#1B3A44] pb-4">
                    <div>
                      <div className="text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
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
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#CBBBA0] dark:border-[#244954] text-xs font-bold text-[#084F5A] dark:text-[#7AD7DC] cursor-pointer whitespace-nowrap"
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
                          isLessonCompleted
                            ? 'bg-[#ECFDF5] dark:bg-[#0F352A] text-[#047857] dark:text-[#6EE7B7] border border-[#10B981]'
                            : 'bg-[#0B6E7A] text-white hover:bg-[#085964]'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {isLessonCompleted
                            ? 'تم توثيق الفهم في ملفك'
                            : 'سجّل إتمام الفهم في ملفي'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Stages 1-8 Grid */}
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-[#FFFBEB] dark:bg-[#241E11] border border-[#F59E0B]/40 space-y-1">
                      <div className="text-xs font-extrabold text-[#B45309] dark:text-[#FCD34D]">
                        1. {MIHWAR_LESSON_STAGES[0].titleAr} ({MIHWAR_LESSON_STAGES[0].titleEn})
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
                        3. {MIHWAR_LESSON_STAGES[2].titleAr} ({MIHWAR_LESSON_STAGES[2].titleEn})
                      </div>
                      <p className="text-sm leading-relaxed">{activeLesson.understandCore}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {activeLesson.keyTerms.map((kt, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-lg bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] text-xs"
                          >
                            <div className="font-extrabold text-[#0B6E7A] dark:text-[#56C8CE]">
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
                          4. {MIHWAR_LESSON_STAGES[3].titleAr} ({MIHWAR_LESSON_STAGES[3].titleEn})
                        </div>
                        <p className="text-sm leading-relaxed">{activeLesson.exploreActivity}</p>
                      </div>

                      <div className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#10262E] border border-[#CBBBA0] dark:border-[#1E404C] space-y-1">
                        <div className="text-xs font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                          5. {MIHWAR_LESSON_STAGES[4].titleAr} ({MIHWAR_LESSON_STAGES[4].titleEn})
                        </div>
                        <p className="text-sm leading-relaxed">{activeLesson.connectIdeas}</p>
                      </div>
                    </div>

                    {/* Stage 6: Practice Quiz */}
                    <div className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#081418] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3">
                      <div className="text-xs font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                        6. {MIHWAR_LESSON_STAGES[5].titleAr} ({MIHWAR_LESSON_STAGES[5].titleEn})
                      </div>
                      {activeLesson.practiceQuiz.map((q, qIdx) => {
                        const qKey = `${activeLesson.id}-${qIdx}`;
                        const chosen = activeQuizAnswers[qKey];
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
                                      setActiveQuizAnswers((prev) => ({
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
                                  ? `إجابة موفقة! ${q.explanation}`
                                  : `محاولة رائعة للتفكير — التوضيح: ${q.explanation}`}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#0B1B21] border border-[#CBBBA0] dark:border-[#1E404C] space-y-1">
                        <div className="text-xs font-extrabold text-[#B45309] dark:text-[#FCD34D]">
                          7. {MIHWAR_LESSON_STAGES[6].titleAr} ({MIHWAR_LESSON_STAGES[6].titleEn})
                        </div>
                        <p className="text-sm leading-relaxed">
                          {activeLesson.thinkBeyondChallenge}
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-[#E3F6F7] dark:bg-[#12313A] border border-[#2CB1B8]/50 space-y-1">
                        <div className="text-xs font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                          8. {MIHWAR_LESSON_STAGES[7].titleAr} ({MIHWAR_LESSON_STAGES[7].titleEn})
                        </div>
                        <p className="text-sm leading-relaxed">{activeLesson.lifeConnection}</p>
                      </div>
                    </div>

                    {/* Positive Learning Reflection */}
                    <form
                      onSubmit={handleSaveReflection}
                      className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#081418] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-2"
                    >
                      <label
                        htmlFor="g3-reflection"
                        className="block text-xs font-extrabold text-[#084F5A] dark:text-[#7AD7DC]"
                      >
                        ملاحظة أو سؤال فضولي تود إضافته إلى ملف الفهم الخاص بك:
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          id="g3-reflection"
                          type="text"
                          value={reflectionDraft}
                          onChange={(e) => setReflectionDraft(e.target.value)}
                          placeholder="اكتب فكرة اكتشفتها أو سؤالاً جديدًا..."
                          className="flex-1 rounded-lg border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#0E2027] px-3 py-2 text-sm"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-lg bg-[#0B6E7A] text-white text-xs font-extrabold cursor-pointer whitespace-nowrap"
                        >
                          حفظ في ملف الفهم
                        </button>
                      </div>
                      {reflectionSavedMsg && (
                        <div className="text-xs font-bold text-[#047857] dark:text-[#6EE7B7]">
                          أحسنت! تمت إضافة ملاحظتك إلى ملف الفهم الإيجابي.
                        </div>
                      )}
                    </form>
                  </div>
                </article>
              </div>
            </div>
          ) : (
            /* BEYOND THE CURRICULUM (SEPARATE TRACKS A-H) */
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-[#FEF3C7]/60 dark:bg-[#2A2010] border border-[#F59E0B]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-extrabold text-[#92400E] dark:text-[#FCD34D]">
                    قسم إثرائي مستقل — مفصول تمامًا عن المواد الوزارية للصف الثالث
                  </div>
                  <h2 className="text-xl font-extrabold text-[#084F5A] dark:text-white">
                    استوديو مِحور جونيور للإثراء وبناء الشخصية (المسارات A إلى H)
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => openCatalogItemModal('prod-g3-enrichment-bundle')}
                  className="px-4 py-2.5 rounded-xl bg-[#B45309] text-white text-xs sm:text-sm font-extrabold cursor-pointer whitespace-nowrap"
                >
                  اطلب حزمة الإثراء A–H
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
                {GRADE3_ENRICHMENT_TRACKS.map((track) => {
                  const isActive = track.id === activeEnrichment.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => setSelectedEnrichmentId(track.id)}
                      className={`p-3 rounded-xl border text-right cursor-pointer transition-all space-y-1 ${
                        isActive
                          ? 'bg-[#F3ECE0] dark:bg-[#0E2027] border-2 border-[#B45309] dark:border-[#FBBF24] shadow-sm'
                          : 'bg-[#F3ECE0]/80 dark:bg-[#0E2027]/70 border-[#CBBBA0] dark:border-[#1B3A44]'
                      }`}
                    >
                      <div className="text-xs font-extrabold text-[#B45309] dark:text-[#FCD34D]">
                        Track {track.letterCode}
                      </div>
                      <div className="text-xs font-extrabold text-[#084F5A] dark:text-white leading-snug">
                        {track.titleAr}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-[#B45309] dark:text-[#FCD34D]">
                    <FlaskConical className="w-4 h-4" />
                    <span>
                      Track {activeEnrichment.letterCode} · {activeEnrichment.titleEn} ·{' '}
                      {activeEnrichment.separationNoticeAr}
                    </span>
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#084F5A] dark:text-white">
                    {activeEnrichment.titleAr}
                  </h3>
                  <p className="text-sm text-[#274F57] dark:text-[#C5E4E8]">
                    {activeEnrichment.taglineAr}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {activeEnrichment.ageAppropriateSkills.map((sk, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-[#E8DEC8] dark:bg-[#112A32] border border-[#CBBBA0] dark:border-[#1E404C] text-xs font-bold"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#081418] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-2.5">
                    <div className="text-sm font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                      {activeEnrichment.handsOnMission.titleAr}
                    </div>
                    <p className="text-sm">{activeEnrichment.handsOnMission.challengePromptAr}</p>
                    <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm text-[#274F57] dark:text-[#C5E4E8]">
                      {activeEnrichment.handsOnMission.stepsAr.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                    <div className="pt-2 border-t border-[#CBBBA0] dark:border-[#1B3A44] text-xs space-y-1">
                      <div className="text-[#047857] dark:text-[#6EE7B7] font-bold">
                        الارتباط بالحياة: {activeEnrichment.handsOnMission.lifeConnectionAr}
                      </div>
                      <div className="text-[#B45309] dark:text-[#FCD34D] font-semibold">
                        قاعدة الأمان: {activeEnrichment.handsOnMission.safetyRuleAr}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <div className="p-4 rounded-xl bg-[#E4DAC3] dark:bg-[#112E37] border border-[#CBBBA0] dark:border-[#1E404C] space-y-3">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                      <Award className="w-4 h-4" />
                      <span>اختبر اكتشافك</span>
                    </div>
                    <p className="text-sm font-bold">{activeEnrichment.miniCheck.question}</p>
                    <div className="space-y-2">
                      {activeEnrichment.miniCheck.options.map((opt, idx) => {
                        const chosen = enrichmentAnswers[activeEnrichment.id];
                        const isAnswered = chosen !== undefined;
                        const isCorrect = idx === activeEnrichment.miniCheck.correctIndex;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              setEnrichmentAnswers((prev) => ({
                                ...prev,
                                [activeEnrichment.id]: idx,
                              }));
                              if (isCorrect) {
                                recordLessonProgress(
                                  activeEnrichment.id,
                                  activeEnrichment.titleAr,
                                  'curiosity'
                                );
                              }
                            }}
                            className={`w-full text-right px-3.5 py-2 rounded-lg text-xs font-bold border cursor-pointer ${
                              isAnswered && chosen === idx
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
                    {enrichmentAnswers[activeEnrichment.id] !== undefined && (
                      <div className="text-xs font-semibold text-[#047857] dark:text-[#6EE7B7]">
                        {activeEnrichment.miniCheck.explanation}
                      </div>
                    )}
                  </div>

                  <div className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#0B1B21] border border-[#CBBBA0] dark:border-[#1E404C] space-y-2">
                    <div className="text-xs font-bold text-[#35565E] dark:text-[#B4D3D8]">
                      الخطوة التالية للطالب وولي الأمر
                    </div>
                    <button
                      type="button"
                      onClick={() => onSwitchMode('account')}
                      className="w-full py-2.5 rounded-xl bg-[#0B6E7A] text-white text-xs font-extrabold cursor-pointer"
                    >
                      عرض ملف الفهم (MIHWAR Understanding Profile)
                    </button>
                    <button
                      type="button"
                      onClick={() => addToCart(activeEnrichment.linkedProductId, false, true)}
                      className="w-full py-2.5 rounded-xl border border-[#B45309] text-[#92400E] dark:text-[#FCD34D] text-xs font-extrabold cursor-pointer"
                    >
                      إضافة باقة الإثراء لطلباتي
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 space-y-6">
          <GradeDownloads
            title="الكتب والملفات المساندة"
            items={[
              { label: 'الكتاب الرئيسي', note: 'جميع المواد والدروس', href: '/downloads/grade3/MIHWAR_Grade3_Masterbook.pdf', kind: 'pdf' },
              { label: 'كراسة التدريبات والامتحانات ومفتاح الإجابة', href: '/api/library/files/grade3/MIHWAR_Grade3_Workbook_Exams_AnswerKey.pdf', kind: 'pdf' },
              { label: 'عرض الدروس', note: 'شرائح للعرض في الفصل', href: '/downloads/grade3/MIHWAR_Grade3_Lessons.pptx', kind: 'pptx' },
              { label: 'جدول تغطية المحتوى', href: '/downloads/grade3/MIHWAR_Grade3_Coverage.xlsx', kind: 'xlsx' },
            ]}
          />
          <GradeExam
            title="اختبار تدريبي تفاعلي"
            instructions="سبعة أسئلة تدريبية من مواد الصف الثالث الابتدائي. اختر الإجابة لترى التعليل فورًا."
            questions={grade3ExamsRaw as GradeExamQuestion[]}
          />
        </section>
      </main>

      <MihwarPlatformFooter
        onSwitchMode={onSwitchMode}
        currentLabel="مِحور جونيور · ثالثة ابتدائي"
      />
    </div>
  );
};
