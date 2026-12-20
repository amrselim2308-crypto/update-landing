import React, { useMemo, useState } from 'react';
import {
  MessageCircle,
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileDown,
  Lock,
  LogOut,
  Minus,
  PackageCheck,
  Plus,
  ShoppingCart,
  Sparkles,
  Trash2,
  Truck,
  UserCheck,
  X,
} from 'lucide-react';
import {
  AVAILABILITY_STATUS_LABELS,
  PUBLISH_STATUS_LABELS,
  formatUnifiedPrice,
} from '../data/mihwarUnifiedCatalog';
import { CURRENCY_CONFIG, MARKET_PRODUCTS, formatMarketPrice } from '../data/marketplaceData';
import {
  useMihwarPlatform,
  type ServerOrderRecord,
  type SubscriberPlanTier,
} from '../context/MihwarPlatformContext';
import type { PlatformMode } from './PlatformLauncherBar';

const MIHWAR_WHATSAPP = '201035075006';
const productWhatsAppUrl = (title: string) => `https://wa.me/${MIHWAR_WHATSAPP}?text=${encodeURIComponent(`مرحبًا، أريد شراء ${title} من منصة مِحور ومعرفة السعر النهائي.`)}`;


interface UnifiedCommerceModalsProps {
  onSwitchMode: (mode: PlatformMode) => void;
}

