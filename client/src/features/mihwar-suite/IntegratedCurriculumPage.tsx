import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, ChevronLeft, GraduationCap, Leaf, Microscope, Search } from 'lucide-react';
import { Link } from 'wouter';
import { AGRITECH_PILLARS, AGRITECH_STATS, LANDSCAPE_PLANT_PALETTE } from './integrated-data/agritechData';
import { MEDICAL_FACULTIES, MEDICAL_GLOBAL_STATS } from './integrated-data/medicalData';
import { TOP_PRIVATE_UNIVERSITIES, UNIVERSITY_FACULTIES, UNIVERSITY_STATS } from './integrated-data/universityData';
import MihwarLearningJourney from './MihwarLearningJourney';

type HubTab = 'all' | 'medical' | 'university' | 'agritech';
type FacultyKind = 'medical' | 'university' | 'agritech';

const tabs: { id: HubTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'all', label: 'كل المسارات', icon: BookOpen },
  { id: 'medical', label: 'الكليات الطبية', icon: Microscope },
  { id: 'university', label: 'الكليات الجامعية', icon: GraduationCap },
  { id: 'agritech', label: 'الأجريتك واللاندسكيب', icon: Leaf },
];

const allFaculties = [
  ...MEDICAL_FACULTIES.map(item => ({ item, kind: 'medical' as const })),
  ...UNIVERSITY_FACULTIES.map(item => ({ item, kind: 'university' as const })),
  ...AGRITECH_PILLARS.map(item => ({ item, kind: 'agritech' as const })),
];

function SectionHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-5">
      <h2 className="text-xl font-black text-[#E7FAFA] sm:text-2xl">{title}</h2>
      <p className="mt-1 text-sm leading-7 text-[#A8C8CC]">{description}</p>
    </div>
  );
}

function FacultyCard({ faculty, onSelect }: { faculty: any; onSelect: () => void }) {
  return (
    <button type="button" onClick={onSelect} className="group overflow-hidden rounded-3xl border border-[#27545B] bg-[#102A31] text-right transition hover:-translate-y-1 hover:border-[#65D1D2] hover:shadow-xl hover:shadow-black/20 focus:outline-none focus:ring-2 focus:ring-[#65D1D2]">
      <div className="relative h-40 bg-[#0B2026]">
        <img src={faculty.coverImage} alt={faculty.imageAlt} className="h-full w-full object-cover opacity-75 transition group-hover:opacity-90" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102A31] via-transparent to-transparent" />
        <div className="absolute bottom-3 right-4 left-4">
          <div className="text-xs font-bold text-[#65D1D2]">{faculty.shortLabelAr}</div>
          <h3 className="mt-1 text-xl font-black text-white">{faculty.titleAr}</h3>
        </div>
      </div>
      <div className="flex min-h-28 items-center justify-between gap-3 p-4">
        <div>
          <p className="text-sm leading-7 text-[#C3DCDD]">{faculty.taglineAr}</p>
          <p className="mt-2 text-xs font-bold text-[#65D1D2]">{faculty.modules.length} وحدات تعليمية</p>
        </div>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#17434B] text-[#8BE4E2] transition group-hover:bg-[#2CB1B8] group-hover:text-[#062027]"><ChevronLeft className="h-5 w-5" /></span>
      </div>
    </button>
  );
}

function ModuleCard({ module, kind, onSelect }: { module: any; kind: FacultyKind; onSelect: () => void }) {
  const meta = kind === 'medical' ? module.semesterTagAr : kind === 'university' ? module.yearScopeAr : module.audienceAr;
  return (
    <button type="button" onClick={onSelect} className="flex w-full items-center justify-between gap-4 rounded-2xl border border-[#27545B] bg-[#102A31] p-4 text-right transition hover:border-[#65D1D2] hover:bg-[#14343C] focus:outline-none focus:ring-2 focus:ring-[#65D1D2]">
      <div className="min-w-0">
        <span className="text-[11px] font-black tracking-wide text-[#65D1D2]">{module.code}{meta ? ` · ${meta}` : ''}</span>
        <h3 className="mt-1 text-base font-extrabold text-white">{module.titleAr}</h3>
        <p className="mt-1 text-xs text-[#9BBCC1]">{module.titleEn}</p>
      </div>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#0B2026] text-[#65D1D2]"><ChevronLeft className="h-5 w-5" /></span>
    </button>
  );
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <section className="mt-5">
      <h3 className="mb-3 text-sm font-black text-[#65D1D2]">{title}</h3>
      <ul className="grid gap-2 sm:grid-cols-2">
        {items.map((item, index) => <li key={index} className="rounded-xl bg-[#0B2026] px-4 py-3 text-sm leading-7 text-[#C3DCDD]">{item}</li>)}
      </ul>
    </section>
  );
}

