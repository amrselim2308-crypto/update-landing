import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Download, LockKeyhole, ShoppingBag } from 'lucide-react';
import { Link } from 'wouter';
import { MihwarPlatformProvider, useMihwarPlatform } from '../context/MihwarPlatformContext';
import { UnifiedCommerceModals } from './UnifiedCommerceModals';
import { PRIMARY_GRADE_PACKS, type PrimaryGradePack } from '../data/primaryGradePacks';

type CoreSubjectLink = {
  id: string;
  titleAr: string;
  subtitleAr: string;
  href: string;
  cover: string;
  pdfHref?: string;
};

const GRADE_5_CORE_SUBJECTS: CoreSubjectLink[] = [
  {
    id: 'g5-arabic',
    titleAr: 'اللغة العربية',
    subtitleAr: 'منصة تفاعلية شاملة · نحو وقراءة وتدريبات',
    href: '/curricula/grade-5/arabic',
    cover: '/images/arabic_g5_masterbook_cover_1796089076024.jpg',
    pdfHref: '/downloads/arabic-g5/MIHWAR_Arabic_Grade5_Masterbook.pdf',
  },
  {
    id: 'g5-english',
    titleAr: 'اللغة الإنجليزية',
    subtitleAr: '12 وحدة · مفردات وقواعد وقراءة وكتابة',
    href: '/curricula/grade-5/english',
    cover: '/images/english_g5_cover_1796090709702.jpg',
    pdfHref: '/downloads/english-g5/MIHWAR_English_Grade5_Masterbook.pdf',
  },
  {
    id: 'g5-math',
    titleAr: 'الرياضيات',
    subtitleAr: 'تمثيل بصري · فهم المسائل · امتحانات متدرجة',
    href: '/curricula/grade-5/math',
    cover: '/images/math_g5_cover_1796092071983.jpg',
    pdfHref: '/downloads/math-g5/MIHWAR_Math_Grade5_Masterbook.pdf',
  },
  {
    id: 'g5-science',
    titleAr: 'العلوم',
    subtitleAr: 'مختبر تفاعلي واستكشاف النظم البيئية والمادة',
    href: '/curricula/grade-5/science',
    cover: '/images/science_g5_cover_1796093126658.jpg',
    pdfHref: '/downloads/science-g5/MIHWAR_Science_Grade5_Masterbook.pdf',
  },
  {
    id: 'g5-social',
    titleAr: 'الدراسات الاجتماعية',
    subtitleAr: 'خرائط وتاريخ وجغرافيا مصر بأسلوب الفهم',
    href: '/curricula/grade-5/social-studies',
    cover: '/images/social_g5_cover_1796093127706.jpg',
    pdfHref: '/downloads/social-g5/MIHWAR_SocialStudies_Grade5_Masterbook.pdf',
  },
  {
    id: 'g5-ict',
    titleAr: 'تكنولوجيا المعلومات ICT',
    subtitleAr: 'الأمن الرقمي والتطبيق العملي والاختبارات',
    href: '/curricula/grade-5/ict',
    cover: '/images/ict_g5_cover_1796093128476.jpg',
    pdfHref: '/downloads/ict-g5/MIHWAR_ICT_Grade5_Masterbook.pdf',
  },
];

