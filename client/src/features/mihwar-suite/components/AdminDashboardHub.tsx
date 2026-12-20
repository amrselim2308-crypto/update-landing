import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  Database,
  Lock,
  LogOut,
  Moon,
  Plus,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Sun,
} from 'lucide-react';
import {
  AVAILABILITY_STATUS_LABELS,
  PUBLISH_STATUS_LABELS,
  STAGE_LABELS_AR,
  type CatalogAvailabilityStatus,
  type CatalogPublishStatus,
  type CatalogPricingStatus,
  type UnifiedCatalogItem,
  type UnifiedProductType,
  type UnifiedStage,
  formatUnifiedPrice,
} from '../data/mihwarUnifiedCatalog';
import { formatMarketPrice } from '../data/marketplaceData';
import { useMihwarPlatform, type ServerOrderRecord } from '../context/MihwarPlatformContext';
import { MihwarBrandIcon } from './MihwarBrandIcon';
import { MihwarPlatformFooter } from './MihwarPlatformFooter';
import { PlatformLauncherBar, type PlatformMode } from './PlatformLauncherBar';

interface AdminDashboardHubProps {
  onSwitchMode: (mode: PlatformMode) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

interface AssetAuditReport {
  checkedStaticRefs: number;
  brokenLinks: { file: string; url: string }[];
  publicDownloadsCount: number;
  publicBooksCount: number;
  publicImagesCount: number;
  totalPublicFiles: number;
}

interface AdminOverviewResponse {
  orders: ServerOrderRecord[];
  profilesCount: number;
  assetAudit: AssetAuditReport;
}

type AdminTab = 'overview' | 'catalog' | 'orders' | 'stages';

export const AdminDashboardHub: React.FC<AdminDashboardHubProps> = ({
  onSwitchMode,
  isDark,
  onToggleTheme,
}) => {
  const {
    catalogItems,
    catalogAudit,
    currency,
    totalCartCount,
    openCartDrawer,
    refreshCatalogState,
    adminToken,
    setAdminToken,
  } = useMihwarPlatform();

  const [authChecking, setAuthChecking] = useState(true);
  const [authConfigured, setAuthConfigured] = useState(true);
  const [envManaged, setEnvManaged] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [overview, setOverview] = useState<AdminOverviewResponse | null>(null);
  const [loadingOverview, setLoadingOverview] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusError, setStatusError] = useState('');

  const [catalogSearch, setCatalogSearch] = useState('');
  const [stageFilter, setStageFilter] = useState<'all' | UnifiedStage>('all');
  const [orderFilter, setOrderFilter] = useState<'all' | 'awaiting_quote' | 'active' | 'closed'>('all');

