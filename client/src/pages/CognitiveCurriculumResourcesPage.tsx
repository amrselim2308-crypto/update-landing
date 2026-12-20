import { useEffect } from "react";
import { ArrowRight, BookOpen, Download, ExternalLink, FileText, GraduationCap, Lock, ShieldAlert, Sparkles } from "lucide-react";
import { Link } from "wouter";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "@/pages/Home";
import { t } from "@/lib/i18n";
import { curriculumResourceCatalog, type CurriculumAsset, type CurriculumCountry } from "@/data/curriculumResourceCatalog";

type Props = SharedPageProps & { country: CurriculumCountry };

function AssetActions({ item, lang }: { item: CurriculumAsset; lang: "ar" | "en" }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      <a href={item.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#17645A] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#125548]">
        <ExternalLink size={16} /> {t(lang, "Open sample", "عرض العينة")}
      </a>
      <a href={item.href} download className="inline-flex items-center gap-2 rounded-xl border border-[#BFD8CB] bg-white px-4 py-2.5 text-sm font-bold text-[#17645A] hover:border-[#6DAD97]">
        <Download size={16} /> {t(lang, "Download sample", "تنزيل العينة")}
      </a>
    </div>
  );
}

function IncludedAsset({ item, lang, offerHref }: { item: CurriculumAsset; lang: "ar" | "en"; offerHref: string }) {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-950">
      <span className="flex items-center gap-2 text-sm font-bold"><Lock size={16} />{t(lang, item.labelEn, item.labelAr)}</span>
      <Link href={offerHref} className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-3 py-2 text-xs font-extrabold text-white shadow-[0_0_16px_rgba(217,119,6,0.22)] hover:bg-amber-700"><Sparkles size={14} />{t(lang, "In the full pack", "ضمن الحزمة الكاملة")}</Link>
    </div>
  );
}