function PrimaryGradePackContent({ grade }: { grade: 1 | 2 | 3 | 4 | 5 | 6 }) {
  const pack: PrimaryGradePack = PRIMARY_GRADE_PACKS[grade];
  const { openCatalogItemModal, addToCart } = useMihwarPlatform();
  const fullInteractiveHref = grade === 3 ? '/curricula/grade-3' : grade === 4 ? '/curricula/grade-4' : null;

  return (
    <main dir="rtl" className="min-h-screen bg-[#F5F8F5] px-4 py-8 text-[#173D35] sm:px-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/curricula?country=egypt&stage=primary" className="inline-flex items-center gap-2 text-sm font-bold text-[#247D78] hover:text-[#17645A]">
            <ArrowRight size={17} /> العودة لكل صفوف الابتدائي
          </Link>
          <Link href="/free" className="inline-flex items-center gap-2 rounded-full border border-[#80BDB0] bg-[#E8F5EE] px-4 py-1.5 text-xs font-extrabold text-[#17645A] hover:bg-[#D5ECE1]">
            المكتبة المفتوحة مجانًا
          </Link>
        </div>

        <header className="rounded-3xl bg-gradient-to-l from-[#103F3B] via-[#17645A] to-[#21877A] p-6 text-white shadow-lg sm:p-9">
          <div className="text-sm font-extrabold text-[#D4EDE2]">MIHWAR · PRIMARY 2026–2027</div>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">{pack.titleAr}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-8 text-white/90">
            {grade === 5
              ? 'جميع المواد الأساسية الست متاحة بالكامل في المنصات التفاعلية أدناه، تليها المواد الإضافية والأنشطة (الدين والفنية والبدنية).'
              : 'محتوى مساند كامل للترمين: معاينة مجانية لكل مادة، ومواد المراجعة المتقدمة وبنوك الأسئلة ضمن الباقة المدفوعة.'}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {fullInteractiveHref && (
              <Link href={fullInteractiveHref} className="inline-flex items-center gap-2 rounded-xl bg-amber-300 px-5 py-3 text-sm font-black text-[#2C1F00] hover:bg-amber-200">
                <BookOpen size={17} /> افتح المنصة التفاعلية الكاملة للصف {grade === 3 ? 'الثالث' : 'الرابع'} <ArrowLeft size={16} />
              </Link>
            )}
            <button type="button" onClick={() => openCatalogItemModal(pack.bundleProductId)} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-black text-[#17645A]">
              <ShoppingBag size={17} /> تفاصيل الباقة وطلبها
            </button>
            <button type="button" onClick={() => addToCart(pack.bundleProductId, false, true)} className="inline-flex items-center gap-2 rounded-xl border border-white/50 px-5 py-3 text-sm font-black text-white">
              إضافة الباقة للسلة
            </button>
          </div>
        </header>

        {grade === 5 && (
          <section aria-labelledby="g5-core-subjects-title" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <span className="text-xs font-black tracking-wide text-[#0B6E7A]">المواد الأساسية التفاعلية · 6 منصات كاملة</span>
                <h2 id="g5-core-subjects-title" className="mt-1 text-2xl font-black text-[#13332D]">
                  مواد الصف الخامس الأساسية
                </h2>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {GRADE_5_CORE_SUBJECTS.map((subj) => (
                <article
                  key={subj.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#D8E6DE] bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#17645A]/60 hover:shadow-md"
                >
                  <div className="relative h-44 w-full overflow-hidden bg-[#103F3B]">
                    <img
                      src={subj.cover}
                      alt={subj.titleAr}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="text-lg font-black text-[#13332D]">{subj.titleAr}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-[#526F66]">{subj.subtitleAr}</p>
                    </div>
                    <div className="mt-4 flex flex-col gap-2">
                      <Link
                        href={subj.href}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#17645A] px-4 py-2.5 text-sm font-black text-white transition hover:bg-[#125148]"
                      >
                        <span>افتح المادة التفاعلية</span>
                        <ArrowLeft size={15} />
                      </Link>
                      {subj.pdfHref && (
                        <a
                          href={subj.pdfHref}
                          download
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#BFD8CB] bg-[#F2F9F6] px-4 py-2 text-xs font-extrabold text-[#17645A] transition hover:bg-[#17645A] hover:text-white"
                        >
                          <Download size={14} /> تحميل الكتاب الشامل PDF
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="space-y-4">
          {grade === 5 && (
            <div>
              <span className="text-xs font-black tracking-wide text-[#B7791F]">مواد تكميلية وأنشطة</span>
              <h2 className="mt-1 text-xl font-black text-[#13332D]">التربية الدينية والبدنية والفنية</h2>
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pack.subjects.map((item) => (
              <article key={item.code} className="flex flex-col rounded-2xl border border-[#D8E6DE] bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-black text-[#21877A]">{item.code}</div>
                    <h2 className="mt-1 text-lg font-black">{item.titleAr}</h2>
                    <p className="mt-1 text-xs text-[#6A7D74]">{item.titleEn}</p>
                  </div>
                  <LockKeyhole size={18} className="text-[#B7791F]" aria-label="المواد المتقدمة مدفوعة" />
                </div>
                <p className="mt-4 text-sm leading-7 text-[#526F66]">درس أول وامتحان تجريبي متاحان مجانًا، مع مراجعة ليلة الامتحان وبنك الأسئلة داخل الاشتراك.</p>
                <a href={item.freePreviewPath} download className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-[#E8F4EE] px-4 py-3 text-sm font-black text-[#176B59] hover:bg-[#D9EEE3]">
                  <Download size={16} /> تحميل المعاينة المجانية
                </a>
                <div className="mt-3 flex justify-between border-t border-[#E5EEE8] pt-3 text-xs font-bold text-[#60736A]">
                  <span>الترم: {item.termPrice} ج.م</span>
                  <span>العام: {item.yearPrice} ج.م</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-[#E4D6B7] bg-[#FFF9EC] p-5 text-sm leading-8 text-[#73572A]">
          <strong>التسعير الرسمي المرفق:</strong> باقة الترم {pack.termBundlePrice} ج.م، والباقة السنوية {pack.yearBundlePrice} ج.م. المواد التعليمية مساندة وليست كتبًا مدرسية رسمية، والملفات المدفوعة لا تُعرض كرابط عام.
        </section>
      </div>
    </main>
  );
}

/** Supplies the cart/catalog context this page needs; it is routed directly, outside the suite App. */
export default function PrimaryGradePackPage({ grade }: { grade: 1 | 2 | 3 | 4 | 5 | 6 }) {
  return (
    <MihwarPlatformProvider>
      <PrimaryGradePackContent grade={grade} />
      <UnifiedCommerceModals onSwitchMode={() => undefined} />
    </MihwarPlatformProvider>
  );
}
