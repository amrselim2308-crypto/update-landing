import { useEffect, useMemo, useState } from "react";
import { ArrowRight, BookOpen, Bookmark, Check, ExternalLink, Filter, LibraryBig, Search, Sparkles } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { t } from "@/lib/i18n";
import type { SharedPageProps } from "@/pages/Home";
import { LITERARY_AUTHORS, LITERARY_LIBRARY_STATS, LITERARY_READING_TRACKS, LITERARY_WORK_SOURCES } from "@/data/literaryLibraryCatalog";

type TraditionFilter = "all" | "arabic" | "world";

type LiteraryDisplayWork = { title: string; sourceIndex: number; itemIndex: number; workKey: string };

const SPLIT_LITERARY_WORKS: Record<string, Record<string, string[]>> = {
  ghazali: {
    "إحياء علوم الدين (أرباع العبادات والعادات والمهلكات والمنجيات)": [
      "إحياء علوم الدين — ربع العبادات",
      "إحياء علوم الدين — ربع العادات",
      "إحياء علوم الدين — ربع المهلكات",
      "إحياء علوم الدين — ربع المنجيات",
    ],
    "أيها الولد وبداية الهداية": ["أيها الولد", "بداية الهداية"],
  },
  aqqad: {
    "سلسلة العبقريات": [
      "عبقرية محمد",
      "عبقرية الصديق",
      "عبقرية عمر",
      "عبقرية عثمان (ذو النورين)",
      "عبقرية علي بن أبي طالب",
      "عبقرية خالد بن الوليد",
      "حياة المسيح (عبقرية المسيح)",
    ],
  },
  mahfouz: {
    "الثلاثية": ["بين القصرين", "قصر الشوق", "السكرية"],
    "زقاق المدق وميرامار": ["زقاق المدق", "ميرامار"],
  },
  taha_hussein: {
    "في الأدب الجاهلي وحديث الأربعاء": ["في الأدب الجاهلي", "حديث الأربعاء"],
    "دعاء الكروان وشجرة البؤس": ["دعاء الكروان", "شجرة البؤس"],
  },
  tawfik: {
    "مثل إيكاروس وشآبيب": ["مثل إيكاروس", "شآبيب"],
  },
  hakim: { "عودة الروح وعصفور من الشرق": ["عودة الروح", "عصفور من الشرق"] },
  mustafa_mahmoud: {
    "لغز الموت والعنكبوت": ["لغز الموت", "العنكبوت"],
  },
  gibran: { "الأجنحة المتكسرة والأرواح المتمردة": ["الأجنحة المتكسرة", "الأرواح المتمردة"] },
  dostoevsky: { "الأبله ورسائل من تحت الأرض": ["الأبله", "رسائل من تحت الأرض"] },
  tolstoy: { "موت إيفان إيليتش وما الذي يحيا به الناس": ["موت إيفان إيليتش", "ما الذي يحيا به الناس"] },
  dickens: { "أوليفر تويست وترنيمة عيد الميلاد": ["أوليفر تويست", "ترنيمة عيد الميلاد"] },
  marquez: { "ليس لدى الكولونيل من يكاتبه والحب في زمن الكوليرا": ["ليس لدى الكولونيل من يكاتبه", "الحب في زمن الكوليرا"] },
  austen: { "العقل والعاطفة وإيما": ["العقل والعاطفة", "إيما"] },
};

function getLiteraryDisplayWorks(author: (typeof LITERARY_AUTHORS)[number]): LiteraryDisplayWork[] {
  return author.works.flatMap((work, sourceIndex) => {
    const split = SPLIT_LITERARY_WORKS[author.id]?.[work];
    const titles = split ?? [work];
    return titles.map((title, itemIndex) => ({
      title,
      sourceIndex,
      itemIndex,
      workKey: split ? `${author.id}:${sourceIndex}:${itemIndex}` : `${author.id}:${sourceIndex}`,
    }));
  });
}


const TOTAL_BOOK_CARDS = LITERARY_AUTHORS.reduce((sum, author) => sum + getLiteraryDisplayWorks(author).length, 0);