function ModuleWorkspace({ module, kind, onBack }: { module: any; kind: FacultyKind; onBack: () => void }) {
  const summary = kind === 'medical' ? module.streetUnderstandingAr : module.summaryAr;
  const conceptItems: string[] = kind === 'medical'
    ? (module.cheatKeys ?? []).map((item: any) => `${item.labelAr}: ${item.twoSecondRuleAr}`)
    : kind === 'university'
      ? (module.lawsAndConcepts ?? []).map((item: any) => `${item.nameAr}: ${item.meaningAr}`)
      : (module.lawsAndStandards ?? []).map((item: any) => `${item.nameAr}: ${item.meaningAr}`);
  const worked = kind === 'medical' ? module.workedExamCases?.[0] : kind === 'university' ? module.workedLab : module.workedCase;
  const workedTitle = worked?.caseTitleAr ?? worked?.titleAr ?? '';
  const workedScenario = worked?.promptAr ?? worked?.scenarioAr ?? '';
  const workedSteps: string[] = worked?.stepsAr ?? [];
  const workedVerdict = worked?.finalVerdictAr ?? worked?.verificationRuleAr ?? '';
  const quiz = module.quiz ?? [];

  return (
    <div className="rounded-3xl border border-[#27545B] bg-[#102A31] p-5 sm:p-7">
      <button type="button" onClick={onBack} className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-[#8BE4E2] hover:text-white"><ArrowRight className="h-4 w-4" /> الرجوع إلى مقررات الكلية</button>
      <div className="border-b border-[#27545B] pb-5">
        <p className="text-xs font-black tracking-wide text-[#65D1D2]">{module.code}</p>
        <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">{module.titleAr}</h2>
        <p className="mt-1 text-sm text-[#9BBCC1]">{module.titleEn}</p>
        <p className="mt-4 text-sm leading-8 text-[#D1E7E8]">{summary}</p>
      </div>
      <DetailList title={kind === 'medical' ? 'مفاتيح الفهم السريع' : kind === 'university' ? 'القوانين والمفاهيم الأساسية' : 'المعايير وقائمة التحقق'} items={conceptItems} />
      {kind === 'medical' && module.comparisonTable && <section className="mt-6"><h3 className="mb-3 text-sm font-black text-[#65D1D2]">{module.comparisonTable.titleAr}</h3><div className="overflow-x-auto rounded-2xl border border-[#27545B]"><table className="min-w-[720px] w-full text-right text-xs leading-6"><thead className="bg-[#17434B] text-[#E7FAFA]"><tr>{module.comparisonTable.headers.map((header: string, index: number) => <th key={index} className="p-3 font-extrabold">{header}</th>)}</tr></thead><tbody>{module.comparisonTable.rows.map((row: string[], index: number) => <tr key={index} className="border-t border-[#27545B] bg-[#0B2026] text-[#C3DCDD]">{row.map((cell, cellIndex) => <td key={cellIndex} className="p-3 align-top">{cell}</td>)}</tr>)}</tbody></table></div></section>}
      {kind === 'medical' && module.examTraps?.length > 0 && <section className="mt-6"><h3 className="mb-3 text-sm font-black text-[#65D1D2]">فخاخ الامتحانات وكيف تتجنبها</h3><div className="grid gap-3 md:grid-cols-2">{module.examTraps.map((trap: any, index: number) => <article key={index} className="rounded-2xl border border-[#684F32] bg-[#251F18] p-4"><h4 className="font-extrabold text-[#F2C879]">{trap.trapTitleAr}</h4><p className="mt-2 text-sm leading-7 text-[#E5D7C1]">{trap.howProfTricksYouAr}</p><p className="mt-3 rounded-xl bg-[#33291D] p-3 text-sm leading-7 text-[#F5E7CC]">{trap.instantCounterAr}</p></article>)}</div></section>}
      {kind === 'university' && module.graduationIdeaAr && <p className="mt-5 rounded-xl border border-[#39737A] bg-[#14343C] p-4 text-sm leading-7 text-[#D1E7E8]"><strong className="text-[#8BE4E2]">فكرة مشروع التخرج: </strong>{module.graduationIdeaAr}</p>}
      {worked && <section className="mt-6 rounded-2xl border border-[#27545B] bg-[#0B2026] p-4 sm:p-5">
        <p className="text-xs font-black text-[#65D1D2]">تطبيق عملي</p>
        <h3 className="mt-2 text-lg font-extrabold text-white">{workedTitle}</h3>
        <p className="mt-2 text-sm leading-7 text-[#C3DCDD]">{workedScenario}</p>
        {workedSteps.length > 0 && <ol className="mt-4 list-decimal space-y-2 pr-5 text-sm leading-7 text-[#C3DCDD]">{workedSteps.map((step, index) => <li key={index}>{step}</li>)}</ol>}
        {workedVerdict && <p className="mt-4 rounded-xl bg-[#14343C] p-3 text-sm leading-7 text-[#8BE4E2]">{workedVerdict}</p>}
      </section>}
      {kind === 'university' && module.deliverablesAr?.length > 0 && <DetailList title="المخرجات المطلوبة" items={module.deliverablesAr} />}
      {kind === 'agritech' && module.siteChecklistAr?.length > 0 && <DetailList title="قائمة مراجعة الموقع" items={module.siteChecklistAr} />}
      {kind === 'agritech' && module.capstoneProjectAr && <p className="mt-5 rounded-xl border border-[#39737A] bg-[#14343C] p-4 text-sm leading-7 text-[#D1E7E8]"><strong className="text-[#8BE4E2]">مشروع تطبيقي ختامي: </strong>{module.capstoneProjectAr}</p>}
      {quiz.length > 0 && <section className="mt-6">
        <h3 className="mb-3 text-sm font-black text-[#65D1D2]">اختبر فهمك · {quiz.length} أسئلة</h3>
        <div className="grid gap-3">{quiz.map((item: any, index: number) => <details key={item.id ?? index} className="rounded-xl bg-[#0B2026] p-4"><summary className="cursor-pointer text-sm font-bold leading-7 text-white">{index + 1}. {item.questionAr}</summary><div className="mt-3 grid gap-2 sm:grid-cols-2">{item.options?.map((option: string, optionIndex: number) => <span key={optionIndex} className={`rounded-lg px-3 py-2 text-xs leading-6 ${optionIndex === item.correctIndex ? 'bg-[#17434B] text-[#A5F3E8]' : 'bg-[#102A31] text-[#B6D0D2]'}`}>{String.fromCharCode(65 + optionIndex)}. {option}</span>)}</div><p className="mt-3 rounded-lg bg-[#14343C] p-3 text-xs leading-7 text-[#C3DCDD]">{item.explanationAr}</p></details>)}</div>
      </section>}
    </div>
  );
}

export default function IntegratedCurriculumPage() {
  const params = new URLSearchParams(window.location.search);
  const initialTab = params.get('tab') as HubTab | null;
  const initialFaculty = params.get('faculty');
  const [activeTab, setActiveTab] = useState<HubTab>(tabs.some(item => item.id === initialTab) ? initialTab! : 'all');
  const [query, setQuery] = useState(params.get('q') ?? '');
  const [selectedFacultyId, setSelectedFacultyId] = useState<string | null>(initialFaculty);
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(params.get('module'));
  const normalizedQuery = query.trim().toLowerCase();

  const selectedEntry = allFaculties.find(entry => entry.item.id === selectedFacultyId);
  const selectedFaculty = selectedEntry?.item;
  const selectedKind = selectedEntry?.kind;
  const selectedFacultyDescription = selectedEntry?.kind === 'medical'
    ? selectedEntry.item.crashPromiseAr
    : selectedEntry?.item.philosophyAr ?? selectedEntry?.item.taglineAr;
  const selectedModule = selectedFaculty?.modules.find((module: any) => module.id === selectedModuleId);

  useEffect(() => {
    const syncFromUrl = () => {
      const current = new URLSearchParams(window.location.search);
      const tab = current.get('tab') as HubTab | null;
      setActiveTab(tabs.some(item => item.id === tab) ? tab! : 'all');
      setQuery(current.get('q') ?? '');
      setSelectedFacultyId(current.get('faculty'));
      setSelectedModuleId(current.get('module'));
    };
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const visibleFaculties = useMemo(() => allFaculties.filter(({ item, kind }) => {
    const matchesTab = activeTab === 'all' || activeTab === kind;
    const matchesQuery = !normalizedQuery || `${item.titleAr} ${item.titleEn} ${item.taglineAr} ${item.shortLabelAr}`.toLowerCase().includes(normalizedQuery);
    return matchesTab && matchesQuery;
  }), [activeTab, normalizedQuery]);

  const chooseFaculty = (id: string) => {
    setSelectedFacultyId(id);
    setSelectedModuleId(null);
    const next = new URL(window.location.href);
    next.searchParams.set('faculty', id);
    next.searchParams.delete('module');
    window.history.pushState({}, '', next);
  };

  const chooseModule = (id: string) => {
    setSelectedModuleId(id);
    const next = new URL(window.location.href);
    next.searchParams.set('module', id);
    window.history.pushState({}, '', next);
  };

  const backToFaculties = () => {
    setSelectedFacultyId(null);
    setSelectedModuleId(null);
    const next = new URL(window.location.href);
    next.searchParams.delete('faculty');
    next.searchParams.delete('module');
    window.history.pushState({}, '', next);
  };

  const backToModules = () => {
    setSelectedModuleId(null);
    const next = new URL(window.location.href);
    next.searchParams.delete('module');
    window.history.pushState({}, '', next);
  };


  return (
    <main dir="rtl" className="min-h-screen bg-[#08191E] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="inline-flex items-center gap-2 rounded-xl border border-[#27545B] px-4 py-2 text-sm font-bold text-[#B9DDE0] hover:bg-[#102A31]"><ArrowRight className="h-4 w-4" /> العودة للرئيسية</Link>
          <div className="text-xs font-bold tracking-[0.22em] text-[#65D1D2]">MIHWAR LEARNING HUB</div>
        </div>

        <header className={`mihwar-curriculum-hero rounded-3xl border border-[#27545B] bg-gradient-to-br from-[#123943] to-[#0D232A] p-6 sm:p-9 ${activeTab === "agritech" ? "mihwar-curriculum-hero-agritech" : ""}`}>
          <p className="text-sm font-bold text-[#65D1D2]">مسارات تعليمية منظمة</p>
          <h1 className="mt-3 max-w-4xl text-3xl font-black leading-tight sm:text-5xl">{selectedModule?.titleAr ?? selectedFaculty?.titleAr ?? 'اختار مسارك الدراسي'}</h1>
          <p className="mt-4 max-w-3xl text-sm leading-8 text-[#C3DCDD]">{selectedModule ? 'أنت داخل الوحدة التعليمية. هنا ستجد الفكرة الأساسية والتطبيق العملي ومراجعة سريعة.' : selectedFaculty ? selectedFaculty.taglineAr : 'ابدأ باختيار القطاع، ثم الكلية، ثم المقرر. كل مستوى يعرض محتواه فقط حتى تركز في خطوتك الحالية.'}</p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs font-bold text-[#D8F2F3]">
            <span className="rounded-full bg-[#0B2026] px-4 py-2">{MEDICAL_FACULTIES.length} كليات طبية</span>
            <span className="rounded-full bg-[#0B2026] px-4 py-2">{UNIVERSITY_STATS.facultiesCount} مسارات جامعية</span>
            <span className="rounded-full bg-[#0B2026] px-4 py-2">{AGRITECH_PILLARS.length} مسارات أجريتك</span>
          </div>
        </header>

        {selectedModule && selectedKind ? (
          <div className="mt-7"><ModuleWorkspace module={selectedModule} kind={selectedKind} onBack={backToModules} /></div>
        ) : selectedFaculty && selectedKind ? (
          <section className="mt-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <button type="button" onClick={backToFaculties} className="mb-3 inline-flex items-center gap-2 text-sm font-bold text-[#8BE4E2] hover:text-white"><ArrowRight className="h-4 w-4" /> كل الكليات والمسارات</button>
                <h2 className="text-2xl font-black text-white">{selectedFaculty.titleAr}</h2>
                <p className="mt-1 text-sm leading-7 text-[#A8C8CC]">{selectedFacultyDescription}</p>
              </div>
              <span className="rounded-full border border-[#39737A] bg-[#102A31] px-4 py-2 text-xs font-bold text-[#8BE4E2]">{selectedFaculty.modules.length} مقررات / وحدات</span>
            </div>
            {selectedFaculty.modules.length ? <div className="grid gap-3 md:grid-cols-2">{selectedFaculty.modules.map((module: any) => <ModuleCard key={module.id} module={module} kind={selectedKind} onSelect={() => chooseModule(module.id)} />)}</div> : <div className="rounded-2xl border border-dashed border-[#47747A] p-6 text-sm leading-8 text-[#C3DCDD]">لم تتم إضافة مقررات لهذا المسار بعد.</div>}
          </section>
        ) : (
          <>
            <MihwarLearningJourney />
            <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2">{tabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" onClick={() => setActiveTab(id)} className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold transition ${activeTab === id ? 'bg-[#2CB1B8] text-[#062027]' : 'border border-[#27545B] bg-[#102A31] text-[#B9DDE0] hover:bg-[#173A42]'}`}><Icon className="h-4 w-4" />{label}</button>)}</div>
              <label className="flex items-center gap-2 rounded-xl border border-[#27545B] bg-[#102A31] px-3 py-2 text-sm text-[#A8C8CC]"><Search className="h-4 w-4" /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="ابحث عن كلية أو مسار..." className="w-full bg-transparent text-white outline-none placeholder:text-[#76989D]" /></label>
            </div>

            {activeTab === 'agritech' && <Link href="/academy/agri-diploma" className="mt-7 flex items-center justify-between gap-3 rounded-2xl border border-[#39737A] bg-[#14343C] p-4 text-sm font-extrabold text-[#8BE4E2] hover:bg-[#1A434C]"><span>دبلومة الهندسة الزراعية التطبيقية: 6 كورسات وملفات للمشتركين</span><ChevronLeft className="h-5 w-5" /></Link>}
            {activeTab === 'university' && <Link href="/curricula/university-library" className="mt-7 flex items-center justify-between gap-3 rounded-2xl border border-[#39737A] bg-[#14343C] p-4 text-sm font-extrabold text-[#8BE4E2] hover:bg-[#1A434C]"><span>مكتبة الكليات الثماني: كتب PDF وسلايدات وامتحانات محلولة لكل كلية</span><ChevronLeft className="h-5 w-5" /></Link>}
            {activeTab === 'university' && <details className="mt-7 rounded-2xl border border-[#27545B] bg-[#0D232A] p-4"><summary className="cursor-pointer text-sm font-extrabold text-[#8BE4E2]">دليل الجامعات الخاصة والأهلية (معلومات إضافية)</summary><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{TOP_PRIVATE_UNIVERSITIES.map(uni => <article key={uni.code} className="rounded-2xl border border-[#27545B] bg-[#102A31] p-4"><span className="text-xs font-black text-[#65D1D2]">{uni.code}</span><h3 className="mt-1 font-extrabold text-[#E7FAFA]">{uni.nameAr}</h3><p className="mt-2 text-xs leading-6 text-[#A8C8CC]">{uni.flagshipFacultiesAr}</p></article>)}</div></details>}

            {(activeTab === 'all' || activeTab === 'medical') && <section className="mt-9"><SectionHeading title="الكليات الطبية" description={MEDICAL_GLOBAL_STATS.map(stat => `${stat.label}: ${stat.value}`).join(' · ')} /><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{visibleFaculties.filter(entry => entry.kind === 'medical').map(({ item }) => <FacultyCard key={item.id} faculty={item} onSelect={() => chooseFaculty(item.id)} />)}</div></section>}
            {(activeTab === 'all' || activeTab === 'university') && <section className="mt-9"><SectionHeading title="الكليات الجامعية" description={`${UNIVERSITY_STATS.facultiesCount} مسارات أكاديمية، اختار الكلية لعرض مقرراتها فقط.`} /><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{visibleFaculties.filter(entry => entry.kind === 'university').map(({ item }) => <FacultyCard key={item.id} faculty={item} onSelect={() => chooseFaculty(item.id)} />)}</div></section>}
            {(activeTab === 'all' || activeTab === 'agritech') && <section className="mt-9"><SectionHeading title="الأجريتك واللاندسكيب" description={`${AGRITECH_STATS.totalModules} وحدة تطبيقية في الزراعة الذكية والري واللاندسكيب.`} /><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{visibleFaculties.filter(entry => entry.kind === 'agritech').map(({ item }) => <FacultyCard key={item.id} faculty={item} onSelect={() => chooseFaculty(item.id)} />)}</div></section>}
            {visibleFaculties.length === 0 && <p className="mt-8 rounded-2xl border border-[#27545B] bg-[#102A31] p-5 text-sm text-[#C3DCDD]">لا توجد نتائج مطابقة لبحثك.</p>}

            {activeTab === 'agritech' && <section className="mt-9 rounded-3xl border border-[#27545B] bg-[#0D232A] p-5"><SectionHeading title="دليل نباتات اللاندسكيب" description="مرجع سريع لبعض الأنواع المستخدمة في أعمال اللاندسكيب." /><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{LANDSCAPE_PLANT_PALETTE.map(plant => <article key={plant.id} className="rounded-2xl bg-[#102A31] p-4"><h3 className="font-extrabold">{plant.nameAr}</h3><p className="mt-1 text-xs italic text-[#65D1D2]">{plant.botanicalName}</p><p className="mt-2 text-xs leading-6 text-[#A8C8CC]">ملوحة: {plant.salinityMaxDsM} · مسافة: {plant.spacingM}</p></article>)}</div></section>}
          </>
        )}
      </div>
    </main>
  );
}
