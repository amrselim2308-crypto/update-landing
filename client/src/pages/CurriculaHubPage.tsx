import React, { useMemo } from "react";
import { Link, useLocation, useSearch } from "wouter";
import { ArrowRight, BookOpen, Calculator, ChevronLeft, Clock3, Cpu, FlaskConical, Globe2, GraduationCap, Languages, School, Shapes, Tag, Users } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "@/pages/Home";
import { t } from "@/lib/i18n";

type CountryKey = "egypt" | "saudi" | "uae";
type StageKey = "primary" | "prep" | "secondary";

const COUNTRIES: { key: CountryKey; ar: string; en: string; flag: string }[] = [
  { key: "egypt", ar: "مصر", en: "Egypt", flag: "🇪🇬" },
  { key: "saudi", ar: "السعودية", en: "Saudi Arabia", flag: "🇸🇦" },
  { key: "uae", ar: "الإمارات", en: "UAE", flag: "🇦🇪" },
];

const STAGES: { key: StageKey; ar: string; en: string; descAr: string; descEn: string; icon: React.ComponentType<{ size?: number }>; tone: string }[] = [
  { key: "primary", ar: "المرحلة الابتدائية", en: "Primary", descAr: "من الصف الأول إلى السادس", descEn: "Grades 1 to 6", icon: Shapes, tone: "from-[#2F8F5B] to-[#14532D]" },
  { key: "prep", ar: "المرحلة الإعدادية", en: "Preparatory", descAr: "الأول والثاني والثالث الإعدادي", descEn: "Grades 7 to 9", icon: BookOpen, tone: "from-[#21877A] to-[#103F3B]" },
  { key: "secondary", ar: "المرحلة الثانوية", en: "Secondary", descAr: "الأول والثاني والثالث الثانوي", descEn: "Grades 10 to 12", icon: GraduationCap, tone: "from-[#805B91] to-[#4B2D5C]" },
];

function stagesFor(country: CountryKey) {
  if (country === "uae") return STAGES.map(stage => ({
    ...stage,
    ar: stage.key === "primary" ? "الحلقة الأولى" : stage.key === "prep" ? "الحلقة الثانية" : "الحلقة الثالثة",
    en: `Cycle ${stage.key === "primary" ? "1" : stage.key === "prep" ? "2" : "3"}`,
    descAr: stage.key === "primary" ? "الصفوف 1–4" : stage.key === "prep" ? "الصفوف 5–8" : "الصفوف 9–12",
    descEn: stage.key === "primary" ? "Grades 1 to 4" : stage.key === "prep" ? "Grades 5 to 8" : "Grades 9 to 12",
  }));
  if (country === "saudi") return STAGES.map(stage => stage.key === "prep"
    ? { ...stage, ar: "المرحلة المتوسطة", en: "Intermediate", descAr: "الصفوف 7–9", descEn: "Grades 7 to 9" }
    : stage);
  return STAGES;
}

const gradeFiveSubjects = [
  { label: "اللغة العربية", href: "/curricula/grade-5/arabic", icon: BookOpen },
  { label: "اللغة الإنجليزية", href: "/curricula/grade-5/english", icon: Languages },
  { label: "الرياضيات", href: "/curricula/grade-5/math", icon: Calculator },
  { label: "العلوم", href: "/curricula/grade-5/science", icon: FlaskConical },
  { label: "الدراسات الاجتماعية", href: "/curricula/grade-5/social-studies", icon: Globe2 },
  { label: "تكنولوجيا المعلومات ICT", href: "/curricula/grade-5/ict", icon: Cpu },
];

type GradeCard = { title: string; note: string; href?: string; subjects?: typeof gradeFiveSubjects };

const ORD = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس"];