  // Inline item editor state
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editPriceText, setEditPriceText] = useState('');
  const [editPricingStatus, setEditPricingStatus] = useState<CatalogPricingStatus>('awaiting_pricing');
  const [editPublishStatus, setEditPublishStatus] = useState<CatalogPublishStatus>('published');
  const [editAvailability, setEditAvailability] =
    useState<CatalogAvailabilityStatus>('available');
  const [editOrderable, setEditOrderable] = useState(true);

  // Add new product form
  const [newTitleAr, setNewTitleAr] = useState('');
  const [newStage, setNewStage] = useState<UnifiedStage>('primary_junior');
  const [newProductType, setNewProductType] = useState<UnifiedProductType>('digital_product');
  const [newGrade, setNewGrade] = useState('الصف الثالث الابتدائي');
  const [newSubject, setNewSubject] = useState('');
  const [newDescriptionAr, setNewDescriptionAr] = useState('');
  const [newPriceText, setNewPriceText] = useState('');

  const checkAuthStatus = useCallback(async () => {
    try {
      setAuthChecking(true);
      const res = await fetch('/api/admin/auth/status');
      if (res.ok) {
        const data = (await res.json()) as { configured: boolean; envManaged: boolean };
        setAuthConfigured(data.configured);
        setEnvManaged(data.envManaged);
      }
    } catch {
      setAuthError('تعذر التحقق من حالة الخادم.');
    } finally {
      setAuthChecking(false);
    }
  }, []);

  const fetchOverview = useCallback(
    async (tokenToUse: string) => {
      try {
        setLoadingOverview(true);
        const res = await fetch('/api/admin/overview', {
          headers: { Authorization: `Bearer ${tokenToUse}` },
        });
        if (res.status === 401) {
          setAdminToken(null);
          return;
        }
        if (res.ok) {
          const data = (await res.json()) as AdminOverviewResponse;
          setOverview(data);
        }
      } finally {
        setLoadingOverview(false);
      }
    },
    [setAdminToken]
  );

  useEffect(() => {
    void checkAuthStatus();
  }, [checkAuthStatus]);

  useEffect(() => {
    if (adminToken) {
      void fetchOverview(adminToken);
    }
  }, [adminToken, fetchOverview]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!passcodeInput.trim()) {
      setAuthError('يرجى إدخال كلمة مرور الإدارة.');
      return;
    }
    setAuthSubmitting(true);
    try {
      const endpoint = authConfigured ? '/api/admin/auth/login' : '/api/admin/auth/setup';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput.trim() }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error ?? 'فشل التحقق من كلمة المرور.');
        return;
      }
      setAdminToken(data.token);
      setPasscodeInput('');
      setAuthConfigured(true);
    } catch {
      setAuthError('حدث خطأ أثناء الاتصال بالخادم.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    if (adminToken) {
      void fetch('/api/admin/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
    }
    setAdminToken(null);
    setOverview(null);
  };

  const startEditItem = (item: UnifiedCatalogItem) => {
    setEditingItemId(item.id);
    setEditTitle(item.titleAr);
    setEditPriceText(item.priceEgp === null ? '' : String(item.priceEgp));
    setEditPricingStatus(item.pricingStatus);
    setEditPublishStatus(item.publishStatus);
    setEditAvailability(item.availabilityStatus);
    setEditOrderable(item.isOrderable);
  };

  const handleSaveCatalogOverride = async (id: string) => {
    if (!adminToken) return;
    setStatusError('');
    const parsedPrice =
      editPricingStatus === 'free_open'
        ? 0
        : editPricingStatus === 'awaiting_pricing' || editPriceText.trim() === ''
          ? null
          : Math.max(0, Number(editPriceText));

    const res = await fetch(`/api/admin/catalog/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        titleAr: editTitle.trim(),
        pricingStatus: parsedPrice === null ? 'awaiting_pricing' : editPricingStatus,
        priceEgp: parsedPrice,
        publishStatus: editPublishStatus,
        availabilityStatus: editAvailability,
        isOrderable:
          editOrderable &&
          editPublishStatus === 'published' &&
          editAvailability === 'available',
      }),
    });
    if (res.ok) {
      setEditingItemId(null);
      setStatusMessage('تم حفظ تعديل المنتج وتحديث المتجر بنجاح.');
      await refreshCatalogState();
      await fetchOverview(adminToken);
      window.setTimeout(() => setStatusMessage(''), 2500);
    } else {
      const errData = (await res.json().catch(() => ({}))) as { error?: string };
      setStatusError(errData.error ?? 'تعذر حفظ تعديل المنتج.');
    }
  };

  const handleResetCatalogOverride = async (id: string) => {
    if (!adminToken) return;
    setStatusError('');
    const res = await fetch(`/api/admin/catalog/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    if (res.ok) {
      if (editingItemId === id) setEditingItemId(null);
      setStatusMessage('تمت استعادة الإعداد الأصلي للمنتج.');
      await refreshCatalogState();
      await fetchOverview(adminToken);
      window.setTimeout(() => setStatusMessage(''), 2500);
    } else {
      setStatusError('تعذر استعادة الإعداد الأصلي للمنتج.');
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken || !newTitleAr.trim()) return;
    setStatusError('');
    const parsedPrice = newPriceText.trim() === '' ? null : Math.max(0, Number(newPriceText));
    const res = await fetch('/api/admin/catalog', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        titleAr: newTitleAr.trim(),
        descriptionAr: newDescriptionAr.trim() || newTitleAr.trim(),
        stage: newStage,
        stageLabelAr: STAGE_LABELS_AR[newStage],
        productType: newProductType,
        grade: newGrade.trim() || 'عام',
        subject: newSubject.trim() || 'عام',
        pricingStatus:
          newProductType === 'free_resource' || parsedPrice === 0
            ? 'free_open'
            : parsedPrice === null
              ? 'awaiting_pricing'
              : 'priced',
        priceEgp: newProductType === 'free_resource' ? 0 : parsedPrice,
        publishStatus: 'published',
        availabilityStatus: 'available',
        isOrderable: true,
      }),
    });
    if (res.ok) {
      setNewTitleAr('');
      setNewSubject('');
      setNewDescriptionAr('');
      setNewPriceText('');
      setStatusMessage('تمت إضافة المنتج الجديد ونشره في الدليل الموحد.');
      await refreshCatalogState();
      await fetchOverview(adminToken);
      window.setTimeout(() => setStatusMessage(''), 2500);
    } else {
      const errData = (await res.json().catch(() => ({}))) as { error?: string };
      setStatusError(errData.error ?? 'تعذر إضافة المنتج الجديد.');
    }
  };

  const handleUpdateOrderStatus = async (
    orderCode: string,
    fulfillmentStatus: ServerOrderRecord['fulfillmentStatus'],
    paymentStatus: ServerOrderRecord['paymentStatus'],
    adminNote: string,
    totalEgp?: number | null
  ) => {
    if (!adminToken) return;
    setStatusError('');
    const payload: Record<string, unknown> = {
      fulfillmentStatus,
      paymentStatus,
      adminNote,
    };
    if (totalEgp !== undefined) {
      payload.totalEgp = totalEgp;
    }
    const res = await fetch(`/api/admin/orders/${encodeURIComponent(orderCode)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setStatusMessage(`تم تحديث حالة وتسعير الطلب ${orderCode}.`);
      await fetchOverview(adminToken);
      window.setTimeout(() => setStatusMessage(''), 2500);
    } else {
      const errData = (await res.json().catch(() => ({}))) as { error?: string };
      setStatusError(errData.error ?? `تعذر تحديث الطلب ${orderCode}.`);
    }
  };

  const filteredItems = catalogItems.filter((item) => {
    if (stageFilter !== 'all' && item.stage !== stageFilter) return false;
    const q = catalogSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      item.titleAr.toLowerCase().includes(q) ||
      item.sku.toLowerCase().includes(q) ||
      item.grade.toLowerCase().includes(q)
    );
  });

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
              لوحة إدارة مِحور
            </span>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            {adminToken && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#CFE4E6] dark:border-[#244954] text-xs font-bold cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>خروج الإدارة</span>
              </button>
            )}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
              className="w-10 h-10 rounded-lg border border-[#CBBBA0] dark:border-[#1E404C] bg-[#F3ECE0] dark:bg-[#0E2027] text-[#084F5A] dark:text-[#7AD7DC] inline-flex items-center justify-center cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={openCartDrawer}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-lg bg-[#0B6E7A] text-white cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>السلة ({totalCartCount})</span>
            </button>
          </div>
        </div>
      </header>

      <PlatformLauncherBar currentMode="admin" onSwitchMode={onSwitchMode} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!adminToken ? (
          <div className="max-w-md mx-auto p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-4">
            <div className="flex items-center gap-2.5 text-[#084F5A] dark:text-white">
              <Lock className="w-5 h-5 text-[#0B6E7A] dark:text-[#56C8CE]" />
              <h1 className="text-xl font-extrabold">
                {authChecking
                  ? 'جارٍ التحقق من حالة الإدارة...'
                  : authConfigured
                    ? 'تسجيل دخول لوحة الإدارة'
                    : 'الإعداد الأول لكلمة مرور الإدارة'}
              </h1>
            </div>
            <p className="text-sm text-[#35565E] dark:text-[#B4D3D8] leading-relaxed">
              {authConfigured
                ? envManaged
                  ? 'كلمة مرور الإدارة مُدارة من إعدادات البيئة (MIHWAR_ADMIN_PASSCODE).'
                  : 'أدخل كلمة مرور الإدارة المسجلة للتحكم في المنتجات والأسعار والطلبات وتدقيق الروابط.'
                : 'بما أنها المرة الأولى، أنشئ كلمة مرور قوية (6 أحرف فأكثر) لحفظها مشفرة بخوارزمية scrypt على الخادم.'}
            </p>
            <form onSubmit={handleAuthSubmit} className="space-y-3">
              <input
                type="password"
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder={
                  authConfigured ? 'أدخل كلمة مرور الإدارة' : 'أنشئ كلمة مرور (6+ أحرف)'
                }
                className="w-full rounded-xl border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#081418] px-3.5 py-2.5 text-sm"
              />
              {authError && (
                <p className="text-xs font-bold text-[#B91C1C] dark:text-[#FCA5A5]">{authError}</p>
              )}
              <button
                type="submit"
                disabled={authSubmitting || authChecking}
                className="w-full py-2.5 rounded-xl bg-[#0B6E7A] text-white text-sm font-extrabold cursor-pointer disabled:opacity-60"
              >
                {authSubmitting
                  ? 'جارٍ التحقق...'
                  : authConfigured
                    ? 'دخول لوحة الإدارة'
                    : 'حفظ كلمة المرور والدخول'}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F3ECE0] dark:bg-[#0E2027] p-4 rounded-2xl border border-[#CBBBA0] dark:border-[#1B3A44]">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['overview', 'نظرة عامة وتدقيق المنصة'],
                    ['catalog', `إدارة المنتجات والأسعار (${catalogItems.length})`],
                    ['orders', `طلبات العملاء (${overview?.orders.length ?? 0})`],
                    ['stages', 'جاهزية المراحل والمكتبات'],
                  ] as const
                ).map(([tKey, tLabel]) => (
                  <button
                    key={tKey}
                    type="button"
                    onClick={() => setActiveTab(tKey)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer whitespace-nowrap ${
                      activeTab === tKey
                        ? 'bg-[#0B6E7A] text-white'
                        : 'bg-[#EFE5D3] dark:bg-[#112A32]'
                    }`}
                  >
                    {tLabel}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => adminToken && fetchOverview(adminToken)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#CBBBA0] dark:border-[#244954] text-xs font-bold cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingOverview ? 'animate-spin' : ''}`} />
                <span>تحديث</span>
              </button>
            </div>

            {statusMessage && (
              <div className="p-3.5 rounded-xl bg-[#ECFDF5] dark:bg-[#0F352A] border border-[#10B981] text-xs sm:text-sm font-bold text-[#047857] dark:text-[#6EE7B7]">
                {statusMessage}
              </div>
            )}
            {statusError && (
              <div className="p-3.5 rounded-xl bg-[#FEF2F2] dark:bg-[#3B1518] border border-[#EF4444] text-xs sm:text-sm font-bold text-[#B91C1C] dark:text-[#FCA5A5]">
                {statusError}
              </div>
            )}

            {/* ADMIN TAB 1: OVERVIEW & LIVE ASSET AUDIT */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44]">
                    <div className="text-xs font-bold text-[#4C6D75] dark:text-[#9FC2C7]">
                      إجمالي عناصر الدليل
                    </div>
                    <div className="text-2xl font-extrabold text-[#084F5A] dark:text-white tabular-nums mt-1">
                      {catalogAudit.totalCatalogItems}
                    </div>
                    <div className="text-xs text-[#047857] dark:text-[#6EE7B7] mt-1">
                      منشور: {catalogAudit.publishedCount} · قيد الإعداد: {catalogAudit.underPreparationCount}
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44]">
                    <div className="text-xs font-bold text-[#4C6D75] dark:text-[#9FC2C7]">
                      حالة التسعير
                    </div>
                    <div className="text-2xl font-extrabold text-[#084F5A] dark:text-white tabular-nums mt-1">
                      {catalogAudit.pricedCount} مسعّر
                    </div>
                    <div className="text-xs text-[#B45309] dark:text-[#FCD34D] mt-1">
                      بانتظار تحديد السعر: {catalogAudit.awaitingPricingCount} · مجاني: {catalogAudit.freeOpenCount}
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44]">
                    <div className="text-xs font-bold text-[#4C6D75] dark:text-[#9FC2C7]">
                      الطلبات والملفات المحفوظة
                    </div>
                    <div className="text-2xl font-extrabold text-[#084F5A] dark:text-white tabular-nums mt-1">
                      {overview?.orders.length ?? 0} طلب
                    </div>
                    <div className="text-xs text-[#0284C7] dark:text-[#7DD3FC] mt-1">
                      ملفات الفهم المسجلة: {overview?.profilesCount ?? 0}
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44]">
                    <div className="text-xs font-bold text-[#4C6D75] dark:text-[#9FC2C7]">
                      تدقيق الروابط والملفات (Live)
                    </div>
                    <div className="text-2xl font-extrabold text-[#047857] dark:text-[#6EE7B7] tabular-nums mt-1">
                      {overview ? `${overview.assetAudit.brokenLinks.length} معطل` : '...'}
                    </div>
                    <div className="text-xs text-[#35565E] dark:text-[#B4D3D8] mt-1">
                      فُحص {overview?.assetAudit.checkedStaticRefs ?? 0} مرجع ·{' '}
                      {overview?.assetAudit.totalPublicFiles ?? 0} ملف عام
                    </div>
                  </div>
                </div>

                {overview && (
                  <div className="p-6 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3">
                    <div className="flex items-center gap-2 text-base font-extrabold text-[#084F5A] dark:text-white">
                      {overview.assetAudit.brokenLinks.length === 0 ? (
                        <CheckCircle2 className="w-5 h-5 text-[#059669]" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-[#B45309]" />
                      )}
                      <span>تقرير الفحص الآلي للأصول والملفات (public/* &amp; src/*)</span>
                    </div>
                    <div className="text-sm text-[#274F57] dark:text-[#C5E4E8]">
                      ملفات التنزيل في <span className="font-mono">/downloads</span>: {overview.assetAudit.publicDownloadsCount} · ملفات الكتب في{' '}
                      <span className="font-mono">/books</span>: {overview.assetAudit.publicBooksCount} · الصور في{' '}
                      <span className="font-mono">/images</span>: {overview.assetAudit.publicImagesCount}.
                    </div>
                    {overview.assetAudit.brokenLinks.length > 0 && (
                      <ul className="space-y-1 text-xs font-mono text-[#B91C1C] dark:text-[#FCA5A5]">
                        {overview.assetAudit.brokenLinks.map((b, i) => (
                          <li key={i}>
                            {b.file} → {b.url}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* ADMIN TAB 2: CATALOG & PRICING CRUD */}
            {activeTab === 'catalog' && (
              <div className="space-y-6">
                {/* Add New Product Form */}
                <form
                  onSubmit={handleCreateProduct}
                  className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3"
                >
                  <div className="flex items-center gap-2 text-sm font-extrabold text-[#084F5A] dark:text-white">
                    <Plus className="w-4 h-4 text-[#0B6E7A]" />
                    <span>إضافة منتج أو باقة جديدة للدليل الموحد</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    <input
                      type="text"
                      required
                      value={newTitleAr}
                      onChange={(e) => setNewTitleAr(e.target.value)}
                      placeholder="عنوان المنتج / الباقة *"
                      className="rounded-xl border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#081418] px-3 py-2 text-sm"
                    />
                    <select
                      value={newStage}
                      onChange={(e) => setNewStage(e.target.value as UnifiedStage)}
                      className="rounded-xl border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#081418] px-3 py-2 text-sm"
                    >
                      {(Object.keys(STAGE_LABELS_AR) as UnifiedStage[]).map((st) => (
                        <option key={st} value={st}>
                          {STAGE_LABELS_AR[st]}
                        </option>
                      ))}
                    </select>
                    <select
                      value={newProductType}
                      onChange={(e) => setNewProductType(e.target.value as UnifiedProductType)}
                      className="rounded-xl border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#081418] px-3 py-2 text-sm"
                    >
                      <option value="digital_product">منتج رقمي / كتاب PDF</option>
                      <option value="physical_product">منتج مادي / مطبوع (شحن)</option>
                      <option value="bundle">باقة مجمّعة</option>
                      <option value="course_access">اشتراك كورس / تدريب</option>
                      <option value="free_resource">مورد مجاني مفتوح</option>
                    </select>
                    <input
                      type="text"
                      value={newGrade}
                      onChange={(e) => setNewGrade(e.target.value)}
                      placeholder="الصف الدراسي"
                      className="rounded-xl border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#081418] px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      value={newSubject}
                      onChange={(e) => setNewSubject(e.target.value)}
                      placeholder="المادة / القسم"
                      className="rounded-xl border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#081418] px-3 py-2 text-sm"
                    />
                    <div className="flex gap-2">
                      <input
                        type="number"
                        min={0}
                        value={newPriceText}
                        onChange={(e) => setNewPriceText(e.target.value)}
                        placeholder="السعر (فارغ = لاحقًا)"
                        disabled={newProductType === 'free_resource'}
                        className="w-full rounded-xl border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#081418] px-3 py-2 text-sm"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-[#0B6E7A] text-white text-xs font-extrabold cursor-pointer whitespace-nowrap"
                      >
                        إضافة
                      </button>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={newDescriptionAr}
                    onChange={(e) => setNewDescriptionAr(e.target.value)}
                    placeholder="وصف مختصر للمنتج أو محتويات الباقة (اختياري)"
                    className="w-full rounded-xl border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#081418] px-3 py-2 text-sm"
                  />
                </form>

                {/* Filter + Edit Table */}
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="search"
                    value={catalogSearch}
                    onChange={(e) => setCatalogSearch(e.target.value)}
                    placeholder="ابحث بالاسم أو SKU..."
                    className="w-full sm:w-72 rounded-xl border border-[#CBBBA0] dark:border-[#244954] bg-[#F3ECE0] dark:bg-[#0E2027] px-3.5 py-2 text-sm"
                  />
                  <select
                    value={stageFilter}
                    onChange={(e) => setStageFilter(e.target.value as 'all' | UnifiedStage)}
                    className="rounded-xl border border-[#CBBBA0] dark:border-[#244954] bg-[#F3ECE0] dark:bg-[#0E2027] px-3 py-2 text-sm"
                  >
                    <option value="all">كل المراحل</option>
                    {(Object.keys(STAGE_LABELS_AR) as UnifiedStage[]).map((st) => (
                      <option key={st} value={st}>
                        {STAGE_LABELS_AR[st]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-3">
                  {filteredItems.map((item) => {
                    const isEditing = editingItemId === item.id;
                    return (
                      <div
                        key={item.id}
                        className="p-4 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <div className="text-xs font-bold text-[#0B6E7A] dark:text-[#56C8CE]">
                              {item.sku} · {item.grade} · {PUBLISH_STATUS_LABELS[item.publishStatus]} ·{' '}
                              {AVAILABILITY_STATUS_LABELS[item.availabilityStatus]}
                            </div>
                            <div className="text-base font-extrabold text-[#084F5A] dark:text-white">
                              {item.titleAr}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-extrabold tabular-nums">
                              {formatUnifiedPrice(item, currency)}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                isEditing ? setEditingItemId(null) : startEditItem(item)
                              }
                              className="px-3 py-1.5 rounded-lg bg-[#E3F6F7] dark:bg-[#133843] text-[#084F5A] dark:text-[#7AD7DC] text-xs font-bold cursor-pointer"
                            >
                              {isEditing ? 'إلغاء' : 'تعديل السعر/الحالة'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleResetCatalogOverride(item.id)}
                              title="استعادة الإعداد الأصلي أو حذف العنصر المخصص"
                              className="p-1.5 rounded-lg border border-[#CBBBA0] dark:border-[#244954] cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {isEditing && (
                          <div className="pt-3 border-t border-[#E6F1F1] dark:border-[#1B3A44] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2.5 items-end">
                            <div className="lg:col-span-2">
                              <label className="block text-[11px] font-bold mb-1">العنوان</label>
                              <input
                                type="text"
                                value={editTitle}
                                onChange={(e) => setEditTitle(e.target.value)}
                                className="w-full rounded-lg border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#081418] px-2.5 py-1.5 text-xs"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold mb-1">نمط التسعير</label>
                              <select
                                value={editPricingStatus}
                                onChange={(e) =>
                                  setEditPricingStatus(e.target.value as CatalogPricingStatus)
                                }
                                className="w-full rounded-lg border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#081418] px-2 py-1.5 text-xs"
                              >
                                <option value="priced">مسعّر (EGP)</option>
                                <option value="awaiting_pricing">بانتظار تحديد السعر</option>
                                <option value="free_open">مجاني مفتوح</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold mb-1">السعر (EGP)</label>
                              <input
                                type="number"
                                min={0}
                                value={editPriceText}
                                onChange={(e) => setEditPriceText(e.target.value)}
                                disabled={editPricingStatus !== 'priced'}
                                className="w-full rounded-lg border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#081418] px-2.5 py-1.5 text-xs"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold mb-1">حالة النشر</label>
                              <select
                                value={editPublishStatus}
                                onChange={(e) => {
                                  const nextPub = e.target.value as CatalogPublishStatus;
                                  setEditPublishStatus(nextPub);
                                  if (nextPub === 'under_preparation') {
                                    setEditAvailability('under_preparation');
                                    setEditOrderable(false);
                                  } else if (nextPub === 'published') {
                                    setEditOrderable(editAvailability === 'available');
                                  } else {
                                    setEditOrderable(false);
                                  }
                                }}
                                className="w-full rounded-lg border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#081418] px-2 py-1.5 text-xs"
                              >
                                <option value="published">منشور</option>
                                <option value="under_preparation">قيد الإعداد</option>
                                <option value="draft">مسودة (مخفي)</option>
                                <option value="archived">مؤرشف (مخفي)</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold mb-1">التوفر</label>
                              <select
                                value={editAvailability}
                                onChange={(e) => {
                                  const next = e.target.value as CatalogAvailabilityStatus;
                                  setEditAvailability(next);
                                  if (next === 'under_preparation') {
                                    setEditPublishStatus('under_preparation');
                                  } else if (editPublishStatus === 'under_preparation') {
                                    setEditPublishStatus('published');
                                  }
                                  setEditOrderable(next === 'available');
                                }}
                                className="w-full rounded-lg border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#081418] px-2 py-1.5 text-xs"
                              >
                                <option value="available">متاح للطلب</option>
                                <option value="under_preparation">قيد الإعداد</option>
                                <option value="out_of_stock">غير متوفر</option>
                              </select>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleSaveCatalogOverride(item.id)}
                              className="py-2 px-3 rounded-lg bg-[#059669] text-white text-xs font-extrabold cursor-pointer"
                            >
                              حفظ التغيير
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ADMIN TAB 3: CUSTOMER ORDERS */}
            {activeTab === 'orders' && (() => {
              const allOrders = overview?.orders ?? [];
              const filteredOrders = allOrders.filter((ord) => {
                if (orderFilter === 'awaiting_quote') {
                  return ord.paymentStatus === 'pending_price_quote' || ord.hasUnpricedItems;
                }
                if (orderFilter === 'active') {
                  return ord.fulfillmentStatus === 'new' || ord.fulfillmentStatus === 'under_review' || ord.fulfillmentStatus === 'preparing' || ord.fulfillmentStatus === 'shipped';
                }
                if (orderFilter === 'closed') {
                  return ord.fulfillmentStatus === 'completed' || ord.fulfillmentStatus === 'cancelled';
                }
                return true;
              });
              return (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 bg-[#F3ECE0] dark:bg-[#0E2027] p-3.5 rounded-2xl border border-[#CBBBA0] dark:border-[#1B3A44]">
                  {(
                    [
                      ['all', `كل الطلبات (${allOrders.length})`],
                      [
                        'awaiting_quote',
                        `بانتظار التسعير (${allOrders.filter((o) => o.paymentStatus === 'pending_price_quote' || o.hasUnpricedItems).length})`,
                      ],
                      ['active', 'جديد وقيد التنفيذ'],
                      ['closed', 'مكتمل / ملغي'],
                    ] as const
                  ).map(([fKey, fLabel]) => (
                    <button
                      key={fKey}
                      type="button"
                      onClick={() => setOrderFilter(fKey)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        orderFilter === fKey
                          ? 'bg-[#0B6E7A] text-white'
                          : 'bg-[#EFE5D3] dark:bg-[#112A32]'
                      }`}
                    >
                      {fLabel}
                    </button>
                  ))}
                </div>

                {filteredOrders.length === 0 ? (
                  <div className="p-8 text-center rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44]">
                    <ClipboardList className="w-8 h-8 mx-auto text-[#0B6E7A] mb-2" />
                    <p className="text-sm font-bold">لا توجد طلبات مطابقة لهذا التصنيف.</p>
                  </div>
                ) : (
                  filteredOrders.map((order) => (
                    <div
                      key={order.orderCode}
                      className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6F1F1] dark:border-[#1B3A44] pb-3">
                        <div>
                          <div className="text-base font-extrabold text-[#084F5A] dark:text-white tabular-nums">
                            {order.orderCode} — {order.customerName} ({order.phone})
                          </div>
                          <div className="text-xs text-[#4C6D75] dark:text-[#9FC2C7]">
                            {order.city} {order.address ? `· ${order.address}` : ''} ·{' '}
                            {new Date(order.createdAt).toLocaleString('ar-EG')}
                          </div>
                        </div>
                        <div className="text-sm font-extrabold text-[#047857] dark:text-[#6EE7B7] tabular-nums">
                          {order.totalEgp !== null
                            ? formatMarketPrice(order.totalEgp, order.currency)
                            : 'بانتظار التسعير'}
                        </div>
                      </div>

                      <ul className="text-xs sm:text-sm space-y-1">
                        {order.items.map((it, idx) => (
                          <li key={idx}>
                            · {it.titleAr} (×{it.quantity}) —{' '}
                            {it.lineTotalEgp !== null
                              ? formatMarketPrice(it.lineTotalEgp, order.currency)
                              : 'بانتظار تحديد السعر'}
                          </li>
                        ))}
                      </ul>

                      <div
                        key={`${order.orderCode}-${order.updatedAt}`}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 pt-2"
                      >
                        <select
                          defaultValue={order.fulfillmentStatus}
                          id={`fulfill-${order.orderCode}`}
                          className="rounded-lg border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#081418] px-2.5 py-1.5 text-xs"
                        >
                          <option value="new">جديد</option>
                          <option value="under_review">قيد المراجعة</option>
                          <option value="preparing">قيد التجهيز</option>
                          <option value="shipped">تم الشحن</option>
                          <option value="completed">مكتمل</option>
                          <option value="cancelled">ملغي</option>
                        </select>
                        <select
                          defaultValue={order.paymentStatus}
                          id={`pay-${order.orderCode}`}
                          className="rounded-lg border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#081418] px-2.5 py-1.5 text-xs"
                        >
                          <option value="cod">الدفع عند الاستلام</option>
                          <option value="pending_price_quote">بانتظار اعتماد التسعير</option>
                          <option value="awaiting_payment_gateway">بانتظار ربط بوابة الدفع</option>
                          <option value="paid_offline">تم التحصيل</option>
                        </select>
                        <input
                          type="number"
                          min={0}
                          defaultValue={order.totalEgp ?? ''}
                          id={`quote-${order.orderCode}`}
                          placeholder="اعتماد السعر (EGP)"
                          className="rounded-lg border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#081418] px-2.5 py-1.5 text-xs tabular-nums"
                        />
                        <input
                          type="text"
                          defaultValue={order.adminNote}
                          id={`note-${order.orderCode}`}
                          placeholder="ملاحظة للعميل..."
                          className="rounded-lg border border-[#CBBBA0] dark:border-[#244954] bg-[#E8DEC8] dark:bg-[#081418] px-2.5 py-1.5 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const fEl = document.getElementById(
                              `fulfill-${order.orderCode}`
                            ) as HTMLSelectElement | null;
                            const pEl = document.getElementById(
                              `pay-${order.orderCode}`
                            ) as HTMLSelectElement | null;
                            const qEl = document.getElementById(
                              `quote-${order.orderCode}`
                            ) as HTMLInputElement | null;
                            const nEl = document.getElementById(
                              `note-${order.orderCode}`
                            ) as HTMLInputElement | null;
                            if (fEl && pEl) {
                              const rawQuote = qEl?.value.trim() ?? '';
                              const parsedQuote =
                                rawQuote === '' ? null : Math.max(0, Number(rawQuote));
                              void handleUpdateOrderStatus(
                                order.orderCode,
                                fEl.value as ServerOrderRecord['fulfillmentStatus'],
                                pEl.value as ServerOrderRecord['paymentStatus'],
                                nEl?.value ?? '',
                                parsedQuote
                              );
                            }
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[#0B6E7A] text-white text-xs font-extrabold cursor-pointer"
                        >
                          تحديث الطلب
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
              );
            })()}

            {/* ADMIN TAB 4: STAGES & READINESS MATRIX */}
            {activeTab === 'stages' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(
                  [
                    ['الصف الثالث الابتدائي (MIHWAR JUNIOR)', 'منشور — 6 مسارات رسمية + 8 مسارات إثراء A–H + الأسعار بانتظار الاعتماد', 'grade3'],
                    ['الصف الرابع الابتدائي (MIHWAR Grade 4)', 'منشور — 7 مواد تحليلية + برنامجا الاستدامة والبيانات + الأسعار بانتظار الاعتماد', 'grade4'],
                    ['الصف الخامس الابتدائي (6 موسوعات مكتملة)', 'مكتمل — 6 مواد × كل الملفات PDF/PPTX/XLSX + المختبرات التفاعلية مجانًا', 'arabic_g5'],
                    ['الثانوية العامة (مصر · السعودية · الإمارات)', 'مكتمل — 10 مسارات علمية + اختبارات سريعة مجانًا', 'thanawiya'],
                    ['الكتب السبعة الأدبية والزراعية', 'مكتمل — 7 مجلدات كاملة للقراءة والبحث وتحميل PDF مجانًا', 'literary'],
                    ['المكتبات الهندسية (01 إلى 10)', 'Lib-01 منشور (30 درسًا + PDF) · المكتبات 02–10 قيد الإعداد بوضوح', 'engineering'],
                    ['الأكاديمية المهنية (60 كورسًا + B2B)', 'مناهج ومشاريع وتقييمات نصية وتفاعلية لـ 60 كورسًا (بدون فيديوهات مسجلة)', 'academy'],
                    ['سوق مِحور (14 منتج أجريتك وطلاب)', 'منشور ومُسعر ومتاح للطلب عبر السلة الموحدة (الدفع الإلكتروني بانتظار ربط البوابة)', 'marketplace'],
                  ] as const
                ).map(([title, status, mode]) => (
                  <div
                    key={title}
                    className="p-5 rounded-2xl bg-[#F3ECE0] dark:bg-[#0E2027] border border-[#CBBBA0] dark:border-[#1B3A44] flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm font-extrabold text-[#084F5A] dark:text-white">
                        <Database className="w-4 h-4 text-[#0B6E7A]" />
                        <span>{title}</span>
                      </div>
                      <p className="text-xs text-[#35565E] dark:text-[#B4D3D8] leading-relaxed">
                        {status}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSwitchMode(mode as PlatformMode)}
                      className="self-start text-xs font-extrabold text-[#0B6E7A] dark:text-[#56C8CE] hover:underline cursor-pointer"
                    >
                      معاينة القسم مباشرة ←
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <MihwarPlatformFooter
        onSwitchMode={onSwitchMode}
        currentLabel="لوحة إدارة مِحور"
      />
    </div>
  );
};
