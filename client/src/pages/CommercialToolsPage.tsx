import React, { useEffect, useMemo, useState } from "react";
import { ArrowRight, BookOpenCheck, BriefcaseBusiness, CheckCircle2, Circle, Clapperboard, Download, Plus, Trash2, Wallet, Sparkles } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "./Home";

type ToolKey = "study" | "crm" | "budget" | "content";
type Task = { id: string; title: string; subject: string; due: string; done: boolean };
type Lead = { id: string; name: string; service: string; stage: string; value: number; followUp: string };
type Entry = { id: string; title: string; kind: "income" | "expense"; category: string; amount: number; date: string };
type Post = { id: string; title: string; channel: string; status: string; publishDate: string; cta: string };

const KEY = "mihwar-com07-tools-v1";
const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
function readSaved<T>(key: string, fallback: T): T {
  try { const value = localStorage.getItem(KEY + ":" + key); return value ? JSON.parse(value) as T : fallback; } catch { return fallback; }
}
function writeSaved<T>(key: string, value: T): void {
  try {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(KEY + ":" + key, JSON.stringify(value));
  } catch {
    // Keep the interface usable when browser storage is unavailable.
  }
}
function money(value: number) { return new Intl.NumberFormat("ar-EG", { maximumFractionDigits: 0 }).format(value) + " ج.م"; }
const tabs: { id: ToolKey; title: string; desc: string; icon: React.ElementType }[] = [
  { id: "study", title: "مركز الاستعداد للامتحان", desc: "خطة مذاكرة ومتابعة الإنجاز", icon: BookOpenCheck },
  { id: "crm", title: "إدارة العملاء والمشروعات", desc: "متابعة الفرص والعروض والتحصيل", icon: BriefcaseBusiness },
  { id: "budget", title: "الميزانية الشهرية", desc: "الدخل والمصروفات وتوزيع 50/30/20", icon: Wallet },
  { id: "content", title: "خط إنتاج المحتوى", desc: "من الفكرة إلى النشر وقياس التحويل", icon: Clapperboard },
];