// Other parts of the platform that exist as routes but were not reachable from the school hub.
const OTHER_SECTIONS: { href: string; ar: string; en: string; descAr: string; descEn: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { href: "/university", ar: "المسار الجامعي", en: "University path", descAr: "مسارات الكليات والمقررات الجامعية", descEn: "Faculty and university course paths", icon: GraduationCap },
  { href: "/curricula/mihwar", ar: "بوابة مِحور المتكاملة", en: "MIHWAR integrated hub", descAr: "المسارات الجامعية والتطبيقية: الطبية والزراعة والمناظر الطبيعية", descEn: "University and applied tracks: medical, agriculture, landscape", icon: Cpu },
  { href: "/catalog/imported", ar: "كتالوج الموارد المضافة", en: "Imported resources catalog", descAr: "الموارد والملفات المضافة وحالة كل منها", descEn: "Added resources and the status of each", icon: Tag },
  { href: "/literary-library", ar: "المكتبة الأدبية والفكرية", en: "Literary library", descAr: "كتب الأدب والفكر والتراث", descEn: "Literature, thought and heritage books", icon: BookOpen },
  { href: "/academy", ar: "الأكاديمية والمسارات المهنية", en: "Academy and career paths", descAr: "مسارات تدريب مهنية وتطبيقية", descEn: "Professional and applied training tracks", icon: School },
  { href: "/careers", ar: "الوظائف", en: "Careers", descAr: "فرص عمل في الهندسة والتعليم والزراعة واللاند سكيب", descEn: "Jobs in engineering, education, agriculture and landscape", icon: Users },
];

function gradesFor(country: CountryKey, stage: StageKey): GradeCard[] {
  const soon = (title: string, note = ""): GradeCard => ({ title, note });
  const countryResourcePath = country === "uae" ? "/curricula/uae/resources" : "/curricula/saudi/resources";
  if (stage === "primary") {
    if (country === "uae") return [{ title: "الحلقة الأولى · الصفوف 1–4", note: "دليل المرحلة ومسرح الفهم والمواد المساندة", href: `${countryResourcePath}#cycle-1` }];
    if (country === "saudi") return [{ title: "المرحلة الابتدائية · الصفوف 1–6", note: "دليل المرحلة ومسرح الفهم والمواد المساندة", href: `${countryResourcePath}#stage-primary` }];
    const cards = ORD.map(o => soon(`الصف ${o} الابتدائي`));
    cards[0] = { title: "الصف الأول الابتدائي", note: "دروس ومراجعات · معاينات مجانية", href: "/curricula/primary/1" };
    cards[1] = { title: "الصف الثاني الابتدائي", note: "دروس ومراجعات · معاينات مجانية", href: "/curricula/primary/2" };
    cards[2] = { title: "الصف الثالث الابتدائي", note: "منصة تفاعلية كاملة · دروس وامتحانات ومعاينات مجانية", href: "/curricula/grade-3" };
    cards[3] = { title: "الصف الرابع الابتدائي", note: "منصة تفاعلية كاملة · دروس وامتحانات ومعاينات مجانية", href: "/curricula/grade-4" };
    cards[4] = { title: "الصف الخامس الابتدائي", note: "6 مواد تفاعلية كاملة + مواد إضافية ومعاينات مجانية", href: "/curricula/primary/5", subjects: gradeFiveSubjects };
    cards[5] = { title: "الصف السادس الابتدائي", note: "دروس ومراجعات · معاينات مجانية", href: "/curricula/primary/6" };
    return cards;
  }
  if (stage === "prep") {
    if (country === "uae") return [{ title: "الحلقة الثانية · الصفوف 5–8", note: "دليل المرحلة وجسر الذكاء الاصطناعي ومواد الفهم", href: `${countryResourcePath}#cycle-2` }];
    if (country === "saudi") return [{ title: "المرحلة المتوسطة · الصفوف 7–9", note: "دليل المرحلة ومسرح الفهم والمواد المساندة", href: `${countryResourcePath}#stage-middle` }];
    const names = ["الأول", "الثاني", "الثالث"].map(o => `الصف ${o} الإعدادي`);
    return names.map((title, i) => ({ title, note: i === 2 ? "مسار الشهادة الإعدادية" : "فهرس الدروس والتدريبات", href: `/curricula/preparatory?grade=prep${i + 1}` }));
  }
  if (country === "uae") return [
    { title: "الحلقة الثالثة · الصفوف 9–12", note: "دليل المرحلة المتقدمة وموارد وزارة التربية (أُلغي EmSAT كاختبار قبول موحد للصف 12)", href: `${countryResourcePath}#cycle-3` },
    { title: "الصف الثاني عشر · مسار الثانوية", note: "المسار الدراسي التفاعلي", href: "/thanawiya?country=uae" },
  ];
  if (country === "saudi") return [
    { title: "المرحلة الثانوية · الصفوف 10–12", note: "الدليل ومسرح الفهم وموارد المسارات والتحصيلي", href: `${countryResourcePath}#stage-secondary` },
    { title: "الصف الثالث الثانوي · مسار التحصيلي", note: "المسار الدراسي التفاعلي", href: "/thanawiya?country=ksa" },
  ];
  const names = ["الأول", "الثاني", "الثالث"].map(o => `الصف ${o} الثانوي`);
  const last: GradeCard = { title: names[2], note: "فيزياء وكيمياء ورياضيات وأحياء", href: "/thanawiya?country=egypt" };
  return [
    soon(names[0], "العلوم المتكاملة حسب هيكلة الوزارة الجديدة · قيد التجهيز"),
    soon(names[1], "الفيزياء والكيمياء وفق مسار الطالب · قيد التجهيز"),
    last,
  ];
}

