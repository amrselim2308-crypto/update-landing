import React from "react";
import { Link, useRoute } from "wouter";
import { ArrowRight, BookMarked, Briefcase, Clock3, Cpu, GraduationCap, HardHat, Library, Sprout, University } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "@/pages/Home";
import NotFound from "@/pages/NotFound";
import universityData from "@/features/mihwar-suite/data/universityLibrary.json";

type Item = { label: string; note?: string; href?: string };
type Group = { title: string; items: Item[] };
type Section = { title: string; description: string; icon: React.ComponentType<{ size?: number }>; tone: string; groups: Group[] };

const TRACKS: Item[] = [
  { label: "المسار 1: اكتشاف الذات والانتقال للعمل" },
  { label: "المسار 2: المهارات المهنية والقيادة" },
  { label: "المسار 3: البنية التحتية وشبكات المرافق" },
  { label: "المسار 4: المكتب الفني" },
  { label: "المسار 5: التنفيذ بالموقع" },
  { label: "المسار 6: اللاندسكيب" },
  { label: "المسار 7: الهندسة الزراعية (الدبلومة)" },
  { label: "المسار 8: الذكاء الاصطناعي والتقنيات الحديثة" },
  { label: "المسار 9: الاستدامة والمياه والطاقة" },
  { label: "المسار 10: ريادة الأعمال والعمل الحر" },
].map(i => ({ ...i, href: i.label.startsWith("المسار 7") ? "/academy/agri-diploma" : "/academy", note: "افتح الأكاديمية واختر المسار" }));

const SECTIONS: Record<string, Section> = {
  university: {
    title: "الجامعة", description: "اختر كليتك لتفتح مقرراتها ومحاضراتها وامتحاناتها.", icon: University, tone: "from-[#2563a8] to-[#173F6B]",
    groups: [{ title: "الكليات", items: universityData.colleges.map(c => ({ label: c.nameAr.split("(")[0].trim(), note: c.sectorAr, href: `/curricula/university-library?college=${c.id}` })) }],
  },
  engineers: {
    title: "المهندسون", description: "مكتبة هندسية وأكاديمية ومكتب ذكاء اصطناعي وحزم تطبيقية.", icon: HardHat, tone: "from-[#B7791F] to-[#7B4A0E]",
    groups: [
      { title: "المكتبة والخدمات", items: [
        { label: "المكتبة الهندسية", href: "/engineering-hub" },
        { label: "المكتب الهندسي بالذكاء الاصطناعي", href: "/ai-engineering-office" },
        { label: "الحزم التطبيقية", note: "أسعار إطلاق بالجنيه", href: "/offers/packs" },
        { label: "كتب المؤسس", href: "/books-suite" },
      ] },
      { title: "مسارات الأكاديمية الهندسية", items: TRACKS.filter(t => /المسار (3|4|5|6|8|9|10):/.test(t.label)) },
    ],
  },
  agriculture: {
    title: "الزراعيون", description: "دبلومة الهندسة الزراعية والكتب والحزم وسوق الزراعة التقنية.", icon: Sprout, tone: "from-[#2F8F5B] to-[#14532D]",
    groups: [{ title: "المحتوى الزراعي", items: [
      { label: "دبلومة الهندسة الزراعية التطبيقية", note: "6 كورسات", href: "/academy/agri-diploma" },
      { label: "كتاب الصوب الزراعية", href: "/books-suite/agriculture" },
      { label: "سوق الزراعة التقنية", href: "/market/agritech" },
      { label: "الحزم التطبيقية", href: "/offers/packs" },
    ] }],
  },
  courses: {
    title: "الكورسات", description: "60 كورسًا في عشرة مسارات.", icon: GraduationCap, tone: "from-[#805B91] to-[#4B2D5C]",
    groups: [{ title: "المسارات", items: TRACKS }],
  },
  library: {
    title: "المكتبة والكتب", description: "كتب ومكتبات عامة وأدبية.", icon: Library, tone: "from-[#8A632D] to-[#5C3F14]",
    groups: [{ title: "المكتبات", items: [
      { label: "المكتبة العامة", href: "/library" },
      { label: "المكتبة الأدبية والتراث", href: "/literary-library" },
      { label: "كتب مِحور", href: "/books-suite" },
      { label: "كتب المؤسس", href: "/founder-vision" },
    ] }],
  },
};

export const EXPLORE_HOME_CARDS = [
  { href: "/curricula", title: "المدارس", note: "ابتدائي · إعدادي · ثانوي", icon: BookMarked, tone: "from-[#21877A] to-[#103F3B]" },
  ...(["university", "engineers", "agriculture", "courses", "library"] as const).map(k => ({ href: `/explore/${k}`, title: SECTIONS[k].title, note: SECTIONS[k].description, icon: SECTIONS[k].icon, tone: SECTIONS[k].tone })),
  { href: "/careers", title: "الوظائف", note: "إعلانات لكل المجالات", icon: Briefcase, tone: "from-[#0f766e] to-[#134e4a]" },
  { href: "/teachers", title: "المعلمون", note: "دروس خصوصية", icon: Cpu, tone: "from-[#c2410c] to-[#7c2d12]" },
];

export default function ExplorePage({ lang, setLang, user, onLogin }: SharedPageProps) {
  const [match, params] = useRoute("/explore/:section");
  const section = match && params ? SECTIONS[params.section] : undefined;
  if (!section) return <NotFound />;
  const Icon = section.icon;
  return (
    <SiteShell lang={lang} setLang={setLang} user={user} onLogin={onLogin}>
      <main dir="rtl" className="min-h-screen bg-[#F5F8F5] px-4 py-8 text-[#173D35] sm:px-6">
        <div className="mx-auto max-w-5xl">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-[#247D78]"><ArrowRight size={17} /> العودة للرئيسية</Link>
          <header className={`my-6 rounded-3xl bg-gradient-to-l ${section.tone} p-7 text-white sm:p-9`}>
            <div className="flex items-center gap-3"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/15"><Icon size={30} /></span><h1 className="text-3xl font-black sm:text-4xl">{section.title}</h1></div>
            <p className="mt-3 text-sm leading-8 text-white/85">{section.description}</p>
          </header>
          {section.groups.map(g => (
            <section key={g.title} className="mb-8">
              <h2 className="mb-3 text-xl font-black">{g.title}</h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map(it => it.href
                  ? <Link key={it.label} href={it.href} className="flex min-h-24 flex-col justify-center rounded-2xl border border-[#D8E6DE] bg-white p-4 shadow-sm hover:border-[#66B6AD]"><strong className="text-sm leading-7">{it.label}</strong>{it.note && <small className="mt-1 text-xs text-[#60736A]">{it.note}</small>}</Link>
                  : <div key={it.label} className="flex min-h-24 flex-col justify-center rounded-2xl border border-dashed border-[#D8E6DE] bg-white/60 p-4 opacity-75"><strong className="text-sm leading-7">{it.label}</strong><small className="mt-1 inline-flex items-center gap-1 text-xs text-[#7A8A83]"><Clock3 size={13} />قريبًا</small></div>)}
              </div>
            </section>
          ))}
        </div>
      </main>
    </SiteShell>
  );
}
