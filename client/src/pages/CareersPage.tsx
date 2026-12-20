import { useEffect, useMemo, useState } from "react";
import { Briefcase, ExternalLink, Search } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "@/pages/Home";

type Category = "agri" | "engineering" | "education" | "graduates" | "other";
interface Job {
  id: number; title: string; company: string | null; city: string | null; country: string | null;
  category: Category; level: string | null; posted: string | null; source: string | null; link: string;
  status: "open" | "unverified" | "closed";
}

const CATEGORIES: Record<Category, string> = {
  agri: "زراعة وري ولاندسكيب",
  engineering: "هندسة",
  education: "تعليم وتدريس",
  graduates: "خريجون جدد وتدريب",
  other: "مجالات أخرى",
};
const FRESH_DAYS = 30;
/** Job data files. The first is the main list; later ones are extra batches added over time. */
const JOB_FILES = ["/careers/jobs.json", "/careers/jobs-extra.json", "/careers/jobs-batch3.json"];

/** Compact rows: "title|company|city|CC|talentId|c" where c is a (agri) / e (engineering) / t (education). */
const COUNTRY_BY_CC: Record<string, string> = { AE: "UAE", SA: "Saudi Arabia", EG: "Egypt", QA: "Qatar", KW: "Kuwait" };
const CATEGORY_BY_CODE: Record<string, Category> = { a: "agri", e: "engineering", t: "education" };
function parseRow(row: unknown, index: number): Job | null {
  if (typeof row !== "string") return null;
  const p = row.split("|").map(s => s.trim());
  if (p.length < 6) return null;
  const [title, company, city, cc, talentId, code] = p;
  const country = COUNTRY_BY_CC[cc];
  const category = CATEGORY_BY_CODE[code];
  if (!title || !country || !category || !/^\d+$/.test(talentId)) return null;
  return {
    id: 100000 + index, title, company: company || null, city: city || null, country, category,
    level: null, posted: null, source: "Talent.com",
    link: `https://${cc.toLowerCase()}.talent.com/view?id=${talentId}`, status: "unverified",
  };
}

