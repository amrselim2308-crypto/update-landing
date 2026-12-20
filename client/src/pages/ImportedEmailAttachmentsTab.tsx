import { useMemo, useState } from "react";
import { ArrowUpLeft, Download, FileArchive, FileText, Lock, Search, Video } from "lucide-react";
import { importedEmailAttachments, type ImportedEmailAttachment } from "@/data/importedEmailAttachments";

const CATEGORY_ORDER = ["stories", "faith-topics", "focus", "primary", "commercial", "restricted"];

function formatBytes(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(bytes >= 10 * 1024 * 1024 ? 0 : 1)} MB`;
}

function FileIcon({ format, access }: { format: string; access: ImportedEmailAttachment["access"] }) {
  if (access !== "public") return <Lock size={20} className="shrink-0 text-amber-700" />;
  if (format === "WEBM") return <Video size={20} className="shrink-0 text-[#26877E]" />;
  if (format === "ZIP") return <FileArchive size={20} className="shrink-0 text-[#26877E]" />;
  return <FileText size={20} className="shrink-0 text-[#26877E]" />;
}

function AccessAction({ item }: { item: ImportedEmailAttachment }) {
  if (item.access === "public") {
    return <a href={item.href} download={item.fileName} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B6E7A] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#095B65]"><Download size={15} />تنزيل {item.format}</a>;
  }
  if (item.access === "product") {
    return <a href={item.href} className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#BFDCD4] bg-[#F3FAF6] px-4 py-2.5 text-xs font-extrabold text-[#175451] hover:border-[#72BEB1]">صفحة الحزمة والتفعيل <ArrowUpLeft size={15} /></a>;
  }
  return <a href={item.href} className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-extrabold text-amber-900 hover:border-amber-400">تفاصيل الإتاحة <ArrowUpLeft size={15} /></a>;
}

export default function ImportedEmailAttachmentsTab() {
  const [query, setQuery] = useState("");
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return importedEmailAttachments.filter(item =>
      !needle || `${item.title} ${item.categoryLabel} ${item.format}`.toLowerCase().includes(needle),
    );
  }, [query]);
  const groups = useMemo(() => CATEGORY_ORDER.map(category => ({
    category,
    items: visible.filter(item => item.category === category),
  })).filter(group => group.items.length), [visible]);
  const publicCount = importedEmailAttachments.filter(item => item.access === "public").length;
  const productCount = importedEmailAttachments.filter(item => item.access === "product").length;
  const restrictedCount = importedEmailAttachments.filter(item => item.access === "restricted").length;

  return <section dir="rtl" className="space-y-5">
    <header className="rounded-2xl border border-[#DCE8E2] bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black text-[#26877E]">دفعة مرفقات البريد</p>
          <h2 className="mt-1 text-2xl font-black">مواد جديدة مرتبة حسب نوعها</h2>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-[#617A72]">قُسّمت الملفات إلى قصص وسير، وموضوعات إيمانية، وموارد التركيز والمرحلة الابتدائية، وحزم مهنية. المرفقات المستوردة محفوظة للمراجعة ولا يتوفر تنزيل عام لها حاليًا؛ ستظهر هنا طريقة الإتاحة بعد اعتماد الملفات أو ربطها بمنتجات محمية.</p>
        </div>
        <div className="grid min-w-[230px] grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-[#EAF5F0] p-3"><strong className="block text-xl font-black text-[#17675F]">{publicCount}</strong><span className="text-[10px] font-bold text-[#526F66]">تنزيل مباشر</span></div>
          <div className="rounded-xl bg-[#EEF4F8] p-3"><strong className="block text-xl font-black text-[#315B78]">{productCount}</strong><span className="text-[10px] font-bold text-[#526F66]">حزم محمية</span></div>
          <div className="rounded-xl bg-amber-50 p-3"><strong className="block text-xl font-black text-amber-800">{restrictedCount}</strong><span className="text-[10px] font-bold text-[#526F66]">إتاحة مقيدة</span></div>
        </div>
      </div>
      <div className="relative mt-5 max-w-xl">
        <Search className="absolute right-3 top-3 text-[#78938B]" size={17} />
        <input value={query} onChange={event => setQuery(event.target.value)} placeholder="ابحث باسم المورد أو نوع الملف..." className="w-full rounded-xl border border-[#D5E4DF] bg-[#FAFCFA] py-3 pr-10 pl-3 text-sm outline-none focus:border-[#2CB1B8]" />
      </div>
    </header>

    {groups.map(group => {
      const heading = group.items[0].categoryLabel;
      return <section key={group.category} className="rounded-2xl border border-[#DCE8E2] bg-white p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-black">{heading}</h3>
          <span className="rounded-lg bg-[#E4F2ED] px-3 py-1 text-xs font-bold text-[#17675F]">{group.items.length} ملفات</span>
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {group.items.map(item => <article key={item.id} className="flex min-h-[170px] flex-col rounded-xl border border-[#E5ECE7] bg-[#FAFCFA] p-4">
            <div className="flex items-start gap-3">
              <FileIcon format={item.format} access={item.access} />
              <div className="min-w-0 flex-1">
                <h4 className="font-extrabold leading-6 text-[#175451]">{item.title}</h4>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#718078]">
                  <span className="rounded-md bg-white px-2 py-1">{item.format}</span>
                  <span>{formatBytes(item.sizeBytes)}</span>
                  {item.access === "product" && <span className="rounded-md bg-blue-50 px-2 py-1 text-blue-800">يتطلب تفعيلًا</span>}
                  {item.access === "restricted" && <span className="rounded-md bg-amber-100 px-2 py-1 text-amber-900">مقيّد</span>}
                </div>
              </div>
            </div>
            <p className="mt-3 flex-1 text-xs leading-6 text-[#617A72]">{item.note}</p>
            <div className="mt-3"><AccessAction item={item} /></div>
          </article>)}
        </div>
      </section>;
    })}
    {visible.length === 0 && <p className="rounded-xl border border-[#DCE8E2] bg-white p-6 text-center text-sm text-[#617A72]">لا توجد ملفات تطابق البحث.</p>}
  </section>;
}
