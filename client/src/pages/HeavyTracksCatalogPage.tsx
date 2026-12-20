import { ArrowRight, BookOpen, Download, ExternalLink, GraduationCap, MessageCircle, ShieldAlert, Target, Timer } from "lucide-react";
import { Link } from "wouter";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "@/pages/Home";
import { t } from "@/lib/i18n";
import { heavyTracksP05P09 } from "@/data/heavyTracksP05P09";

const sourceHtml = "/mihwar-content/academy/heavy-tracks/source/المسارات-التدريبية-والكورسات-التقيلة/01-المسارات-الخمسة-P05-إلى-P09.html";
const sourceJson = "/mihwar-content/academy/heavy-tracks/source/heavy-tracks-p05-p09.json";

export default function HeavyTracksCatalogPage({ lang, setLang, user, onLogin }: SharedPageProps) {
  const ar = lang === "ar";
  const courseCount = heavyTracksP05P09.reduce((total, track) => total + track.courses.length, 0);

  return (
    <SiteShell lang={lang} setLang={setLang} user={user} onLogin={onLogin}>
      <main dir={ar ? "rtl" : "ltr"} className="min-h-screen bg-[#F4F8F8] px-4 py-8 text-[#14343B] sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Link href="/academy" className="inline-flex items-center gap-2 text-sm font-bold text-[#0B6E7A]"><ArrowRight size={17} />{t(lang, "Back to Academy", "العودة إلى الأكاديمية")}</Link>
          <header className="my-6 rounded-3xl bg-gradient-to-br from-[#09252E] via-[#104C57] to-[#137B83] p-6 text-white sm:p-9">
            <div className="flex items-center gap-2 text-sm font-bold text-[#A6E4DF]"><GraduationCap size={19} /> MIHWAR · {t(lang, "Applied Academy", "الأكاديمية التطبيقية")}</div>
            <div className="mt-5 flex flex-wrap items-start justify-between gap-5">
              <div className="max-w-3xl">
                <h1 className="text-3xl font-black sm:text-4xl">{t(lang, "Advanced applied tracks P05–P09", "المسارات التطبيقية المتقدمة P05–P09")}</h1>
                <p className="mt-3 text-sm leading-7 text-white/85">{t(lang, "An informational catalogue of five specialist tracks and their 20 course outlines, including topics, field traps, standards, and capstone deliverables.", "فهرس تعريفي لخمسة مسارات تخصصية و20 مخطط كورس، يشمل الموضوعات والمعايير وفخاخ الموقع ومخرجات المشروعات الختامية.")}</p>
              </div>
              <div className="flex gap-2">
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-extrabold">{heavyTracksP05P09.length} {t(lang, "tracks", "مسارات")}</span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-extrabold">{courseCount} {t(lang, "course outlines", "مخطط كورس")}</span>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={sourceHtml} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-extrabold text-[#104C57] hover:bg-[#E4F7F5]"><ExternalLink size={16} />{t(lang, "Open supplied HTML edition", "فتح النسخة الأصلية HTML")}</a>
              <a href={sourceJson} download className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/15"><Download size={16} />{t(lang, "Download course data (JSON)", "تنزيل بيانات الكورسات JSON")}</a>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-300 px-4 py-2.5 text-sm font-extrabold text-[#342400] shadow-[0_0_20px_rgba(252,211,77,0.25)] hover:bg-amber-200"><MessageCircle size={16} />{t(lang, "Request a scoped institutional proposal", "للجهات: اطلب عرضًا حسب نطاق التدريب")}</Link>
            </div>
          </header>

          <div className="mb-6 flex gap-3 rounded-2xl border border-[#D9E8E8] bg-white p-4 text-sm leading-7 text-[#4A6870]" role="note">
            <ShieldAlert className="mt-1 shrink-0 text-[#0B6E7A]" size={20} />
            <p>{t(lang, "This page publishes the supplied course outlines for information only. It does not announce enrollment, availability, accreditation, fees, or a commercial offer. Course delivery and technical decisions require separately confirmed details and qualified review.", "تعرض الصفحة مخططات الكورسات المقدمة للتعريف فقط؛ ولا تعلن فتح التسجيل أو توافر دفعات أو اعتمادًا أو رسومًا أو عرضًا تجاريًا. تنفيذ الدورات والقرارات الفنية يحتاجان إلى تفاصيل مؤكدة ومراجعة مختصين.")}</p>
          </div>

          <div className="space-y-6">
            {heavyTracksP05P09.map((track) => {
              const code = track.trackCode.match(/P0[5-9]/)?.[0] ?? track.trackCode;
              return <section id={code.toLowerCase()} key={track.id} className="scroll-mt-8 overflow-hidden rounded-3xl border border-[#D8E6E7] bg-white shadow-sm">
                <header className="bg-[#EAF5F4] p-5 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="max-w-4xl">
                      <div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-[#0B6E7A] px-3 py-1 text-xs font-black text-white">{code}</span><span className="rounded-full border border-[#BBD8D9] bg-white px-3 py-1 text-xs font-bold text-[#42666B]">{track.shortLabel}</span></div>
                      <h2 className="mt-3 text-xl font-black leading-8 text-[#10434D] sm:text-2xl">{track.title}</h2>
                    </div>
                    <div className="flex items-center gap-2 rounded-xl border border-[#D2E4E3] bg-white px-3 py-2 text-sm font-bold text-[#42666B]"><Timer size={16} />{track.totalHours}</div>
                  </div>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <div><p className="text-xs font-extrabold text-[#0B6E7A]">{t(lang, "Target audience", "الفئة المستهدفة")}</p><p className="mt-1 text-sm leading-6 text-[#46636A]">{track.targetAudience}</p></div>
                    <div><p className="text-xs font-extrabold text-[#0B6E7A]">{t(lang, "Career or business outcome", "الأثر المهني أو التجاري")}</p><p className="mt-1 text-sm leading-6 text-[#46636A]">{track.careerOrBusinessOutcome}</p></div>
                  </div>
                </header>

                <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6">
                  {track.courses.map((course) => (
                    <article key={course.id} className="rounded-2xl border border-[#E0EBEB] bg-[#FBFDFD] p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2"><span className="rounded-md bg-[#E4F3F2] px-2.5 py-1 text-xs font-black text-[#0B6E7A]">{course.courseCode}</span><span className="text-xs font-bold text-[#6A8388]">{course.durationHours}</span></div>
                      <h3 className="mt-3 text-base font-extrabold leading-7 text-[#173F47]">{course.title}</h3>
                      <p className="mt-2 text-xs font-bold text-[#648087]">{course.levelLabel}</p>
                      <div className="mt-4 rounded-xl border border-[#D8E8E8] bg-white p-3">
                        <p className="text-xs font-extrabold text-[#0B6E7A]">{t(lang, "Core standard or operating threshold", "المعيار الهندسي أو التشغيلي")}</p>
                        <p dir="auto" className="mt-1 text-sm leading-6 text-[#3E5E66]">{course.coreEngineeringStandard}</p>
                      </div>
                      <div className="mt-4">
                        <h4 className="flex items-center gap-2 text-sm font-extrabold"><BookOpen size={16} className="text-[#0B6E7A]" />{t(lang, "Key topics", "الموضوعات الأساسية")}</h4>
                        <ul className="mt-2 space-y-2 ps-5 text-sm leading-6 text-[#49676E]">{course.keyTopics.map((topic, index) => <li key={`${course.id}-topic-${index}`} className="list-disc">{topic}</li>)}</ul>
                      </div>
                      <div className="mt-4 rounded-xl border-s-4 border-[#D08B28] bg-[#FFF7E8] p-3">
                        <h4 className="text-xs font-extrabold text-[#805A22]">{t(lang, "Critical field trap", "فخ ميداني حرج")}</h4>
                        <p className="mt-1 text-sm leading-6 text-[#6C573A]">{course.criticalFieldTrap}</p>
                      </div>
                      <div className="mt-4 rounded-xl border border-[#CDE1D4] bg-[#F0F8F1] p-3">
                        <h4 className="flex items-center gap-2 text-xs font-extrabold text-[#276449]"><Target size={15} />{t(lang, "Capstone deliverable", "مخرج المشروع الختامي")}</h4>
                        <p className="mt-1 text-sm leading-6 text-[#466A55]">{course.capstoneDeliverable}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>;
            })}
          </div>

          <footer className="mt-8 rounded-2xl border border-[#D8E6E7] bg-white p-5 text-sm leading-7 text-[#557077]">
            {t(lang, "These are outlines, not full course materials or a live offering. Confirm applicable engineering standards, manufacturer instructions, local regulations, and site-safety requirements before operational use.", "هذه مخططات وليست مواد كورسات كاملة أو عرضًا متاحًا للتسجيل. يجب التحقق من المعايير الهندسية وتعليمات المُصنِّع والأنظمة المحلية ومتطلبات السلامة بالموقع قبل الاستخدام التشغيلي.")}
          </footer>
        </div>
      </main>
    </SiteShell>
  );
}
