import React from 'react';
import { CheckCircle2, Lock, Sparkles, UserCheck } from 'lucide-react';
import { useMihwarPlatform } from '../context/MihwarPlatformContext';

interface SubscriptionAccessBarProps {
  sectionTitle: string;
  openPreviewSummary: string;
  fullSubscriberSummary: string;
  isCompletelyFree?: boolean;
  onUnlockBundle?: () => void;
  unlockBundleLabel?: string;
}

export const SubscriptionAccessBar: React.FC<SubscriptionAccessBarProps> = ({
  sectionTitle,
  openPreviewSummary,
  fullSubscriberSummary,
  isCompletelyFree = false,
  onUnlockBundle,
  unlockBundleLabel = 'استعراض الباقة الكاملة',
}) => {
  const { subscriberSession, openAuthModal } = useMihwarPlatform();
  const hasFullAccess =
    subscriberSession.isLoggedIn && subscriberSession.planTier !== 'free_preview';

  return (
    <section
      dir="rtl"
      aria-label={`حالة الوصول والاشتراك — ${sectionTitle}`}
      className="no-print max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4"
    >
      <div className="rounded-2xl border border-[#CBBBA0] dark:border-[#1E3A44] bg-[#EFE5D3] dark:bg-[#0E2027] p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Open Preview Column */}
        <div className="lg:col-span-5 space-y-1.5 lg:border-l lg:border-[#D4C5AA] dark:lg:border-[#1E3A44] lg:pl-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#065F46] dark:text-[#6EE7B7]">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isCompletelyFree
                ? 'محتوى مفتوح المصدر · متاح بالكامل مجانًا'
                : 'المعاينة / الجزء المفتوح (مجاني للجميع)'}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#2A4247] dark:text-[#C5DADC] leading-relaxed">
            {openPreviewSummary}
          </p>
        </div>

        {/* Full Subscriber Content Column */}
        <div className="lg:col-span-4 space-y-1.5">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#854D0E] dark:text-[#FCD34D]">
            {hasFullAccess || isCompletelyFree ? (
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {isCompletelyFree
                ? 'مزايا المتعلم المسجّل'
                : hasFullAccess
                  ? `عضوية مفعّلة (${subscriberSession.name})`
                  : 'المحتوى الكامل · مزايا المشتركين'}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#2A4247] dark:text-[#C5DADC] leading-relaxed">
            {fullSubscriberSummary}
          </p>
        </div>

        {/* Clear Action Controls */}
        <div className="lg:col-span-3 flex flex-wrap items-center justify-start lg:justify-end gap-2">
          {!subscriberSession.isLoggedIn ? (
            <>
              <button
                type="button"
                onClick={() => openAuthModal(isCompletelyFree ? 'login' : 'subscribe')}
                className="px-4 py-2 rounded-xl bg-[#0B6E7A] text-white text-xs sm:text-sm font-extrabold hover:bg-[#085964] transition-colors cursor-pointer whitespace-nowrap"
              >
                {isCompletelyFree ? 'تسجيل الدخول لحفظ التقدم' : 'اشترك لتفعيل المحتوى الكامل'}
              </button>
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="px-3.5 py-2 rounded-xl border border-[#B8A587] dark:border-[#244954] bg-[#F5EFE2] dark:bg-[#122932] text-[#142A2F] dark:text-[#EDE4D3] text-xs font-bold hover:border-[#0B6E7A] transition-colors cursor-pointer whitespace-nowrap"
              >
                دخول المشترك
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => openAuthModal('subscribe')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#0B6E7A]/40 bg-[#F5EFE2] dark:bg-[#122932] text-[#084F5A] dark:text-[#7AD7DC] text-xs font-extrabold cursor-pointer whitespace-nowrap"
            >
              <UserCheck className="w-4 h-4" aria-hidden="true" />
              <span>حسابي واشتراكي ({subscriberSession.name})</span>
            </button>
          )}
          {onUnlockBundle && (
            <button
              type="button"
              onClick={onUnlockBundle}
              className="px-3.5 py-2 rounded-xl border border-[#B8A587] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#0B1B21] text-[#084F5A] dark:text-[#7AD7DC] text-xs font-extrabold hover:border-[#0B6E7A] cursor-pointer whitespace-nowrap"
            >
              {unlockBundleLabel}
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
