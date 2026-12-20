import React, { useEffect, useMemo, useState } from 'react';
import {
  MessageCircle,
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  ExternalLink,
  HelpCircle,
  Moon,
  Package,
  RefreshCw,
  Search,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Sun,
  UserCheck,
} from 'lucide-react';
import {
  AVAILABILITY_STATUS_LABELS,
  PUBLISH_STATUS_LABELS,
  STAGE_LABELS_AR,
  type UnifiedCatalogItem,
  type UnifiedStage,
  formatUnifiedPrice,
} from '../data/mihwarUnifiedCatalog';
import { UNDERSTANDING_DIMENSIONS } from '../data/mihwarCoreIdentity';
import { formatMarketPrice } from '../data/marketplaceData';
import { useMihwarPlatform, type ServerOrderRecord } from '../context/MihwarPlatformContext';
import { MihwarBrandIcon } from './MihwarBrandIcon';
import { MihwarPlatformFooter } from './MihwarPlatformFooter';
import { PlatformLauncherBar, type PlatformMode } from './PlatformLauncherBar';
import { SubscriptionAccessBar } from './SubscriptionAccessBar';

export type CatalogAccountTab = 'catalog' | 'orders' | 'profile' | 'support';

interface UnifiedCatalogHubProps {
  onSwitchMode: (mode: PlatformMode) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  initialTab?: CatalogAccountTab;
}

const UNDERSTANDING_IMAGE = '/images/mihwar_understanding_profile_1796094809260.jpg';
const MIHWAR_WHATSAPP = '201035075006';
const productWhatsAppUrl = (title: string) => `https://wa.me/${MIHWAR_WHATSAPP}?text=${encodeURIComponent(`مرحبًا، أريد شراء ${title} من منصة مِحور ومعرفة السعر النهائي.`)}`;

const FULFILLMENT_LABELS: Record<ServerOrderRecord['fulfillmentStatus'], string> = {
  new: 'طلب جديد',
  under_review: 'قيد المراجعة والتسعير',
  preparing: 'قيد التجهيز',
  shipped: 'تم الشحن / التوصيل',
  completed: 'مكتمل',
  cancelled: 'ملغي',
};

const PAYMENT_STATUS_LABELS: Record<ServerOrderRecord['paymentStatus'], string> = {
  cod: 'الدفع عند الاستلام (COD)',
  pending_price_quote: 'بانتظار اعتماد التسعير النهائي',
  awaiting_payment_gateway: 'بانتظار ربط بوابة الدفع الإلكتروني',
  paid_offline: 'تم التحصيل / التوثيق',
};

