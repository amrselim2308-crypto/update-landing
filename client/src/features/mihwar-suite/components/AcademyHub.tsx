import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  FolderOpen,
  Building2,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Compass,
  Copy,
  GraduationCap,
  Layers,
  Users,
  Network,
  ClipboardList,
  HardHat,
  Trees,
  Sprout,
  BrainCircuit,
  Leaf,
  Moon,
  Search,
  Square,
  Sun,
  X,
} from 'lucide-react';
import { MihwarBrandIcon } from './MihwarBrandIcon';
import { PreviewChallenge } from './PreviewChallenge';
import { trpc } from '@/lib/trpc';
import { PlatformLauncherBar, type PlatformMode } from './PlatformLauncherBar';
import { PWAInstallButton } from './PWAInstallButton';
import {
  ACADEMY_TRACKS,
  B2B_ENTERPRISE_PROGRAMS,
  CAREER_ROLE_MAPPINGS,
  ENTERPRISE_DELIVERY_CYCLE,
  FIVE_LEVEL_METHODOLOGY,
  TRAINER_PROFILE,
} from '../data/academy';
import type { CourseLevel, CourseSpec } from '../data/academy/types';
import { filterAcademyCourses } from './academyCourseFilters';

export type AcademyTab = 'courses' | 'b2b' | 'careers' | 'methodology';
type CourseInnerTab = 'syllabus' | 'practice' | 'assessment';

interface AcademyHubProps {
  onSwitchMode: (mode: PlatformMode) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  initialTab?: AcademyTab;
  initialCourseId?: number;
}

const STORAGE_KEYS = {
  completedLessons: 'mihwar_academy_completed_lessons',
  completedDeliverables: 'mihwar_academy_completed_deliverables',
};

const TRACK_ACCENTS = [
  'from-[#6D5BD0] to-[#A28BF2]',
  'from-[#176B9A] to-[#49B7C8]',
  'from-[#315D86] to-[#6B9BBE]',
  'from-[#4953A8] to-[#888CE0]',
  'from-[#B4572D] to-[#E29A4E]',
  'from-[#137C73] to-[#55B9A4]',
  'from-[#4D7C3D] to-[#91B85A]',
  'from-[#0B7893] to-[#5CC4D2]',
  'from-[#227A61] to-[#68B68A]',
  'from-[#9B6425] to-[#D3A64F]',
] as const;

const TRACK_COVER_IMAGES: Record<number, string> = {
  6: '/images/academy/tracks/track-06-landscape.jpg',
  7: '/images/academy/tracks/track-07-agritech.jpg',
};

const COURSE_COVER_IMAGES: Record<number, string> = {
  31: '/images/academy/courses/course-31-landscape-design.jpg',
  32: '/images/academy/courses/course-32-site-grading-paths.jpg',
  33: '/images/academy/courses/course-33-landscape-irrigation.jpg',
  34: '/images/academy/courses/course-34-planting-maintenance.jpg',
  35: '/images/academy/courses/course-35-hardscape-civil.jpg',
  36: '/images/academy/courses/course-36-smart-lighting.jpg',
  37: '/images/academy/courses/course-37-crop-production.jpg',
  38: '/images/academy/courses/course-38-soil-fertigation.jpg',
  39: '/images/academy/courses/course-39-ipm-pest-management.jpg',
  40: '/images/academy/courses/course-40-modern-irrigation.jpg',
  41: '/images/academy/courses/course-41-protected-farming.jpg',
  42: '/images/academy/courses/course-42-hydroponics.jpg',
};

function readBoolMap(key: string): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, boolean>;
  } catch {
    return {};
  }
}

function writeBoolMap(key: string, map: Record<string, boolean>): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(map));
  } catch {
    // Ignore storage errors
  }
}