export default function CommercialToolsPage({ lang, setLang, user, onLogin }: SharedPageProps) {
  const [active, setActive] = useState<ToolKey>("study");
  const [tasks, setTasks] = useState<Task[]>(() => readSaved("tasks", []));
  const [leads, setLeads] = useState<Lead[]>(() => readSaved("leads", []));
  const [entries, setEntries] = useState<Entry[]>(() => readSaved("entries", []));
  const [posts, setPosts] = useState<Post[]>(() => readSaved("posts", []));
  const [taskForm, setTaskForm] = useState({ title: "", subject: "", due: "" });
  const [leadForm, setLeadForm] = useState({ name: "", service: "", stage: "جديد", value: "", followUp: "" });
  const [entryForm, setEntryForm] = useState({ title: "", kind: "expense" as "income" | "expense", category: "معيشة", amount: "", date: new Date().toISOString().slice(0, 10) });
  const [postForm, setPostForm] = useState({ title: "", channel: "LinkedIn", publishDate: "", cta: "" });

  useEffect(() => { writeSaved("tasks", tasks); }, [tasks]);
  useEffect(() => { writeSaved("leads", leads); }, [leads]);
  useEffect(() => { writeSaved("entries", entries); }, [entries]);
  useEffect(() => { writeSaved("posts", posts); }, [posts]);

  const income = useMemo(() => entries.filter(x => x.kind === "income").reduce((s, x) => s + x.amount, 0), [entries]);
  const expenses = useMemo(() => entries.filter(x => x.kind === "expense").reduce((s, x) => s + x.amount, 0), [entries]);
  const doneTasks = tasks.filter(x => x.done).length;
  const stages = ["جديد", "تم التواصل", "عرض سعر", "تفاوض", "تم الاتفاق", "مغلق"];
  const postStages = ["فكرة", "قيد التجهيز", "جاهز للنشر", "تم النشر"];

  const addTask = (e: React.FormEvent) => { e.preventDefault(); if (!taskForm.title.trim()) return; setTasks(v => [{ ...taskForm, id: uid(), done: false }, ...v]); setTaskForm({ title: "", subject: "", due: "" }); };
  const addLead = (e: React.FormEvent) => { e.preventDefault(); if (!leadForm.name.trim()) return; setLeads(v => [{ ...leadForm, id: uid(), value: Number(leadForm.value) || 0 }, ...v]); setLeadForm({ name: "", service: "", stage: "جديد", value: "", followUp: "" }); };
  const addEntry = (e: React.FormEvent) => { e.preventDefault(); if (!entryForm.title.trim() || !(Number(entryForm.amount) > 0)) return; setEntries(v => [{ ...entryForm, id: uid(), amount: Number(entryForm.amount) }, ...v]); setEntryForm(v => ({ ...v, title: "", amount: "" })); };
  const addPost = (e: React.FormEvent) => { e.preventDefault(); if (!postForm.title.trim()) return; setPosts(v => [{ ...postForm, id: uid(), status: "فكرة" }, ...v]); setPostForm({ title: "", channel: "LinkedIn", publishDate: "", cta: "" }); };

  const exportData = () => {
    const payload = { exportedAt: new Date().toISOString(), tasks, leads, entries, posts };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "mihwar-com07-backup.json"; a.click(); URL.revokeObjectURL(url);
  };

  const inputClass = "w-full rounded-xl border border-cyan-900/30 bg-slate-950/70 px-3 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-400";
  const buttonClass = "inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-4 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-40";
  const panelClass = "rounded-2xl border border-cyan-900/50 bg-[#09213b]/80 p-4 sm:p-5 shadow-lg shadow-black/10";

  return <SiteShell lang={lang} setLang={setLang} user={user} onLogin={onLogin}>
    <main dir="rtl" className="min-h-screen bg-[#020B16] px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-black tracking-[.18em] text-cyan-300"><Sparkles size={15}/> MIHWAR · COM-07 WORKSPACE</div>
            <h1 className="text-3xl font-black sm:text-4xl">مساحة أدواتك العملية</h1>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-400">أربع أدوات تساعدك تنظم الدراسة والعمل والمال والمحتوى — وتحتفظ ببياناتك على هذا الجهاز.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={exportData} className="inline-flex items-center gap-2 rounded-xl border border-cyan-800 px-3 py-2.5 text-xs font-bold text-cyan-200 hover:bg-cyan-950"><Download size={15}/> تصدير نسخة احتياطية</button>
            <a href="/" className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-3 py-2.5 text-xs font-bold text-slate-300 hover:bg-slate-800"><ArrowRight size={15}/> العودة لمِحور</a>
          </div>
        </header>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {tabs.map(tab => { const Icon = tab.icon; return <button key={tab.id} onClick={() => setActive(tab.id)} className={`rounded-2xl border p-4 text-right transition ${active === tab.id ? "border-cyan-400 bg-cyan-950/70 shadow-lg shadow-cyan-950/40" : "border-slate-800 bg-slate-900/70 hover:border-slate-600"}`}>
            <div className="mb-3 flex items-center justify-between"><span className="rounded-xl bg-cyan-400/10 p-2.5 text-cyan-300"><Icon size={22}/></span>{active === tab.id && <CheckCircle2 className="text-cyan-300" size={18}/>}</div>
            <strong className="block text-sm font-extrabold">{tab.title}</strong><span className="mt-1 block text-xs text-slate-400">{tab.desc}</span>
          </button>; })}
        </div>

        {active === "study" && <section className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className={panelClass}><span className="text-xs text-slate-400">إجمالي المهام</span><div className="mt-2 text-3xl font-black">{tasks.length}</div></div>
            <div className={panelClass}><span className="text-xs text-slate-400">تم إنجازها</span><div className="mt-2 text-3xl font-black text-emerald-300">{doneTasks}</div></div>
            <div className={panelClass}><span className="text-xs text-slate-400">نسبة الإنجاز</span><div className="mt-2 text-3xl font-black text-cyan-300">{tasks.length ? Math.round(doneTasks / tasks.length * 100) : 0}%</div></div>
          </div>
          <form onSubmit={addTask} className={panelClass + " grid gap-3 md:grid-cols-4"}>
            <input className={inputClass} placeholder="المهمة أو الدرس" value={taskForm.title} onChange={e => setTaskForm(v => ({ ...v, title: e.target.value }))} required/>
            <input className={inputClass} placeholder="المادة / المجال" value={taskForm.subject} onChange={e => setTaskForm(v => ({ ...v, subject: e.target.value }))}/>
            <input className={inputClass} type="date" value={taskForm.due} onChange={e => setTaskForm(v => ({ ...v, due: e.target.value }))}/>
            <button className={buttonClass}><Plus size={16}/> أضف للخطة</button>
          </form>
          <div className={panelClass}><h2 className="mb-4 text-lg font-extrabold">خطة المذاكرة والمهام</h2>{tasks.length === 0 ? <p className="py-8 text-center text-sm text-slate-500">ابدأ بإضافة أول مهمة أو درس في خطتك.</p> : <div className="space-y-2">{tasks.map(t => <div key={t.id} className="flex flex-wrap items-center gap-3 rounded-xl bg-slate-950/60 p-3">
            <button onClick={() => setTasks(v => v.map(x => x.id === t.id ? { ...x, done: !x.done } : x))} aria-label="تغيير حالة المهمة" className="text-cyan-300">{t.done ? <CheckCircle2/> : <Circle/>}</button>
            <div className="min-w-0 flex-1"><div className={t.done ? "font-bold text-slate-500 line-through" : "font-bold"}>{t.title}</div><div className="text-xs text-slate-500">{t.subject || "بدون تصنيف"} {t.due ? " · " + t.due : ""}</div></div>
            <button onClick={() => setTasks(v => v.filter(x => x.id !== t.id))} aria-label="حذف المهمة" className="text-slate-500 hover:text-rose-300"><Trash2 size={16}/></button>
          </div>)}</div>}</div>
        </section>}

        {active === "crm" && <section className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3"><div className={panelClass}><span className="text-xs text-slate-400">العملاء والفرص</span><div className="mt-2 text-3xl font-black">{leads.length}</div></div><div className={panelClass}><span className="text-xs text-slate-400">قيمة الفرص المسجلة</span><div className="mt-2 text-2xl font-black text-cyan-300">{money(leads.reduce((s,x)=>s+x.value,0))}</div></div><div className={panelClass}><span className="text-xs text-slate-400">اتفاقات مكتملة</span><div className="mt-2 text-3xl font-black text-emerald-300">{leads.filter(x=>x.stage==="تم الاتفاق"||x.stage==="مغلق").length}</div></div></div>
          <form onSubmit={addLead} className={panelClass + " grid gap-3 md:grid-cols-3"}>
            <input className={inputClass} placeholder="اسم العميل / الشركة" value={leadForm.name} onChange={e=>setLeadForm(v=>({...v,name:e.target.value}))} required/>
            <input className={inputClass} placeholder="الخدمة أو المشروع" value={leadForm.service} onChange={e=>setLeadForm(v=>({...v,service:e.target.value}))}/>
            <input className={inputClass} type="number" min="0" placeholder="قيمة الفرصة التقديرية (ج.م)" value={leadForm.value} onChange={e=>setLeadForm(v=>({...v,value:e.target.value}))}/>
            <select className={inputClass} value={leadForm.stage} onChange={e=>setLeadForm(v=>({...v,stage:e.target.value}))}>{stages.map(s=><option key={s}>{s}</option>)}</select>
            <input className={inputClass} type="date" value={leadForm.followUp} onChange={e=>setLeadForm(v=>({...v,followUp:e.target.value}))}/>
            <button className={buttonClass}><Plus size={16}/> أضف فرصة</button>
          </form>
          <div className={panelClass}><h2 className="mb-4 text-lg font-extrabold">مسار العملاء</h2>{leads.length===0 ? <p className="py-8 text-center text-sm text-slate-500">سجّل أول عميل أو فرصة عمل لمتابعتها.</p> : <div className="space-y-2">{leads.map(x=><div key={x.id} className="grid gap-3 rounded-xl bg-slate-950/60 p-3 md:grid-cols-[1fr_180px_150px_36px] md:items-center">
            <div><strong>{x.name}</strong><div className="text-xs text-slate-500">{x.service || "خدمة غير محددة"} · {x.followUp ? "متابعة: "+x.followUp : "لم يحدد موعد متابعة"}</div></div>
            <span className="text-sm font-bold text-cyan-200">{money(x.value)}</span>
            <select className={inputClass} value={x.stage} onChange={e=>setLeads(v=>v.map(y=>y.id===x.id?{...y,stage:e.target.value}:y))}>{stages.map(s=><option key={s}>{s}</option>)}</select>
            <button onClick={()=>setLeads(v=>v.filter(y=>y.id!==x.id))} aria-label="حذف العميل" className="text-slate-500 hover:text-rose-300"><Trash2 size={16}/></button>
          </div>)}</div>}</div>
        </section>}

        {active === "budget" && <section className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3"><div className={panelClass}><span className="text-xs text-slate-400">إجمالي الدخل</span><div className="mt-2 text-2xl font-black text-emerald-300">{money(income)}</div></div><div className={panelClass}><span className="text-xs text-slate-400">إجمالي المصروفات</span><div className="mt-2 text-2xl font-black text-rose-300">{money(expenses)}</div></div><div className={panelClass}><span className="text-xs text-slate-400">الرصيد</span><div className="mt-2 text-2xl font-black text-cyan-300">{money(income-expenses)}</div></div></div>
          <form onSubmit={addEntry} className={panelClass + " grid gap-3 md:grid-cols-5"}>
            <input className={inputClass} placeholder="وصف العملية" value={entryForm.title} onChange={e=>setEntryForm(v=>({...v,title:e.target.value}))} required/>
            <select className={inputClass} value={entryForm.kind} onChange={e=>setEntryForm(v=>({...v,kind:e.target.value as "income"|"expense"}))}><option value="expense">مصروف</option><option value="income">دخل</option></select>
            <input className={inputClass} placeholder="التصنيف" value={entryForm.category} onChange={e=>setEntryForm(v=>({...v,category:e.target.value}))}/>
            <input className={inputClass} type="number" min="1" placeholder="المبلغ بالجنيه" value={entryForm.amount} onChange={e=>setEntryForm(v=>({...v,amount:e.target.value}))} required/>
            <button className={buttonClass}><Plus size={16}/> سجّل العملية</button>
          </form>
          <div className={panelClass}><h2 className="mb-2 text-lg font-extrabold">مؤشر توزيع 50 / 30 / 20</h2><p className="mb-4 text-xs text-slate-400">مقارنة إرشادية للمصروفات المسجلة بالدخل المسجل: احتياجات 50%، رغبات 30%، ادخار 20%. صنّف معاملاتك بدقة لتحسين المؤشر.</p>
            {(["معيشة","رغبات","ادخار"] as const).map((cat,i)=>{const spent=entries.filter(x=>x.kind==="expense"&&x.category===cat).reduce((s,x)=>s+x.amount,0);const target=[.5,.3,.2][i];const pct=income?Math.round(spent/income*100):0;return <div key={cat} className="mb-4"><div className="mb-1 flex justify-between text-sm"><strong>{cat} · المستهدف {Math.round(target*100)}%</strong><span className="text-cyan-200">{pct}%</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-800"><div className="h-full rounded-full bg-cyan-400" style={{width:`${Math.min(pct,100)}%`}}/></div></div>})}
          </div>
          <div className={panelClass}><h2 className="mb-3 text-lg font-extrabold">سجل العمليات</h2>{entries.length===0?<p className="py-6 text-center text-sm text-slate-500">أضف أول دخل أو مصروف لبدء المتابعة.</p>:entries.map(x=><div key={x.id} className="mb-2 flex items-center gap-3 rounded-xl bg-slate-950/60 p-3"><div className="min-w-0 flex-1"><strong>{x.title}</strong><div className="text-xs text-slate-500">{x.category} · {x.date}</div></div><strong className={x.kind==="income"?"text-emerald-300":"text-rose-300"}>{x.kind==="income"?"+":"−"}{money(x.amount)}</strong><button onClick={()=>setEntries(v=>v.filter(y=>y.id!==x.id))} aria-label="حذف العملية" className="text-slate-500 hover:text-rose-300"><Trash2 size={16}/></button></div>)}</div>
        </section>}

        {active === "content" && <section className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3"><div className={panelClass}><span className="text-xs text-slate-400">إجمالي الأفكار والمنشورات</span><div className="mt-2 text-3xl font-black">{posts.length}</div></div><div className={panelClass}><span className="text-xs text-slate-400">تم نشرها</span><div className="mt-2 text-3xl font-black text-emerald-300">{posts.filter(x=>x.status==="تم النشر").length}</div></div><div className={panelClass}><span className="text-xs text-slate-400">قيد التجهيز</span><div className="mt-2 text-3xl font-black text-cyan-300">{posts.filter(x=>x.status==="قيد التجهيز"||x.status==="جاهز للنشر").length}</div></div></div>
          <form onSubmit={addPost} className={panelClass + " grid gap-3 md:grid-cols-2"}>
            <input className={inputClass} placeholder="عنوان الفكرة أو المنشور" value={postForm.title} onChange={e=>setPostForm(v=>({...v,title:e.target.value}))} required/>
            <select className={inputClass} value={postForm.channel} onChange={e=>setPostForm(v=>({...v,channel:e.target.value}))}><option>LinkedIn</option><option>Instagram</option><option>Facebook</option><option>YouTube</option><option>TikTok</option></select>
            <input className={inputClass} type="date" value={postForm.publishDate} onChange={e=>setPostForm(v=>({...v,publishDate:e.target.value}))}/>
            <input className={inputClass} placeholder="الدعوة لاتخاذ إجراء CTA" value={postForm.cta} onChange={e=>setPostForm(v=>({...v,cta:e.target.value}))}/>
            <button className={buttonClass + " md:col-span-2"}><Plus size={16}/> أضف إلى خط الإنتاج</button>
          </form>
          <div className={panelClass}><h2 className="mb-4 text-lg font-extrabold">لوحة النشر</h2>{posts.length===0?<p className="py-8 text-center text-sm text-slate-500">أضف فكرة محتوى وحدد منصتها وموعد نشرها.</p>:<div className="grid gap-3 md:grid-cols-2">{posts.map(x=><article key={x.id} className="rounded-xl border border-slate-800 bg-slate-950/60 p-4"><div className="flex items-start justify-between gap-3"><div><strong>{x.title}</strong><p className="mt-1 text-xs text-slate-500">{x.channel} {x.publishDate?"· "+x.publishDate:""}</p></div><button onClick={()=>setPosts(v=>v.filter(y=>y.id!==x.id))} aria-label="حذف المنشور" className="text-slate-500 hover:text-rose-300"><Trash2 size={16}/></button></div>{x.cta&&<p className="mt-2 text-xs text-cyan-200">CTA: {x.cta}</p>}<select className={inputClass+" mt-3"} value={x.status} onChange={e=>setPosts(v=>v.map(y=>y.id===x.id?{...y,status:e.target.value}:y))}>{postStages.map(s=><option key={s}>{s}</option>)}</select></article>)}</div>}</div>
        </section>}

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5 text-xs text-slate-500">
          <span>البيانات محفوظة محليًا في المتصفح الحالي فقط، ولا تتم مزامنتها مع حسابك بعد.</span>
          <span>COM-07 · أدوات إنتاجية من مِحور</span>
        </footer>
      </div>
    </main>
  </SiteShell>;
}