export default function CurriculaHubPage({ lang, setLang, user, onLogin }: SharedPageProps) {
  const ar = lang === "ar";
  const search = useSearch();
  const [, navigate] = useLocation();
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const country: CountryKey = (["egypt", "saudi", "uae"] as const).find(c => c === params.get("country")) ?? "egypt";
  const stage = (["primary", "prep", "secondary"] as const).find(s => s === params.get("stage")) ?? null;
  const go = (c: CountryKey, s: StageKey | null) => navigate(`/curricula?country=${c}${s ? `&stage=${s}` : ""}`);
  const countryInfo = COUNTRIES.find(c => c.key === country)!;
  const countryStages = stagesFor(country);
  const stageInfo = countryStages.find(s => s.key === stage);
  const grades = stage ? gradesFor(country, stage) : [];
  const teachersHref = "/teachers";

  return (
    <SiteShell lang={lang} setLang={setLang} user={user} onLogin={onLogin}>
      <main dir={ar ? "rtl" : "ltr"} className="min-h-screen bg-[#F5F8F5] px-4 py-8 text-[#173D35] sm:px-6">
        <div className="mx-auto max-w-5xl">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-[#247D78]"><ArrowRight size={17} /> {t(lang, "Back to home", "العودة للرئيسية")}</Link>
          <header className="my-6 rounded-3xl bg-gradient-to-l from-[#103F3B] via-[#17645A] to-[#21877A] p-6 text-white sm:p-9">
            <div className="flex items-center gap-2 text-sm font-bold text-[#D4EDE2]"><School size={19} /> MIHWAR · {t(lang, "School education", "التعليم المدرسي")}</div>
            <h1 className="mt-2 text-3xl font-black sm:text-4xl">{t(lang, "Choose your country, stage, then grade", "اختر البلد ثم المرحلة ثم الصف")}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-white/85">{t(lang, "Each step opens the matching study path and keeps its materials together.", "كل اختيار يوصلك للمسار الدراسي المطابق، ومحتوى الصف يظل داخل صفحته فقط.")}</p>
          </header>

          <Link href="/library/prophets-stories" className="group relative mb-6 flex flex-col gap-4 overflow-hidden rounded-3xl border border-[#D5E7D9] bg-[#173F37] p-5 text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <img
              src="/prophets-stories/images/musa/musa-complete-story-master-scene.jpg"
              alt="واحة قصص الأنبياء"
              className="absolute inset-0 h-full w-full object-cover opacity-40 transition duration-500 group-hover:scale-105 group-hover:opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#10332C]/92 via-[#173F37]/80 to-[#236D5B]/60" />
            <div className="relative flex items-center gap-4">
              <img
                src="/prophets-stories/images/ibrahim/04-prophet-ibrahim-sanctuary.jpg"
                alt="قصص الأنبياء"
                className="h-16 w-16 shrink-0 rounded-2xl border border-white/30 object-cover shadow-md"
              />
              <div>
                <span className="text-xs font-bold tracking-wide text-[#D8F1DF]">MIHWAR · حكايات تُشاهَد وتُعاش</span>
                <h2 className="mt-1 text-2xl font-black sm:text-3xl">واحة قصص الأنبياء والحواديت (12 قصة)</h2>
                <p className="mt-2 text-sm leading-7 text-white/90">12 قصة مصوّرة بصوت الراوي ونص عربي نظيف — من غير تنزيل ملفات أو أي نصوص تقنية.</p>
              </div>
            </div>
            <span className="relative inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-black text-[#175548] shadow-sm group-hover:bg-[#E8F5EC]">ادخل الواحة <ChevronLeft size={18}/></span>
          </Link>

          <div className="mb-5 flex flex-wrap justify-end gap-2">
            <Link href="/free" className="inline-flex items-center gap-2 rounded-full border border-[#80BDB0] bg-[#E8F5EE] px-4 py-2.5 text-sm font-extrabold text-[#17645A] shadow-sm hover:bg-[#D5ECE1]">{t(lang, "Open free library", "المكتبة المفتوحة مجانًا")}</Link>
            <Link href="/offers" className="inline-flex items-center gap-2 rounded-full border border-[#D8E6DE] bg-white px-4 py-2.5 text-sm font-extrabold text-[#17645A] shadow-sm hover:border-[#80BDB0]"><Tag size={16} />{t(lang, "Courses & offers", "عروض الكورسات")}</Link>
          </div>

          <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label={t(lang, "Country", "البلد")}>
            {COUNTRIES.map(c => (
              <button key={c.key} role="tab" aria-selected={c.key === country} onClick={() => go(c.key, stage)}
                className={`rounded-2xl border px-5 py-3 text-sm font-black transition ${c.key === country ? "border-[#17645A] bg-[#17645A] text-white" : "border-[#D8E6DE] bg-white hover:border-[#80BDB0]"}`}>
                <span className="me-2">{c.flag}</span>{ar ? c.ar : c.en}
              </button>
            ))}
          </div>

          {!stage && (
            <div className="grid gap-5 md:grid-cols-3">
              {countryStages.map(s => { const Icon = s.icon; return (
                <button key={s.key} onClick={() => go(country, s.key)} className={`flex min-h-56 flex-col items-center justify-center gap-4 rounded-3xl bg-gradient-to-br ${s.tone} p-8 text-center text-white shadow-lg transition hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-[#80BDB0]`}>
                  <span className="grid h-20 w-20 place-items-center rounded-full border border-white/25 bg-white/15 shadow-inner"><Icon size={42} /></span>
                  <span className="text-2xl font-black">{ar ? s.ar : s.en}</span>
                  <span className="text-sm text-white/85">{ar ? s.descAr : s.descEn}</span>
                </button>
              ); })}
            </div>
          )}

          {stage && stageInfo && (
            <section>
              <button onClick={() => go(country, null)} className="mb-4 inline-flex items-center gap-2 text-sm font-bold text-[#247D78]"><ArrowRight size={16} /> {t(lang, "All stages", "كل المراحل")}</button>
              <h2 className="mb-1 text-2xl font-black sm:text-3xl">{ar ? stageInfo.ar : stageInfo.en} · {ar ? countryInfo.ar : countryInfo.en}</h2>
              {grades.length === 0 ? (
                <div className="mt-5 rounded-3xl border border-[#E8D9B8] bg-[#FFF8E8] p-6 text-sm leading-8 text-[#80612E]">
                  <Clock3 className="mb-2" size={20} />
                  {t(lang, "MIHWAR has no ready study materials for this stage in this country yet.", "لا توجد حاليًا مواد دراسية جاهزة من مِحور لهذه المرحلة في هذا البلد.")}
                  <Link href={teachersHref} className="mt-4 flex w-fit items-center gap-2 rounded-xl bg-[#176B59] px-4 py-3 text-sm font-extrabold !text-white"><Users size={16} /> {t(lang, "Browse available teachers", "تصفّح المعلمين المتاحين")}</Link>
                </div>
              ) : (
                <div className="mt-5 grid gap-4 md:grid-cols-3">
                  {grades.map((g, index) => (
                    <article key={g.title} className={`flex flex-col rounded-2xl border border-[#D8E6DE] bg-white p-5 shadow-sm ${g.href || g.subjects ? "" : "opacity-70"}`}>
                      <div className="flex items-center gap-3">
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#CFE4D8] bg-[#EDF7F1] text-lg font-black text-[#176B59]" aria-hidden="true">{(index + 1).toLocaleString(ar ? "ar-EG" : "en-US")}</span>
                        <h3 className="text-xl font-black">{g.title}</h3>
                      </div>
                      <p className="mt-2 text-sm leading-7 text-[#60736A]">{g.note}</p>
                      {g.href && <Link href={g.href} className="mt-auto inline-flex items-center justify-between rounded-xl bg-[#176B59] px-4 py-3 text-sm font-extrabold !text-white hover:bg-[#125548]">{t(lang, "Open", "افتح")} <ChevronLeft size={17} /></Link>}
                      {g.subjects && <div className="mt-4 grid grid-cols-1 gap-2">{g.subjects.map(({ label, href, icon: Icon }) => <Link key={href} href={href} className="flex min-h-11 items-center gap-2 rounded-xl border border-[#E1EAE4] bg-[#F8FBF8] px-3 py-2 text-xs font-bold text-[#315D52] hover:border-[#80BDB0]"><Icon size={15} /><span>{label}</span></Link>)}</div>}
                      {!g.href && !g.subjects && <div className="mt-auto inline-flex items-center gap-2 rounded-xl bg-[#F3F6F4] px-4 py-3 text-xs font-bold text-[#7A8A83]"><Clock3 size={15} />{t(lang, "Coming soon", "قريبًا")}</div>}
                    </article>
                  ))}
                </div>
              )}
              {country === "egypt" && stage === "secondary" && (
                <p className="mt-5 rounded-2xl border border-[#E8D9B8] bg-[#FFF8E8] p-4 text-xs leading-7 text-[#80612E]">
                  {t(lang, "Note: according to the Ministry's announced restructuring, Geology and Environmental Sciences were removed from the Grade 12 curriculum.", "ملاحظة: بحسب هيكلة الثانوية العامة التي أعلنتها الوزارة، حُذفت الجيولوجيا والعلوم البيئية من مقررات الصف الثالث الثانوي.")}
                </p>
              )}
              {country !== "egypt" && <Link href={teachersHref} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#247D78]"><Users size={16} /> {t(lang, "Teachers for this curriculum", "معلمو هذا المنهج")}</Link>}
            </section>
          )}

          {!stage && (
            <section className="mt-10" aria-labelledby="more-mihwar">
              <h2 id="more-mihwar" className="text-xl font-black sm:text-2xl">{t(lang, "More from MIHWAR", "المزيد من مِحور")}</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {OTHER_SECTIONS.map(section => { const Icon = section.icon; return (
                  <Link key={section.href} href={section.href} className="flex flex-col gap-2 rounded-2xl border border-[#D8E6DE] bg-white p-5 shadow-sm transition hover:border-[#80BDB0] hover:shadow-md">
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-[#CFE4D8] bg-[#EDF7F1] text-[#176B59]"><Icon size={20} /></span>
                    <h3 className="text-lg font-black">{ar ? section.ar : section.en}</h3>
                    <p className="text-sm leading-7 text-[#60736A]">{ar ? section.descAr : section.descEn}</p>
                  </Link>
                ); })}
              </div>
            </section>
          )}

          <footer className="mt-10 rounded-2xl border border-[#D8E6DE] bg-[#EDF5F0] p-4 text-xs leading-7 text-[#526F66]">
            {t(lang, "Materials are supportive study resources, not official textbooks. Stages without ready materials are marked clearly.", "مواد مِحور مساندة للتعلّم وليست كتبًا مدرسية رسمية. المراحل التي لم تُجهَّز موادها معلّمة بوضوح.")}
          </footer>
        </div>
      </main>
    </SiteShell>
  );
}