/** The data file may come in the older or the newer shape; normalise both. */
function normalizeJob(value: unknown): Job | null {
  if (!value || typeof value !== "object") return null;
  const j = value as Record<string, unknown>;
  if (typeof j.id !== "number" || typeof j.title !== "string" || typeof j.link !== "string" || !/^https:\/\//.test(j.link)) return null;
  const field = typeof j.field === "string" ? j.field : "";
  const category: Category = typeof j.category === "string" && j.category in CATEGORIES
    ? (j.category as Category)
    : /agri|irrig|landscape|horticult|farm/i.test(field) ? "agri"
    : /engineer/i.test(field + " " + j.title) ? "engineering"
    : /teach|educat|school|tutor/i.test(field + " " + j.title) ? "education"
    : /graduate|intern|trainee/i.test(field + " " + j.title) ? "graduates" : "other";
  const rawStatus = typeof j.status === "string" ? j.status : "";
  const status: Job["status"] = /closed/i.test(rawStatus) ? "closed" : /^open$/i.test(rawStatus) ? "open" : "unverified";
  const str = (v: unknown) => (typeof v === "string" && v ? v : null);
  return { id: j.id, title: j.title, company: str(j.company), city: str(j.city), country: str(j.country), category, level: str(j.level), posted: str(j.posted), source: str(j.source), link: j.link, status };
}

function ageDays(posted: string | null) {
  if (!posted) return null;
  const t = Date.parse(posted);
  return Number.isNaN(t) ? null : Math.floor((Date.now() - t) / 86_400_000);
}

export default function CareersPage(props: SharedPageProps) {
  const [jobs, setJobs] = useState<Job[] | null>(null);
  const [updated, setUpdated] = useState("");
  const [failed, setFailed] = useState(false);
  const [category, setCategory] = useState<"all" | Category>("all");
  const [country, setCountry] = useState("all");
  const [query, setQuery] = useState("");
  const [showOld, setShowOld] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = (url: string) =>
      fetch(url, { cache: "no-cache" }).then(r => (r.ok ? r.json() : Promise.reject(new Error("bad status"))));
    // The main file must load; extra batch files are optional and never break the page.
    Promise.all(JOB_FILES.map((url, i) => (i === 0 ? load(url) : load(url).catch(() => null))))
      .then(files => {
        if (cancelled) return;
        const seen = new Set<string>();
        const merged: Job[] = [];
        let latest = "";
        for (const data of files) {
          if (!data) continue;
          const list: unknown[] = Array.isArray(data?.jobs) ? data.jobs : [];
          for (const raw of list) {
            const job = normalizeJob(raw);
            if (!job || seen.has(job.link)) continue;
            seen.add(job.link);
            merged.push(job);
          }
          const rows: unknown[] = Array.isArray(data?.rows) ? data.rows : [];
          rows.forEach((raw, idx) => {
            const job = parseRow(raw, idx);
            if (!job || seen.has(job.link)) return;
            seen.add(job.link);
            merged.push(job);
          });
          if (typeof data?.updated === "string" && data.updated > latest) latest = data.updated;
        }
        setJobs(merged);
        setUpdated(latest);
      })
      .catch(() => { if (!cancelled) setFailed(true); });
    return () => { cancelled = true; };
  }, []);

  const open = useMemo(() => (jobs ?? []).filter(j => j.status !== "closed"), [jobs]);
  const countries = useMemo(() => Array.from(new Set(open.map(j => j.country).filter(Boolean) as string[])), [open]);
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return open
      .filter(j => category === "all" || j.category === category)
      .filter(j => country === "all" || j.country === country)
      .filter(j => showOld || (ageDays(j.posted) ?? 0) <= FRESH_DAYS)
      .filter(j => !q || `${j.title} ${j.company ?? ""} ${j.city ?? ""}`.toLowerCase().includes(q))
      .sort((a, b) => (b.posted ?? "").localeCompare(a.posted ?? ""));
  }, [open, category, country, query, showOld]);

  return <SiteShell {...props}>
    <main dir="rtl" className="min-h-[75vh] bg-[#041210] px-4 py-8 text-[#F0FDF4] sm:py-12">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="relative overflow-hidden rounded-3xl border border-[#2DD4BF]/25 bg-gradient-to-br from-[#071B2D] via-[#092935] to-[#0B4644] p-6 sm:p-10 text-center shadow-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2DD4BF]/35 bg-[#061A26]/75 px-4 py-1.5 text-xs font-black tracking-[.16em] text-[#5EEAD4]">
            <Briefcase size={15}/> MIHWAR · CAREERS
          </div>
          <h1 className="mt-4 text-3xl font-black text-white sm:text-4xl">بوابة الوظائف والفرص المهنية</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#CBE3DE]">
            نجمع لك أحدث فرص التوظيف في الهندسة والزراعة والتعليم والتخصصات المهنية من مصادرها الرسمية مباشرة — تُحدّث القائمة تلقائياً كل يومين.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 text-xs font-bold">
            <span className="rounded-full border border-[#2DD4BF]/30 bg-[#08262B]/80 px-3.5 py-1.5 text-[#A7F3D0]">
              تحديث دوري كل يومين
            </span>
            {jobs && (
              <span className="rounded-full border border-[#E6C36A]/35 bg-[#2A2210]/70 px-3.5 py-1.5 text-[#FEF08A]">
                {open.length} فرصة متاحة حالياً
              </span>
            )}
            {updated && (
              <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[#D1DCDA]">
                آخر تحديث: {updated}
              </span>
            )}
          </div>
        </header>

        <div className="rounded-2xl border border-[#E6C36A]/30 bg-[#1B170A]/80 px-4 py-3 text-xs leading-6 text-[#FDE68A]">
          تنبيه مهم: التقديم يتم مباشرة على موقع صاحب الإعلان الأصلي. تأكد من الجهة المعلنة ولا تدفع أي رسوم مقابل التوظيف.
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`rounded-xl px-4 py-2 text-xs font-extrabold transition cursor-pointer ${
              category === "all"
                ? "bg-gradient-to-l from-[#0D9488] to-[#14B8A6] text-white shadow-md"
                : "border border-[#2DD4BF]/25 bg-[#082224] text-[#CBE3DE] hover:border-[#2DD4BF]"
            }`}
          >
            كل المجالات ({open.length})
          </button>
          {(Object.keys(CATEGORIES) as Category[]).map(k => {
            const count = open.filter(j => j.category === k).length;
            return (
              <button
                key={k}
                type="button"
                onClick={() => setCategory(k)}
                className={`rounded-xl px-4 py-2 text-xs font-extrabold transition cursor-pointer ${
                  category === k
                    ? "bg-gradient-to-l from-[#0D9488] to-[#14B8A6] text-white shadow-md"
                    : "border border-[#2DD4BF]/25 bg-[#082224] text-[#CBE3DE] hover:border-[#2DD4BF]"
                }`}
              >
                {CATEGORIES[k]} ({count})
              </button>
            );
          })}
        </div>

        {/* Search & Country Filter Bar */}
        <div className="grid gap-3 rounded-2xl border border-[#2DD4BF]/20 bg-[#071E20]/90 p-4 sm:grid-cols-3">
          <label className="relative sm:col-span-2">
            <Search size={16} className="pointer-events-none absolute right-3.5 top-3.5 text-[#5EEAD4]"/>
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              type="search"
              placeholder="ابحث بالمسمى الوظيفي أو الشركة أو المدينة..."
              className="w-full rounded-xl border border-[#2DD4BF]/25 bg-[#041416] py-2.5 pe-3 ps-3 pr-10 text-sm text-white placeholder-[#7FA19D]"
            />
          </label>
          <select
            aria-label="الدولة"
            value={country}
            onChange={e => setCountry(e.target.value)}
            className="rounded-xl border border-[#2DD4BF]/25 bg-[#041416] px-3 py-2.5 text-sm font-bold text-white"
          >
            <option value="all">كل الدول</option>
            {countries.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <label className="flex items-center gap-2 text-xs font-bold text-[#A7C4C0] sm:col-span-3">
            <input type="checkbox" checked={showOld} onChange={e => setShowOld(e.target.checked)} className="accent-[#14B8A6]"/>
            إظهار الإعلانات الأقدم من {FRESH_DAYS} يومًا
          </label>
        </div>

        {failed && <p className="rounded-2xl border border-rose-500/30 bg-rose-950/50 p-4 text-center text-sm text-rose-200">تعذر تحميل الوظائف الآن. جرّب مرة أخرى بعد قليل.</p>}
        {!failed && jobs === null && <p className="py-12 text-center text-sm text-[#89ACA7]">جارٍ تحميل الوظائف المتاحة…</p>}
        {jobs && <p className="text-sm font-bold text-[#89ACA7]">النتائج المعروضة: {visible.length} وظيفة</p>}

        <div className="grid gap-4 md:grid-cols-2">
          {visible.map(j => {
            const age = ageDays(j.posted);
            const old = age !== null && age > FRESH_DAYS;
            return (
              <article
                key={j.id}
                className="flex flex-col justify-between rounded-2xl border border-[#2DD4BF]/20 bg-gradient-to-br from-[#082226] to-[#051619] p-5 shadow-lg transition hover:-translate-y-0.5 hover:border-[#2DD4BF]/50"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full border border-[#2DD4BF]/30 bg-[#0D3B3E]/70 px-3 py-1 text-[11px] font-extrabold text-[#5EEAD4]">
                      {CATEGORIES[j.category]}
                    </span>
                    {j.posted && (
                      <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${old ? "bg-amber-950/80 text-amber-200" : "bg-white/5 text-[#A7C4C0]"}`}>
                        {j.posted}{old ? " · قديم" : ""}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 text-lg font-black text-white leading-snug">{j.title}</h2>
                  <p className="mt-1 text-sm font-bold text-[#E6C36A]">{j.company ?? "الجهة غير مذكورة في الإعلان"}</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold text-[#B8D0CC]">
                    {(j.city || j.country) && (
                      <span className="rounded-lg bg-white/5 px-2.5 py-1">{[j.city, j.country].filter(Boolean).join("، ")}</span>
                    )}
                    {j.level && <span className="rounded-lg bg-white/5 px-2.5 py-1">{j.level}</span>}
                    {j.status === "unverified" && <span className="rounded-lg bg-amber-950/70 px-2.5 py-1 text-amber-200">تحقق من المصدر</span>}
                  </div>
                </div>
                <a
                  href={j.link}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-[#0D9488] to-[#14B8A6] px-4 py-2.5 text-sm font-extrabold text-white shadow-sm transition hover:brightness-110"
                >
                  <ExternalLink size={15}/>
                  التقديم من المصدر الأصلي{j.source ? ` (${j.source})` : ""}
                </a>
              </article>
            );
          })}
        </div>

        {jobs && visible.length === 0 && (
          <p className="rounded-2xl border border-dashed border-[#2DD4BF]/25 p-10 text-center text-sm text-[#89ACA7]">
            لا توجد وظائف مطابقة الآن. نضيف إعلانات جديدة باستمرار.
          </p>
        )}
      </div>
    </main>
  </SiteShell>;
}
