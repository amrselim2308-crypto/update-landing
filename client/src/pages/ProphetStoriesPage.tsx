import { useEffect, useMemo, useRef, useState } from "react";
import { Film, Pause, Play, RotateCcw, Volume2, VolumeX, X } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "@/pages/Home";

interface Story { order: number; id: string; title: string; scenes: number; script: string }

/** Media that exists today. Everything else shows the narrated text and a "video soon" note. */
const IMAGES: Record<string, string[]> = {
  nuh: ["02-prophet-nuh-ark-dawn.jpg"],
  ibrahim: ["04-prophet-ibrahim-sanctuary.jpg"],
  yusuf: ["05-prophet-yusuf-desert-well.jpg"],
  musa: ["musa-complete-story-master-scene.jpg", "musa-scene-01-nile-basket.jpg", "musa-scene-02-midian-well.jpg", "musa-scene-03-tuwa-valley.jpg", "musa-scene-04-palace-staff.jpg", "musa-scene-06-sea-dawn.jpg", "musa-scene-07-parted-sea.jpg"],
  "dawud-sulayman": ["08-prophet-dawud-mountains.jpg"],
  yunus: ["09-prophet-yunus-sea-light.jpg"],
  muhammad: ["12-prophet-muhammad-hira-dawn.jpg", "12-makkah-peace-dawn.jpg"],
};
const VIDEOS: Record<string, string> = { musa: "/prophets-stories/videos/musa.webm" };
const AUDIO: Record<string, string> = {
  adam: "/prophets-stories/audio/01-adam.mp3",
  nuh: "/prophets-stories/audio/02-nuh.mp3",
  "hud-salih": "/prophets-stories/audio/03-hud-salih.mp3",
  ibrahim: "/prophets-stories/audio/04-ibrahim.mp3",
  yusuf: "/prophets-stories/audio/05-yusuf.mp3",
  ayyub: "/prophets-stories/audio/06-ayyub.mp3",
  musa: "/prophets-stories/audio/07-musa.mp3",
  "dawud-sulayman": "/prophets-stories/audio/08-dawud-sulayman.mp3",
  yunus: "/prophets-stories/audio/09-yunus.mp3",
  "zakariya-yahya": "/prophets-stories/audio/10-zakariya-yahya.mp3",
  isa: "/prophets-stories/audio/11-isa.mp3",
  muhammad: "/prophets-stories/audio/12-muhammad.mp3",
};

function narration(text: string) {
  const start = text.indexOf("--- النص الصوتي الكامل المتصل");
  if (start < 0) return [];
  const body = text.slice(text.indexOf("\n", start) + 1);
  const end = body.search(/\n---/);
  return (end < 0 ? body : body.slice(0, end)).split(/\n+/).map(x => x.trim()).filter(x => x && !/^\(للفيديو الواحد\)\s*---$/.test(x));
}

/** Split narrator paragraphs into short caption-sized sentences. */
function captions(paras: string[]) {
  const out: string[] = [];
  for (const p of paras) {
    let carry = "";
    for (const part of p.split(/(?<=[.…؟!])\s+/)) {
      const piece = (carry + " " + part).trim();
      if (piece.length < 28) { carry = piece; continue; }
      out.push(piece); carry = "";
    }
    if (carry) out.push(carry);
  }
  return out;
}

const THEMES = ["from-[#0b2a3a] via-[#14566a] to-[#c89b52]", "from-[#1b1236] via-[#3b2a6b] to-[#d19a66]", "from-[#0d2b24] via-[#1f6b57] to-[#e0c27a]"];

