import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, BookOpen, Headphones, PlayCircle } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "@/pages/Home";

const STORY_VIDEO = "/prophets-stories/videos/musa.webm";
const STORY_POSTER = "/prophets-stories/images/musa/musa-complete-story-master-scene.jpg";
const STORY_AUDIO = "/prophets-stories/audio/07-musa.mp3";
const STORY_TEXT = "/prophets-stories/stories/07-musa.txt";

const SCENE_IMAGES: Record<number, string> = {
  1: "/prophets-stories/images/musa/musa-scene-01-nile-basket.jpg",
  2: "/prophets-stories/images/musa/musa-scene-02-midian-well.jpg",
  3: "/prophets-stories/images/musa/musa-scene-03-tuwa-valley.jpg",
  4: "/prophets-stories/images/musa/musa-scene-04-palace-staff.jpg",
  6: "/prophets-stories/images/musa/musa-scene-06-sea-dawn.jpg",
  7: "/prophets-stories/images/musa/musa-scene-07-parted-sea.jpg",
};

type StoryScene = {
  number: number;
  title: string;
  narration: string;
  image?: string;
};

type ParsedStory = {
  paragraphs: string[];
  scenes: StoryScene[];
};

/** Extract ONLY clean reader-facing Arabic narration and scene voice-overs — never prompts or camera directions. */
function parseCleanMusaStory(raw: string): ParsedStory {
  const paragraphs: string[] = [];
  const start = raw.indexOf("--- النص الصوتي الكامل المتصل");
  if (start >= 0) {
    const afterHeading = raw.slice(raw.indexOf("\n", start) + 1);
    const end = afterHeading.search(/\n---/);
    const body = end < 0 ? afterHeading : afterHeading.slice(0, end);
    for (const line of body.split(/\n+/)) {
      const clean = line.trim();
      if (clean && !clean.startsWith("---") && !clean.startsWith("===")) {
        paragraphs.push(clean);
      }
    }
  }

  const scenes: StoryScene[] = [];
  const sceneRegex = /\[المشهد\s+(\d+)\]\s*([^\n]+)\nالتعليق الصوتي:\s*([^\n]+)/g;
  let match: RegExpExecArray | null;
  while ((match = sceneRegex.exec(raw)) !== null) {
    const num = Number(match[1]);
    const rawTitle = match[2].replace(/\([^)]*\)\s*$/, "").trim();
    const narration = match[3].replace(/^[«"]+|[»"]+$/g, "").trim();
    scenes.push({
      number: num,
      title: rawTitle,
      narration,
      image: SCENE_IMAGES[num],
    });
  }

  return { paragraphs, scenes };
}