export default function LiteraryLibraryPage(props: SharedPageProps) {
  const { lang } = props;
  const isArabic = lang === "ar";
  const [query, setQuery] = useState("");
  const [tradition, setTradition] = useState<TraditionFilter>("all");
  const [selectedAuthorId, setSelectedAuthorId] = useState<string | null>(null);
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [bookDetails, setBookDetails] = useState<Record<string, { cover?: string; infoLink?: string; subtitle?: string }>>({});
  const [bookDetailsLoading, setBookDetailsLoading] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem("mihwar-literary-favorites") || "[]"); }
    catch { return []; }
  });
  const [readWorks, setReadWorks] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem("mihwar-literary-read-works") || "[]"); }
    catch { return []; }
  });
  const toggleReadWork = (workKey: string) => {
    setReadWorks(current => {
      const next = current.includes(workKey) ? current.filter(item => item !== workKey) : [...current, workKey];
      try { localStorage.setItem("mihwar-literary-read-works", JSON.stringify(next)); } catch { /* optional preference */ }
      return next;
    });
  };
  const selectedAuthor = LITERARY_AUTHORS.find((author) => author.id === selectedAuthorId);
  const displayWorks = selectedAuthor ? getLiteraryDisplayWorks(selectedAuthor) : [];
  useEffect(() => {
    if (!selectedAuthor) {
      setBookDetails({});
      setBookDetailsLoading(false);
      return;
    }
    let cancelled = false;
    setBookDetailsLoading(true);
    const load = async () => {
      const entries = await Promise.all(getLiteraryDisplayWorks(selectedAuthor).map(async (displayWork) => {
        const { title: work, workKey: key } = displayWork;
        try {
          const tryFetchCover = async (q: string) => {
            const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(q)}&maxResults=3&printType=books`);
            if (!response.ok) return undefined;
            const data = await response.json();
            const withImage = (data.items || []).find((item: { volumeInfo?: { imageLinks?: { thumbnail?: string } } }) => item?.volumeInfo?.imageLinks?.thumbnail);
            const volume = withImage || data.items?.[0];
            const image = volume?.volumeInfo?.imageLinks?.thumbnail?.replace(/^http:/, "https:");
            return { cover: image, infoLink: volume?.volumeInfo?.infoLink, subtitle: volume?.volumeInfo?.subtitle };
          };
          const primary = await tryFetchCover(`${work} ${selectedAuthor.nameAr}`);
          if (primary?.cover) return [key, primary] as const;
          const fallback = await tryFetchCover(`${work} ${selectedAuthor.nameEn}`);
          return [key, fallback || primary || {}] as const;
        } catch { return [key, {}] as const; }
      }));
      if (!cancelled) {
        setBookDetails(Object.fromEntries(entries));
        setBookDetailsLoading(false);
      }
    };
    void load();
    return () => { cancelled = true; };
  }, [selectedAuthorId, selectedAuthor]);
  const activeTrack = LITERARY_READING_TRACKS.find((track) => track.id === activeTrackId);
  const filteredAuthors = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return LITERARY_AUTHORS.filter((author) => {
      const matchesTradition = tradition === "all" || author.tradition === tradition;
      const haystack = [author.nameAr, author.nameEn, author.focusAr, author.focusEn, ...author.works].join(" ").toLocaleLowerCase();
      return matchesTradition && (!showFavorites || favorites.includes(author.id)) && (!needle || haystack.includes(needle));
    });
  }, [query, tradition, showFavorites, favorites]);
  const toggleFavorite = (id: string) => {
    setFavorites((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
      try { localStorage.setItem("mihwar-literary-favorites", JSON.stringify(next)); } catch { /* optional preference */ }
      return next;
    });
  };
  const backToCatalog = () => { setSelectedAuthorId(null); setActiveTrackId(null); };

  return (
    <SiteShell {...props}>
      <main className="mihwar-literary-library min-h-[75vh] bg-gradient-to-br from-[#061827] via-[#0B2D3A] to-[#071522] px-4 py-10 text-[#EAF4F3] sm:px-7">
        <div className="mx-auto max-w-6xl">
          <header className="mb-8 flex flex-wrap items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-2xl border border-[#D4B77D]/35 bg-[#174454] text-[#D6B66F]"><LibraryBig size={27}/></span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold tracking-[.18em] text-[#D6B66F]">MIHWAR · READING COLLECTIONS</p>
              <h1 className="mt-1 text-3xl font-extrabold">{t(lang, "Literary Library", "المكتبة الأدبية")}</h1>
              <p className="mt-1 text-sm text-[#B8CECE]">{t(lang, "A guided collection across Arabic and world literature", "مكتبة موجهة عبر الأدب العربي والعالمي")}</p>
            </div>
            {(selectedAuthor || activeTrack) && <button type="button" onClick={backToCatalog} className="inline-flex items-center gap-2 rounded-xl border border-[#2D6570] bg-[#102B3A] px-4 py-2 text-sm font-bold text-[#D6B66F]"><ArrowRight size={16}/>{t(lang,"Back to library","العودة للمكتبة")}</button>}
          </header>

          <section className="mb-7 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              [LITERARY_LIBRARY_STATS.authorProfiles, t(lang,"Curated profiles","ملفًا معرفيًا")],
              [LITERARY_LIBRARY_STATS.arabicProfiles, t(lang,"Arabic & Islamic","عربي وإسلامي")],
              [LITERARY_LIBRARY_STATS.worldProfiles, t(lang,"World literature","أدب عالمي")],
              [TOTAL_BOOK_CARDS, t(lang,"Book cards and parts","بطاقة كتاب أو جزء") ],
            ].map(([value,label]) => <div key={String(label)} className="rounded-2xl border border-[#2D6570] bg-[#0D2635]/90 p-4"><strong className="block text-2xl font-extrabold text-[#D6B66F]">{value}</strong><span className="mt-1 block text-xs text-[#B8CECE]">{label}</span></div>)}
          </section>

          {selectedAuthor ? (
            <section className="rounded-3xl border border-[#2D6570] bg-[#102B3A] p-6 shadow-sm md:p-8">
              <div className="flex flex-wrap items-start gap-4">
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#174454] text-[#D6B66F]"><BookOpen size={30}/></div>
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-bold tracking-wider text-[#D6B66F]">{selectedAuthor.tradition === "arabic" ? t(lang,"ARABIC & ISLAMIC","عربي وإسلامي") : t(lang,"WORLD LITERATURE","أدب عالمي")}</span>
                  <h2 className="mt-1 text-2xl font-extrabold">{isArabic ? selectedAuthor.nameAr : selectedAuthor.nameEn}</h2>
                  <p className="mt-2 text-sm text-[#B8CECE]">{isArabic ? selectedAuthor.focusAr : selectedAuthor.focusEn}</p>
                </div>
                <button type="button" onClick={() => toggleFavorite(selectedAuthor.id)} aria-label={t(lang,"Toggle favorite","إضافة أو إزالة من المفضلة")} className="rounded-xl border border-[#2D6570] p-3 text-[#D6B66F] hover:bg-[#153746]">{favorites.includes(selectedAuthor.id) ? <Check size={19}/> : <Bookmark size={19}/>}</button>
              </div>
              <div className="mt-8">
                <h3 className="mb-2 text-lg font-extrabold">{t(lang,"Books and editions","الكتب والطبعات")}</h3><p className="mb-4 text-xs leading-6 text-[#A8C4C5]">{t(lang,"Each title has its own cover card. Covers are retrieved from Google Books when available; otherwise MIHWAR shows a clearly labelled identification cover, never a fake original cover.","كل عنوان له بطاقة غلاف مستقلة. نعرض غلاف الطبعة من Google Books إن توفر، وإلا نعرض غلافًا تعريفيًا موضحًا وليس غلافًا أصليًا مزيفًا.")}</p>
                <div className="mb-3 flex items-center justify-between gap-3 text-xs text-[#B8CECE]">
                  <span>{displayWorks.filter((work) => readWorks.includes(work.workKey)).length} / {displayWorks.length} {t(lang,"works explored","أعمال تمت قراءتها")}</span>
                  <span>{Math.round((displayWorks.filter((work) => readWorks.includes(work.workKey)).length / Math.max(displayWorks.length, 1)) * 100)}%</span>
                </div>
                <div className="mb-4 h-2 overflow-hidden rounded-full bg-[#244653]"><div className="h-full rounded-full bg-[#B58A45] transition-all" style={{ width: `${(displayWorks.filter((work) => readWorks.includes(work.workKey)).length / Math.max(displayWorks.length, 1)) * 100}%` }} /></div>
                                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {displayWorks.map((displayWork,index) => {
                    const { title: work, sourceIndex, itemIndex, workKey } = displayWork;
                    const isRead = readWorks.includes(workKey);
                    const allSources = LITERARY_WORK_SOURCES[`${selectedAuthor.id}:${sourceIndex}`] ?? [];
                    const splitTitles = SPLIT_LITERARY_WORKS[selectedAuthor.id]?.[selectedAuthor.works[sourceIndex]];
                    // Split catalogue entries must never inherit unrelated links from the parent record.
                    // Match each split card to a source explicitly named for that work.
                    const matchedSources = allSources.filter((source) => source.sourceNameAr.includes(work));
                    const sources = splitTitles
                      ? matchedSources.length > 0
                        ? matchedSources
                        : selectedAuthor.id === "ghazali" && sourceIndex === 0
                          ? allSources.slice(0, 1)
                          : []
                      : allSources;
                    const detail = bookDetails[workKey];
                    const searchUrl = `https://books.google.com/books?q=${encodeURIComponent(work + " " + selectedAuthor.nameEn)}`;
                    return <article key={workKey} className="group overflow-hidden rounded-2xl border border-[#2D6570] bg-[#102B3A] shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                      <div className="relative flex min-h-[250px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A2637] via-[#123D4A] to-[#0A172A] p-5">
                        {detail?.cover ? <img src={detail.cover} alt={t(lang, `Cover of ${work}`, `غلاف ${work}`)} loading="lazy" className="h-[220px] max-w-[72%] rounded-md object-contain shadow-2xl" /> : <div className="flex h-[210px] w-[155px] flex-col items-center justify-center rounded-xl border border-[#D4B77D]/60 bg-gradient-to-br from-[#155268] via-[#0b2b44] to-[#050f22] p-4 text-center text-[#F6E9CC] shadow-2xl">
                          <div className="mb-2.5 grid h-14 w-14 place-items-center rounded-full border-2 border-[#D4B77D]/70 bg-[#0A2528]/90 text-lg font-black text-[#E7C982] shadow-inner">
                            {(isArabic ? selectedAuthor.nameAr : selectedAuthor.nameEn).slice(0, 2)}
                          </div>
                          <strong className="line-clamp-3 text-xs font-extrabold leading-5 text-white">{work}</strong>
                          <span className="mt-2 text-[11px] font-bold text-[#D4B77D]">{isArabic ? selectedAuthor.nameAr : selectedAuthor.nameEn}</span>
                          <span className="mt-1 text-[9px] tracking-wider text-[#9FE3D5]">{t(lang,"AUTHOR EDITION","إصدار المؤلف")}</span>
                        </div>}
                        <span className="absolute bottom-3 end-3 rounded-full border border-white/20 bg-black/50 px-2 py-1 text-[10px] text-white">{detail?.cover ? t(lang,"Edition cover","غلاف طبعة") : t(lang,"Author card","بطاقة المؤلف")}</span>
                      </div>
                      <div className="flex min-h-[210px] flex-col p-4">
                        <div className="mb-2 flex items-center justify-between gap-2"><span className="text-[10px] font-bold tracking-wider text-[#D6B66F]">{t(lang,"BOOK / WORK","كتاب / عمل")}</span>{isRead && <span className="text-[10px] font-bold text-emerald-300">{t(lang,"READ","تمت القراءة")}</span>}</div>
                        <h4 className="text-sm font-extrabold leading-7 text-[#EAF4F3]">{work}</h4>
                        {detail?.subtitle && <p className="mt-1 text-xs text-[#A8C4C5]">{detail.subtitle}</p>}
                        <div className="mt-3 flex-1 space-y-2">
                          {sources.length > 0 ? sources.map((source) => <div key={source.url} className="rounded-lg bg-[#153746] p-2"><a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D6B66F] hover:underline">{isArabic ? source.sourceNameAr : source.sourceNameEn}<ExternalLink size={12}/></a>{(source.noteAr || source.noteEn) && <p className="mt-1 text-[10px] leading-5 text-[#D4C39E]">{isArabic ? source.noteAr : source.noteEn}</p>}</div>) : <div className="rounded-lg border border-dashed border-[#356B74] bg-[#112E3D] p-2 text-[11px] leading-5 text-[#D4C39E]">{t(lang,"No verified full-text edition is connected. Search the bibliographic record; availability and language depend on the edition.","لا توجد نسخة قراءة كاملة موثقة مرتبطة حتى الآن. يمكنك البحث عن بيانات الطبعة؛ الإتاحة واللغة تختلفان حسب النسخة.")}</div>}
                        </div>
                        <div className="mt-4 flex flex-wrap items-center gap-2"><a href={detail?.infoLink || searchUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg border border-[#2D6570] px-3 py-2 text-[11px] font-bold text-[#D6B66F]">{sources.length ? t(lang,"Open source","فتح المصدر") : t(lang,"Find an edition","البحث عن طبعة")}<ExternalLink size={12}/></a><button type="button" onClick={() => toggleReadWork(workKey)} aria-pressed={isRead} className="rounded-lg border border-[#2D6570] px-3 py-2 text-[11px] font-bold text-[#D6B66F]">{isRead ? t(lang,"Mark unread","إلغاء علامة القراءة") : t(lang,"Mark read","تمت القراءة")}</button></div>
                      </div>
                    </article>;
                  })}
                </div>
                {bookDetailsLoading && <p className="mt-3 text-center text-xs text-[#A8C4C5]">{t(lang,"Loading available edition covers…","جارٍ البحث عن أغلفة الطبعات المتاحة…")}</p>}
              </div>
              <p className="mt-7 rounded-xl border border-dashed border-[#356B74] bg-[#153746] p-4 text-sm leading-7 text-[#B8CECE]">{t(lang,"This catalogue distinguishes works with verified external reading editions from entries that are bibliographic only. MIHWAR links to the hosting source and does not mirror third-party files.","يفصل هذا الفهرس بين الأعمال التي لها روابط قراءة رقمية موثقة، والعناوين المسجلة ببليوغرافيًا فقط. تفتح مِحور مصدر القراءة الخارجي ولا تنسخ ملفات الغير.")}</p>
            </section>
          ) : activeTrack ? (
            <section className="rounded-3xl border border-[#2D6570] bg-[#102B3A] p-6 shadow-sm md:p-8">
              <span className="text-xs font-bold tracking-wider text-[#D6B66F]">{t(lang,"CURATED READING PATH","مسار قراءة مقترح")}</span>
              <h2 className="mt-2 text-2xl font-extrabold">{isArabic ? activeTrack.titleAr : activeTrack.titleEn}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-8 text-[#B8CECE]">{isArabic ? activeTrack.subtitleAr : activeTrack.subtitleEn}</p>
              <p className="mt-2 text-xs font-bold text-[#D6B66F]">{activeTrack.sessions} {t(lang,"reading sessions","جلسات قراءة")}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {activeTrack.authorIds.map((id,index) => {
                  const author = LITERARY_AUTHORS.find((item) => item.id === id);
                  if (!author) return null;
                  return <button key={id} type="button" onClick={() => { setActiveTrackId(null); setSelectedAuthorId(id); }} className="flex items-center gap-3 rounded-xl border border-[#285563] bg-[#112E3D] p-4 text-start hover:border-[#D4B77D]"><span className="grid h-8 w-8 place-items-center rounded-lg bg-[#174454] text-sm font-bold text-[#D6B66F]">{index+1}</span><span className="min-w-0 flex-1"><strong className="block">{isArabic ? author.nameAr : author.nameEn}</strong><small className="mt-1 block text-xs text-[#B8CECE]">{isArabic ? author.focusAr : author.focusEn}</small></span><ArrowRight size={16}/></button>;
                })}
              </div>
            </section>
          ) : (
            <>
              <section className="mb-8 rounded-3xl border border-[#2D6570] bg-[#0D2635]/90 p-5 md:p-6">
                <div className="mb-4 flex items-center gap-2 text-[#D6B66F]"><Sparkles size={18}/><h2 className="font-extrabold">{t(lang,"Curated reading paths","مسارات القراءة المقترحة")}</h2></div>
                <div className="grid gap-3 md:grid-cols-2">
                  {LITERARY_READING_TRACKS.map((track) => <button key={track.id} type="button" onClick={() => setActiveTrackId(track.id)} className="rounded-2xl border border-[#285563] bg-[#112E3D] p-4 text-start transition hover:border-[#D4B77D] hover:shadow-sm"><strong className="block">{isArabic ? track.titleAr : track.titleEn}</strong><span className="mt-2 block text-xs leading-6 text-[#B8CECE]">{isArabic ? track.subtitleAr : track.subtitleEn}</span><span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#D6B66F]">{track.sessions} {t(lang,"sessions","جلسات")} <ArrowRight size={14}/></span></button>)}
                </div>
              </section>
              <section>
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <div className="relative min-w-[220px] flex-1"><Search className="absolute start-3 top-1/2 -translate-y-1/2 text-[#A8C4C5]" size={17}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t(lang,"Search authors and works…","ابحث عن كاتب أو عمل أدبي…")} className="w-full rounded-xl border border-[#2D6570] bg-[#102B3A] py-3 pe-4 ps-10 text-sm outline-none focus:border-[#D4B77D]"/></div>
                  <div className="flex items-center gap-2 text-[#D6B66F]"><Filter size={16}/>{(["all","arabic","world"] as const).map((value) => <button key={value} type="button" onClick={() => setTradition(value)} className={`rounded-lg px-3 py-2 text-xs font-bold ${tradition===value ? "bg-[#B58A45] text-white" : "border border-[#2D6570] bg-[#102B3A] text-[#B8CECE]"}`}>{value==="all" ? t(lang,"All","الكل") : value==="arabic" ? t(lang,"Arabic","عربي") : t(lang,"World","عالمي")}</button>)}</div>
                </div>
                <div className="mb-3 flex items-center justify-between text-xs text-[#B8CECE]"><span>{filteredAuthors.length} {t(lang,"author profiles","ملف كاتب")}</span>{(favorites.length > 0 || showFavorites) && <button type="button" onClick={() => setShowFavorites(value => !value)} aria-pressed={showFavorites} className="font-bold text-[#D6B66F]">{showFavorites ? t(lang,"Show all authors","عرض كل الكتّاب") : `${favorites.length} ${t(lang,"saved favorites","في المفضلة")}`}</button>}</div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredAuthors.map((author) => <article key={author.id} className="group flex min-h-44 flex-col rounded-2xl border border-[#2D6570] bg-gradient-to-br from-[#123D4A] to-[#0D2635] p-5 text-[#EAF4F3] transition hover:-translate-y-1 hover:border-[#D4B77D] hover:bg-[#174454] hover:shadow-sm">
                    <div className="flex items-start gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#174454] text-[#D6B66F]"><BookOpen size={22}/></span><div className="min-w-0 flex-1"><span className="text-[10px] font-bold tracking-wider text-[#D6B66F]">{author.tradition==="arabic" ? t(lang,"ARABIC & ISLAMIC","عربي وإسلامي") : t(lang,"WORLD LITERATURE","أدب عالمي")}</span><h3 className="mt-1 font-extrabold leading-6">{isArabic ? author.nameAr : author.nameEn}</h3></div><button type="button" onClick={() => toggleFavorite(author.id)} aria-label={t(lang,"Toggle favorite","تبديل المفضلة")} className="rounded-lg p-1 text-[#D6B66F] hover:bg-[#102B3A]">{favorites.includes(author.id) ? <Check size={17}/> : <Bookmark size={17}/>}</button></div>
                    <p className="mt-3 flex-1 text-xs leading-6 text-[#B8CECE]">{isArabic ? author.focusAr : author.focusEn}</p>
                    <button type="button" onClick={() => setSelectedAuthorId(author.id)} className="mt-4 inline-flex items-center gap-2 self-start text-xs font-extrabold text-[#D6B66F]">{t(lang,"Explore works","استكشف الأعمال")} <ArrowRight size={14}/></button>
                  </article>)}
                </div>
                {filteredAuthors.length === 0 && <p className="rounded-xl border border-dashed border-[#356B74] p-8 text-center text-sm text-[#B8CECE]">{t(lang,"No matching author or work was found.","لم نعثر على كاتب أو عمل مطابق للبحث.")}</p>}
              </section>
            </>
          )}
        </div>
      </main>
    </SiteShell>
  );
}