export default function CognitiveCurriculumResourcesPage({ lang, setLang, user, onLogin, country }: Props) {
  const ar = lang === "ar";
  const data = curriculumResourceCatalog[country];
  const curriculumHub = `/curricula?country=${country}`;
  const offerHref = `/offers/packs#${data.productSlug}`;
  const previewStage = data.stages.find(stage => stage.id === data.previewStageId);

  useEffect(() => {
    const sectionId = decodeURIComponent(window.location.hash.slice(1));
    if (!sectionId) return;
    requestAnimationFrame(() => document.getElementById(sectionId)?.scrollIntoView({ block: "start" }));
  }, [country]);

  return (
    <SiteShell lang={lang} setLang={setLang} user={user} onLogin={onLogin}>
      <main dir={ar ? "rtl" : "ltr"} className="min-h-screen bg-[#F5F8F5] px-4 py-8 text-[#173D35] sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Link href={curriculumHub} className="inline-flex items-center gap-2 text-sm font-bold text-[#247D78]"><ArrowRight size={17} />{t(lang, "Back to curriculum choices", "العودة لاختيار المرحلة")}</Link>
          <header className="relative my-6 overflow-hidden rounded-3xl bg-[#103F3B] p-6 text-white shadow-[0_12px_40px_rgba(16,63,59,0.18)] sm:p-9">
            <img
              src={country === "uae" ? "/images/uae_curricula_card.jpg" : "/images/saudi_curricula_card.jpg"}
              alt={t(lang, data.countryEn, data.countryAr)}
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#103F3B]/95 via-[#17645A]/88 to-[#21877A]/70" />
            <div className="relative">
              <div className="flex items-center gap-2 text-sm font-bold text-[#D4EDE2]"><GraduationCap size={19} /> MIHWAR · {t(lang, "School learning resources", "موارد التعليم المدرسي")}</div>
              <h1 className="mt-3 text-3xl font-black sm:text-4xl">{data.flag} {t(lang, data.countryEn, data.countryAr)} · {t(lang, "Open supplementary guides", "أدلة ومواد إثرائية")}</h1>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-white/90">{t(lang, "Open the free country masterbook and first-stage guide directly below. Remaining full-pack items are clearly marked.", "الكتاب الشامل ودليل المرحلة الأولى متاحان مجانًا للقراءة والتنزيل المباشر أدناه، وباقي موارد الحزمة الكاملة موضحة بوضوح.")}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href={offerHref} className="inline-flex items-center gap-2 rounded-xl bg-amber-300 px-5 py-3 text-sm font-black text-[#342400] shadow-[0_0_24px_rgba(252,211,77,0.35)] hover:bg-amber-200"><Sparkles size={17} />{t(lang, "See the full pack and launch price", "شاهد الحزمة الكاملة وسعر الإطلاق")}</Link>
                <Link href="/free" className="inline-flex items-center rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-sm font-bold text-white hover:bg-white/20">{t(lang, "All free resources", "كل المحتوى المفتوح مجانًا")}</Link>
              </div>
            </div>
          </header>

          <section className="mb-6 grid gap-4 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#D8E6DE] bg-white p-5 shadow-sm">
              <div className="flex items-start gap-3"><BookOpen className="mt-1 shrink-0 text-[#17645A]" size={22} /><div><h2 className="text-lg font-black">{t(lang, "Free country masterbook", "الكتاب المعرفي المجاني")}</h2><p className="mt-1 text-sm leading-6 text-[#60736A]">{t(lang, data.masterbook.labelEn, data.masterbook.labelAr)}</p></div></div>
              <AssetActions item={data.masterbook} lang={lang} />
            </article>
            <article className="rounded-2xl border border-amber-200 bg-white p-5 shadow-sm">
              <div className="flex items-start gap-3"><FileText className="mt-1 shrink-0 text-amber-700" size={22} /><div><h2 className="text-lg font-black">{t(lang, "National-exam practice pack", "حزمة التدريب على الاختبارات الوطنية")}</h2><p className="mt-1 text-sm leading-6 text-[#60736A]">{t(lang, data.examGuide.labelEn, data.examGuide.labelAr)}</p></div></div>
              <IncludedAsset item={data.examGuide} lang={lang} offerHref={offerHref} />
            </article>
          </section>

          <section aria-labelledby="stage-resources-title" className="space-y-4">
            <h2 id="stage-resources-title" className="text-2xl font-black">{t(lang, "Stage resources", "موارد المراحل")}</h2>
            <div className="grid gap-4 lg:grid-cols-3">
              {data.stages.map((stage) => {
                const freePreview = stage.id === data.previewStageId;
                return <article id={stage.id} key={stage.id} className="scroll-mt-8 rounded-2xl border border-[#D8E6DE] bg-white p-5 shadow-sm">
                  <div className="flex items-start justify-between gap-2"><div><h3 className="text-lg font-black">{t(lang, stage.labelEn, stage.labelAr)}</h3><p className="mt-1 text-sm text-[#60736A]">{t(lang, stage.rangeEn, stage.rangeAr)}</p></div><span className={`rounded-full px-3 py-1 text-xs font-extrabold ${freePreview ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>{freePreview ? t(lang, "Free sample", "عينة مجانية") : t(lang, "Full pack", "الحزمة الكاملة")}</span></div>
                  <div className="mt-5 border-t border-[#E6EEE8] pt-4"><p className="text-sm font-bold">{t(lang, stage.pdf.labelEn, stage.pdf.labelAr)}</p>{freePreview ? <AssetActions item={stage.pdf} lang={lang} /> : <IncludedAsset item={stage.pdf} lang={lang} offerHref={offerHref} />}</div>
                  <div className="mt-5 border-t border-[#E6EEE8] pt-4"><p className="text-sm font-bold">{t(lang, stage.video.labelEn, stage.video.labelAr)}</p>{freePreview ? <video className="mt-3 w-full rounded-xl bg-black" controls preload="none" playsInline aria-label={t(lang, stage.video.labelEn, stage.video.labelAr)} src={stage.video.href} /> : <IncludedAsset item={stage.video} lang={lang} offerHref={offerHref} />}</div>
                </article>;
              })}
            </div>
          </section>

          <section className="mt-6 rounded-2xl border border-amber-200 bg-white p-5 shadow-sm">
            <h2 className="text-xl font-black">{t(lang, "Extra exam video", "مقطع إضافي للاستعداد للاختبارات")}</h2>
            <p className="mt-1 text-sm text-[#60736A]">{t(lang, data.examVideo.labelEn, data.examVideo.labelAr)}</p>
            <IncludedAsset item={data.examVideo} lang={lang} offerHref={offerHref} />
          </section>

          <section className="mt-6 rounded-2xl border border-[#D8E6DE] bg-white p-5 shadow-sm">
            <h2 className="text-xl font-black">{t(lang, "Included with the full pack", "المحتوى الإضافي في الحزمة الكاملة")}</h2>
            <p className="mt-1 text-sm leading-6 text-[#60736A]">{t(lang, "Question banks, Socratic scripts, and video storyboards are protected downloadable assets after WhatsApp purchase confirmation and account activation.", "بنوك الأسئلة والنصوص السقراطية واللوحات القصصية ملفات تنزيل محمية؛ تُفعّل على الحساب بعد تأكيد الشراء عبر واتساب.")}</p>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {data.supportingFiles.map((item) => <article key={item.href} className="rounded-xl border border-[#E1EAE4] bg-[#F8FBF8] p-4"><div className="flex items-start gap-2"><FileText size={18} className="mt-0.5 shrink-0 text-[#17645A]" /><h3 className="text-sm font-bold leading-6">{t(lang, item.labelEn, item.labelAr)}</h3></div><IncludedAsset item={item} lang={lang} offerHref={offerHref} /></article>)}
            </div>
          </section>

          <aside className="mt-6 flex gap-3 rounded-2xl border border-[#E8D9B8] bg-[#FFF8E8] p-5 text-sm leading-7 text-[#705B34]" role="note">
            <ShieldAlert className="mt-1 shrink-0" size={20} />
            <p>{t(lang, "These Mihwar materials are supplementary learning resources. They are not official ministry textbooks, do not replace current ministry guidance, and do not imply ministry approval or endorsement. Check the relevant ministry for the latest curriculum and exam requirements.", "هذه مواد تعليمية مساندة من مِحور، وليست كتبًا مدرسية رسمية، ولا تحل محل توجيهات الوزارة الحالية، ولا تعني اعتمادًا أو تأييدًا وزاريًا. يُرجى الرجوع إلى الوزارة المعنية للتحقق من أحدث المناهج ومتطلبات الاختبارات.")}</p>
          </aside>
        </div>
      </main>
    </SiteShell>
  );
}