export default function SchoolStoriesPage({ lang, setLang, user, onLogin }: SharedPageProps) {
  const [story, setStory] = useState<ParsedStory | null>(null);
  const [textError, setTextError] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(STORY_TEXT)
      .then((response) => {
        if (!response.ok) throw new Error("Story text unavailable");
        return response.text();
      })
      .then((value) => {
        if (active) setStory(parseCleanMusaStory(value));
      })
      .catch(() => {
        if (active) setTextError(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const ar = lang === "ar";
  const Arrow = ar ? ArrowLeft : ArrowRight;

  return (
    <SiteShell lang={lang} setLang={setLang} user={user} onLogin={onLogin}>
      <main dir={ar ? "rtl" : "ltr"} className="min-h-screen bg-[#F5F8F5] px-4 py-8 text-[#173D35] sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link href="/curricula" className="inline-flex items-center gap-2 text-sm font-bold text-[#247D78] hover:text-[#17645A]">
              <ArrowRight size={17} /> العودة للتعليم المدرسي
            </Link>
            <Link
              href="/library/prophets-stories"
              className="inline-flex items-center gap-2 rounded-full border border-[#80BDB0] bg-[#E8F5EE] px-4 py-2 text-xs font-extrabold text-[#17645A] hover:bg-[#D5ECE1]"
            >
              تصفّح قصص الأنبياء الـ 12 كاملة <Arrow size={14} />
            </Link>
          </div>

          <header className="relative my-6 overflow-hidden rounded-3xl bg-[#103F3B] p-6 text-white shadow-lg sm:p-9">
            <img
              src={STORY_POSTER}
              alt="قصة موسى عليه السلام"
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#103F3B]/95 via-[#17645A]/85 to-[#21877A]/65" />
            <div className="relative">
              <div className="flex items-center gap-2 text-sm font-bold text-[#D4EDE2]">
                <BookOpen size={19} /> واحة قصص الأنبياء والحواديت
              </div>
              <h1 className="mt-3 text-3xl font-black sm:text-4xl">قصة سيدنا موسى عليه السلام</h1>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-white/90">
                من ضفة النيل إلى انشقاق البحر — شاهد القصة، استمع لصوت الراوي، واقرأ الأحداث بأسلوب هادئ ومناسب للعائلة.
              </p>
            </div>
          </header>

          <section className="overflow-hidden rounded-3xl border border-[#D8E6DE] bg-[#102F2C] shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 text-sm font-extrabold text-white">
              <span className="inline-flex items-center gap-2">
                <PlayCircle size={19} /> المشاهدة داخل الموقع
              </span>
            </div>
            <video
              className="aspect-video w-full bg-black"
              poster={STORY_POSTER}
              controls
              controlsList="nodownload noplaybackrate"
              disablePictureInPicture
              playsInline
              preload="metadata"
              onContextMenu={(event) => event.preventDefault()}
            >
              <source src={STORY_VIDEO} type="video/webm" />
              متصفحك لا يدعم تشغيل الفيديو.
            </video>
            <div className="flex flex-wrap items-center gap-3 border-t border-white/10 bg-[#0E2826] px-5 py-4 text-white">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#D4EDE2]">
                <Headphones size={16} /> استمع لصوت الراوي
              </span>
              <audio controls preload="none" src={STORY_AUDIO} className="h-9 flex-1 min-w-[200px]" />
            </div>
          </section>

          <section className="mt-6 rounded-3xl border border-[#D8E6DE] bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-black text-[#13332D]">القصة كاملة</h2>
            {textError ? (
              <p className="mt-5 rounded-xl bg-[#FFF8E8] p-4 text-sm text-[#80612E]">
                تعذر تحميل نص القصة حاليًا. يمكنك الاستماع أو المشاهدة أعلاه أو فتح{" "}
                <Link href="/library/prophets-stories" className="font-bold underline">
                  واحة قصص الأنبياء الكاملة
                </Link>
                .
              </p>
            ) : story && story.paragraphs.length > 0 ? (
              <div className="mt-5 space-y-4 rounded-2xl bg-[#F8FBF8] p-5 sm:p-7">
                {story.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-base leading-9 text-[#1F4238] sm:text-lg">
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : (
              <p className="mt-5 text-sm text-[#60736A]">جارٍ تجهيز القصة…</p>
            )}
          </section>

          {story && story.scenes.length > 0 && (
            <section className="mt-6">
              <h2 className="mb-4 text-2xl font-black text-[#13332D]">مشاهد القصة</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {story.scenes.map((scene) => (
                  <article
                    key={scene.number}
                    className="overflow-hidden rounded-2xl border border-[#D8E6DE] bg-white shadow-sm"
                  >
                    {scene.image && (
                      <img
                        src={scene.image}
                        alt={scene.title}
                        loading="lazy"
                        className="h-48 w-full object-cover"
                      />
                    )}
                    <div className="p-5">
                      <span className="text-xs font-black text-[#B78B44]">
                        المشهد {String(scene.number).padStart(2, "0")}
                      </span>
                      <h3 className="mt-1 text-lg font-black text-[#13332D]">{scene.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-[#48665D]">«{scene.narration}»</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          <div className="mt-8 flex justify-center">
            <Link
              href="/library/prophets-stories"
              className="inline-flex items-center gap-2 rounded-2xl bg-[#17645A] px-6 py-3.5 text-sm font-black text-white shadow-sm transition hover:bg-[#125148]"
            >
              استكشف باقي قصص الأنبياء (12 قصة مصوّرة وصوتية) <Arrow size={16} />
            </Link>
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