/** Animated narrated scene: moving images, timed captions, optional voice. */
function StoryPlayer({ title, images, folder, lines, order, audioUrl, videoUrl }: { title: string; images: string[]; folder: string; lines: string[]; order: number; audioUrl: string; videoUrl?: string }) {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [voice, setVoice] = useState(false);
  const [done, setDone] = useState(false);
  const [audioFailed, setAudioFailed] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const n = lines.length;

  useEffect(() => {
    if (!playing || done || voice || n === 0) return;
    const next = () => setIdx(i => { if (i + 1 >= n) { setDone(true); setPlaying(false); return i; } return i + 1; });
    const ms = Math.max(3200, lines[idx].length * 85);
    timer.current = window.setTimeout(next, ms);
    return () => window.clearTimeout(timer.current);
  }, [playing, idx, voice, done, n, lines]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (voice && playing && !done) void audio.play().catch(() => undefined);
    else audio.pause();
  }, [voice, playing, done, audioUrl]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const totalWeight = lines.reduce((sum, line) => sum + Math.max(1, line.length), 0);
    const syncCaption = () => {
      if (!Number.isFinite(audio.duration) || audio.duration <= 0 || totalWeight <= 0) return;
      const progress = audio.currentTime / audio.duration;
      let consumed = 0;
      for (let i = 0; i < lines.length; i++) {
        consumed += Math.max(1, lines[i].length);
        if (progress <= consumed / totalWeight) { setIdx(i); return; }
      }
      setIdx(Math.max(0, lines.length - 1));
    };
    const finish = () => { setIdx(Math.max(0, lines.length - 1)); setDone(true); setPlaying(false); };
    audio.addEventListener("timeupdate", syncCaption);
    audio.addEventListener("ended", finish);
    return () => {
      audio.removeEventListener("timeupdate", syncCaption);
      audio.removeEventListener("ended", finish);
    };
  }, [audioUrl, lines]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing && !done) void video.play().catch(() => undefined);
    else video.pause();
  }, [playing, done, videoUrl]);

  useEffect(() => () => { audioRef.current?.pause(); videoRef.current?.pause(); }, []);

  const img = images.length ? images[Math.min(images.length - 1, Math.floor((idx / Math.max(1, n)) * images.length))] : null;
  const pct = n ? Math.round(((done ? n : idx + 1) / n) * 100) : 0;
  const theme = THEMES[order % THEMES.length];

  return <div className="mt-4 overflow-hidden rounded-2xl bg-black">
    <style>{`@keyframes ps-kb{from{transform:scale(1.02) translate(0,0)}to{transform:scale(1.14) translate(-1.5%,-1%)}}@keyframes ps-glow{0%,100%{opacity:.35;transform:scale(1)}50%{opacity:.75;transform:scale(1.15)}}@media (prefers-reduced-motion:reduce){.ps-anim{animation:none!important}}`}</style>
    <div className="relative aspect-video w-full overflow-hidden">
      {videoUrl
        ? <video ref={videoRef} src={videoUrl} playsInline muted loop preload="metadata" className="absolute inset-0 h-full w-full object-cover" />
        : img
        ? <img key={img} src={`/prophets-stories/images/${folder}/${img}`} alt="" className="ps-anim absolute inset-0 h-full w-full object-cover" style={{ animation: "ps-kb 14s ease-out forwards" }}/>
        : <div className={`absolute inset-0 bg-gradient-to-b ${theme}`}>
            {[0, 1, 2, 3, 4].map(k => <span key={k} className="ps-anim absolute rounded-full bg-white/40 blur-2xl" style={{ width: 90 + k * 40, height: 90 + k * 40, left: `${10 + k * 18}%`, top: `${15 + ((k * 23) % 55)}%`, animation: `ps-glow ${6 + k}s ease-in-out ${k}s infinite` }}/>)}
            <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-3xl font-black text-white/90 drop-shadow sm:text-5xl">{title}</div>
          </div>}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-4 pb-4 pt-12 text-center">
        <p key={idx} aria-live="polite" className="mx-auto max-w-xl text-[15px] font-bold leading-8 text-white sm:text-lg">{n ? lines[idx] : "جارٍ التحميل…"}</p>
      </div>
    </div>
    <div className="flex items-center gap-2 bg-[#0f2f33] px-3 py-2 text-white">
      <audio ref={audioRef} src={audioUrl} preload="none" hidden onError={() => { setAudioFailed(true); setVoice(false); }}/>
      <button type="button" aria-label={done ? "إعادة" : playing ? "إيقاف مؤقت" : "تشغيل"} onClick={() => { if (done) { if (audioRef.current) audioRef.current.currentTime = 0; setIdx(0); setDone(false); setPlaying(true); } else setPlaying(p => !p); }} className="rounded-full bg-white/15 p-2 hover:bg-white/25">{done ? <RotateCcw size={18}/> : playing ? <Pause size={18}/> : <Play size={18}/>}</button>
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20"><div className="h-full bg-[#e8d4a6] transition-all" style={{ width: `${pct}%` }}/></div>
      {!audioFailed && <button type="button" aria-label={voice ? "إيقاف الصوت" : "تشغيل صوت الراوي"} onClick={() => { const next = !voice; if (next) { setIdx(0); setDone(false); if (audioRef.current) audioRef.current.currentTime = 0; } setVoice(next); }} className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-2 text-xs font-bold hover:bg-white/25">{voice ? <Volume2 size={16}/> : <VolumeX size={16}/ >}{voice ? "الصوت يعمل" : "تشغيل الصوت"}</button>}
      {audioFailed && <span className="text-xs font-bold text-amber-100">تعذر تحميل صوت الراوي.</span>}
    </div>
  </div>;
}

export default function ProphetStoriesPage(props: SharedPageProps) {
  const [stories, setStories] = useState<Story[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState<Story | null>(null);
  const [paras, setParas] = useState<string[]>([]);

  useEffect(() => {
    fetch("/prophets-stories/manifest.json").then(r => (r.ok ? r.json() : Promise.reject(new Error("bad"))))
      .then(m => setStories(m.ordered_stories as Story[])).catch(() => setFailed(true));
  }, []);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setParas([]);
    fetch(`/prophets-stories/${open.script}`).then(r => (r.ok ? r.text() : "")).then(t => { if (!cancelled) setParas(narration(t)); }).catch(() => undefined);
    return () => { cancelled = true; };
  }, [open]);

  const lines = useMemo(() => captions(paras), [paras]);
  const images = open ? IMAGES[open.id] ?? [] : [];
  const video = open ? VIDEOS[open.id] : undefined;
  const audio = open ? AUDIO[open.id] : undefined;

  return <SiteShell {...props}>
    <main dir="rtl" className="min-h-[70vh] bg-[#f5f1e7] px-4 py-10 text-[#173d42] sm:py-14">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8 rounded-3xl bg-gradient-to-l from-[#0f3b42] via-[#17666b] to-[#397a77] p-7 text-white">
          <span className="inline-flex items-center gap-2 text-xs font-black tracking-[.2em] text-[#e8d4a6]"><Film size={15}/>MIHWAR · STORIES</span>
          <h1 className="mt-3 text-3xl font-black sm:text-4xl">قصص الأنبياء والرسل</h1>
          <p className="mt-3 text-sm leading-8 text-white/90">اثنتا عشرة قصة تُعرض كمشاهد متحركة مع نص الراوي وصوتٍ رجالي عربي رزين اختياري. لا تظهر وجوه الأنبياء عليهم السلام في أي مشهد.</p>
        </header>
        {failed && <p className="rounded-2xl bg-rose-50 p-4 text-center text-sm text-rose-800">تعذر تحميل القصص الآن. حاول لاحقًا.</p>}
        {!failed && !stories && <p className="py-10 text-center text-sm text-slate-500">جارٍ التحميل…</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          {stories?.map(s => {
            const hasVideo = !!VIDEOS[s.id];
            const cover = IMAGES[s.id]?.[0];
            return <button key={s.id} type="button" onClick={() => setOpen(s)} className="overflow-hidden rounded-2xl border border-[#e1e6df] bg-white text-start shadow-sm transition hover:border-[#17666b]">
              {cover ? <img src={`/prophets-stories/images/${s.id}/${cover}`} alt="" loading="lazy" className="h-44 w-full object-cover"/> : <div className={`flex h-44 w-full items-center justify-center bg-gradient-to-b ${THEMES[s.order % THEMES.length]} px-4 text-center text-xl font-black text-white/90`}>{s.title}</div>}
              <div className="p-5">
                <div className="text-xs font-black text-[#bd9655]">القصة {String(s.order).padStart(2, "0")}</div>
                <h2 className="mt-1 text-xl font-black">{s.title}</h2>
                <span className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-bold ${hasVideo ? "bg-teal-50 text-teal-800" : "bg-slate-100 text-slate-600"}`}>{hasVideo ? "فيديو" : "عرض مرئي"}</span>
              </div>
            </button>;
          })}
        </div>
      </div>
      {open && <div role="dialog" aria-modal="true" aria-label={open.title} className="fixed inset-0 z-50 overflow-y-auto bg-black/60 p-3 sm:p-8" onClick={() => setOpen(null)}>
        <div className="mx-auto max-w-2xl rounded-3xl bg-white p-5 sm:p-8" onClick={e => e.stopPropagation()}>
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-2xl font-black">{open.title}</h2>
            <button type="button" aria-label="إغلاق" onClick={() => setOpen(null)} className="rounded-full p-2 hover:bg-slate-100"><X size={20}/></button>
          </div>
          {audio && <StoryPlayer key={open.id} title={open.title} images={images} folder={open.id} lines={lines} order={open.order} audioUrl={audio} videoUrl={video}/>}
          {audio && <p className="mt-3 text-center text-xs text-slate-500">يمكنك تشغيل صوت الراوي أو إيقافه من زر الصوت.</p>}
        </div>
      </div>}
    </main>
  </SiteShell>;
}
