import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, BookOpen, PlayCircle } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "@/pages/Home";

const STORY_VIDEO = "/prophets-stories/videos/musa.webm";
const STORY_POSTER = "/prophets-stories/images/musa/musa-complete-story-master-scene.jpg";
const STORY_TEXT = "/prophets-stories/stories/07-musa.txt";

export default function SchoolStoriesPage({ lang, setLang, user, onLogin }: SharedPageProps) {
  const [storyText, setStoryText] = useState("");
  const [textError, setTextError] = useState(false);
  useEffect(() => {
    let active = true;
    fetch(STORY_TEXT).then(response => {
      if (!response.ok) throw new Error("Story text unavailable");
      return response.text();
    }).then(value => { if (active) setStoryText(value); })
      .catch(() => { if (active) setTextError(true); });
    return () => { active = false; };
  }, []);

  return (
    <SiteShell lang={lang} setLang={setLang} user={user} onLogin={onLogin}>
      <main dir={lang === "ar" ? "rtl" : "ltr"} className="min-h-screen bg-[#F5F8F5] px-4 py-8 text-[#173D35] sm:px-6">
        <div className="mx-auto max-w-5xl">
          <Link href="/curricula" className="inline-flex items-center gap-2 text-sm font-bold text-[#247D78]"><ArrowRight size={17}/> العودة للتعليم المدرسي</Link>
          <header className="my-6 rounded-3xl bg-gradient-to-l from-[#103F3B] via-[#17645A] to-[#21877A] p-6 text-white sm:p-9">
            <div className="flex items-center gap-2 text-sm font-bold text-[#D4EDE2]"><BookOpen size={19}/> واحة قصص الأنبياء والحواديت</div>
            <h1 className="mt-3 text-3xl font-black sm:text-4xl">قصة موسى عليه السلام</h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-white/90">رحلة الإيمان والنجاة — شاهد واستكشف القصة داخل مِحور.</p>
          </header>

          <section className="overflow-hidden rounded-3xl border border-[#D8E6DE] bg-[#102F2C] shadow-lg">
            <div className="flex items-center gap-2 px-5 py-4 text-sm font-extrabold text-white"><PlayCircle size={19}/> المشاهدة داخل الموقع</div>
            <video className="aspect-video w-full bg-black" poster={STORY_POSTER} controls controlsList="nodownload noplaybackrate" disablePictureInPicture playsInline preload="metadata" onContextMenu={event => event.preventDefault()}>
              <source src={STORY_VIDEO} type="video/webm"/>
              متصفحك لا يدعم تشغيل الفيديو.
            </video>
          </section>

          <section className="mt-6 rounded-3xl border border-[#D8E6DE] bg-white p-5 shadow-sm sm:p-7">
            <h2 className="text-2xl font-black">النص والمشاهد</h2>
            <p className="mt-2 text-sm leading-7 text-[#60736A]">النص الكامل ووصف المشاهد والسيناريو المرئي للقصة.</p>
            {textError ? <p className="mt-5 rounded-xl bg-[#FFF8E8] p-4 text-sm text-[#80612E]">تعذر تحميل نص القصة حاليًا. سنعيد إتاحته داخل الصفحة بعد مراجعة مسار الملف.</p>
              : storyText ? <pre className="mt-5 whitespace-pre-wrap break-words rounded-2xl bg-[#F7FAF7] p-4 text-sm leading-8 text-[#294D42] font-sans">{storyText}</pre>
              : <p className="mt-5 text-sm text-[#60736A]">جارٍ تجهيز النص والمشاهد…</p>}
          </section>
          <p className="mt-5 text-center text-xs leading-6 text-[#718078]">المشاهدة والقراءة داخل الموقع فقط. لا توجد أزرار تنزيل للطلاب.</p>
        </div>
      </main>
    </SiteShell>
  );
}