export const UnifiedCatalogHub: React.FC<UnifiedCatalogHubProps> = ({
  onSwitchMode,
  isDark,
  onToggleTheme,
  initialTab = 'catalog',
}) => {
  const {
    catalogItems,
    catalogAudit,
    currency,
    setCurrency,
    totalCartCount,
    openCartDrawer,
    openCatalogItemModal,
    addToCart,
    savedOrders,
    refreshingOrders,
    refreshSavedOrders,
    lookupCustomerOrder,
    understandingProfile,
    updateLearnerInfo,
    adjustDimensionScore,
    addProfileReflection,
    subscriberSession,
    openAuthModal,
    signOutSubscriber,
  } = useMihwarPlatform();

  const [activeTab, setActiveTab] = useState<CatalogAccountTab>(initialTab);
  const [stageFilter, setStageFilter] = useState<'all' | UnifiedStage>('all');
  const [pricingFilter, setPricingFilter] = useState<'all' | 'free_open' | 'priced' | 'awaiting_pricing'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showUnderPrep, setShowUnderPrep] = useState(false);

  // Order lookup state
  const [lookupCode, setLookupCode] = useState('');
  const [lookupPhone, setLookupPhone] = useState('');
  const [lookupResult, setLookupResult] = useState<ServerOrderRecord | null>(null);
  const [lookupError, setLookupError] = useState('');
  const [lookingUp, setLookingUp] = useState(false);
  const [copiedOrderCode, setCopiedOrderCode] = useState<string | null>(null);

  // Understanding profile editing state
  const [learnerNameInput, setLearnerNameInput] = useState(understandingProfile.learnerName);
  const [gradeLabelInput, setGradeLabelInput] = useState(understandingProfile.gradeLabel);
  const [newReflection, setNewReflection] = useState('');
  const [profileSavedToast, setProfileSavedToast] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    setLearnerNameInput(understandingProfile.learnerName);
    setGradeLabelInput(understandingProfile.gradeLabel);
  }, [understandingProfile.learnerName, understandingProfile.gradeLabel]);

  useEffect(() => {
    if (activeTab === 'orders' && savedOrders.length > 0) {
      void refreshSavedOrders();
    }
    // Refresh once when switching to orders tab
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalogItems.filter((item) => {
      if (item.publishStatus === 'archived' || item.publishStatus === 'draft') return false;
      const isUnderPrepItem =
        item.publishStatus === 'under_preparation' ||
        item.availabilityStatus === 'under_preparation';
      if (!showUnderPrep && isUnderPrepItem) return false;
      if (stageFilter !== 'all' && item.stage !== stageFilter) return false;
      if (pricingFilter !== 'all' && item.pricingStatus !== pricingFilter) return false;
      if (!q) return true;
      return (
        item.titleAr.toLowerCase().includes(q) ||
        item.titleEn.toLowerCase().includes(q) ||
        item.subtitleAr.toLowerCase().includes(q) ||
        item.grade.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q)
      );
    });
  }, [catalogItems, stageFilter, pricingFilter, searchQuery, showUnderPrep]);

  const handleOrderLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError('');
    setLookupResult(null);
    if (!lookupCode.trim() || !lookupPhone.trim()) {
      setLookupError('يرجى إدخال رقم الطلب ورقم الهاتف المستخدم في الطلب.');
      return;
    }
    setLookingUp(true);
    const res = await lookupCustomerOrder(lookupCode, lookupPhone);
    setLookingUp(false);
    if (!res.ok) {
      setLookupError(res.error);
      return;
    }
    setLookupResult(res.order);
  };

  const handleSaveLearnerMeta = (e: React.FormEvent) => {
    e.preventDefault();
    updateLearnerInfo(learnerNameInput, gradeLabelInput);
    setProfileSavedToast(true);
    window.setTimeout(() => setProfileSavedToast(false), 2000);
  };

  const renderOrderCard = (order: ServerOrderRecord) => (
    <article
      key={order.orderCode}
      className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6F1F1] dark:border-[#1B3A44] pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-base font-extrabold text-[#084F5A] dark:text-white tabular-nums">
              {order.orderCode}
            </span>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(order.orderCode);
                  setCopiedOrderCode(order.orderCode);
                  window.setTimeout(
                    () => setCopiedOrderCode((curr) => (curr === order.orderCode ? null : curr)),
                    1800
                  );
                } catch {
                  // Ignore clipboard restrictions
                }
              }}
              aria-label={`نسخ رقم الطلب ${order.orderCode}`}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[#CFE4E6] dark:border-[#244954] text-[11px] font-bold text-[#0B6E7A] dark:text-[#56C8CE] cursor-pointer"
            >
              {copiedOrderCode === order.orderCode ? (
                <Check className="w-3 h-3" />
              ) : (
                <Copy className="w-3 h-3" />
              )}
              <span>{copiedOrderCode === order.orderCode ? 'نُسخ' : 'نسخ'}</span>
            </button>
          </div>
          <div className="text-xs text-[#4C6D75] dark:text-[#9FC2C7]">
            {new Date(order.createdAt).toLocaleString('ar-EG')} · {order.city}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
          <span className="px-2.5 py-1 rounded-md bg-[#E3F6F7] dark:bg-[#133843] text-[#084F5A] dark:text-[#7AD7DC]">
            {FULFILLMENT_LABELS[order.fulfillmentStatus]}
          </span>
          <span className="px-2.5 py-1 rounded-md bg-[#FEF3C7] dark:bg-[#362712] text-[#92400E] dark:text-[#FCD34D]">
            {PAYMENT_STATUS_LABELS[order.paymentStatus]}
          </span>
        </div>
      </div>

      <ul className="space-y-1.5 text-sm">
        {order.items.map((it, idx) => (
          <li key={idx} className="flex flex-wrap items-center justify-between gap-2">
            <span>
              {it.titleAr} × {it.quantity}
            </span>
            <span className="font-bold text-xs tabular-nums">
              {it.unitPriceEgp === 0
                ? 'مجاني'
                : it.lineTotalEgp !== null
                  ? formatMarketPrice(it.lineTotalEgp, order.currency)
                  : 'يُحدد عبر التواصل'}
            </span>
          </li>
        ))}
      </ul>

      {order.shippingEgp > 0 && (
        <div className="flex items-center justify-between text-xs text-[#35565E] dark:text-[#9FC2C7]">
          <span>الشحن والتوصيل</span>
          <span className="font-bold tabular-nums">
            {formatMarketPrice(order.shippingEgp, order.currency)}
          </span>
        </div>
      )}

      <div className="pt-2 border-t border-[#E6F1F1] dark:border-[#1B3A44] flex flex-wrap items-center justify-between gap-2 text-sm font-extrabold">
        <span>الإجمالي المعتمد:</span>
        <span className="tabular-nums text-[#047857] dark:text-[#6EE7B7]">
          {order.totalEgp !== null
            ? formatMarketPrice(order.totalEgp, order.currency)
            : 'قيد التسعير والمراجعة'}
        </span>
      </div>
      {order.adminNote && (
        <div className="p-3 rounded-xl bg-[#FAF7F0] dark:bg-[#081418] text-xs font-semibold">
          
        </div>
      )}
    </article>
  );

  return (
    <div
      dir="rtl"
      className="min-h-screen flex flex-col bg-[#E8DEC8] text-[#142A2F] dark:bg-[#081418] dark:text-[#EDE4D3] transition-colors duration-200"
    >
      <header className="no-print sticky top-0 z-40 border-b border-[#CBBBA0] dark:border-[#1B3A44] bg-[#EFE5D3]/95 dark:bg-[#0B1B21]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSwitchMode('literary')}
            className="inline-flex items-center gap-2.5 text-[#084F5A] dark:text-[#E5F2F3] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MihwarBrandIcon className="w-9 h-9" />
            <span className="font-editorial font-bold text-xl sm:text-2xl">
              دليل مِحور والطلبات
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-5 text-sm font-bold">
            {(
              [
                ['catalog', 'دليل المنتجات والمراحل'],
                ['orders', `طلباتي (${savedOrders.length})`],
                ['profile', 'حساب الطالب وملف الفهم'],
                ['support', 'الدعم والشفافية'],
              ] as const
            ).map(([tabKey, tabLabel]) => (
              <button
                key={tabKey}
                type="button"
                onClick={() => setActiveTab(tabKey)}
                className={`whitespace-nowrap cursor-pointer ${
                  activeTab === tabKey
                    ? 'text-[#0B6E7A] dark:text-[#56C8CE] underline underline-offset-8'
                    : 'text-[#143D46] dark:text-[#CBE6EA]'
                }`}
              >
                {tabLabel}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
              className="w-10 h-10 rounded-lg border border-[#B8A587] dark:border-[#1E404C] bg-[#F3ECE0] dark:bg-[#0E2027] text-[#084F5A] dark:text-[#7AD7DC] inline-flex items-center justify-center cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={openCartDrawer}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg bg-[#0B6E7A] text-white hover:bg-[#085964] cursor-pointer whitespace-nowrap"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>السلة ({totalCartCount})</span>
            </button>
          </div>
        </div>
      </header>

      <PlatformLauncherBar
        currentMode={activeTab === 'orders' || activeTab === 'profile' ? 'account' : 'catalog'}
        onSwitchMode={onSwitchMode}
      />

      <SubscriptionAccessBar
        sectionTitle="الدليل الموحد وباقات الاشتراك"
        openPreviewSummary="العناصر الموسومة بـ «مجاني مفتوح» متاحة فورًا للجميع دون بطاقة أو اشتراك."
        fullSubscriberSummary="الاشتراك الموحّد أو باقة الكلية تفعّل الوصول الكامل لكل المواد + خصم المتجر، مع حفظ الطلبات في حسابك."
        onUnlockBundle={() => openAuthModal('subscribe')}
        unlockBundleLabel="خطط الاشتراك والباقات"
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Mobile & Desktop Sub-Tabs Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F3ECE0] dark:bg-[#0E2027] p-3.5 rounded-2xl border border-[#CBBBA0] dark:border-[#1B3A44]">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['catalog', 'دليل المنتجات والمراحل', Package],
                ['orders', `طلباتي (${savedOrders.length})`, ClipboardList],
                ['profile', 'حساب المشترك وملف الفهم', UserCheck],
                ['support', 'الدعم والشفافية', HelpCircle],
              ] as const
            ).map(([key, label, Icon]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer whitespace-nowrap ${
                  activeTab === key
                    ? 'bg-[#0B6E7A] text-white'
                    : 'bg-[#E8DEC8] dark:bg-[#112A32] text-[#2A4247] dark:text-[#B4D3D8]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="font-bold">العملة:</span>
            {(['EGP', 'SAR', 'AED'] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCurrency(c)}
                className={`px-2.5 py-1 rounded-md font-bold cursor-pointer ${
                  currency === c
                    ? 'bg-[#0B6E7A] text-white'
                    : 'bg-[#E8DEC8] dark:bg-[#112A32]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* TAB 1: UNIFIED CATALOG */}
        {activeTab === 'catalog' && (
          <div className="space-y-6">
            <div className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-extrabold text-[#084F5A] dark:text-white">
                    الدليل الموحد للمنتجات والمراحل التعليمية في مِحور
                  </h1>
                  <p className="text-sm text-[#35565E] dark:text-[#B4D3D8]">
                    {catalogAudit.totalCatalogItems} عنصرًا مصنفًا: {catalogAudit.freeOpenCount} مجاني مفتوح ·{' '}
                    {catalogAudit.pricedCount} مسعر جاهز · {catalogAudit.awaitingPricingCount} بانتظار تسعير ·{' '}
                    {catalogAudit.underPreparationCount} قيد الإعداد
                  </p>
                </div>

                <div className="relative w-full md:w-80">
                  <Search className="w-4 h-4 text-[#0B6E7A] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ابحث باسم المادة، الصف، الباقة، SKU..."
                    className="w-full rounded-xl border border-[#B8A587] dark:border-[#244954] bg-[#EFE5D3] dark:bg-[#081418] pr-9 pl-3 py-2 text-sm text-[#142A2F] dark:text-[#EDE4D3]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setStageFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    stageFilter === 'all'
                      ? 'bg-[#0B6E7A] text-white'
                      : 'bg-[#E8DEC8] dark:bg-[#112A32]'
                  }`}
                >
                  كل المراحل
                </button>
                {(Object.keys(STAGE_LABELS_AR) as UnifiedStage[]).map((stKey) => (
                  <button
                    key={stKey}
                    type="button"
                    onClick={() => setStageFilter(stKey)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      stageFilter === stKey
                        ? 'bg-[#0B6E7A] text-white'
                        : 'bg-[#E8DEC8] dark:bg-[#112A32]'
                    }`}
                  >
                    {STAGE_LABELS_AR[stKey]}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-2 border-t border-[#DFD2BA] dark:border-[#1B3A44]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold">تصفية التسعير:</span>
                  {(
                    [
                      ['all', 'الكل'],
                      ['free_open', 'مجاني مفتوح المصدر'],
                      ['priced', 'مسعّر وجاهز'],
                      ['awaiting_pricing', 'يُحدد عبر التواصل'],
                    ] as const
                  ).map(([pKey, pLabel]) => (
                    <button
                      key={pKey}
                      type="button"
                      onClick={() => setPricingFilter(pKey)}
                      className={`px-3 py-1 rounded-lg font-bold border cursor-pointer ${
                        pricingFilter === pKey
                          ? 'bg-[#E3F6F7] dark:bg-[#133843] border-[#0B6E7A] text-[#084F5A] dark:text-[#7AD7DC]'
                          : 'bg-[#EFE5D3] dark:bg-[#081418] border-[#CBBBA0] dark:border-[#1E404C]'
                      }`}
                    >
                      {pLabel}
                    </button>
                  ))}
                </div>

                {catalogAudit.underPreparationCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowUnderPrep((prev) => !prev)}
                    className={`px-3 py-1 rounded-lg font-bold border cursor-pointer ${
                      showUnderPrep
                        ? 'bg-[#FEF3C7] dark:bg-[#2F2411] border-[#F59E0B] text-[#854D0E] dark:text-[#FCD34D]'
                        : 'bg-[#EFE5D3] dark:bg-[#081418] border-[#B8A587] dark:border-[#1E404C] text-[#3D5358] dark:text-[#B4D3D8]'
                    }`}
                  >
                    {showUnderPrep
                      ? `إخفاء «قريباً» (${catalogAudit.underPreparationCount})`
                      : `عرض البنود قيد التجهيز · قريباً (${catalogAudit.underPreparationCount})`}
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredCatalog.map((item: UnifiedCatalogItem) => {
                const isUnderPrep =
                  item.publishStatus === 'under_preparation' ||
                  item.availabilityStatus === 'under_preparation';
                return (
                  <article
                    key={item.id}
                    className="rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/10] bg-[#EFE5D3] dark:bg-[#112A32] overflow-hidden relative">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          className="w-full h-full object-cover"
                        />
                        {isUnderPrep && (
                          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#EFE5D3]/95 border border-[#B8A587] text-[#854D0E] text-xs font-extrabold">
                            قريباً
                          </span>
                        )}
                      </div>
                      <div className="p-5 space-y-2">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                          <span>{item.grade}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{item.sku}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              isUnderPrep
                                ? 'text-[#B45309] dark:text-[#FCD34D]'
                                : 'text-[#047857] dark:text-[#6EE7B7]'
                            }
                          >
                            {PUBLISH_STATUS_LABELS[item.publishStatus]}
                          </span>
                        </div>

                        <h2 className="text-base font-extrabold text-[#084F5A] dark:text-white leading-snug">
                          {item.titleAr}
                        </h2>
                        <p className="text-xs text-[#35565E] dark:text-[#B4D3D8] line-clamp-2 leading-relaxed">
                          {item.subtitleAr}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-3 border-t border-[#E6F1F1] dark:border-[#1B3A44] space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-extrabold text-[#084F5A] dark:text-white tabular-nums">
                          {formatUnifiedPrice(item, currency)}
                        </span>
                        <span className="text-[11px] font-bold text-[#4C6D75] dark:text-[#9FC2C7]">
                          {AVAILABILITY_STATUS_LABELS[item.availabilityStatus]}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {item.isOrderable &&
                        item.publishStatus === 'published' &&
                        item.availabilityStatus === 'available' ? (
                          item.pricingStatus === 'awaiting_pricing' ? (
                            <a href={productWhatsAppUrl(item.titleAr)} target="_blank" rel="noopener noreferrer" className="flex-1 px-3.5 py-2 rounded-xl bg-[#0B6E7A] text-white text-xs font-extrabold text-center hover:bg-[#085964]">
                              <MessageCircle className="w-3.5 h-3.5 inline ml-1" />
                              تواصل لمعرفة السعر والشراء
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => addToCart(item.id, false, true)}
                              className="flex-1 px-3.5 py-2 rounded-xl bg-[#0B6E7A] text-white text-xs font-extrabold hover:bg-[#085964] cursor-pointer whitespace-nowrap"
                            >
                              <ShoppingBag className="w-3.5 h-3.5 inline ml-1" />
                              أضف للطلب
                            </button>
                          )
                        ) : (
                          <span className="flex-1 text-center px-3 py-2 rounded-xl bg-[#FEF3C7] dark:bg-[#2F2411] text-[#92400E] dark:text-[#FCD34D] text-xs font-bold">
                            {AVAILABILITY_STATUS_LABELS[item.availabilityStatus]} (غير متاح للطلب)
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => openCatalogItemModal(item)}
                          className="px-3 py-2 rounded-xl border border-[#CFE4E6] dark:border-[#244954] text-xs font-bold cursor-pointer whitespace-nowrap"
                        >
                          التفاصيل
                        </button>

                        {item.linkedAppMode && (
                          <button
                            type="button"
                            onClick={() => onSwitchMode(item.linkedAppMode as PlatformMode)}
                            title="فتح القسم التفاعلي"
                            className="p-2 rounded-xl border border-[#CFE4E6] dark:border-[#244954] text-[#0B6E7A] dark:text-[#56C8CE] cursor-pointer"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: MY ORDERS & TRACKING */}
        {activeTab === 'orders' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
              <h1 className="text-xl font-extrabold text-[#084F5A] dark:text-white">
                تتبع طلب سابق (Order Lookup)
              </h1>
              <p className="text-xs sm:text-sm text-[#3D5358] dark:text-[#B4D3D8]">
                أدخل رقم الطلب (مثل ORD-2026...) ورقم الهاتف المسجل لعرض حالة الطلب المحدثة من الخادم.
              </p>
              <form onSubmit={handleOrderLookup} className="space-y-3">
                <input
                  type="text"
                  dir="ltr"
                  value={lookupCode}
                  onChange={(e) => setLookupCode(e.target.value)}
                  placeholder="ORD-YYYYMMDD-XXXX"
                  className="w-full rounded-xl border border-[#B8A587] dark:border-[#244954] bg-[#EFE5D3] dark:bg-[#081418] px-3.5 py-2.5 text-sm font-mono"
                />
                <input
                  type="tel"
                  value={lookupPhone}
                  onChange={(e) => setLookupPhone(e.target.value)}
                  placeholder="رقم الهاتف المستخدم في الطلب"
                  className="w-full rounded-xl border border-[#B8A587] dark:border-[#244954] bg-[#EFE5D3] dark:bg-[#081418] px-3.5 py-2.5 text-sm"
                />
                {lookupError && (
                  <p className="text-xs font-bold text-[#B91C1C] dark:text-[#FCA5A5]">
                    {lookupError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={lookingUp}
                  className="w-full py-2.5 rounded-xl bg-[#0B6E7A] text-white text-sm font-extrabold cursor-pointer"
                >
                  {lookingUp ? 'جارٍ البحث...' : 'تحقق من حالة الطلب'}
                </button>
              </form>

              {lookupResult && (
                <div className="pt-3 border-t border-[#DFD2BA] dark:border-[#1B3A44]">
                  <div className="text-xs font-extrabold text-[#047857] dark:text-[#6EE7B7] mb-2">
                    نتيجة البحث المباشر من الخادم:
                  </div>
                  {renderOrderCard(lookupResult)}
                </div>
              )}
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-extrabold text-[#084F5A] dark:text-white">
                  طلباتي المسجلة على هذا الجهاز ({savedOrders.length})
                </h2>
                <div className="flex items-center gap-3">
                  {savedOrders.length > 0 && (
                    <button
                      type="button"
                      onClick={() => void refreshSavedOrders()}
                      disabled={refreshingOrders}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#B8A587] dark:border-[#244954] bg-[#EFE5D3] dark:bg-[#0E2027] text-xs font-bold cursor-pointer disabled:opacity-60"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${refreshingOrders ? 'animate-spin' : ''}`} />
                      <span>تحديث الحالة</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveTab('catalog')}
                    className="text-xs font-extrabold text-[#0B6E7A] dark:text-[#56C8CE] hover:underline cursor-pointer"
                  >
                    أضف منتجات جديدة ←
                  </button>
                </div>
              </div>
              {savedOrders.length === 0 ? (
                <div className="p-8 text-center rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3">
                  <p className="text-sm font-bold text-[#3D5358] dark:text-[#9FC2C7]">
                    لم تقم بتسجيل أي طلبات بعد من هذا المتصفح.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('catalog')}
                    className="px-4 py-2 rounded-xl bg-[#0B6E7A] text-white text-xs font-extrabold cursor-pointer"
                  >
                    استعراض الباقات والمنتجات
                  </button>
                </div>
              ) : (
                <div className="space-y-4">{savedOrders.map(renderOrderCard)}</div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: STUDENT / PARENT ACCOUNT & UNDERSTANDING PROFILE */}
        {activeTab === 'profile' && (
          <div className="space-y-6">
            {/* Subscriber Account & Session Panel */}
            <div className="p-5 rounded-2xl bg-[#EFE5D3] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-extrabold text-[#084F5A] dark:text-[#7AD7DC]">
                  حساب المشترك وجلسة الدخول
                </div>
                <div className="text-base font-extrabold text-[#142A2F] dark:text-white">
                  {subscriberSession.isLoggedIn
                    ? `مرحبًا ${subscriberSession.name} (${subscriberSession.planTier === 'annual_bundle' ? 'الباقة السنوية الشاملة' : subscriberSession.planTier === 'monthly_subscriber' ? 'اشتراك شهري مفعّل' : 'عضوية معاينة مجانية'})`
                    : 'أنت تتصفح حاليًا بوضع المعاينة المجانية دون تسجيل دخول'}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => openAuthModal(subscriberSession.isLoggedIn ? 'subscribe' : 'login')}
                  className="px-4 py-2 rounded-xl bg-[#0B6E7A] text-white text-xs sm:text-sm font-extrabold hover:bg-[#085964] cursor-pointer"
                >
                  {subscriberSession.isLoggedIn ? 'إدارة الباقة والاشتراك' : 'تسجيل الدخول / تفعيل الاشتراك'}
                </button>
                {subscriberSession.isLoggedIn && (
                  <button
                    type="button"
                    onClick={signOutSubscriber}
                    className="px-3.5 py-2 rounded-xl border border-[#B8A587] dark:border-[#244954] bg-[#F3ECE0] dark:bg-[#122932] text-xs font-bold text-[#142A2F] dark:text-[#EDE4D3] cursor-pointer"
                  >
                    تسجيل الخروج
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44]">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#047857] dark:text-[#6EE7B7]">
                  <Sparkles className="w-4 h-4" />
                  <span>MIHWAR Understanding Profile — ملف نمو الفهم الإيجابي</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#084F5A] dark:text-white">
                  ملف المتعلم: {understandingProfile.learnerName}
                </h1>
                <p className="text-sm text-[#2A4247] dark:text-[#C5E4E8] leading-relaxed">
                  لا نضع للطفل ألقابًا سلبية ولا نقارنه بغيره؛ يتابع هذا الملف نموه عبر 6 محاور إيجابية للفهم والتطبيق والفضول والتعاون.
                </p>

                <form
                  onSubmit={handleSaveLearnerMeta}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2"
                >
                  <input
                    type="text"
                    value={learnerNameInput}
                    onChange={(e) => setLearnerNameInput(e.target.value)}
                    placeholder="اسم الطالب / المتعلم"
                    className="rounded-xl border border-[#B8A587] dark:border-[#244954] bg-[#EFE5D3] dark:bg-[#081418] px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={gradeLabelInput}
                    onChange={(e) => setGradeLabelInput(e.target.value)}
                    placeholder="الصف الدراسي (مثلاً: ثالثة / رابعة)"
                    className="rounded-xl border border-[#B8A587] dark:border-[#244954] bg-[#EFE5D3] dark:bg-[#081418] px-3 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#0B6E7A] text-white text-sm font-extrabold cursor-pointer"
                  >
                    حفظ البيانات ({understandingProfile.completedLessonIds.length} درس مكتمل)
                  </button>
                </form>
                {profileSavedToast && (
                  <div className="text-xs font-bold text-[#047857] dark:text-[#6EE7B7]">
                    تم تحديث وحفظ ملف الفهم على المنصة.
                  </div>
                )}
              </div>

              <div className="lg:col-span-5">
                <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#CFE4E6] dark:border-[#1E404C]">
                  <img
                    src={UNDERSTANDING_IMAGE}
                    alt="لوحة ملف الفهم الإيجابي للطلاب وأولياء الأمور"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* 6 Positive Dimensions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {UNDERSTANDING_DIMENSIONS.map((dim) => {
                const value = understandingProfile.scores[dim.id] ?? 65;
                return (
                  <div
                    key={dim.id}
                    className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h2 className="text-base font-extrabold text-[#084F5A] dark:text-white">
                          {dim.titleAr}
                        </h2>
                        <div className="text-xs text-[#3D5358] dark:text-[#9FC2C7]">{dim.titleEn}</div>
                      </div>
                      <span className="text-lg font-extrabold text-[#047857] dark:text-[#6EE7B7] tabular-nums">
                        {value}%
                      </span>
                    </div>

                    <div className="w-full h-2.5 rounded-full bg-[#DDD0B6] dark:bg-[#132E37] overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-l from-[#0B6E7A] to-[#10B981] rounded-full transition-all"
                        style={{ width: `${value}%` }}
                      />
                    </div>

                    <p className="text-xs text-[#2A4247] dark:text-[#C5E4E8] leading-relaxed">
                      {dim.guidingPromptAr}
                    </p>
                    <p className="text-xs font-semibold text-[#047857] dark:text-[#6EE7B7]">
                      {dim.positiveFeedbackTemplateAr}
                    </p>

                    <div className="flex items-center gap-2 pt-1">
                      <label htmlFor={`dim-${dim.id}`} className="text-[11px] font-bold">
                        تقييم ذاتي داعم:
                      </label>
                      <input
                        id={`dim-${dim.id}`}
                        type="range"
                        min={20}
                        max={100}
                        step={5}
                        value={value}
                        onChange={(e) => adjustDimensionScore(dim.id, Number(e.target.value))}
                        className="flex-1 accent-[#0B6E7A]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Reflections Journal */}
            <div className="p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
              <h2 className="text-lg font-extrabold text-[#084F5A] dark:text-white">
                سجل التأملات والأسئلة اليومية ({understandingProfile.reflections.length})
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newReflection.trim()) return;
                  addProfileReflection('تأمل حر من ملف الطالب', newReflection);
                  setNewReflection('');
                }}
                className="flex flex-col sm:flex-row gap-2"
              >
                <input
                  type="text"
                  value={newReflection}
                  onChange={(e) => setNewReflection(e.target.value)}
                  placeholder="أضف شيئًا جديدًا فهمته اليوم أو تجربة قمت بها مع أسرتك..."
                  className="flex-1 rounded-xl border border-[#B8A587] dark:border-[#244954] bg-[#EFE5D3] dark:bg-[#081418] px-3.5 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#0B6E7A] text-white text-sm font-extrabold cursor-pointer whitespace-nowrap"
                >
                  إضافة للسجل
                </button>
              </form>

              {understandingProfile.reflections.length > 0 && (
                <ul className="space-y-2.5">
                  {understandingProfile.reflections.map((ref) => (
                    <li
                      key={ref.id}
                      className="p-3.5 rounded-xl bg-[#EFE5D3] dark:bg-[#081418] border border-[#CBBBA0] dark:border-[#1B3A44] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <div className="text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                          {ref.lessonTitle}
                        </div>
                        <div className="text-sm">{ref.note}</div>
                      </div>
                      <span className="text-[11px] text-[#3D5358] dark:text-[#9FC2C7] shrink-0">
                        {new Date(ref.createdAt).toLocaleDateString('ar-EG')}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: SUPPORT & TRANSPARENCY */}
        {activeTab === 'support' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3">
              <div className="flex items-center gap-2 text-base font-extrabold text-[#084F5A] dark:text-white">
                <CheckCircle2 className="w-5 h-5 text-[#059669]" />
                <span>كيف تعمل الطلبات والدفع في منصة مِحور؟</span>
              </div>
              <ul className="space-y-2 text-sm text-[#2A4247] dark:text-[#C5E4E8] leading-relaxed">
                <li>
                  1. <strong>الموارد المفتوحة المجانية:</strong> الكتب السبعة، ملخصات الثانوية العامة، مواد الصف الخامس الرقمية، والمكتبة الهندسية 01 مفتوحة مجانًا للقراءة والتنزيل دون بطاقة.
                </li>
                <li>
                  2. <strong>الأجهزة والحقائب المسعرة:</strong> تُضاف للسلة وتُحفظ كطلب مؤكد برقم تتبع فوري (`ORD-...`)، مع خيار الدفع عند الاستلام (COD) أو حجز المراجعة.
                </li>
                <li>
                  3. <strong>الأسعار والشراء:</strong> يظهر السعر النهائي للمنتجات المسعّرة، ويمكن التواصل مباشرة عبر واتساب للاستفسار عن أي منتج آخر.
                </li>
                <li>
                  4. <strong>الدفع الإلكتروني بالبطاقات:</strong> لا تحفظ المنصة أرقام بطاقات أو توهم بالدفع الفوري؛ حالة الدفع الإلكتروني مسجلة بوضوح كـ «بانتظار ربط بوابة الدفع».
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3">
              <div className="flex items-center gap-2 text-base font-extrabold text-[#084F5A] dark:text-white">
                <HelpCircle className="w-5 h-5 text-[#0284C7]" />
                <span>سياسة التوثيق المنهجي وحالة المحتوى</span>
              </div>
              <ul className="space-y-2 text-sm text-[#2A4247] dark:text-[#C5E4E8] leading-relaxed">
                <li>
                  · <strong>الصف الثالث الابتدائي:</strong> يقتصر المحتوى الوزاري على المواد المعتمدة رسميًا (العربي، الرياضيات، Connect 3، التربية الدينية، البدنية والتوكاتسو، وConnect Plus لمدارس اللغات) مع فصل تام لمسارات الإثراء A–H.
                </li>
                <li>
                  · <strong>المكتبات الهندسية 02–10:</strong> مصنفة صراحة كـ «قريباً · قيد الإعداد» (Under Preparation) ولا تُعرض للشراء الفوري قبل اكتمالها.
                </li>
                <li>
                  · <strong>الأكاديمية (60 كورسًا):</strong> مناهج نصية وتطبيقية شاملة ومشاريع عملية وتقييمات (دون ادعاء وجود فيديوهات مسجلة).
                </li>
              </ul>
            </div>
          </div>
        )}
      </main>

      <MihwarPlatformFooter
        onSwitchMode={onSwitchMode}
        currentLabel={activeTab === 'orders' || activeTab === 'profile' ? 'حساب المشترك وطلباتي' : 'الدليل الموحد والاشتراكات'}
      />
    </div>
  );
};
