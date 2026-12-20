import React from 'react';
import { Download, LockKeyhole, ShoppingBag } from 'lucide-react';
import { MihwarPlatformProvider, useMihwarPlatform } from '../context/MihwarPlatformContext';
import { UnifiedCommerceModals } from './UnifiedCommerceModals';
import { PRIMARY_GRADE_PACKS, type PrimaryGradePack } from '../data/primaryGradePacks';

function PrimaryGradePackContent({ grade }: { grade: 1 | 2 | 3 | 4 | 5 | 6 }) {
  const pack: PrimaryGradePack = PRIMARY_GRADE_PACKS[grade];
  const { openCatalogItemModal, addToCart } = useMihwarPlatform();

  return (
    <main dir="rtl" className="min-h-screen bg-[#F5F8F5] px-4 py-8 text-[#173D35] sm:px-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="rounded-3xl bg-gradient-to-l from-[#103F3B] via-[#17645A] to-[#21877A] p-6 text-white shadow-lg sm:p-9">
          <div className="text-sm font-extrabold text-[#D4EDE2]">MIHWAR · PRIMARY 2026–2027</div>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">{pack.titleAr}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-8 text-white/90">
            محتوى مساند كامل للترمين: معاينة مجانية لكل مادة، ومواد المراجعة المتقدمة وبنوك الأسئلة ضمن الباقة المدفوعة.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" onClick={() => openCatalogItemModal(pack.bundleProductId)} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-black text-[#17645A]">
              <ShoppingBag size={17} /> تفاصيل الباقة وطلبها
            </button>
            <button type="button" onClick={() => addToCart(pack.bundleProductId, false, true)} className="inline-flex items-center gap-2 rounded-xl border border-white/50 px-5 py-3 text-sm font-black text-white">
              إضافة الباقة للسلة
            </button>
          </div>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
