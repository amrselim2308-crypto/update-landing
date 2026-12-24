import { useEffect, useMemo, useState } from "react";
import { Fragment } from "react";
import { ArrowDownToLine, ArrowLeft, FileArchive, Lock, MessageCircle, Sparkles } from "lucide-react";
import { Link } from "wouter";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "@/pages/Home";
import { trpc } from "@/lib/trpc";
import { getSavedAmbassadorRef } from "@/lib/whatsapp";

const SALES_WHATSAPP = "201035075006";
const MARKET_STORAGE_KEY = "mihwar-commercial-market";

type MarketCode = "EG" | "AE" | "SA";
type CurrencyCode = "EGP" | "AED" | "SAR";

const MARKET_LABELS: Record<MarketCode, string> = {
  EG: "مصر",
  AE: "الإمارات",
  SA: "السعودية",
};

const CURRENCY_LABELS: Record<CurrencyCode, string> = {
  EGP: "جنيه مصري",
  AED: "درهم إماراتي",
  SAR: "ريال سعودي",
};

function isMarketCode(value: string | null): value is MarketCode {
  return value === "EG" || value === "AE" || value === "SA";
}

function getInitialMarket(): MarketCode {
  if (typeof window === "undefined") return "EG";
  try {
    const savedMarket = window.localStorage.getItem(MARKET_STORAGE_KEY);
    if (isMarketCode(savedMarket)) return savedMarket;
  } catch {
    // Storage may be unavailable; fall back to browser locale and timezone.
  }

  const { locale, timeZone } = Intl.DateTimeFormat().resolvedOptions();
  const normalizedLocale = locale.toLowerCase();
  if (normalizedLocale.endsWith("-ae") || timeZone === "Asia/Dubai") return "AE";
  if (normalizedLocale.endsWith("-sa") || timeZone === "Asia/Riyadh") return "SA";
  return "EG";
}