export const AcademyHub: React.FC<AcademyHubProps> = ({
  onSwitchMode,
  isDark,
  onToggleTheme,
  initialTab = 'courses',
  initialCourseId = 1,
}) => {
  const [activeTab, setActiveTab] = useState<AcademyTab>(initialTab);
  const [selectedTrackId, setSelectedTrackId] = useState<number | 'all'>('all');
  const [browseView, setBrowseView] = useState<'tracks' | 'courses' | 'course'>(() => initialCourseId === 1 ? 'tracks' : 'course');
  const [levelFilter, setLevelFilter] = useState<'all' | CourseLevel>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCourseId, setSelectedCourseId] = useState<number>(initialCourseId);
  const academyCatalogQuery = trpc.academy.catalog.useQuery();
  const ALL_ACADEMY_COURSES = academyCatalogQuery.data ?? [];
  const academyCourseQuery = trpc.academy.course.useQuery({ courseId: selectedCourseId });
  const academyCheckoutMutation = trpc.academy.startCheckout.useMutation();
  const courseDetail = academyCourseQuery.data?.course.id === selectedCourseId
    ? academyCourseQuery.data
    : undefined;
  const hasCourseAccess = Boolean(courseDetail?.hasAccess);
  const ACADEMY_STATS = {
    totalCourses: ALL_ACADEMY_COURSES.length,
    totalTracks: ACADEMY_TRACKS.length,
    totalB2BPrograms: B2B_ENTERPRISE_PROGRAMS.length,
    totalHours: ALL_ACADEMY_COURSES.reduce((total, course) => total + course.hours, 0),
    totalLessons: ALL_ACADEMY_COURSES.reduce(
      (total, course) => total + course.modules.reduce((moduleTotal, module) => moduleTotal + module.lessons.length, 0),
      0,
    ),
    totalCareerRoles: CAREER_ROLE_MAPPINGS.length,
  };
  const getCourseById = (id: number) => ALL_ACADEMY_COURSES.find(course => course.id === id);
  const [courseInnerTab, setCourseInnerTab] =
    useState<CourseInnerTab>('syllabus');
  const [expandedLessons, setExpandedLessons] = useState<
    Record<string, boolean>
  >({});

  const [completedLessons, setCompletedLessons] = useState<
    Record<string, boolean>
  >(() => readBoolMap(STORAGE_KEYS.completedLessons));
  const [completedDeliverables, setCompletedDeliverables] = useState<
    Record<string, boolean>
  >(() => readBoolMap(STORAGE_KEYS.completedDeliverables));

  // B2B interactive states
  const [selectedB2BId, setSelectedB2BId] = useState<number>(1);
  const [selectedCycleStage, setSelectedCycleStage] = useState<number>(1);
  const [cohortSize, setCohortSize] = useState<number>(10);
  const [workEnvironment, setWorkEnvironment] = useState<
    'مكتب فني' | 'تنفيذ وموقع' | 'فريق هجين (مكتب + موقع)'
  >('فريق هجين (مكتب + موقع)');
  const [copiedScope, setCopiedScope] = useState<boolean>(false);

  // Career & Methodology interactive states
  const [selectedCareerId, setSelectedCareerId] = useState<string>(
    CAREER_ROLE_MAPPINGS[0].id
  );
  const [selectedMethodStep, setSelectedMethodStep] = useState<number>(1);

  useEffect(() => {
    writeBoolMap(STORAGE_KEYS.completedLessons, completedLessons);
  }, [completedLessons]);

  useEffect(() => {
    writeBoolMap(STORAGE_KEYS.completedDeliverables, completedDeliverables);
  }, [completedDeliverables]);

  const filteredCourses = useMemo(
    () => filterAcademyCourses(ALL_ACADEMY_COURSES, selectedTrackId, levelFilter, searchQuery),
    [ALL_ACADEMY_COURSES, selectedTrackId, levelFilter, searchQuery],
  );

  const activeCourse: CourseSpec = useMemo(() => (
    courseDetail?.course ??
    filteredCourses.find(course => course.id === selectedCourseId) ??
    filteredCourses[0]
  ) as CourseSpec, [courseDetail, filteredCourses, selectedCourseId]);

  const activeTrack = useMemo(() => (
    ACADEMY_TRACKS.find(track => track.id === activeCourse?.trackId) ?? ACADEMY_TRACKS[0]
  ), [activeCourse?.trackId]);

  const firstLessonId = activeCourse?.modules.flatMap((module) => module.lessons)[0]?.id ?? null;

  const activeCourseIndex = useMemo(() => {
    return filteredCourses.findIndex(course => course.id === activeCourse?.id);
  }, [filteredCourses, activeCourse?.id]);

  const activeB2B = useMemo(() => {
    return (
      B2B_ENTERPRISE_PROGRAMS.find((p) => p.id === selectedB2BId) ??
      B2B_ENTERPRISE_PROGRAMS[0]
    );
  }, [selectedB2BId]);

  const activeCycleStageObj = useMemo(() => {
    return (
      ENTERPRISE_DELIVERY_CYCLE.find(
        (s) => s.stageNumber === selectedCycleStage
      ) ?? ENTERPRISE_DELIVERY_CYCLE[0]
    );
  }, [selectedCycleStage]);

  const activeCareer = useMemo(() => {
    return (
      CAREER_ROLE_MAPPINGS.find((r) => r.id === selectedCareerId) ??
      CAREER_ROLE_MAPPINGS[0]
    );
  }, [selectedCareerId]);

  const activeMethodObj = useMemo(() => {
    return (
      FIVE_LEVEL_METHODOLOGY.find((m) => m.step === selectedMethodStep) ??
      FIVE_LEVEL_METHODOLOGY[0]
    );
  }, [selectedMethodStep]);

  const toggleLessonComplete = (lessonId: string) => {
    setCompletedLessons((prev) => ({
      ...prev,
      [lessonId]: !prev[lessonId],
    }));
  };

  const toggleDeliverableComplete = (key: string) => {
    setCompletedDeliverables((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const toggleLessonExpand = (lessonId: string) => {
    setExpandedLessons((prev) => ({
      ...prev,
      [lessonId]: !(prev[lessonId] ?? lessonId === firstLessonId),
    }));
  };

  const jumpToCourse = (courseId: number) => {
    const target = getCourseById(courseId);
    if (!target) return;
    setSearchQuery('');
    setLevelFilter('all');
    setSelectedTrackId(target.trackId);
    setSelectedCourseId(target.id);
    setBrowseView('course');
    setCourseInnerTab('syllabus');
    setActiveTab('courses');
    requestAnimationFrame(() => {
      const el = document.getElementById('academy-course-dossier');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const chooseAcademyIntent = (tab: AcademyTab) => {
    setActiveTab(tab);
    if (tab === 'courses') {
      setBrowseView('tracks');
      setSelectedTrackId('all');
      setLevelFilter('all');
      setSearchQuery('');
    }
    requestAnimationFrame(() => {
      document.getElementById('academy-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const courseLessonStats = (course: CourseSpec) => {
    const allIds = course.modules.flatMap((m) => m.lessons.map((l) => l.id));
    const done = allIds.filter((id) => completedLessons[id]).length;
    return { done, total: allIds.length };
  };

  const totalCompletedLessonsCount = useMemo(() => {
    return Object.values(completedLessons).filter(Boolean).length;
  }, [completedLessons]);

  const b2bScopeBrief = useMemo(() => {
    return [
      `البرنامج المؤسسي: ${activeB2B.titleAr} (${activeB2B.code})`,
      `الفئة المستهدفة: ${activeB2B.targetTeam}`,
      `طبيعة التشغيل: ${workEnvironment} | عدد المشاركين: ${cohortSize} متدربًا`,
      `المدة والإيقاع: ${activeB2B.durationLabel} (${activeB2B.cohortFormat})`,
      `الفجوة التشغيلية المستهدفة: ${activeB2B.operationalGap}`,
      `أبرز المخرجات: ${activeB2B.practicalOutputs.join(' — ')}`,
      `مؤشرات الأداء المستهدفة: ${activeB2B.targetKPIs.join(' — ')}`,
    ].join('\n');
  }, [activeB2B, cohortSize, workEnvironment]);

  const handleCopyScope = async () => {
    try {
      await navigator.clipboard.writeText(b2bScopeBrief);
      setCopiedScope(true);
      setTimeout(() => setCopiedScope(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  if (academyCatalogQuery.isError || (browseView === 'course' && academyCourseQuery.isError)) {
    return (
      <div dir="rtl" className="min-h-[60vh] flex items-center justify-center text-sm text-red-700 dark:text-red-300">
        تعذر تحميل بيانات الأكاديمية أو تفاصيل الكورس حاليًا. يرجى تحديث الصفحة والمحاولة مرة أخرى.
      </div>
    );
  }

  if (academyCatalogQuery.isLoading || !academyCatalogQuery.data || (browseView === 'course' && (academyCourseQuery.isLoading || !courseDetail))) {
    return (
      <div dir="rtl" className="min-h-[60vh] flex items-center justify-center text-sm text-[#3F636B] dark:text-[#B4D3D8]">
        جارٍ تحميل بيانات الأكاديمية والتحقق من صلاحية الوصول...
      </div>
    );
  }

  return (
    <div
      id="academy-top"
      dir="rtl"
      className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#173038] dark:bg-[#081418] dark:text-[#E5F2F3] font-sans transition-colors duration-200"
    >
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#FAF8F2]/95 dark:bg-[#0B1B21]/95 backdrop-blur-md border-b border-[#D5E6E7] dark:border-[#1B3A44]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => onSwitchMode('literary')}
            title="العودة للرئيسية"
            className="inline-flex items-center gap-2.5 text-[#084F5A] dark:text-[#E5F2F3] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MihwarBrandIcon className="w-9 h-9" />
            <span className="font-editorial font-bold text-xl tracking-tight">
              مِحور
            </span>
          </button>

          <nav
            aria-label="التنقل الرئيسي للمنظومة التدريبية"
            className="hidden md:flex items-center gap-4 lg:gap-6 text-sm font-medium text-[#2A4E57] dark:text-[#B4D3D8]"
          >
            <button
              type="button"
              onClick={() => setActiveTab('courses')}
              className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeTab === 'courses'
                  ? 'text-[#084F5A] dark:text-[#7AD7DC] font-bold'
                  : 'hover:text-[#0B6E7A] dark:hover:text-[#7AD7DC]'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-md inline-flex items-center justify-center shrink-0 transition-colors ${
                  activeTab === 'courses'
                    ? 'bg-[#0B6E7A] text-white'
                    : 'bg-[#E3F5F6] dark:bg-[#13333D] text-[#0B6E7A] dark:text-[#56C8CE]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span>المسارات والكورسات ({ACADEMY_STATS.totalCourses})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('b2b')}
              className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeTab === 'b2b'
                  ? 'text-[#8E6F3E] dark:text-[#DEC28F] font-bold'
                  : 'hover:text-[#0B6E7A] dark:hover:text-[#7AD7DC]'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-md inline-flex items-center justify-center shrink-0 transition-colors ${
                  activeTab === 'b2b'
                    ? 'bg-[#8E6F3E] text-white'
                    : 'bg-[#F4ECE0] dark:bg-[#23251D] text-[#8E6F3E] dark:text-[#DEC28F]'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span>برامج الشركات B2B</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('careers')}
              className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeTab === 'careers'
                  ? 'text-[#085A6B] dark:text-[#7AD7DC] font-bold'
                  : 'hover:text-[#0B6E7A] dark:hover:text-[#7AD7DC]'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-md inline-flex items-center justify-center shrink-0 transition-colors ${
                  activeTab === 'careers'
                    ? 'bg-[#085A6B] text-white'
                    : 'bg-[#DFF2F5] dark:bg-[#143742] text-[#085A6B] dark:text-[#7AD7DC]'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span>المسارات الوظيفية</span>
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton compact />
            <button
              type="button"
              onClick={() => onSwitchMode('literary')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-gradient-to-l from-[#0B6E7A] to-[#1D9BA6] text-white hover:from-[#085964] hover:to-[#178791] shadow-xs transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Layers className="w-4 h-4" aria-hidden="true" />
              <span>الكتب والإصدارات</span>
            </button>
          </div>
        </div>

        {/* Mobile Tab Navigation */}
        <div className="md:hidden border-t border-[#DCEBEB] dark:border-[#1B3A44] px-4 py-2 flex items-center gap-2 overflow-x-auto text-xs bg-[#F3F8F8] dark:bg-[#0B1B21]">
          {(
            [
              { id: 'courses', label: `الكورسات (${ACADEMY_STATS.totalCourses})`, Icon: BookOpen },
              { id: 'b2b', label: 'برامج الشركات B2B', Icon: Building2 },
              { id: 'careers', label: 'المسارات الوظيفية', Icon: Briefcase },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeTab === id
                  ? 'bg-[#0B6E7A] text-white font-semibold shadow-xs'
                  : 'text-[#2A4E57] dark:text-[#B4D3D8] bg-white/70 dark:bg-[#122A33]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </header>

      <section aria-labelledby="academy-hero-title" className="relative isolate overflow-hidden border-b border-[#1D6870] bg-[#073E46] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-45"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px)', backgroundSize: '32px 32px' }}
        />
        <div aria-hidden="true" className="absolute -left-24 -top-28 h-80 w-80 rounded-full bg-[#2CB1B8]/15 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-12 items-center">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-[#D5F4F1]">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>أكاديمية مِحور · تعلّم تطبيقي</span>
              </div>
              <div className="space-y-3">
                <h1 id="academy-hero-title" className="max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.2] tracking-tight">
                  ابنِ مسارك المهني، <span className="text-[#F1D7A2]">خطوة بخطوة</span>
                </h1>
                <p className="max-w-2xl text-sm sm:text-base lg:text-lg leading-7 text-[#D2E8E8]">
                  بدل ما تتوه بين الكورسات، ابدأ بهدف واضح: وظيفة تستهدفها، أو تخصص تريد إتقانه، أو فريق تريد تطويره.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 text-xs sm:text-sm font-bold">
                <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">{ACADEMY_STATS.totalCourses} كورسًا</span>
                <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">{ACADEMY_STATS.totalTracks} تخصصات</span>
                <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">{ACADEMY_STATS.totalCareerRoles} أهداف وظيفية</span>
                <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">{ACADEMY_STATS.totalB2BPrograms} برامج للشركات</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <span className="text-xs text-[#D2E8E8]">
                  إنجازك: {totalCompletedLessonsCount} / {ACADEMY_STATS.totalLessons} درسًا
                </span>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={isDark ? 'التبديل للوضع النهاري' : 'التبديل للوضع الليلي'}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/20 transition-colors"
                >
                  {isDark ? <Sun className="h-4 w-4 text-[#F1D7A2]" /> : <Moon className="h-4 w-4" />}
                  <span>{isDark ? 'الوضع النهاري' : 'الوضع الليلي'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => chooseAcademyIntent('methodology')}
                  className="text-xs font-bold text-[#F1D7A2] underline underline-offset-4 hover:text-white"
                >
                  كيف نعلّم؟
                </button>
              </div>
            </div>

            <div className="relative rounded-3xl border border-white/20 bg-[#0C525A]/80 p-5 sm:p-6 shadow-2xl shadow-black/20">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <div className="text-[10px] font-extrabold tracking-[0.18em] text-[#F1D7A2]">MIHWAR · FIELD NOTES</div>
                  <div className="mt-1 text-sm font-bold text-white">خارطة التعلّم</div>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F1D7A2]/40 bg-[#F1D7A2]/10 text-[#F1D7A2]">
                  <Network className="h-6 w-6" aria-hidden="true" />
                </div>
              </div>
              <div className="mt-5 space-y-4">
                {[
                  { number: '01', title: 'حدّد وجهتك', detail: 'وظيفة أو تخصص أو فريق' },
                  { number: '02', title: 'اتبع المسار', detail: 'كورسات مرتبة من الأساسيات للأعمق' },
                  { number: '03', title: 'أثبت مهارتك', detail: 'تطبيق ومشروع ومخرجات قابلة للعرض' },
                ].map((step, index) => (
                  <div key={step.number} className="flex items-center gap-3">
                    <div className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-xs font-black ${index === 0 ? 'border-[#F1D7A2] bg-[#F1D7A2] text-[#173038]' : 'border-white/20 bg-white/10 text-[#D2E8E8]'}`}>
                      {step.number}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold text-white">{step.title}</div>
                      <div className="mt-0.5 text-xs text-[#C1DEDF]">{step.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-start gap-3 rounded-2xl bg-[#F7F3E9] p-3.5 text-[#17464C]">
                <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#0B6E7A]" aria-hidden="true" />
                <div>
                  <div className="text-xs font-extrabold">ابدأ بمعاينة حقيقية</div>
                  <div className="mt-0.5 text-xs leading-5">الدرس الأول من الكورس متاح للمعاينة قبل الاشتراك.</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-white/15 pt-6">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-white">اختار نقطة البداية</h2>
                <p className="mt-1 text-xs sm:text-sm text-[#C1DEDF]">ثلاثة مداخل واضحة، وكل واحد يوصّلك للمحتوى المناسب.</p>
              </div>
              <span className="text-[10px] font-bold tracking-wide text-[#F1D7A2]">01 / 03 · ابدأ من هنا</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { tab: 'careers' as AcademyTab, Icon: Briefcase, title: 'أختار وظيفة', detail: 'شوف المهارات والكورسات ومخرجك العملي.', tone: 'bg-[#F1D7A2] text-[#654A20]', tag: 'الهدف الوظيفي' },
                { tab: 'courses' as AcademyTab, Icon: Compass, title: 'أستكشف تخصصًا', detail: 'اختار واحدًا من التخصصات العشرة.', tone: 'bg-[#BFE9E6] text-[#0B5961]', tag: 'تصفّح التخصصات' },
                { tab: 'b2b' as AcademyTab, Icon: Building2, title: 'أطوّر فريق شركة', detail: 'صمّم برنامجًا تدريبيًا يناسب فريقك.', tone: 'bg-[#D7D9F3] text-[#444B8E]', tag: 'للشركات والفرق' },
              ].map(({ tab, Icon, title, detail, tone, tag }) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => chooseAcademyIntent(tab)}
                  className="group flex items-center gap-3 rounded-2xl border border-white/20 bg-white p-4 text-right text-[#173038] shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#F1D7A2]"
                >
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${tone}`}>
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-extrabold text-[#0B6E7A]">{tag}</span>
                    <span className="mt-0.5 block text-sm font-extrabold">{title}</span>
                    <span className="mt-1 block text-xs leading-5 text-[#526C70]">{detail}</span>
                  </span>
                  <ArrowLeft className="h-4 w-4 shrink-0 text-[#0B6E7A] transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <main id="academy-content" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 scroll-mt-24">
        {/* ================= TAB 1: 60 COURSES & 10 TRACKS ================= */}
        {activeTab === 'courses' && (
          <div className="space-y-6">
            {browseView === 'tracks' && (
              <section className="space-y-5" aria-label="فروع الأكاديمية">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div className="space-y-1">
                    <span className="text-xs font-extrabold tracking-wide text-[#0B6E7A] dark:text-[#72D9DE]">دليل التخصصات · 01—10</span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#084F5A] dark:text-white">استكشف المسارات العشرة بوضوح</h2>
                    <p className="text-sm text-[#496970] dark:text-[#9FC2C7]">كل مسار يجمع 6 كورسات تطبيقية متدرجة. اختر مجالك مباشرة أو ابدأ من «أختار وظيفة» بالأعلى.</p>
                  </div>
                  <span className="rounded-full border border-[#C6DEE0] dark:border-[#28616A] bg-white dark:bg-[#102A30] px-3 py-1.5 text-xs font-bold text-[#0B6E7A] dark:text-[#72D9DE]">{ACADEMY_TRACKS.length} مسارات · {ALL_ACADEMY_COURSES.length} كورس</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { label: 'الهندسة والمكتب الفني', trackId: 4, hint: 'مسارات 03–05' },
                    { label: 'الزراعة واللاندسكيب', trackId: 7, hint: 'مسارات 06–07' },
                    { label: 'الذكاء الاصطناعي والرقمية', trackId: 8, hint: 'مسار 08' },
                    { label: 'سوق العمل والقيادة', trackId: 1, hint: 'مسارات 01–02 و 10' },
                  ].map(g => (
                    <button
                      key={g.label}
                      type="button"
                      onClick={() => {
                        const t = ACADEMY_TRACKS.find(tr => tr.id === g.trackId);
                        const firstCourse = ALL_ACADEMY_COURSES.find(c => c.trackId === g.trackId);
                        if (t) {
                          setSelectedTrackId(t.id);
                          setLevelFilter('all');
                          setSearchQuery('');
                          if (firstCourse) setSelectedCourseId(firstCourse.id);
                          setBrowseView('courses');
                        }
                      }}
                      className="rounded-xl border border-[#2CB1B8]/40 bg-[#E5F7F8]/60 dark:bg-[#0E262E] p-3 text-right hover:border-[#2CB1B8] transition cursor-pointer"
                    >
                      <div className="text-xs font-extrabold text-[#084F5A] dark:text-white">{g.label}</div>
                      <div className="text-[11px] font-semibold text-[#0B6E7A] dark:text-[#72D9DE] mt-0.5">{g.hint}</div>
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {ACADEMY_TRACKS.map((track) => {
                    const TrackIcon = [Compass, Users, Network, ClipboardList, HardHat, Trees, Sprout, BrainCircuit, Leaf, Briefcase][track.id - 1] ?? FolderOpen;
                    const trackCourses = ALL_ACADEMY_COURSES.filter(course => course.trackId === track.id);
                    const trackAccent = TRACK_ACCENTS[track.id - 1] ?? 'from-[#0B6E7A] to-[#2CB1B8]';
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => {
                          setSelectedTrackId(track.id);
                          setLevelFilter('all');
                          setSearchQuery('');
                          if (trackCourses[0]) setSelectedCourseId(trackCourses[0].id);
                          setBrowseView('courses');
                        }}
                        className="group relative overflow-hidden rounded-2xl border border-[#D5E6E7] dark:border-[#24505A] bg-white dark:bg-[#0E2027] p-5 text-right shadow-sm hover:-translate-y-1 hover:shadow-lg hover:border-[#2CB1B8] transition-all focus:outline-none focus:ring-2 focus:ring-[#2CB1B8]"
                      >
                        {TRACK_COVER_IMAGES[track.id] && (
                          <div className="-mx-5 -mt-5 mb-4 h-32 overflow-hidden">
                            <img
                              src={TRACK_COVER_IMAGES[track.id]}
                              alt={track.titleAr}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                        )}
                        <div className={`absolute -left-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br ${trackAccent} opacity-[0.09] transition-transform group-hover:scale-125`} />
                        <div className="relative flex items-start justify-between gap-3">
                          <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${trackAccent} text-white shadow-md`}>
                            <TrackIcon className="h-7 w-7" aria-hidden="true" />
                          </div>
                          <span className="rounded-full border border-[#D5E6E7] dark:border-[#28616A] bg-[#F3F8F8] dark:bg-[#102A30] px-2.5 py-1 text-xs font-extrabold text-[#0B6E7A] dark:text-[#72D9DE]">{String(track.id).padStart(2, '0')}</span>
                        </div>
                        <div className="relative mt-5 space-y-2">
                          <h3 className="text-base font-extrabold leading-7 text-[#084F5A] dark:text-white">{track.titleAr}</h3>
                          <p dir="ltr" className="text-xs text-right font-medium text-[#66848A] dark:text-[#9FC2C7]">{track.titleEn}</p>
                          <p className="min-h-[4.5rem] text-sm leading-6 text-[#3F636B] dark:text-[#C5DFE3] line-clamp-3">{track.summary}</p>
                        </div>
                        <div className="relative mt-4 flex flex-wrap gap-1.5">
                          {track.focusAreas.slice(0, 3).map(area => (
                            <span key={area} className="rounded-md bg-[#F3F8F8] dark:bg-[#132F38] px-2 py-1 text-[10px] font-semibold text-[#42656D] dark:text-[#B4D3D8]">{area}</span>
                          ))}
                        </div>
                        <div className="relative mt-5 flex items-center justify-between border-t border-[#E5F1F2] dark:border-[#1B3A44] pt-3">
                          <span className="text-xs font-bold text-[#0B6E7A] dark:text-[#72D9DE]">{trackCourses.length} كورسات</span>
                          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#084F5A] dark:text-white">استكشف الفرع <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /></span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}
            {browseView !== 'tracks' && (
            <>
            {/* Search & Filters */}
            <div className="bg-white dark:bg-[#0E2027] border border-[#D5E6E7] dark:border-[#1B3A44] rounded-xl p-4 sm:p-5 space-y-4">
              {browseView === 'course' && (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button type="button" onClick={() => setBrowseView('courses')} className="inline-flex items-center gap-2 rounded-lg border border-[#C6DEE0] dark:border-[#28616A] bg-[#F3F8F8] dark:bg-[#102A30] px-3 py-2 text-xs font-bold text-[#0B6E7A] dark:text-[#72D9DE] hover:border-[#2CB1B8]">
                    <ArrowRight className="h-4 w-4" /> العودة لكورسات الفرع
                  </button>
                  <span className="text-xs font-semibold text-[#66848A] dark:text-[#9FC2C7]">{ACADEMY_TRACKS.find(track => track.id === selectedTrackId)?.titleAr}</span>
                </div>
              )}
              <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#5E7E86] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ابحث باسم الكورس، الكود (MIH-15)، المصطلح الفني أو المهارة..."
                    className="w-full pr-10 pl-9 py-2.5 text-sm rounded-lg border border-[#C6DEE0] dark:border-[#1E404C] bg-[#FAF7F0] dark:bg-[#081418] text-[#173038] dark:text-white placeholder:text-[#5E7E86] focus:outline-none focus:border-[#0B6E7A]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="مسح البحث"
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5E7E86] hover:text-[#0B6E7A] dark:hover:text-[#7AD7DC] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1 p-1 rounded-lg bg-[#EFF6F6] dark:bg-[#081418] border border-[#DCEBEB] dark:border-[#1B3A44] overflow-x-auto">
                  {(['all', 'تأسيسي', 'متوسط', 'متقدم'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setLevelFilter(lvl)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        levelFilter === lvl
                          ? 'bg-[#0B6E7A] text-white dark:bg-[#2CB1B8] dark:text-[#062E35]'
                          : 'text-[#3F636B] dark:text-[#9FC2C7] hover:text-[#0B6E7A] dark:hover:text-[#7AD7DC]'
                      }`}
                    >
                      {lvl === 'all' ? 'كل المستويات' : lvl}
                    </button>
                  ))}
                </div>
              </div>

              {selectedTrackId !== 'all' && (
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCEBEB] dark:border-[#1B3A44] pt-3">
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#0B6E7A] dark:text-[#72D9DE]">الفرع المختار</div>
                    <div className="text-sm font-extrabold text-[#084F5A] dark:text-white">{ACADEMY_TRACKS.find(track => track.id === selectedTrackId)?.titleAr}</div>
                  </div>
                  <span className="text-xs text-[#66848A] dark:text-[#9FC2C7]">{filteredCourses.length} كورسات في هذا الفرع</span>
                </div>
              )}
            </div>

            {browseView === 'courses' && (
              <section className="space-y-5" aria-label="كورسات الفرع المختار">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <button type="button" onClick={() => setBrowseView('tracks')} className="inline-flex items-center gap-2 rounded-lg border border-[#C6DEE0] dark:border-[#28616A] bg-white dark:bg-[#102A30] px-3 py-2 text-xs font-bold text-[#0B6E7A] dark:text-[#72D9DE] hover:border-[#2CB1B8]">
                      <ArrowRight className="h-4 w-4" /> كل الفروع
                    </button>
                    <div>
                      <h2 className="text-lg font-extrabold text-[#084F5A] dark:text-white">{ACADEMY_TRACKS.find(track => track.id === selectedTrackId)?.titleAr}</h2>
                      <p className="text-xs text-[#66848A] dark:text-[#9FC2C7]">{filteredCourses.length} كورسات داخل الفرع</p>
                    </div>
                  </div>
                </div>
                {filteredCourses.length === 0 ? (
                  <div className="rounded-xl border border-[#D5E6E7] dark:border-[#24505A] bg-white dark:bg-[#0E2027] p-8 text-center text-sm text-[#496970] dark:text-[#9FC2C7]">لا توجد كورسات مطابقة للبحث الحالي.</div>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                    {filteredCourses
                      .filter(course => selectedTrackId !== 'all' && course.trackId === selectedTrackId)
                      .map((course, courseIndex) => {
                        const stats = courseLessonStats(course);
                        const CourseIcon = [BookOpen, ClipboardList, Network, HardHat, Trees, Sprout, BrainCircuit, Compass, Briefcase, Layers, Building2, GraduationCap][courseIndex % 12];
                        const tileThemes = [
                          'from-[#087E91] to-[#20B8C1]',
                          'from-[#087C55] to-[#22B978]',
                          'from-[#1768B5] to-[#27A7D8]',
                          'from-[#A95A08] to-[#E69A19]',
                          'from-[#6546A8] to-[#9671D5]',
                          'from-[#A43E69] to-[#D66B91]',
                        ];
                        return (
                          <button key={course.id} type="button" onClick={() => {
                            if (course.trackId !== selectedTrackId) return;
                            setSelectedCourseId(course.id);
                            setCourseInnerTab('syllabus');
                            setBrowseView('course');
                          }} className="group min-w-0 min-h-[190px] flex flex-col items-center justify-start gap-2 rounded-2xl border border-[#D5E6E7] dark:border-[#24505A] bg-white dark:bg-[#0E2027] px-2 pb-3 text-center shadow-sm hover:-translate-y-1 hover:shadow-lg hover:border-[#2CB1B8] transition-all focus:outline-none focus:ring-2 focus:ring-[#2CB1B8]">
                            {COURSE_COVER_IMAGES[course.id] ? (
                              <img
                                src={COURSE_COVER_IMAGES[course.id]}
                                alt={course.titleAr}
                                loading="lazy"
                                className="-mx-2 mb-1 h-24 w-[calc(100%+1rem)] rounded-t-2xl object-cover transition-transform duration-300 group-hover:brightness-105"
                              />
                            ) : (
                              <span className={`mt-1 flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${tileThemes[courseIndex % tileThemes.length]} text-white shadow-md transition-transform group-hover:scale-105`}>
                                <CourseIcon className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
                              </span>
                            )}
                            <span className="line-clamp-3 text-xs sm:text-sm font-extrabold leading-5 text-[#173038] dark:text-white">{course.titleAr}</span>
                            <span className="text-[10px] font-semibold text-[#0B6E7A] dark:text-[#72D9DE]">{stats.total > 0 ? `${stats.total} درس` : course.level}</span>
                          </button>
                        );
                      })}
                  </div>
                )}
              </section>
            )}

            {browseView === 'course' && (
            <>
            {/* Two-Pane Course Selector + Deep Dossier Reader */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Course Index List */}
              <aside className="lg:col-span-4 bg-white dark:bg-[#0E2027] border border-[#D5E6E7] dark:border-[#1B3A44] rounded-xl overflow-hidden lg:sticky lg:top-20">
                <div className="px-4 py-3 border-b border-[#DCEBEB] dark:border-[#1B3A44] flex items-center justify-between bg-[#F3F8F8] dark:bg-[#122A33]">
                  <span className="text-xs font-bold text-[#084F5A] dark:text-white">
                    فهرس الكورسات المطابقة
                  </span>
                  <span className="text-xs text-[#4C6D75] dark:text-[#9FC2C7] tabular-nums">
                    {filteredCourses.length} / {ALL_ACADEMY_COURSES.length}
                  </span>
                </div>

                {filteredCourses.length === 0 ? (
                  <div className="p-6 text-center space-y-3">
                    <p className="text-sm text-[#3F636B] dark:text-[#9FC2C7]">
                      لا توجد كورسات تطابق معايير البحث الحالية.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setLevelFilter('all');
                        setSelectedTrackId('all');
                      }}
                      className="px-3 py-1.5 text-xs font-semibold rounded-md bg-[#0B6E7A] text-white cursor-pointer"
                    >
                      إعادة ضبط الفلاتر
                    </button>
                  </div>
                ) : (
                  <div className="max-h-[620px] overflow-y-auto divide-y divide-[#E5F1F2] dark:divide-[#1B3A44]">
                    {filteredCourses.map((course) => {
                      const isSelected = course.id === activeCourse.id;
                      const stats = courseLessonStats(course);
                      const isFoundation = course.level === 'تأسيسي';
                      return (
                        <button
                          key={course.id}
                          type="button"
                          onClick={() => {
                            setSelectedCourseId(course.id);
                            setCourseInnerTab('syllabus');
                          }}
                          className={`w-full text-right px-4 py-3.5 transition-colors cursor-pointer block ${
                            isSelected
                              ? 'bg-[#0B6E7A] text-white dark:bg-[#133843]'
                              : 'hover:bg-[#F3F8F8] dark:hover:bg-[#122A33]'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1">
                            <span
                              className={`text-xs font-semibold tabular-nums ${
                                isSelected
                                  ? 'text-[#F2DFBE]'
                                  : 'text-[#2E545D] dark:text-[#9FC2C7]'
                              }`}
                            >
                              {course.code} · {course.level} · {course.hours} ساعة
                              {stats.done > 0
                                ? ` · منجز ${stats.done}/${stats.total}`
                                : ''}
                            </span>
                            {isFoundation && (
                              <span
                                className={`text-xs font-extrabold px-2 py-0.5 rounded ${
                                  isSelected
                                    ? 'bg-emerald-500 text-white'
                                    : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                }`}
                              >
                                مفتوح مجانًا
                              </span>
                            )}
                          </div>
                          <div
                            className={`text-sm font-bold leading-snug ${
                              isSelected
                                ? 'text-white'
                                : 'text-[#084F5A] dark:text-white'
                            }`}
                          >
                            {course.titleAr}
                          </div>
                          <div
                            dir="ltr"
                            className={`text-xs mt-0.5 text-right truncate ${
                              isSelected
                                ? 'text-[#DDF3F4]'
                                : 'text-[#3F636B] dark:text-[#9FC2C7]'
                            }`}
                          >
                            {course.titleEn}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </aside>

              {/* Active Course Full Dossier */}
              <article
                id="academy-course-dossier"
                className="lg:col-span-8 bg-white dark:bg-[#0E2027] border border-[#D5E6E7] dark:border-[#1B3A44] rounded-xl overflow-hidden"
              >
                {/* Course Header */}
                <div className="p-6 sm:p-8 border-b border-[#DCEBEB] dark:border-[#1B3A44] space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#2E545D] dark:text-[#9FC2C7] tabular-nums">
                    <span className="flex flex-wrap items-center gap-2">
                      <span>
                        {activeCourse.code} · المسار {activeTrack.id}:{' '}
                        {activeTrack.titleAr} · {activeCourse.level} ·{' '}
                        {activeCourse.hours} ساعة مقترحة
                      </span>
                      {activeCourse.level === 'تأسيسي' && (
                        <span className="px-2.5 py-0.5 rounded bg-emerald-600 text-white font-extrabold">
                          ★ مستوى تأسيسي
                        </span>
                      )}
                    </span>
                    <span className="font-semibold text-[#0B6E7A] dark:text-[#56C8CE]">
                      إنجاز الدروس: {courseLessonStats(activeCourse).done} /{' '}
                      {courseLessonStats(activeCourse).total}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#084F5A] dark:text-white leading-snug">
                      {activeCourse.titleAr}
                    </h2>
                    <p
                      dir="ltr"
                      className="text-sm font-medium text-[#4C6D75] dark:text-[#9FC2C7] text-right"
                    >
                      {activeCourse.titleEn}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-[#23424A] dark:text-[#D5ECEE] leading-relaxed">
                    {activeCourse.definition}
                  </p>

                  {courseDetail && !courseDetail.hasAccess && courseDetail.price && (
                    <div id="academy-course-purchase" className="rounded-xl border border-[#B9DCDD] dark:border-[#28616A] bg-[#F1FAF9] dark:bg-[#102A30] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="space-y-1">
                        <div className="text-xs font-bold text-[#0B6E7A] dark:text-[#72D9DE]">اشتراك الكورس – دفع إلكتروني آمن</div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-black text-[#084F5A] dark:text-white tabular-nums">{courseDetail.price.launchPriceEgp.toLocaleString('en-US')} جنيه</span>
                          <span className="text-xs text-[#5E7E86] dark:text-[#9FC2C7] line-through">{courseDetail.price.regularPriceEgp.toLocaleString('en-US')} جنيه</span>
                        </div>
                        <p className="text-xs text-[#496970] dark:text-[#B4D3D8]">سعر الإطلاق – يتم تأكيد الاشتراك بعد نجاح الدفع.</p>
                      </div>
                      <div className="flex flex-col gap-2 sm:min-w-[190px]">
                        <button
                          type="button"
                          disabled={academyCheckoutMutation.isPending}
                          onClick={async () => {
                            const phoneNumber = window.prompt('اكتب رقم هاتفك مع مفتاح الدولة لإتمام الدفع:');
                            if (!phoneNumber?.trim()) return;
                            try {
                              const checkout = await academyCheckoutMutation.mutateAsync({
                                courseId: activeCourse.id,
                                phoneNumber: phoneNumber.trim(),
                              });
                              window.location.assign(checkout.checkoutUrl);
                            } catch {
                              // The mutation error is shown below the purchase controls.
                            }
                          }}
                          className="inline-flex items-center justify-center rounded-lg bg-[#0B6E7A] px-5 py-3 text-sm font-bold text-white hover:bg-[#084F5A] disabled:opacity-60 transition-colors"
                        >
                          {academyCheckoutMutation.isPending ? 'جارٍ تجهيز الدفع...' : 'اشترك الآن'}
                        </button>
                        <a
                          href={`https://wa.me/201035075006?text=${encodeURIComponent(`مرحبًا منصة مِحور، أرغب في الاشتراك في كورس ${activeCourse.titleAr} (${activeCourse.code}). برجاء إرسال طريقة الدفع والتفاصيل.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-lg border-2 border-[#16845B] px-5 py-2.5 text-sm font-bold text-[#16845B] hover:bg-[#16845B] hover:text-white transition-colors"
                        >
                          اشترك أو استفسر عبر واتساب
                        </a>
                      </div>
                      {academyCheckoutMutation.error && (
                        <p role="alert" className="text-xs text-red-700 dark:text-red-300">{academyCheckoutMutation.error.message}</p>
                      )}
                    </div>
                  )}

                  <details className="group rounded-xl border border-[#DCEBEB] dark:border-[#1B3A44] bg-[#FAFCFC] dark:bg-[#0B1B21]">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-sm font-bold text-[#084F5A] dark:text-white marker:hidden">
                      <span>تفاصيل الكورس والجمهور والمخرجات</span>
                      <ChevronDown className="h-4 w-4 shrink-0 text-[#0B6E7A] transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <div className="space-y-5 border-t border-[#DCEBEB] dark:border-[#1B3A44] p-4 sm:p-5">
                  {/* Problem & Objective 2-column executive block */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    <div className="p-4 rounded-lg bg-[#F3F8F8] dark:bg-[#122A33] border border-[#DCEBEB] dark:border-[#1B3A44] space-y-1.5">
                      <h3 className="text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                        الفجوة والمشكلة التي يعالجها الكورس
                      </h3>
                      <p className="text-xs sm:text-sm text-[#23424A] dark:text-[#D5ECEE] leading-relaxed">
                        {activeCourse.problemAddressed}
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-[#F3F8F8] dark:bg-[#122A33] border border-[#DCEBEB] dark:border-[#1B3A44] space-y-1.5">
                      <h3 className="text-xs font-bold text-[#084F5A] dark:text-[#56C8CE]">
                        الهدف التعليمي العام
                      </h3>
                      <p className="text-xs sm:text-sm text-[#23424A] dark:text-[#D5ECEE] leading-relaxed">
                        {activeCourse.generalObjective}
                      </p>
                    </div>
                  </div>

                  {/* Audience, Prerequisites & Competencies */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                    <div className="space-y-1">
                      <span className="font-bold text-[#084F5A] dark:text-white">
                        الفئة المستهدفة:{' '}
                      </span>
                      <span className="text-[#3F636B] dark:text-[#B4D3D8]">
                        {activeCourse.targetAudience}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <span className="font-bold text-[#084F5A] dark:text-white">
                        المتطلبات المسبقة:{' '}
                      </span>
                      <span className="text-[#3F636B] dark:text-[#B4D3D8]">
                        {activeCourse.prerequisites}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xs font-bold text-[#084F5A] dark:text-white">
                      الكفاءات المهنية المكتسبة
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#2F535C] dark:text-[#C5DFE3]">
                      {activeCourse.competencies.map((comp, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-[#0B6E7A] dark:text-[#56C8CE] font-bold tabular-nums shrink-0">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          <span>{comp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                    </div>
                  </details>

                  {/* Learning plan, practice, and assessment navigation */}
                  <div className="pt-3 border-t border-[#DCEBEB] dark:border-[#1B3A44] flex flex-wrap gap-2" role="tablist" aria-label="محتوى الكورس">
                    {(
                      [
                        { id: 'syllabus', label: 'الخطة والدروس' },
                        { id: 'practice', label: 'التطبيق والمشروع' },
                        { id: 'assessment', label: 'التقييم والاعتماد' },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        role="tab"
                        aria-selected={courseInnerTab === t.id}
                        onClick={() => setCourseInnerTab(t.id)}
                        className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                          courseInnerTab === t.id
                            ? 'bg-[#0B6E7A] text-white dark:bg-[#2CB1B8] dark:text-[#062E35]'
                            : 'bg-[#EFF6F6] dark:bg-[#122A33] text-[#2F535C] dark:text-[#C5DFE3] hover:text-[#0B6E7A] dark:hover:text-[#7AD7DC]'
                        }`}
                      >
                        <span>{t.label}</span>
                        {!hasCourseAccess && t.id !== 'syllabus' && (
                          <>
                            {' '}
                            <span className="mr-1.5 text-[10px] font-medium opacity-80">بعد الاشتراك</span>
                          </>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Inner Dossier Content */}
                <div className="p-6 sm:p-8 space-y-6">
                  {!hasCourseAccess && courseInnerTab !== 'syllabus' && (
                    <section className="rounded-2xl border border-[#D9C39E] dark:border-[#4D4127] bg-[#FAF6EC] dark:bg-[#1F1D14] p-5 sm:p-6 space-y-3" role="status">
                      <div className="text-xs font-extrabold text-[#8E6F3E] dark:text-[#DEC28F]">جزء من الكورس الكامل</div>
                      <h3 className="text-lg font-bold text-[#5F471F] dark:text-white">التطبيق والتقييم يظهران بعد الاشتراك</h3>
                      <p className="text-sm leading-6 text-[#524426] dark:text-[#E8D8B9]">تقدر تعاين الدرس الأول الآن. بعد الاشتراك هتفتح التمارين والمشروع التطبيقي ومعايير إثبات المهارة.</p>
                      <button
                        type="button"
                        onClick={() => document.getElementById('academy-course-purchase')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                        className="inline-flex items-center rounded-lg bg-[#8E6F3E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#745A32]"
                      >
                        اعرف تفاصيل الاشتراك
                      </button>
                    </section>
                  )}
                  {courseInnerTab === 'syllabus' && (
                    <div className="space-y-8">
                      {activeCourse.modules.map((mod) => (
                        <section key={mod.moduleNumber} className="space-y-4">
                          <div className="pb-3 border-b border-[#DCEBEB] dark:border-[#1B3A44]">
                            <div className="text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE] tabular-nums">
                              الوحدة {String(mod.moduleNumber).padStart(2, '0')}
                            </div>
                            <h3 className="font-serif text-xl font-bold text-[#084F5A] dark:text-white mt-0.5">
                              {mod.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-[#3F636B] dark:text-[#9FC2C7] mt-1">
                              {mod.summary}
                            </p>
                          </div>

                          <div className="space-y-4">
                            {mod.lessons.map((lesson, lIdx) => {
                              const isExpanded =
                                expandedLessons[lesson.id] ?? lesson.id === firstLessonId;
                              const isDone = Boolean(
                                completedLessons[lesson.id]
                              );
                              const isPreviewLesson = lesson.id === firstLessonId;
                              const isLocked = !hasCourseAccess && !isPreviewLesson;
                              const whatsappMessage = `مرحبًا منصة مِحور، أرغب في الاشتراك في كورس: ${activeCourse.titleAr} (${activeCourse.code}). برجاء إرسال تفاصيل المحتوى والاشتراك.`;
                              const whatsappUrl = `https://wa.me/201035075006?text=${encodeURIComponent(whatsappMessage)}`;
                              return (
                                <div
                                  key={lesson.id}
                                  className="rounded-xl border border-[#D9E1EC] dark:border-[#25354D] bg-[#FAF7F0] dark:bg-[#0A1A20] overflow-hidden"
                                >
                                  <div className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 bg-[#EFF6F6] dark:bg-[#122A33]">
                                    <div className="flex items-center gap-3 min-w-0">
                                      <button
                                        type="button"
                                        disabled={isLocked}
                                        onClick={() =>
                                          !isLocked && toggleLessonComplete(lesson.id)
                                        }
                                        aria-label={
                                          isDone
                                            ? 'إلغاء تحديد الدرس كمكتمل'
                                            : 'تحديد الدرس كمكتمل'
                                        }
                                        className="text-[#084F5A] dark:text-[#56C8CE] shrink-0 cursor-pointer"
                                      >
                                        {isDone ? (
                                          <CheckSquare className="w-4 h-4 text-[#0B6E7A] dark:text-[#56C8CE]" />
                                        ) : (
                                          <Square className="w-4 h-4 text-[#5E7E86]" />
                                        )}
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          if (isPreviewLesson) {
                                            setExpandedLessons((previous) => ({
                                              ...previous,
                                              [lesson.id]: true,
                                            }));
                                          }
                                        }}
                                        aria-expanded={!isLocked && isExpanded}
                                        className="text-right min-w-0 cursor-pointer"
                                      >
                                        <span className="text-xs font-semibold text-[#5E7E86] dark:text-[#8AB4BA] tabular-nums ml-2">
                                          الدرس {mod.moduleNumber}.{lIdx + 1} ·{' '}
                                          {lesson.durationMinutes} دقيقة
                                        </span>
                                        <h4 className="text-sm sm:text-base font-bold text-[#084F5A] dark:text-white leading-snug">
                                          {isLocked ? 'محتوى الدرس متاح بعد الاشتراك' : lesson.title}
                                        </h4>
                                      </button>
                                    </div>
                                    {isLocked && (
                                      <div className="px-4 sm:px-5 pb-4 text-xs leading-6 text-[#5E7E86] dark:text-[#9FC2C7]">
                                        <p>هذا الدرس ضمن المحتوى الكامل للكورس، ومتاح بعد الاشتراك.</p>
                                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#16845B] px-4 py-2.5 font-bold text-white hover:bg-[#116B49] transition-colors">
                                          <span>استفسار عن الكورس عبر واتساب</span>
                                          <ArrowRight className="h-4 w-4" />
                                        </a>
                                      </div>
                                    )}
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (!isLocked) toggleLessonExpand(lesson.id);
                                      }}
                                      disabled={isLocked}
                                      aria-label={
                                        isLocked || !isExpanded ? 'فتح الدرس' : 'طي الدرس'
                                      }
                                      className="p-1.5 text-[#3F636B] dark:text-[#9FC2C7] hover:text-[#0B6E7A] dark:hover:text-[#7AD7DC] shrink-0 cursor-pointer"
                                    >
                                      {isExpanded ? (
                                        <ChevronUp className="w-4 h-4" />
                                      ) : (
                                        <ChevronDown className="w-4 h-4" />
                                      )}
                                    </button>
                                  </div>

                                  {isExpanded && !isLocked && (
                                    <div className="p-4 sm:p-5 space-y-4">
                                      {/* Key Terms */}
                                      {lesson.keyTerms.length > 0 && (
                                        <div className="space-y-2">
                                          <h5 className="text-xs font-bold text-[#084F5A] dark:text-[#56C8CE]">
                                            المصطلحات الفنية الرئيسية
                                          </h5>
                                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                            {lesson.keyTerms.map((kt, kIdx) => (
                                              <div
                                                key={kIdx}
                                                className="p-3 rounded-lg bg-white dark:bg-[#0E2027] border border-[#DCEBEB] dark:border-[#1B3A44] text-xs leading-relaxed"
                                              >
                                                <div className="font-bold text-[#084F5A] dark:text-white mb-0.5">
                                                  {kt.term}
                                                </div>
                                                <div className="text-[#3F636B] dark:text-[#B4D3D8]">
                                                  {kt.explanation}
                                                </div>
                                              </div>
                                            ))}
                                          </div>
                                        </div>
                                      )}

                                      {/* Deep Causal Explanation */}
                                      <div className="space-y-1.5">
                                        <h5 className="text-xs font-bold text-[#084F5A] dark:text-[#56C8CE]">
                                          الشرح السببي والتطبيقي
                                        </h5>
                                        <p className="text-sm text-[#23424A] dark:text-[#D5ECEE] leading-relaxed">
                                          {lesson.explanation}
                                        </p>
                                      </div>

                                      {/* Practical Example & Common Pitfall */}
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                                        <div className="p-3.5 rounded-lg bg-white dark:bg-[#0E2027] border border-[#D5E6E7] dark:border-[#1B3A44] space-y-1">
                                          <div className="text-xs font-bold text-[#084F5A] dark:text-white">
                                            مثال تطبيقي من الواقع
                                          </div>
                                          <p className="text-xs sm:text-sm text-[#2F535C] dark:text-[#C5DFE3] leading-relaxed">
                                            {lesson.practicalExample}
                                          </p>
                                        </div>
                                        <div className="p-3.5 rounded-lg bg-[#FAF6EC] dark:bg-[#1F1D14] border border-[#D9C39E] dark:border-[#4D4127] space-y-1">
                                          <div className="text-xs font-bold text-[#8E6F3E] dark:text-[#DEC28F]">
                                            خطأ شائع يجب تجنبه
                                          </div>
                                          <p className="text-xs sm:text-sm text-[#524426] dark:text-[#E8D8B9] leading-relaxed">
                                            {lesson.commonPitfall}
                                          </p>
                                        </div>
                                      </div>

                                      {isPreviewLesson && !hasCourseAccess && (
                                        <PreviewChallenge lesson={lesson} courseTitle={activeCourse.titleAr} />
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </section>
                      ))}
                    </div>
                  )}

                  {courseInnerTab === 'practice' && hasCourseAccess && (
                    <div className="space-y-6">
                      <section className="space-y-3">
                        <h3 className="font-serif text-xl font-bold text-[#084F5A] dark:text-white">
                          التمارين العملية الموجهة
                        </h3>
                        <ol className="space-y-2.5">
                          {activeCourse.exercises.map((ex, idx) => (
                            <li
                              key={idx}
                              className="p-4 rounded-lg bg-[#F3F8F8] dark:bg-[#122A33] border border-[#DCEBEB] dark:border-[#1B3A44] flex items-start gap-3 text-sm leading-relaxed"
                            >
                              <span className="font-bold text-[#0B6E7A] dark:text-[#56C8CE] tabular-nums shrink-0">
                                {String(idx + 1).padStart(2, '0')}.
                              </span>
                              <span>{ex}</span>
                            </li>
                          ))}
                        </ol>
                      </section>

                      <section className="p-5 sm:p-6 rounded-xl bg-[#EFF6F6] dark:bg-[#122A33] border border-[#C6DEE0] dark:border-[#1E404C] space-y-4">
                        <div className="space-y-1">
                          <div className="text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                            المشروع التطبيقي النهائي (Capstone Project)
                          </div>
                          <h3 className="font-serif text-xl font-bold text-[#084F5A] dark:text-white">
                            {activeCourse.finalProject.title}
                          </h3>
                        </div>

                        <p className="text-sm text-[#23424A] dark:text-[#D5ECEE] leading-relaxed">
                          {activeCourse.finalProject.scope}
                        </p>

                        <div className="space-y-2 pt-2">
                          <div className="text-xs font-bold text-[#084F5A] dark:text-white">
                            قائمة التسليمات المطلوبة للاجتياز (اضغط لتوثيق
                            إنجازك):
                          </div>
                          <ul className="space-y-2">
                            {activeCourse.finalProject.deliverables.map(
                              (deliv, dIdx) => {
                                const dKey = `${activeCourse.code}-deliv-${dIdx}`;
                                const checked = Boolean(
                                  completedDeliverables[dKey]
                                );
                                return (
                                  <li key={dKey}>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        toggleDeliverableComplete(dKey)
                                      }
                                      className="w-full text-right p-3 rounded-lg bg-white dark:bg-[#0B1B21] border border-[#D5E6E7] dark:border-[#1B3A44] hover:border-[#2CB1B8] flex items-center gap-3 text-sm cursor-pointer transition-colors"
                                    >
                                      {checked ? (
                                        <CheckSquare className="w-4 h-4 text-[#0B6E7A] dark:text-[#56C8CE] shrink-0" />
                                      ) : (
                                        <Square className="w-4 h-4 text-[#5E7E86] shrink-0" />
                                      )}
                                      <span
                                        className={
                                          checked
                                            ? 'line-through text-[#5E7E86] dark:text-[#8AB4BA]'
                                            : 'text-[#173038] dark:text-[#E5F2F3]'
                                        }
                                      >
                                        {deliv}
                                      </span>
                                    </button>
                                  </li>
                                );
                              }
                            )}
                          </ul>
                        </div>
                      </section>
                    </div>
                  )}

                  {courseInnerTab === 'assessment' && hasCourseAccess && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <section className="p-5 rounded-xl bg-[#F3F8F8] dark:bg-[#122A33] border border-[#DCEBEB] dark:border-[#1B3A44] space-y-3">
                          <h3 className="text-sm font-bold text-[#084F5A] dark:text-white">
                            أدوات التقييم وإثبات المهارة
                          </h3>
                          <ul className="space-y-2 text-sm text-[#2F535C] dark:text-[#C5DFE3]">
                            {activeCourse.assessment.methods.map((m, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-[#0B6E7A] dark:text-[#56C8CE] font-bold tabular-nums">
                                  {String(idx + 1).padStart(2, '0')}.
                                </span>
                                <span>{m}</span>
                              </li>
                            ))}
                          </ul>
                        </section>

                        <section className="p-5 rounded-xl bg-[#F3F8F8] dark:bg-[#122A33] border border-[#DCEBEB] dark:border-[#1B3A44] space-y-3">
                          <h3 className="text-sm font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                            معيار الاجتياز والاعتماد المهني
                          </h3>
                          <p className="text-sm text-[#23424A] dark:text-[#D5ECEE] leading-relaxed">
                            {activeCourse.assessment.passingCriteria}
                          </p>
                        </section>
                      </div>

                      <section className="space-y-3">
                        <h3 className="font-serif text-xl font-bold text-[#084F5A] dark:text-white">
                          مخرجات التعلم القابلة للقياس
                        </h3>
                        <ul className="space-y-2.5">
                          {activeCourse.measurableOutcomes.map((out, idx) => (
                            <li
                              key={idx}
                              className="p-4 rounded-lg bg-white dark:bg-[#0B1B21] border border-[#D5E6E7] dark:border-[#1B3A44] flex items-start gap-3 text-sm"
                            >
                              <Check className="w-4 h-4 text-[#0B6E7A] dark:text-[#56C8CE] mt-0.5 shrink-0" />
                              <span>{out}</span>
                            </li>
                          ))}
                        </ul>
                      </section>

                      {activeCourse.standardsNote && (
                        <section className="p-4 sm:p-5 rounded-xl bg-[#FAF6EC] dark:bg-[#1F1D14] border border-[#D9C39E] dark:border-[#4D4127] space-y-1.5">
                          <h4 className="text-xs font-bold text-[#8E6F3E] dark:text-[#DEC28F]">
                            نطاق المعايير والأكواد المرجعية
                          </h4>
                          <p className="text-sm text-[#524426] dark:text-[#E8D8B9] leading-relaxed">
                            {activeCourse.standardsNote}
                          </p>
                        </section>
                      )}
                    </div>
                  )}
                </div>

                {/* Prev / Next Course Footer */}
                {filteredCourses.length > 1 && (
                  <div className="px-6 py-4 border-t border-[#DCEBEB] dark:border-[#1B3A44] bg-[#F3F8F8] dark:bg-[#122A33] flex items-center justify-between gap-4">
                    <button
                      type="button"
                      disabled={activeCourseIndex <= 0}
                      onClick={() => {
                        if (activeCourseIndex > 0) {
                          setSelectedCourseId(
                            filteredCourses[activeCourseIndex - 1].id
                          );
                          setCourseInnerTab('syllabus');
                        }
                      }}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#084F5A] dark:text-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ArrowRight className="w-4 h-4" />
                      <span>الكورس السابق</span>
                    </button>

                    <span className="text-xs text-[#5E7E86] dark:text-[#8AB4BA] tabular-nums">
                      {activeCourseIndex + 1} من {filteredCourses.length}
                    </span>

                    <button
                      type="button"
                      disabled={
                        activeCourseIndex < 0 ||
                        activeCourseIndex >= filteredCourses.length - 1
                      }
                      onClick={() => {
                        if (
                          activeCourseIndex >= 0 &&
                          activeCourseIndex < filteredCourses.length - 1
                        ) {
                          setSelectedCourseId(
                            filteredCourses[activeCourseIndex + 1].id
                          );
                          setCourseInnerTab('syllabus');
                        }
                      }}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#084F5A] dark:text-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <span>الكورس التالي</span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </article>
            </div>
            </>
            )}
            </>
            )}
          </div>
        )}

        {/* ================= TAB 2: B2B ENTERPRISE PROGRAMS ================= */}
        {activeTab === 'b2b' && (
          <div className="space-y-8">
            {/* 5-Stage Delivery Cycle */}
            <section className="bg-white dark:bg-[#0E2027] border border-[#D5E6E7] dark:border-[#1B3A44] rounded-xl p-6 sm:p-8 space-y-6">
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                  دورة التدريب المؤسسي المعتمد
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#084F5A] dark:text-white">
                  مراحل تنفيذ برامج الشركات الخمس (تشخيص الفجوات حتى الأثر
                  التشغيلي)
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                {ENTERPRISE_DELIVERY_CYCLE.map((stage) => {
                  const isCurrent = stage.stageNumber === selectedCycleStage;
                  return (
                    <button
                      key={stage.stageNumber}
                      type="button"
                      onClick={() => setSelectedCycleStage(stage.stageNumber)}
                      className={`text-right p-3.5 rounded-lg border transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[#0B6E7A] text-white border-[#0B6E7A] dark:bg-[#2CB1B8] dark:text-[#062E35] dark:border-[#2CB1B8]'
                          : 'bg-[#FAF7F0] dark:bg-[#081418] border-[#D5E6E7] dark:border-[#1B3A44] hover:border-[#2CB1B8]'
                      }`}
                    >
                      <div
                        className={`text-xs font-bold tabular-nums mb-1 ${
                          isCurrent
                            ? 'text-[#E6F8F8] dark:text-[#062E35]'
                            : 'text-[#0B6E7A] dark:text-[#56C8CE]'
                        }`}
                      >
                        المرحلة {String(stage.stageNumber).padStart(2, '0')}
                      </div>
                      <div className="text-xs sm:text-sm font-bold leading-snug">
                        {stage.titleAr}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="p-5 rounded-xl bg-[#F3F8F8] dark:bg-[#122A33] border border-[#DCEBEB] dark:border-[#1B3A44] grid grid-cols-1 md:grid-cols-12 gap-5">
                <div className="md:col-span-7 space-y-3">
                  <div className="text-xs font-medium text-[#5E7E86] dark:text-[#8AB4BA]">
                    {activeCycleStageObj.titleEn}
                  </div>
                  <h3 className="text-lg font-bold text-[#084F5A] dark:text-white">
                    {activeCycleStageObj.titleAr}
                  </h3>
                  <p className="text-sm text-[#23424A] dark:text-[#D5ECEE] leading-relaxed">
                    {activeCycleStageObj.objective}
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#2F535C] dark:text-[#C5DFE3]">
                    {activeCycleStageObj.activities.map((act, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#0B6E7A] dark:text-[#56C8CE] font-bold tabular-nums">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-5 p-4 rounded-lg bg-white dark:bg-[#0B1B21] border border-[#D5E6E7] dark:border-[#1B3A44] flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                      المُخرج المُسلَّم لإدارة الشركة
                    </div>
                    <p className="text-sm font-semibold text-[#084F5A] dark:text-white leading-relaxed">
                      {activeCycleStageObj.deliverableToCompany}
                    </p>
                  </div>
                  <div className="text-xs text-[#5E7E86] dark:text-[#8AB4BA] pt-2 border-t border-[#E5F1F2] dark:border-[#1B3A44]">
                    تنتهي المرحلة باعتماد نموذج تشغيلي قابل للاستخدام المباشر
                    على مشروعات الشركة الفعلية.
                  </div>
                </div>
              </div>
            </section>

            {/* 6 B2B Programs Browser + Interactive Cohort Customizer */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Program Selector */}
              <div className="lg:col-span-4 space-y-2.5">
                {B2B_ENTERPRISE_PROGRAMS.map((prog) => {
                  const isActive = prog.id === activeB2B.id;
                  return (
                    <button
                      key={prog.id}
                      type="button"
                      onClick={() => setSelectedB2BId(prog.id)}
                      className={`w-full text-right p-4 rounded-xl border transition-colors cursor-pointer block ${
                        isActive
                          ? 'bg-[#0B6E7A] text-white border-[#0B6E7A] dark:bg-[#133843] dark:border-[#56C8CE]'
                          : 'bg-white dark:bg-[#0E2027] border-[#D5E6E7] dark:border-[#1B3A44] hover:border-[#2CB1B8]'
                      }`}
                    >
                      <div
                        className={`text-xs font-medium tabular-nums mb-1 ${
                          isActive
                            ? 'text-[#F2DFBE]'
                            : 'text-[#2E545D] dark:text-[#9FC2C7]'
                        }`}
                      >
                        {prog.code} · {prog.durationLabel}
                      </div>
                      <div className="text-sm font-bold leading-snug">
                        {prog.titleAr}
                      </div>
                      <div
                        className={`text-xs mt-1 ${
                          isActive
                            ? 'text-[#DDF3F4]'
                            : 'text-[#4C6D75] dark:text-[#9FC2C7]'
                        }`}
                      >
                        {prog.targetTeam}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Program Details + Scope Customizer */}
              <div className="lg:col-span-8 space-y-6">
                <article className="bg-white dark:bg-[#0E2027] border border-[#D5E6E7] dark:border-[#1B3A44] rounded-xl p-6 sm:p-8 space-y-6">
                  <div className="space-y-2 border-b border-[#DCEBEB] dark:border-[#1B3A44] pb-5">
                    <div className="text-xs font-semibold text-[#0B6E7A] dark:text-[#56C8CE] tabular-nums">
                      {activeB2B.code} · {activeB2B.durationLabel} ·{' '}
                      {activeB2B.cohortFormat}
                    </div>
                    <h2 className="font-serif text-2xl font-bold text-[#084F5A] dark:text-white">
                      {activeB2B.titleAr}
                    </h2>
                    <p
                      dir="ltr"
                      className="text-xs sm:text-sm text-[#4C6D75] dark:text-[#9FC2C7] text-right"
                    >
                      {activeB2B.titleEn}
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-[#FAF6EC] dark:bg-[#1F1D14] border border-[#D9C39E] dark:border-[#4D4127] space-y-1">
                    <div className="text-xs font-bold text-[#8E6F3E] dark:text-[#DEC28F]">
                      الفجوة التشغيلية والميدانية التي يستهدفها البرنامج
                    </div>
                    <p className="text-sm text-[#524426] dark:text-[#E8D8B9] leading-relaxed">
                      {activeB2B.operationalGap}
                    </p>
                  </div>

                  {/* 4 Two-week Modules */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-[#084F5A] dark:text-white">
                      الخطة التنفيذية على مدار 8 أسابيع
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeB2B.weeklyStructure.map((w, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-lg bg-[#F3F8F8] dark:bg-[#122A33] border border-[#DCEBEB] dark:border-[#1B3A44] space-y-1.5"
                        >
                          <div className="text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                            {w.weekRange}
                          </div>
                          <div className="text-sm font-bold text-[#084F5A] dark:text-white">
                            {w.focusTitle}
                          </div>
                          <p className="text-xs text-[#3F636B] dark:text-[#B4D3D8] leading-relaxed">
                            {w.workshopActivity}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Outputs & KPIs */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-[#084F5A] dark:text-white">
                        المخرجات التشغيلية للعمل
                      </h4>
                      <ul className="space-y-1.5 text-sm text-[#2F535C] dark:text-[#C5DFE3]">
                        {activeB2B.practicalOutputs.map((out, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#0B6E7A] dark:text-[#56C8CE] mt-0.5 shrink-0" />
                            <span>{out}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-[#084F5A] dark:text-white">
                        مؤشرات قياس الأثر المؤسسي (KPIs)
                      </h4>
                      <ul className="space-y-1.5 text-sm text-[#2F535C] dark:text-[#C5DFE3]">
                        {activeB2B.targetKPIs.map((kpi, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-[#0B6E7A] dark:text-[#56C8CE] font-bold tabular-nums">
                              {String(idx + 1).padStart(2, '0')}.
                            </span>
                            <span>{kpi}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Linked Courses */}
                  <div className="pt-4 border-t border-[#DCEBEB] dark:border-[#1B3A44] space-y-2.5">
                    <div className="text-xs font-bold text-[#084F5A] dark:text-white">
                      الكورسات الأكاديمية المغذية لهذا البرنامج (اضغط لاستعراض
                      المنهج الكامل):
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeB2B.relatedCourseIds.map((cid) => {
                        const c = getCourseById(cid);
                        if (!c) return null;
                        return (
                          <button
                            key={cid}
                            type="button"
                            onClick={() => jumpToCourse(cid)}
                            className="px-3 py-1.5 text-xs font-semibold rounded-md border border-[#C6DEE0] dark:border-[#1E404C] bg-[#FAF7F0] dark:bg-[#081418] text-[#084F5A] dark:text-white hover:border-[#2CB1B8] cursor-pointer transition-colors"
                          >
                            {c.code} · {c.titleAr}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </article>

                {/* Interactive Cohort Scope Customizer */}
                <section className="bg-white dark:bg-[#0E2027] border border-[#D5E6E7] dark:border-[#1B3A44] rounded-xl p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-[#084F5A] dark:text-white">
                        مُخصِّص نطاق الدفعة التدريبية للشركة
                      </h3>
                      <p className="text-xs text-[#4C6D75] dark:text-[#9FC2C7]">
                        اضبط حجم الفريق وطبيعة التشغيل لتوليد ملخص النطاق
                        المقترح للعرض على إدارة التدريب أو الموارد البشرية.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyScope}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-[#0B6E7A] text-white dark:bg-[#2CB1B8] dark:text-[#062E35] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copiedScope ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>تم نسخ الملخص</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>نسخ ملخص النطاق</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-[#2F535C] dark:text-[#C5DFE3] tabular-nums">
                        حجم الدفعة المستهدفة: {cohortSize} متدربًا (النطاق
                        المعياري 5–15)
                      </label>
                      <input
                        type="range"
                        min={5}
                        max={15}
                        value={cohortSize}
                        onChange={(e) => setCohortSize(Number(e.target.value))}
                        className="w-full accent-[#0B6E7A] cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <span className="block text-xs font-semibold text-[#2F535C] dark:text-[#C5DFE3]">
                        طبيعة فريق العمل
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {(
                          [
                            'مكتب فني',
                            'تنفيذ وموقع',
                            'فريق هجين (مكتب + موقع)',
                          ] as const
                        ).map((env) => (
                          <button
                            key={env}
                            type="button"
                            onClick={() => setWorkEnvironment(env)}
                            className={`px-2.5 py-1.5 text-xs rounded-md border cursor-pointer ${
                              workEnvironment === env
                                ? 'bg-[#0B6E7A] text-white border-[#0B6E7A] dark:bg-[#2CB1B8] dark:text-[#062E35]'
                                : 'bg-[#FAF7F0] dark:bg-[#081418] border-[#C6DEE0] dark:border-[#1E404C] text-[#3F636B] dark:text-[#9FC2C7]'
                            }`}
                          >
                            {env}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <pre className="p-4 rounded-lg bg-[#F3F8F8] dark:bg-[#081418] border border-[#DCEBEB] dark:border-[#1B3A44] text-xs text-[#23424A] dark:text-[#D5ECEE] whitespace-pre-wrap leading-relaxed font-sans">
                    {b2bScopeBrief}
                  </pre>
                </section>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 3: CAREER ROLE MAPPINGS ================= */}
        {activeTab === 'careers' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 space-y-2.5">
              {CAREER_ROLE_MAPPINGS.map((role) => {
                const isActive = role.id === activeCareer.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedCareerId(role.id)}
                    className={`w-full text-right p-4 rounded-xl border transition-colors cursor-pointer block ${
                      isActive
                        ? 'bg-[#0B6E7A] text-white border-[#0B6E7A] dark:bg-[#133843] dark:border-[#56C8CE]'
                        : 'bg-white dark:bg-[#0E2027] border-[#D5E6E7] dark:border-[#1B3A44] hover:border-[#2CB1B8]'
                    }`}
                  >
                    <div className="text-sm font-bold leading-snug">
                      {role.roleTitleAr}
                    </div>
                    <div
                      dir="ltr"
                      className={`text-xs mt-1 text-right ${
                        isActive
                          ? 'text-[#F2DFBE]'
                          : 'text-[#5E7E86] dark:text-[#8AB4BA]'
                      }`}
                    >
                      {role.roleTitleEn}
                    </div>
                  </button>
                );
              })}
            </div>

            <article className="lg:col-span-8 bg-white dark:bg-[#0E2027] border border-[#D5E6E7] dark:border-[#1B3A44] rounded-xl p-6 sm:p-8 space-y-6">
              <div className="border-b border-[#DCEBEB] dark:border-[#1B3A44] pb-5 space-y-1.5">
                <div className="text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                  مسار التأهيل الوظيفي المتكامل
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#084F5A] dark:text-white">
                  {activeCareer.roleTitleAr}
                </h2>
                <p
                  dir="ltr"
                  className="text-xs sm:text-sm text-[#4C6D75] dark:text-[#9FC2C7] text-right"
                >
                  {activeCareer.roleTitleEn}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-[#F3F8F8] dark:bg-[#122A33] border border-[#DCEBEB] dark:border-[#1B3A44] space-y-1.5">
                  <div className="text-xs font-bold text-[#084F5A] dark:text-[#56C8CE]">
                    الجدارة المهنية النهائية
                  </div>
                  <p className="text-sm text-[#23424A] dark:text-[#D5ECEE] leading-relaxed">
                    {activeCareer.finalCompetency}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#F3F8F8] dark:bg-[#122A33] border border-[#DCEBEB] dark:border-[#1B3A44] space-y-1.5">
                  <div className="text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                    ملف الأعمال التطبيقي (Portfolio)
                  </div>
                  <p className="text-sm text-[#23424A] dark:text-[#D5ECEE] leading-relaxed">
                    {activeCareer.sampleDeliverablePortfolio}
                  </p>
                </div>
              </div>

              {/* Primary Courses */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[#084F5A] dark:text-white">
                  الكورسات التخصصية الأساسية لهذا الدور
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeCareer.primaryCourseIds.map((cid) => {
                    const c = getCourseById(cid);
                    if (!c) return null;
                    return (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => jumpToCourse(cid)}
                        className="text-right p-4 rounded-lg border border-[#D5E6E7] dark:border-[#1B3A44] bg-[#FAF7F0] dark:bg-[#0A1A20] hover:border-[#2CB1B8] cursor-pointer transition-colors"
                      >
                        <div className="text-xs text-[#0B6E7A] dark:text-[#56C8CE] tabular-nums mb-1">
                          {c.code} · {c.level} · {c.hours} ساعة
                        </div>
                        <div className="text-sm font-bold text-[#084F5A] dark:text-white">
                          {c.titleAr}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Supporting Courses */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[#084F5A] dark:text-white">
                  الكورسات الداعمة والمكملة (مهارات إدارية، تكنولوجية أو مستدامة)
                </h3>
                <div className="flex flex-wrap gap-2">
                  {activeCareer.supportingCourseIds.map((cid) => {
                    const c = getCourseById(cid);
                    if (!c) return null;
                    return (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => jumpToCourse(cid)}
                        className="px-3.5 py-2 text-xs font-semibold rounded-md border border-[#C6DEE0] dark:border-[#1E404C] bg-white dark:bg-[#0B1B21] text-[#084F5A] dark:text-white hover:border-[#2CB1B8] cursor-pointer transition-colors"
                      >
                        {c.code} · {c.titleAr} ({c.hours} ساعة)
                      </button>
                    );
                  })}
                </div>
              </div>
            </article>
          </div>
        )}

        {/* ================= TAB 4: TRAINER IDENTITY & 5-LEVEL METHODOLOGY ================= */}
        {activeTab === 'methodology' && (
          <div className="space-y-8">
            <section className="bg-white dark:bg-[#0E2027] border border-[#D5E6E7] dark:border-[#1B3A44] rounded-xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2 border-b border-[#DCEBEB] dark:border-[#1B3A44] pb-5">
                <div className="text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                  الهوية المهنية والفكرية لصاحب المنهجية
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#084F5A] dark:text-white">
                  {TRAINER_PROFILE.authorNameAr} ({TRAINER_PROFILE.authorNameEn})
                </h2>
                <p className="text-sm sm:text-base text-[#23424A] dark:text-[#D5ECEE] leading-relaxed max-w-4xl">
                  {TRAINER_PROFILE.roleSummary}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#F3F8F8] dark:bg-[#122A33] border border-[#DCEBEB] dark:border-[#1B3A44] space-y-2">
                <h3 className="text-sm font-bold text-[#084F5A] dark:text-[#56C8CE]">
                  الرؤية التعليمية لمنصة مِحور
                </h3>
                <p className="text-sm sm:text-base text-[#23424A] dark:text-[#D5ECEE] leading-relaxed">
                  {TRAINER_PROFILE.educationalVision}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-[#084F5A] dark:text-white">
                    ركائز الشرح وبناء المعرفة
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[#2F535C] dark:text-[#C5DFE3]">
                    {TRAINER_PROFILE.corePillars.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="text-[#0B6E7A] dark:text-[#56C8CE] font-bold tabular-nums">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="text-base font-bold text-[#084F5A] dark:text-white">
                    ميثاق الجودة العلمية والمهنية
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[#2F535C] dark:text-[#C5DFE3]">
                    {TRAINER_PROFILE.qualityCharter.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#0B6E7A] dark:text-[#56C8CE] mt-0.5 shrink-0" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Interactive 5-Level Methodology Stepper */}
            <section className="bg-white dark:bg-[#0E2027] border border-[#D5E6E7] dark:border-[#1B3A44] rounded-xl p-6 sm:p-8 space-y-6">
              <div className="space-y-1.5">
                <div className="text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                  النموذج البنائي للمهارة
                </div>
                <h2 className="font-serif text-2xl font-bold text-[#084F5A] dark:text-white">
                  المستويات الخمسة للمنهجية التعليمية
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                {FIVE_LEVEL_METHODOLOGY.map((m) => {
                  const isActive = m.step === selectedMethodStep;
                  return (
                    <button
                      key={m.step}
                      type="button"
                      onClick={() => setSelectedMethodStep(m.step)}
                      className={`text-right p-3.5 rounded-lg border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#0B6E7A] text-white border-[#0B6E7A] dark:bg-[#2CB1B8] dark:text-[#062E35]'
                          : 'bg-[#FAF7F0] dark:bg-[#081418] border-[#D5E6E7] dark:border-[#1B3A44] hover:border-[#2CB1B8]'
                      }`}
                    >
                      <div
                        className={`text-xs font-bold tabular-nums mb-1 ${
                          isActive
                            ? 'text-[#E6F8F8] dark:text-[#062E35]'
                            : 'text-[#0B6E7A] dark:text-[#56C8CE]'
                        }`}
                      >
                        المستوى {String(m.step).padStart(2, '0')}
                      </div>
                      <div className="text-xs sm:text-sm font-bold leading-snug">
                        {m.title}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="p-5 sm:p-6 rounded-xl bg-[#F3F8F8] dark:bg-[#122A33] border border-[#DCEBEB] dark:border-[#1B3A44] grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="text-xs text-[#5E7E86] dark:text-[#8AB4BA]">
                    {activeMethodObj.subtitle}
                  </div>
                  <h3 className="text-xl font-bold text-[#084F5A] dark:text-white">
                    {activeMethodObj.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#23424A] dark:text-[#D5ECEE] leading-relaxed">
                    {activeMethodObj.description}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-white dark:bg-[#0B1B21] border border-[#D5E6E7] dark:border-[#1B3A44] space-y-1.5">
                  <div className="text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                    كيف يظهر هذا المستوى داخل الدروس والتمارين؟
                  </div>
                  <p className="text-sm text-[#2F535C] dark:text-[#C5DFE3] leading-relaxed">
                    {activeMethodObj.inPractice}
                  </p>
                </div>
              </div>

              {/* Quick Actions Footer */}
              <div className="pt-4 border-t border-[#DCEBEB] dark:border-[#1B3A44] flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('courses')}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-gradient-to-l from-[#0B6E7A] to-[#1D9BA6] text-white shadow-xs cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>استعراض الكورسات الستين</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('b2b')}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border border-[#C6DEE0] dark:border-[#1E404C] bg-white dark:bg-[#0E2027] text-[#084F5A] dark:text-white hover:border-[#2CB1B8] cursor-pointer"
                >
                  <span className="w-5 h-5 rounded-md bg-[#F4ECE0] dark:bg-[#23251D] text-[#8E6F3E] dark:text-[#DEC28F] inline-flex items-center justify-center">
                    <Building2 className="w-3.5 h-3.5" />
                  </span>
                  <span>برامج الشركات B2B</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('careers')}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border border-[#C6DEE0] dark:border-[#1E404C] bg-white dark:bg-[#0E2027] text-[#084F5A] dark:text-white hover:border-[#2CB1B8] cursor-pointer"
                >
                  <span className="w-5 h-5 rounded-md bg-[#DFF2F5] dark:bg-[#143742] text-[#0B6E7A] dark:text-[#56C8CE] inline-flex items-center justify-center">
                    <Briefcase className="w-3.5 h-3.5" />
                  </span>
                  <span>خريطة المسارات الوظيفية</span>
                </button>
              </div>
            </section>
          </div>
        )}
      </main>

      <PlatformLauncherBar
        currentMode="academy"
        onSwitchMode={onSwitchMode}
        onJumpToAcademyTab={(t) => chooseAcademyIntent(t)}
      />

      <footer className="border-t border-[#D5E6E7] dark:border-[#1B3A44] bg-[#FAF8F2] dark:bg-[#0B1B21] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#4C6D75] dark:text-[#9FC2C7]">
          <span>
            منصة مِحور (MIHWAR · mihwar ed) — {TRAINER_PROFILE.authorNameAr}
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onSwitchMode('literary')}
              className="inline-flex items-center gap-1.5 hover:text-[#084F5A] dark:hover:text-[#7AD7DC] cursor-pointer"
            >
              <span className="w-5 h-5 rounded-md bg-[#E3F5F6] dark:bg-[#13333D] text-[#0B6E7A] dark:text-[#56C8CE] inline-flex items-center justify-center">
                <Layers className="w-3 h-3" />
              </span>
              <span>الكتب والإصدارات (7)</span>
            </button>
            <button
              type="button"
              onClick={() => onSwitchMode('engineering')}
              className="inline-flex items-center gap-1.5 hover:text-[#084F5A] dark:hover:text-[#7AD7DC] cursor-pointer"
            >
              <span className="w-5 h-5 rounded-md bg-[#F4ECE0] dark:bg-[#23251D] text-[#8E6F3E] dark:text-[#DEC28F] inline-flex items-center justify-center">
                <Compass className="w-3 h-3" />
              </span>
              <span>مِحور الهندسي</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