export const UnifiedCommerceModals: React.FC<UnifiedCommerceModalsProps> = ({ onSwitchMode }) => {
  const {
    catalogItems,
    catalogOverrides,
    currency,
    setCurrency,
    cartEntries,
    totalCartCount,
    addToCart,
    updateCartQty,
    removeCartItem,
    isCartOpen,
    closeCartDrawer,
    selectedCatalogItem,
    closeCatalogItemModal,
    submitCartOrder,
    subscriberSession,
    signInSubscriber,
    signOutSubscriber,
    isAuthModalOpen,
    authModalTab,
    openAuthModal,
    closeAuthModal,
  } = useMihwarPlatform();

  const [authName, setAuthName] = useState(subscriberSession.name || '');
  const [authContact, setAuthContact] = useState(subscriberSession.contact || '');
  const [authTier, setAuthTier] = useState<SubscriberPlanTier>(
    subscriberSession.planTier || 'monthly_subscriber'
  );
  const [authFeedback, setAuthFeedback] = useState('');

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<
    'cod' | 'invoice_review' | 'online_gateway_pending'
  >('invoice_review');
  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<ServerOrderRecord | null>(null);
  const [copiedOrderCode, setCopiedOrderCode] = useState(false);

  const detailedCart = useMemo(() => {
    return cartEntries
      .map((entry) => {
        const item = catalogItems.find((c) => c.id === entry.productId);
        if (!item) return null;
        const marketMatch = MARKET_PRODUCTS.find((m) => m.id === entry.productId);
        const hasAdminPriceOverride = catalogOverrides[entry.productId]?.priceEgp !== undefined;
        const isAwaitingPrice =
          item.pricingStatus === 'awaiting_pricing' ||
          (item.pricingStatus === 'priced' && item.priceEgp === null);

        let unitPriceEgp: number | null = null;
        if (item.pricingStatus === 'free_open') {
          unitPriceEgp = 0;
        } else if (!isAwaitingPrice) {
          unitPriceEgp =
            entry.useCohortRate && marketMatch?.cohortPriceEgp && !hasAdminPriceOverride
              ? marketMatch.cohortPriceEgp
              : item.priceEgp;
        }

        const lineTotalEgp = unitPriceEgp !== null ? unitPriceEgp * entry.quantity : null;
        const requiresShipping =
          item.stage === 'agritech_market' ||
          item.productType === 'physical_product' ||
          item.id === 'prod-g5-printed-bundle';
        const isUnavailable =
          !item.isOrderable ||
          item.publishStatus !== 'published' ||
          item.availabilityStatus !== 'available';

        return {
          ...entry,
          item,
          unitPriceEgp,
          lineTotalEgp,
          isAwaitingPrice,
          requiresShipping,
          isUnavailable,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [cartEntries, catalogItems, catalogOverrides]);

  const hasUnavailableItems = detailedCart.some((d) => d.isUnavailable);
  const hasAwaitingPricing = detailedCart.some((d) => d.isAwaitingPrice);
  const hasPhysicalShipping = detailedCart.some((d) => d.requiresShipping);
  const pricedSubtotalEgp = detailedCart.reduce(
    (sum, d) => sum + (d.lineTotalEgp ?? 0),
    0
  );
  const freeShippingThresholdEgp = 2500;
  const qualifiesFreeShipping = pricedSubtotalEgp >= freeShippingThresholdEgp;
  const shippingEgp =
    !hasPhysicalShipping || pricedSubtotalEgp === 0 || qualifiesFreeShipping ? 0 : 120;
  const grandTotalEgp = hasAwaitingPricing ? null : pricedSubtotalEgp + shippingEgp;

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (detailedCart.length === 0) return;
    if (hasUnavailableItems) {
      setCheckoutError('يرجى إزالة البنود غير المتاحة من السلة أولاً قبل إرسال الطلب.');
      return;
    }
    if (!customerName.trim() || !customerPhone.trim() || !customerCity.trim()) {
      setCheckoutError('يرجى إدخال الاسم الكامل ورقم الهاتف والمدينة على الأقل لإرسال الطلب.');
      return;
    }
    setCheckoutError('');
    setSubmitting(true);
    const result = await submitCartOrder({
      customerName: customerName.trim(),
      phone: customerPhone.trim(),
      email: customerEmail.trim(),
      city: customerCity.trim(),
      address: customerAddress.trim(),
      notes: customerNotes.trim(),
      paymentMethodRequested: hasAwaitingPricing ? 'invoice_review' : paymentMethod,
    });
    setSubmitting(false);

    if (!result.ok) {
      setCheckoutError(result.error);
      return;
    }
    setConfirmedOrder(result.order);
  };

  const selectedMarketMeta = selectedCatalogItem
    ? MARKET_PRODUCTS.find((m) => m.id === selectedCatalogItem.id)
    : undefined;

  return (
    <>
      {/* Unified Product Detail Modal (PDP) */}
      {selectedCatalogItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCatalogItem.titleAr}
          className="fixed inset-0 z-50 bg-[#06242A]/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            dir="rtl"
            className="w-full max-w-3xl bg-[#E8DEC8] dark:bg-[#081418] rounded-2xl border border-[#CBBBA0] dark:border-[#1E404C] overflow-hidden max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#CBBBA0] dark:border-[#1B3A44] bg-[#F3ECE0] dark:bg-[#0E2027]">
              <div className="text-xs sm:text-sm font-extrabold text-[#0B6E7A] dark:text-[#56C8CE] flex flex-wrap items-center gap-2">
                <span>{selectedCatalogItem.stageLabelAr}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedCatalogItem.sku}</span>
              </div>
              <button
                type="button"
                onClick={closeCatalogItemModal}
                aria-label="إغلاق تفاصيل المنتج"
                className="w-9 h-9 rounded-lg border border-[#CFE4E6] dark:border-[#244954] inline-flex items-center justify-center text-[#084F5A] dark:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-5 space-y-3">
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#CFE4E6] dark:border-[#1B3A44] bg-white dark:bg-[#0E2027]">
                  <img
                    src={selectedCatalogItem.image}
                    alt={selectedCatalogItem.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-[#0E2027] border border-[#DCEBEB] dark:border-[#1B3A44] space-y-1 text-xs">
                  <div className="font-bold text-[#084F5A] dark:text-[#7AD7DC]">
                    الحالة النظامية للمنتج
                  </div>
                  <div className="text-[#35565E] dark:text-[#B4D3D8]">
                    النشر: <strong>{PUBLISH_STATUS_LABELS[selectedCatalogItem.publishStatus]}</strong> · التوفر:{' '}
                    <strong>{AVAILABILITY_STATUS_LABELS[selectedCatalogItem.availabilityStatus]}</strong>
                  </div>
                </div></div>

              <div className="md:col-span-7 space-y-4">
                <div>
                  <div className="text-xs font-bold text-[#047857] dark:text-[#6EE7B7] mb-1">
                    {selectedCatalogItem.grade} · {selectedCatalogItem.subject} · {selectedCatalogItem.unit}
                  </div>
                  <h2 className="text-xl font-extrabold text-[#084F5A] dark:text-white leading-snug">
                    {selectedCatalogItem.titleAr}
                  </h2>
                </div>

                <p className="text-sm text-[#274F57] dark:text-[#C5E4E8] leading-relaxed">
                  {selectedCatalogItem.descriptionAr}
                </p>

                <div className="space-y-2">
                  <h3 className="text-sm font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                    المحتويات والمواصفات
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[#173038] dark:text-[#D5ECEE]">
                    {selectedCatalogItem.specs.map((spec, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#DCEBEB] dark:border-[#1B3A44] space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <div className="text-xs text-[#4C6D75] dark:text-[#8EB3B9]">التسعير المعتمد</div>
                      <div className="text-xl font-extrabold text-[#084F5A] dark:text-white tabular-nums">
                        {formatUnifiedPrice(selectedCatalogItem, currency)}
                      </div>
                    </div>

                    {selectedMarketMeta?.cohortPriceEgp && (
                      <div className="text-left">
                        <div className="text-xs font-bold text-[#92400E] dark:text-[#FCD34D]">
                          {selectedMarketMeta.cohortLabel}
                        </div>
                        <div className="text-lg font-extrabold text-[#B45309] dark:text-[#FBBF24] tabular-nums">
                          {formatMarketPrice(selectedMarketMeta.cohortPriceEgp, currency)}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {selectedCatalogItem.isOrderable &&
                    selectedCatalogItem.publishStatus === 'published' &&
                    selectedCatalogItem.availabilityStatus === 'available' ? (
                      selectedCatalogItem.pricingStatus === 'awaiting_pricing' ? (
                        <a href={productWhatsAppUrl(selectedCatalogItem.titleAr)} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0B6E7A] text-white text-sm font-extrabold hover:bg-[#085964]">
                          <MessageCircle className="w-4 h-4" /> تواصل لمعرفة السعر والشراء
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            addToCart(selectedCatalogItem.id, false, true);
                            closeCatalogItemModal();
                          }}
                          className="flex-1 px-4 py-3 rounded-xl bg-[#0B6E7A] text-white text-sm font-extrabold hover:bg-[#085964] cursor-pointer whitespace-nowrap"
                        >
                          {selectedCatalogItem.pricingStatus === 'free_open' ? 'أضف لطلب نسخة / باقة' : 'أضف إلى سلة الطلبات'}
                        </button>
                      )
                    ) : (
                      <div className="flex-1 px-4 py-3 rounded-xl bg-[#F1F5F9] dark:bg-[#132930] text-[#475569] dark:text-[#9FC2C7] text-sm font-bold text-center">
                        غير مطروح للشراء حاليًا (
                        {selectedCatalogItem.publishStatus !== 'published'
                          ? PUBLISH_STATUS_LABELS[selectedCatalogItem.publishStatus]
                          : AVAILABILITY_STATUS_LABELS[selectedCatalogItem.availabilityStatus]}
                        )
                      </div>
                    )}

                    {selectedCatalogItem.linkedAppMode && (
                      <button
                        type="button"
                        onClick={() => {
                          const target = selectedCatalogItem.linkedAppMode as PlatformMode;
                          closeCatalogItemModal();
                          onSwitchMode(target);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-[#0B6E7A] text-[#084F5A] dark:text-[#7AD7DC] text-sm font-extrabold hover:bg-[#E6F7F7] dark:hover:bg-[#13333D] cursor-pointer whitespace-nowrap"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>معاينة القسم التعليمي</span>
                      </button>
                    )}

                    {selectedCatalogItem.downloadUrl && (
                      <a
                        href={selectedCatalogItem.downloadUrl}
                        download
                        className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#ECFDF5] dark:bg-[#0F352A] border border-[#6EE7B7]/60 text-[#047857] dark:text-[#6EE7B7] text-sm font-extrabold whitespace-nowrap"
                      >
                        <FileDown className="w-4 h-4" />
                        <span>تحميل PDF المباشر</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Global Cart & Server-Backed Order Drawer */}
      {isCartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="سلة وطلبات منصة مِحور"
          className="fixed inset-0 z-50 bg-[#06242A]/60 backdrop-blur-xs flex justify-end"
        >
          <div
            dir="rtl"
            className="w-full max-w-lg bg-[#E8DEC8] dark:bg-[#081418] h-full overflow-y-auto border-r border-[#CBBBA0] dark:border-[#1B3A44] flex flex-col justify-between shadow-2xl"
          >
            <div className="p-5 space-y-5">
              <div className="flex items-center justify-between border-b border-[#CBBBA0] dark:border-[#1B3A44] pb-4">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-[#0B6E7A] dark:text-[#56C8CE]" />
                  <h2 className="text-lg font-extrabold text-[#084F5A] dark:text-white">
                    سلة الطلبات الموحّدة ({totalCartCount})
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    aria-label="العملة"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as 'EGP' | 'SAR' | 'AED')}
                    className="rounded-lg border border-[#B8A587] dark:border-[#244954] bg-[#F3ECE0] dark:bg-[#0E2027] px-2 py-1 text-xs font-bold"
                  >
                    {(['EGP', 'SAR', 'AED'] as const).map((code) => (
                      <option key={code} value={code}>
                        {CURRENCY_CONFIG[code].labelAr}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedOrder(null);
                      closeCartDrawer();
                    }}
                    aria-label="إغلاق السلة"
                    className="w-9 h-9 rounded-lg border border-[#B8A587] dark:border-[#244954] bg-[#F3ECE0] dark:bg-[#0E2027] inline-flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {confirmedOrder ? (
                <div className="p-6 rounded-2xl bg-[#ECFDF5] dark:bg-[#0F352A] border-2 border-[#10B981] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[#047857] dark:text-[#6EE7B7] font-extrabold text-lg">
                      <PackageCheck className="w-6 h-6 shrink-0" />
                      <span>تم تسجيل الطلب برقم {confirmedOrder.orderCode}</span>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(confirmedOrder.orderCode);
                          setCopiedOrderCode(true);
                          window.setTimeout(() => setCopiedOrderCode(false), 1800);
                        } catch {
                          // Ignore clipboard errors
                        }
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-[#081418] border border-[#10B981]/50 text-xs font-bold text-[#047857] dark:text-[#6EE7B7] cursor-pointer"
                    >
                      {copiedOrderCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedOrderCode ? 'تم النسخ' : 'نسخ الرقم'}</span>
                    </button>
                  </div>
                  <p className="text-sm text-[#064E3B] dark:text-[#CBE6DC] leading-relaxed">
                    شكرًا لك يا {confirmedOrder.customerName}. تم حفظ طلبك في قاعدة طلبات المنصة ويمكنك متابعته في أي وقت من قسم «طلباتي».
                  </p>
                  <div className="p-3 rounded-xl bg-white/80 dark:bg-[#081418]/60 text-xs sm:text-sm space-y-1 text-[#12363E] dark:text-[#E5F2F3]">
                    <div>
                      الحالة: <strong>جديد (بانتظار المراجعة)</strong>
                    </div>
                    <div>
                      حالة الدفع:{' '}
                      <strong>
                        {confirmedOrder.paymentStatus === 'awaiting_payment_gateway'
                          ? 'بانتظار ربط بوابة الدفع'
                          : confirmedOrder.paymentStatus === 'pending_price_quote'
                            ? 'جارٍ تأكيد تفاصيل الطلب'
                            : 'الدفع عند الاستلام (COD)'}
                      </strong>
                    </div>
                    <div className="font-extrabold tabular-nums">
                      الإجمالي:{' '}
                      {confirmedOrder.totalEgp !== null
                        ? formatMarketPrice(confirmedOrder.totalEgp, currency)
                        : 'سيتم تأكيد الإجمالي عبر واتساب'}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmedOrder(null);
                        closeCartDrawer();
                        onSwitchMode('account');
                      }}
                      className="flex-1 py-2.5 rounded-xl bg-[#0B6E7A] text-white text-sm font-bold cursor-pointer"
                    >
                      عرض في صفحة طلباتي
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmedOrder(null);
                        closeCartDrawer();
                      }}
                      className="px-4 py-2.5 rounded-xl bg-[#059669] text-white text-sm font-bold cursor-pointer"
                    >
                      متابعة التصفح
                    </button>
                  </div>
                </div>
              ) : detailedCart.length === 0 ? (
                <div className="py-12 text-center space-y-3">
                  <p className="text-base font-bold text-[#35565E] dark:text-[#9FC2C7]">
                    سلة الطلبات فارغة حاليًا
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeCartDrawer();
                      onSwitchMode('catalog');
                    }}
                    className="px-4 py-2 rounded-lg bg-[#0B6E7A] text-white text-sm font-bold cursor-pointer"
                  >
                    استعراض الدليل والمنتجات
                  </button>
                </div>
              ) : (
                <>
                  {hasPhysicalShipping && (
                    <div className="p-3.5 rounded-xl bg-[#EBF7F7] dark:bg-[#112E37] border border-[#BFE0E2] dark:border-[#1E404C] flex items-center gap-3 text-xs sm:text-sm font-semibold text-[#084F5A] dark:text-[#C5E4E8]">
                      <Truck className="w-5 h-5 text-[#0B6E7A] dark:text-[#56C8CE] shrink-0" />
                      <span>
                        {qualifiesFreeShipping
                          ? 'مؤهل للشحن المجاني للأجهزة والحقائب المطبوعة.'
                          : `أضف بقيمة ${formatMarketPrice(
                              Math.max(0, freeShippingThresholdEgp - pricedSubtotalEgp),
                              currency
                            )} للحصول على الشحن المجاني للمنتجات المطبوعة والمادية.`}
                      </span>
                    </div>
                  )}

                  {hasUnavailableItems && (
                    <div className="p-3.5 rounded-xl bg-[#FEF2F2] dark:bg-[#3B1518] border border-[#EF4444]/60 flex items-start gap-2.5 text-xs font-semibold text-[#B91C1C] dark:text-[#FCA5A5]">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        تحتوي سلتك على بند تم تحديث حالته ليصبح غير متاح للطلب حاليًا. يرجى حذفه للمتابعة.
                      </span>
                    </div>
                  )}<ul className="space-y-3">
                    {detailedCart.map((entry) => (
                      <li
                        key={`${entry.productId}-${entry.useCohortRate}`}
                        className={`p-3.5 rounded-xl bg-[#F3ECE0] dark:bg-[#0E2027] border flex gap-3 ${
                          entry.isUnavailable
                            ? 'border-[#EF4444]/70'
                            : 'border-[#CBBBA0] dark:border-[#1B3A44]'
                        }`}
                      >
                        <img
                          src={entry.item.image}
                          alt={entry.item.imageAlt}
                          className="w-20 h-16 rounded-lg object-cover shrink-0 border border-[#CBBBA0] dark:border-[#1E404C]"
                        />
                        <div className="flex-1 min-w-0 space-y-1.5">
                          <div className="text-sm font-bold text-[#084F5A] dark:text-white leading-snug line-clamp-2">
                            {entry.item.titleAr}
                          </div>
                          {entry.isUnavailable && (
                            <div className="text-[11px] font-bold text-[#B91C1C] dark:text-[#FCA5A5]">
                              غير متاح للطلب حاليًا — يرجى الإزالة
                            </div>
                          )}
                          <div className="text-xs text-[#3D5358] dark:text-[#9FC2C7]">
                            {entry.item.sku} ·{' '}
                            {entry.isAwaitingPrice
                              ? 'يُحدد عبر التواصل'
                              : entry.item.pricingStatus === 'free_open'
                                ? 'مجاني (تنظيم طلب)'
                                : formatMarketPrice(entry.unitPriceEgp ?? 0, currency)}
                          </div>
                          <div className="flex items-center justify-between gap-2 pt-1">
                            <div className="inline-flex items-center gap-1 border border-[#CBBBA0] dark:border-[#244954] bg-[#EFE5D3] dark:bg-[#081418] rounded-lg px-1.5 py-0.5">
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQty(entry.productId, entry.useCohortRate, -1)
                                }
                                aria-label="إنقاص الكمية"
                                className="p-1 cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-2 text-xs font-bold tabular-nums">
                                {entry.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQty(entry.productId, entry.useCohortRate, 1)
                                }
                                aria-label="زيادة الكمية"
                                className="p-1 cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="text-sm font-extrabold text-[#084F5A] dark:text-white tabular-nums">
                                {entry.lineTotalEgp !== null
                                  ? formatMarketPrice(entry.lineTotalEgp, currency)
                                  : 'بانتظار التسعير'}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  removeCartItem(entry.productId, entry.useCohortRate)
                                }
                                aria-label="حذف المنتج"
                                className="text-[#991B1B] dark:text-[#FCA5A5] p-1 cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <form
                    onSubmit={handleCheckoutSubmit}
                    className="p-4 rounded-xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3"
                  >
                    <h3 className="text-sm font-extrabold text-[#084F5A] dark:text-white">
                      نموذج الطلب السريع (Simple Order Form)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="الاسم بالكامل *"
                        className="rounded-lg border border-[#B8A587] dark:border-[#244954] bg-[#EFE5D3] dark:bg-[#081418] px-3 py-2 text-sm text-[#142A2F] dark:text-[#EDE4D3]"
                      />
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="رقم الهاتف / واتساب *"
                        className="rounded-lg border border-[#B8A587] dark:border-[#244954] bg-[#EFE5D3] dark:bg-[#081418] px-3 py-2 text-sm text-[#142A2F] dark:text-[#EDE4D3]"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        required
                        value={customerCity}
                        onChange={(e) => setCustomerCity(e.target.value)}
                        placeholder="المحافظة / المدينة *"
                        className="rounded-lg border border-[#B8A587] dark:border-[#244954] bg-[#EFE5D3] dark:bg-[#081418] px-3 py-2 text-sm text-[#142A2F] dark:text-[#EDE4D3]"
                      />
                      <input
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="البريد الإلكتروني (اختياري)"
                        className="rounded-lg border border-[#B8A587] dark:border-[#244954] bg-[#EFE5D3] dark:bg-[#081418] px-3 py-2 text-sm text-[#142A2F] dark:text-[#EDE4D3]"
                      />
                    </div>
                    <input
                      type="text"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="العنوان التفصيلي أو اسم المدرسة/الكلية"
                      className="w-full rounded-lg border border-[#B8A587] dark:border-[#244954] bg-[#EFE5D3] dark:bg-[#081418] px-3 py-2 text-sm text-[#142A2F] dark:text-[#EDE4D3]"
                    />
                    <input
                      type="text"
                      value={customerNotes}
                      onChange={(e) => setCustomerNotes(e.target.value)}
                      placeholder="ملاحظات الطلب (المسار، الصف، النسخة المطلوبة...)"
                      className="w-full rounded-lg border border-[#B8A587] dark:border-[#244954] bg-[#EFE5D3] dark:bg-[#081418] px-3 py-2 text-sm text-[#142A2F] dark:text-[#EDE4D3]"
                    />

                    <div className="space-y-1.5 pt-1">
                      <div className="text-xs font-bold text-[#3D5358] dark:text-[#B4D3D8]">
                        آلية الدفع وتأكيد الطلب
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {(
                          [
                            ['cod', 'الدفع عند الاستلام (COD)'],
                            ['invoice_review', 'حجز ومراجعة تسعير (تأكيد الإدارة)'],
                            ['online_gateway_pending', 'دفع إلكتروني (بانتظار ربط البوابة)'],
                          ] as const
                        ).map(([pmKey, pmLabel]) => (
                          <button
                            key={pmKey}
                            type="button"
                            onClick={() => setPaymentMethod(pmKey)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                              paymentMethod === pmKey
                                ? 'bg-[#0B6E7A] text-white border-[#0B6E7A]'
                                : 'bg-[#EFE5D3] dark:bg-[#081418] border-[#B8A587] dark:border-[#244954]'
                            }`}
                          >
                            {pmLabel}
                          </button>
                        ))}
                      </div>
                    </div>

                    {checkoutError && (
                      <p className="text-xs font-bold text-[#B91C1C] dark:text-[#FCA5A5]">
                        {checkoutError}
                      </p>
                    )}

                    <div className="pt-3 border-t border-[#E6F1F1] dark:border-[#1B3A44] space-y-1.5 text-sm">
                      <div className="flex justify-between">
                        <span>المجموع للبنود المسعرة</span>
                        <span className="font-bold tabular-nums">
                          {formatMarketPrice(pricedSubtotalEgp, currency)}
                        </span>
                      </div>
                      {hasPhysicalShipping && (
                        <div className="flex justify-between">
                          <span>الشحن والتوصيل</span>
                          <span className="font-bold tabular-nums">
                            {shippingEgp === 0
                              ? 'مجاني'
                              : formatMarketPrice(shippingEgp, currency)}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between text-base font-extrabold text-[#084F5A] dark:text-white pt-1">
                        <span>الإجمالي</span>
                        <span className="tabular-nums">
                          {grandTotalEgp !== null
                            ? formatMarketPrice(grandTotalEgp, currency)
                            : 'بانتظار تسعير البنود غير المسعرة'}
                        </span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting || hasUnavailableItems}
                      className="w-full py-3 rounded-xl bg-gradient-to-l from-[#0B6E7A] to-[#1D9BA6] text-white text-sm font-extrabold hover:from-[#085964] hover:to-[#178791] disabled:opacity-60 cursor-pointer"
                    >
                      {submitting ? 'جارٍ تسجيل الطلب...' : 'إرسال الطلب وتأكيد الرقم'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Subscriber Login & Subscription Clarity Modal */}
      {isAuthModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="حساب المشترك والاشتراكات"
          className="fixed inset-0 z-50 bg-[#06242A]/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            dir="rtl"
            className="w-full max-w-2xl bg-[#E8DEC8] dark:bg-[#081418] rounded-2xl border border-[#CBBBA0] dark:border-[#1E404C] overflow-hidden max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="px-5 py-4 border-b border-[#CBBBA0] dark:border-[#1B3A44] bg-[#F3ECE0] dark:bg-[#0E2027] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-base font-extrabold text-[#084F5A] dark:text-[#EDE4D3]">
                <UserCheck className="w-5 h-5 text-[#0B6E7A]" aria-hidden="true" />
                <span>بوابة الاشتراك وحساب الطالب في مِحور</span>
              </div>
              <button
                type="button"
                onClick={closeAuthModal}
                aria-label="إغلاق نافذة الاشتراك"
                className="w-9 h-9 rounded-lg border border-[#CBBBA0] dark:border-[#244954] inline-flex items-center justify-center text-[#084F5A] dark:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-5">
              {/* Clear 2-Tab Switcher */}
              <div className="flex items-center gap-2 p-1 rounded-xl bg-[#DDD0B6] dark:bg-[#102229] border border-[#CBBBA0] dark:border-[#1E3A44]">
                <button
                  type="button"
                  onClick={() => openAuthModal('subscribe')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs sm:text-sm font-extrabold cursor-pointer transition-colors ${
                    authModalTab === 'subscribe'
                      ? 'bg-[#F3ECE0] dark:bg-[#13333D] text-[#084F5A] dark:text-white shadow-xs'
                      : 'text-[#3D5358] dark:text-[#B8C9CC]'
                  }`}
                >
                  المعاينة المفتوحة مقابل الاشتراك الكامل
                </button>
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs sm:text-sm font-extrabold cursor-pointer transition-colors ${
                    authModalTab === 'login'
                      ? 'bg-[#F3ECE0] dark:bg-[#13333D] text-[#084F5A] dark:text-white shadow-xs'
                      : 'text-[#3D5358] dark:text-[#B8C9CC]'
                  }`}
                >
                  تسجيل الدخول / حسابي
                </button>
              </div>

              {authModalTab === 'subscribe' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#065F46] dark:text-[#6EE7B7]">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>المعاينة والجزء المفتوح (مجاني)</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-[#2A4247] dark:text-[#C5DADC] leading-relaxed">
                        <li>· الكتب السبعة المفتوحة وتحميلات PDF الكاملة.</li>
                        <li>· مراجعات الثانوية العامة والمكتبة الهندسية 01.</li>
                        <li>· الدروس التجريبية الأولى في الصف الثالث والرابع.</li>
                        <li>· موسوعات الصف الخامس التفاعلية المفتوحة.</li>
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl bg-[#EFE5D3] dark:bg-[#13262E] border-2 border-[#0B6E7A] space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#854D0E] dark:text-[#FCD34D]">
                        <Sparkles className="w-4 h-4" aria-hidden="true" />
                        <span>المحتوى الكامل للمشتركين</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-[#142A2F] dark:text-[#EDE4D3] leading-relaxed">
                        <li>· الحزم الدراسية الكاملة والنسخ المطبوعة (ثالثة/رابعة/خامسة).</li>
                        <li>· مسارات الأكاديمية المهنية (60 كورساً) وتأهيل الشركات B2B.</li>
                        <li>· باقات طلاب الكليات العلمية والهندسية وأدوات المعمل.</li>
                        <li>· حفظ التقدم، ملف الفهم الإيجابي، وأولوية التسعير والشحن.</li>
                      </ul>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#DDD0B6] dark:bg-[#0E2027] border border-[#C4B293] dark:border-[#1E3A44] flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-[#142A2F] dark:text-[#EDE4D3] space-y-0.5">
                      <div className="font-extrabold">هل تريد تصفح كل الباقات والأسعار أو طلب حزمة؟</div>
                      <div className="text-[#3D5358] dark:text-[#B8C9CC]">
                        اختر باقتك من الدليل الموحد أو سجّل دخولك لحفظ ملفك الدراسي.
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          closeAuthModal();
                          onSwitchMode('catalog');
                        }}
                        className="px-4 py-2 rounded-xl bg-[#0B6E7A] text-white text-xs font-extrabold hover:bg-[#085964] cursor-pointer"
                      >
                        عرض باقات الاشتراك
                      </button>
                      <button
                        type="button"
                        onClick={() => openAuthModal('login')}
                        className="px-3.5 py-2 rounded-xl border border-[#B5A282] dark:border-[#244954] bg-[#F3ECE0] dark:bg-[#122932] text-[#084F5A] dark:text-[#7AD7DC] text-xs font-extrabold cursor-pointer"
                      >
                        تسجيل الدخول الآن
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {authModalTab === 'login' && (
                <div className="space-y-4">
                  {subscriberSession.isLoggedIn ? (
                    <div className="p-5 rounded-xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <div className="text-xs font-bold text-[#065F46] dark:text-[#6EE7B7]">
                            جلسة مشترك نشطة
                          </div>
                          <h3 className="text-lg font-extrabold text-[#084F5A] dark:text-white">
                            {subscriberSession.name}
                          </h3>
                          {subscriberSession.contact && (
                            <p className="text-xs text-[#3D5358] dark:text-[#B8C9CC]">
                              {subscriberSession.contact}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            signOutSubscriber();
                            setAuthFeedback('تم تسجيل الخروج بنجاح.');
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#CBBBA0] dark:border-[#244954] text-xs font-bold text-[#B91C1C] dark:text-[#FCA5A5] cursor-pointer"
                        >
                          <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>تسجيل الخروج</span>
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-2 border-t border-[#DFD2BA] dark:border-[#1B3A44]">
                        <button
                          type="button"
                          onClick={() => {
                            closeAuthModal();
                            onSwitchMode('account');
                          }}
                          className="px-4 py-2 rounded-xl bg-[#0B6E7A] text-white text-xs font-extrabold cursor-pointer"
                        >
                          الانتقال إلى حسابي وطلباتي
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            closeAuthModal();
                            onSwitchMode('catalog');
                          }}
                          className="px-4 py-2 rounded-xl bg-[#DDD0B6] dark:bg-[#122932] text-[#084F5A] dark:text-[#7AD7DC] text-xs font-extrabold cursor-pointer"
                        >
                          تصفح الباقات والمنتجات
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!authName.trim()) {
                          setAuthFeedback('يرجى كتابة الاسم للتسجيل.');
                          return;
                        }
                        signInSubscriber(authName, authContact, authTier);
                        setAuthFeedback('تم تسجيل الدخول وتفعيل ملف المتعلم بنجاح.');
                      }}
                      className="p-5 rounded-xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3"
                    >
                      <div className="text-sm font-extrabold text-[#084F5A] dark:text-white flex items-center gap-2">
                        <Lock className="w-4 h-4 text-[#0B6E7A]" aria-hidden="true" />
                        <span>تسجيل دخول سريع للمشتركين والطلاب</span>
                      </div>
                      <input
                        type="text"
                        required
                        value={authName}
                        onChange={(e) => setAuthName(e.target.value)}
                        placeholder="الاسم الكامل للطالب أو ولي الأمر *"
                        className="w-full rounded-xl border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#081418] px-3.5 py-2.5 text-sm"
                      />
                      <input
                        type="text"
                        value={authContact}
                        onChange={(e) => setAuthContact(e.target.value)}
                        placeholder="رقم الهاتف أو البريد الإلكتروني"
                        className="w-full rounded-xl border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#081418] px-3.5 py-2.5 text-sm"
                      />
                      <div className="space-y-1.5">
                        <div className="text-xs font-bold text-[#3D5358] dark:text-[#B8C9CC]">
                          نوع الحساب المطلوب:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {(
                            [
                              ['free_preview', 'حساب معاينة مفتوحة (مجاني)'],
                              ['monthly_subscriber', 'مشترك باقة دراسية / مهنية'],
                              ['annual_bundle', 'باقة سنوية / كليات متكاملة'],
                            ] as const
                          ).map(([tierKey, tierLabel]) => (
                            <button
                              key={tierKey}
                              type="button"
                              onClick={() => setAuthTier(tierKey)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                                authTier === tierKey
                                  ? 'bg-[#0B6E7A] text-white border-[#0B6E7A]'
                                  : 'bg-[#E8DEC8] dark:bg-[#081418] border-[#CBBBA0] dark:border-[#244954]'
                              }`}
                            >
                              {tierLabel}
                            </button>
                          ))}
                        </div>
                      </div>
                      {authFeedback && (
                        <p className="text-xs font-bold text-[#065F46] dark:text-[#6EE7B7]">
                          {authFeedback}
                        </p>
                      )}
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl bg-[#0B6E7A] text-white text-sm font-extrabold hover:bg-[#085964] cursor-pointer"
                      >
                        تأكيد الدخول وحفظ الجلسة
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