function buyUrl(title: string, launch: number, currency: CurrencyCode, market: MarketCode, email?: string | null) {
  const who = email
    ? `إيميل حسابي على مِحور: ${email}`
    : "إيميل حسابي على مِحور: (اكتبه هنا — ولو ليس لديك حساب سجّل أولًا من الموقع)";
  const marketLabel = currency === "EGP" ? MARKET_LABELS.EG : MARKET_LABELS[market];
  const refCode = getSavedAmbassadorRef();
  const refNote = refCode ? ` | كود السفير: ${refCode} (خصم 10%)` : "";
  const msg = `مرحبًا، أرغب في شراء «${title}». سعر الإطلاق المعروض: ${launch} ${currency} (${CURRENCY_LABELS[currency]}) لسوق ${marketLabel}. ${who}${refNote}`;
  return `https://wa.me/${SALES_WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

export default function CommercialPacksPage(props: SharedPageProps) {
  const ar = props.lang === "ar";
  const products = trpc.academy.digitalProducts.useQuery();
  const sortedProducts = useMemo(() => [...(products.data ?? [])].sort((a, b) => {
    const order = (value?: string) => value === "dar-alhikayat" ? 1 : value === "dar-alhikayat-life-heritage" ? 2 : value === "mihwar-kids-pdf" ? 3 : 0;
    return order(a.collection) - order(b.collection) || a.id - b.id;
  }), [products.data]);
  const access = trpc.academy.myProductAccess.useQuery(undefined, { enabled: !!props.user });
  const owned = useMemo(() => new Set(access.data ?? []), [access.data]);
  const isAdmin = props.user?.role === "admin";
  const [market, setMarket] = useState<MarketCode>(getInitialMarket);

  useEffect(() => {
    try {
      window.localStorage.setItem(MARKET_STORAGE_KEY, market);
    } catch {
      // The selection still works for the current page view.
    }
  }, [market]);

  useEffect(() => {
    const slug = decodeURIComponent(window.location.hash.slice(1));
    if (!slug || products.isLoading) return;
    requestAnimationFrame(() => document.getElementById(slug)?.scrollIntoView({ behavior: "smooth", block: "center" }));
  }, [products.data, products.isLoading]);

  return <SiteShell {...props}>
    <main dir={ar ? "rtl" : "ltr"} className="min-h-[70vh] bg-slate-50 px-4 py-10 text-slate-900 dark:bg-[#07151b] dark:text-white sm:py-14">
      <div className="mx-auto max-w-7xl">
        <Link href="/offers" className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:underline dark:text-teal-300"><ArrowLeft size={16}/>{ar ? "العودة إلى العروض" : "Back to offers"}</Link>
        <header className="mx-auto mb-10 mt-6 max-w-4xl text-center">
          <span className="text-xs font-black tracking-[.2em] text-amber-600">MIHWAR · PRACTICAL PACKS</span>
          <h1 className="mt-3 text-3xl font-black sm:text-5xl">الحزم التطبيقية</h1>
          <p className="mt-4 text-sm leading-8 text-slate-600 dark:text-slate-300">حزم عملية للتحميل بعد تأكيد الشراء عبر واتساب وتفعيلها على حسابك.</p>
          <div className="mx-auto mt-5 max-w-xl rounded-2xl border border-teal-200 bg-white p-4 text-right shadow-sm dark:border-teal-900 dark:bg-slate-900">
            <label htmlFor="commercial-market" className="block text-sm font-black">اختر بلد التسعير</label>
            <select id="commercial-market" value={market} onChange={event => setMarket(event.target.value as MarketCode)} className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-bold dark:border-slate-700 dark:bg-slate-800">
              <option value="EG">مصر — الجنيه المصري (EGP)</option>
              <option value="AE">الإمارات — الدرهم الإماراتي (AED)</option>
              <option value="SA">السعودية — الريال السعودي (SAR)</option>
            </select>
            <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-300">اختيارك يحدّث سعر ورسالة واتساب لحزم المناهج الإقليمية. بقية الحزم تظل مسعّرة بالجنيه المصري.</p>
          </div>
          <div className="mx-auto mt-5 flex max-w-2xl items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-right text-xs leading-6 text-amber-950 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-100"><FileArchive className="mt-0.5 shrink-0" size={18}/><span>بعض الحزم تتضمن إرشادات مهنية؛ لا تُستخدم بدل مراجعة المختص أو متطلبات الموقع والجهة المنظمة. الأرقام والمبالغ داخل الأمثلة توضيحية وليست عروض أسعار.</span></div>
        </header>
        {products.isError && <p className="mb-6 text-center text-sm text-rose-700">تعذر تحميل الحزم الآن.</p>}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {sortedProducts.map((p, index) => {
            const unlocked = isAdmin || owned.has(p.id);
            const regionalPrice = p.regionalPrices?.[market];
            const currency: CurrencyCode = regionalPrice?.currency ?? "EGP";
            const launchPrice = regionalPrice?.launchPrice ?? p.launchPriceEgp;
            const regularPrice = regionalPrice?.regularPrice ?? p.regularPriceEgp;
            const priceMarket = regionalPrice ? MARKET_LABELS[market] : MARKET_LABELS.EG;

            const startsCollection = !!p.collection && sortedProducts[index - 1]?.collection !== p.collection;
            const collectionTitle = p.collection === "dar-alhikayat" ? "دار الحكايات · ٩٠ كتابًا أصليًا" : p.collection === "dar-alhikayat-life-heritage" ? "دار الحكايات · موسوعة الحياة والتراث · الدفعة الأولى (١٠ كتب)" : "مكتبة مِحور للأطفال · ٤٠ كتاب أنشطة PDF";
            const collectionDescription = p.collection === "dar-alhikayat"
              ? "النسخة الأساسية الوحيدة لكل عنوان من مجموعة دار الحكايات. لم ندرج النسخة المتداخلة ذات ٦٥ كتابًا مرة أخرى."
              : p.collection === "dar-alhikayat-life-heritage"
                ? "دفعة مستقلة من كتب الحياة والمعرفة والتراث، بصور أغلفة خاصة وأسعار بالجنيه المصري. الكتب المتبقية من المجموعة ستضاف لاحقًا."
                : "أنشطة عربية مصوّرة للأطفال: التأسيس، القيم الإسلامية، التفكير والعلوم."
            return <Fragment key={p.id}>
            {startsCollection && <div className="col-span-full mt-8 border-b border-slate-200 pb-3 dark:border-slate-700"><h2 className="text-2xl font-black">{collectionTitle}</h2><p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{collectionDescription}</p></div>}
            <article id={p.slug} className={`flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 ${p.featured ? "ring-2 ring-amber-300/80 shadow-[0_0_28px_rgba(245,158,11,0.20)]" : ""}`}>
              {p.coverImage && <img src={p.coverImage} alt={`غلاف ${p.titleAr}`} loading="lazy" className="mb-4 h-64 w-full rounded-2xl bg-slate-100 object-cover object-center dark:bg-slate-800"/>}
              <div className="flex items-center justify-between gap-3"><span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-black text-teal-800 dark:bg-teal-950 dark:text-teal-200">{unlocked ? <ArrowDownToLine size={14}/> : <Lock size={14}/>}{unlocked ? "مفعّلة لحسابك" : "مدفوعة"}</span><div className="flex items-center gap-2">{p.featured && <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-black text-amber-900 shadow-[0_0_18px_rgba(245,158,11,0.32)]"><Sparkles size={13}/>عرض جديد</span>}<FileArchive className="text-slate-400" size={20}/></div></div>
              <h2 className="mt-5 text-xl font-black leading-8">{p.titleAr}</h2>
              <p className="mt-2 text-sm font-bold text-slate-500 dark:text-slate-400">{p.audienceAr}</p>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{p.descriptionAr}</p>
              {p.categoryAr && <p className="mt-3 text-xs font-bold text-teal-700 dark:text-teal-300">{p.categoryAr} · {p.ageRange} · {p.pages} صفحات · {p.sourceSku}</p>}
              {!unlocked && <div className="mt-4 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800"><p className="text-xs font-bold text-slate-500 dark:text-slate-400">{regularPrice > launchPrice ? `سعر الإطلاق — ${priceMarket}` : `السعر — ${priceMarket}`}</p><p className="mt-1 text-2xl font-black">{launchPrice} {currency} {regularPrice > launchPrice && <span className="text-sm font-bold text-slate-400 line-through">{regularPrice} {currency}</span>}</p></div>}
              {unlocked
                ? <a href={`/api/products/files/${p.slug}`} className="mt-auto flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3.5 text-sm font-extrabold text-white hover:bg-teal-800 dark:bg-teal-700 dark:hover:bg-teal-600"><ArrowDownToLine size={17}/>تنزيل الحزمة</a>
                : <a href={buyUrl(p.titleAr, launchPrice, currency, market, props.user?.email)} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] px-5 py-3.5 text-sm font-extrabold text-white hover:bg-[#0B7569]"><MessageCircle size={17}/>اشتري عبر واتساب</a>}
            </article></Fragment>;
          })}
        </div>
        {!props.user && <p className="mt-6 text-center text-xs text-slate-500">سجّل الدخول بنفس حسابك قبل الشراء حتى نفعّل الحزمة عليه.</p>}
        <div className="mt-10 flex flex-wrap justify-center gap-3"><Link href="/offers" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold hover:border-teal-500 dark:border-slate-700">استعراض العروض التجارية <ArrowLeft size={16}/></Link><Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800">طلب تنظيم أو تخصيص الحزمة</Link></div>

        <section className="mt-14 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8" aria-labelledby="mihwar-subscriptions-title">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-900 dark:bg-amber-950/60 dark:text-amber-200"><Sparkles size={13}/>حجز مبكر وعروض مخصصة</span>
            <h2 id="mihwar-subscriptions-title" className="mt-3 text-2xl font-black sm:text-3xl">باقات الاشتراك للمراحل القادمة (قريبًا)</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">المنتجات الرقمية الجاهزة للتسليم الفوري متاحة بالأعلى، أما الاشتراكات المتكررة فهي حاليًا بنظام الحجز المبكر أو عرض مخصص عبر واتساب لحين تفعيل بوابة الدفع ودليل المعلمين.</p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              { title: "باقة الطالب وولي الأمر (حجز مبكر)", price: "تسعير استرشادي: 200 ج.م / شهريًا", badge: "قريبًا · حجز مبكر", desc: "وصول منظم لمنهج صف دراسي واحد + اختبارات تفاعلية وتقارير متابعة عند إطلاق الحسابات الكاملة.", cta: "سجّل اهتمامك عبر واتساب" },
              { title: "باقة المعلم المستقل (Pro — قريبًا)", price: "تسعير استرشادي: 450 ج.م / شهريًا", badge: "للمعلمين · قريبًا", desc: "سيُفعّل بعد اعتماد الدفعة الأولى في دليل المعلمين — يمكنك تقديم طلب الانضمام مجانًا الآن.", cta: "احجز أولويتك عبر واتساب" },
              { title: "باقة المدرسة الرقمية (B2B)", price: "عرض سعر مخصص", badge: "للمدارس والمؤسسات", desc: "تخصيص محتوى ومناهج ومراجعات وتقارير أداء وفق عدد الطلاب واحتياج المدرسة الفعلي.", cta: "اطلب عرضًا مخصصًا" },
            ].map(plan => (
              <article key={plan.title} className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800/70">
                <span className="w-fit rounded-full bg-amber-100 px-3 py-1 text-[11px] font-black text-amber-900">{plan.badge}</span>
                <h3 className="mt-4 text-lg font-black">{plan.title}</h3>
                <p className="mt-2 text-lg font-black text-teal-800 dark:text-teal-300">{plan.price}</p>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600 dark:text-slate-300">{plan.desc}</p>
                <a href={`https://wa.me/${SALES_WHATSAPP}?text=${encodeURIComponent(`مرحبًا، أرغب في تسجيل اهتمامي / طلب عرض مخصص بخصوص «${plan.title}».`)}`} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] px-4 py-3 text-sm font-extrabold text-white hover:bg-[#0B7569]"><MessageCircle size={16}/>{plan.cta}</a>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  </SiteShell>;
}
