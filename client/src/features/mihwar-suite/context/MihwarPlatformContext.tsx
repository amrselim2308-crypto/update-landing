import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  BASE_UNIFIED_CATALOG,
  type CatalogOverrideRecord,
  type UnifiedCatalogItem,
  computeCatalogAudit,
  mergeCatalogWithOverrides,
  type CatalogAuditSummary,
} from '../data/mihwarUnifiedCatalog';
import type { CurrencyCode } from '../data/marketplaceData';
import type {
  MihwarUnderstandingDimension,
  UnderstandingProfileRecord,
} from '../data/mihwarCoreIdentity';

export interface UnifiedCartEntry {
  productId: string;
  quantity: number;
  useCohortRate: boolean;
}

export interface ServerOrderItem {
  productId: string;
  sku: string;
  titleAr: string;
  quantity: number;
  useCohortRate: boolean;
  pricingStatus: 'free_open' | 'priced' | 'awaiting_pricing';
  unitPriceEgp: number | null;
  lineTotalEgp: number | null;
}

export interface ServerOrderRecord {
  orderCode: string;
  createdAt: string;
  updatedAt: string;
  customerName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  notes: string;
  currency: CurrencyCode;
  paymentMethodRequested: 'cod' | 'invoice_review' | 'online_gateway_pending';
  paymentStatus: 'cod' | 'pending_price_quote' | 'awaiting_payment_gateway' | 'paid_offline';
  fulfillmentStatus:
    | 'new'
    | 'under_review'
    | 'preparing'
    | 'shipped'
    | 'completed'
    | 'cancelled';
  items: ServerOrderItem[];
  pricedSubtotalEgp: number;
  shippingEgp: number;
  totalEgp: number | null;
  hasUnpricedItems: boolean;
  adminNote: string;
}

export type SubscriberPlanTier = 'free_preview' | 'monthly_subscriber' | 'annual_bundle';

export interface SubscriberSession {
  isLoggedIn: boolean;
  name: string;
  contact: string;
  planTier: SubscriberPlanTier;
  updatedAt: string;
}

export interface NavigationBridgeState {
  canGoBack: boolean;
  previousModeLabel: string | null;
  onGoBack: () => void;
  onGoHome: () => void;
}

export interface SubmitOrderInput {
  customerName: string;
  phone: string;
  email?: string;
  city: string;
  address?: string;
  notes?: string;
  paymentMethodRequested: 'cod' | 'invoice_review' | 'online_gateway_pending';
}

interface MihwarPlatformContextValue {
  catalogItems: UnifiedCatalogItem[];
  catalogOverrides: Record<string, CatalogOverrideRecord>;
  customItems: UnifiedCatalogItem[];
  catalogAudit: CatalogAuditSummary;
  catalogLoading: boolean;
  refreshCatalogState: () => Promise<void>;

  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;

  cartEntries: UnifiedCartEntry[];
  totalCartCount: number;
  addToCart: (productId: string, useCohortRate?: boolean, openDrawer?: boolean) => void;
  updateCartQty: (productId: string, useCohortRate: boolean, delta: number) => void;
  removeCartItem: (productId: string, useCohortRate: boolean) => void;
  clearCart: () => void;

  isCartOpen: boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;

  selectedCatalogItem: UnifiedCatalogItem | null;
  openCatalogItemModal: (itemOrId: UnifiedCatalogItem | string) => void;
  closeCatalogItemModal: () => void;

  savedOrders: ServerOrderRecord[];
  refreshingOrders: boolean;
  refreshSavedOrders: () => Promise<void>;
  submitCartOrder: (input: SubmitOrderInput) => Promise<{ ok: true; order: ServerOrderRecord } | { ok: false; error: string }>;
  lookupCustomerOrder: (
    orderCode: string,
    phone: string
  ) => Promise<{ ok: true; order: ServerOrderRecord } | { ok: false; error: string }>;

  understandingProfile: UnderstandingProfileRecord;
  recordLessonProgress: (
    lessonId: string,
    lessonTitle: string,
    dimensionId: MihwarUnderstandingDimension['id']
  ) => void;
  addProfileReflection: (lessonTitle: string, note: string) => void;
  updateLearnerInfo: (learnerName: string, gradeLabel: string) => void;
  adjustDimensionScore: (dimensionId: MihwarUnderstandingDimension['id'], score: number) => void;

  adminToken: string | null;
  setAdminToken: (token: string | null) => void;

  subscriberSession: SubscriberSession;
  signInSubscriber: (name: string, contact: string, planTier?: SubscriberPlanTier) => void;
  signOutSubscriber: () => void;

  isAuthModalOpen: boolean;
  authModalTab: 'login' | 'subscribe';
  openAuthModal: (tab?: 'login' | 'subscribe') => void;
  closeAuthModal: () => void;

  navigationBridge: NavigationBridgeState;
  registerNavigationBridge: (bridge: NavigationBridgeState) => void;
}

const STORAGE_KEYS = {
  cart: 'mihwar_unified_cart_v1',
  legacyMarketCart: 'mihwar_market_cart_v1',
  orders: 'mihwar_customer_orders_v1',
  profile: 'mihwar_understanding_profile_v1',
  currency: 'mihwar_currency_v1',
  subscriber: 'mihwar_subscriber_session_v1',
};

const DEFAULT_SUBSCRIBER_SESSION: SubscriberSession = {
  isLoggedIn: false,
  name: '',
  contact: '',
  planTier: 'free_preview',
  updatedAt: new Date(0).toISOString(),
};

function createDefaultProfile(): UnderstandingProfileRecord {
  const suffix = Math.random().toString(36).slice(2, 8);
  return {
    profileId: `learner-${suffix}`,
    learnerName: 'طالب مِحور المستكشف',
    gradeLabel: 'الصف الثالث / الرابع الابتدائي',
    updatedAt: new Date().toISOString(),
    scores: {
      comprehension: 68,
      thinking_analysis: 65,
      practical_application: 62,
      independence: 70,
      curiosity: 75,
      collaboration: 72,
    },
    completedLessonIds: [],
    reflections: [],
  };
}

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJsonStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore private-mode or quota issues
  }
}

const MihwarPlatformContext = createContext<MihwarPlatformContextValue | null>(null);

export const MihwarPlatformProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [catalogOverrides, setCatalogOverrides] = useState<Record<string, CatalogOverrideRecord>>({});
  const [customItems, setCustomItems] = useState<UnifiedCatalogItem[]>([]);
  const [catalogLoading, setCatalogLoading] = useState<boolean>(true);

  const [currency, setCurrency] = useState<CurrencyCode>(() => {
    const saved = readJsonStorage<CurrencyCode>(STORAGE_KEYS.currency, 'EGP');
    return saved === 'SAR' || saved === 'AED' ? saved : 'EGP';
  });

  const [cartEntries, setCartEntries] = useState<UnifiedCartEntry[]>(() => {
    const current = readJsonStorage<UnifiedCartEntry[]>(STORAGE_KEYS.cart, []);
    if (current.length > 0) return current;
    const legacy = readJsonStorage<UnifiedCartEntry[]>(STORAGE_KEYS.legacyMarketCart, []);
    return Array.isArray(legacy) ? legacy : [];
  });

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [selectedCatalogItemId, setSelectedCatalogItemId] = useState<string | null>(null);

  const [savedOrders, setSavedOrders] = useState<ServerOrderRecord[]>(() =>
    readJsonStorage<ServerOrderRecord[]>(STORAGE_KEYS.orders, [])
  );

  const [understandingProfile, setUnderstandingProfile] = useState<UnderstandingProfileRecord>(() => {
    const existing = readJsonStorage<UnderstandingProfileRecord | null>(STORAGE_KEYS.profile, null);
    if (existing && existing.profileId && existing.scores) return existing;
    const created = createDefaultProfile();
    writeJsonStorage(STORAGE_KEYS.profile, created);
    return created;
  });

  // Security best practice: Keep admin session token strictly in memory
  const [adminToken, setAdminToken] = useState<string | null>(null);

  const [subscriberSession, setSubscriberSession] = useState<SubscriberSession>(() => {
    const saved = readJsonStorage<SubscriberSession | null>(STORAGE_KEYS.subscriber, null);
    if (saved && typeof saved.isLoggedIn === 'boolean') return saved;
    return DEFAULT_SUBSCRIBER_SESSION;
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'subscribe'>('login');

  const [navigationBridge, setNavigationBridge] = useState<NavigationBridgeState>({
    canGoBack: false,
    previousModeLabel: null,
    onGoBack: () => {},
    onGoHome: () => {},
  });

  const registerNavigationBridge = useCallback((bridge: NavigationBridgeState) => {
    setNavigationBridge((prev) => {
      if (
        prev.canGoBack === bridge.canGoBack &&
        prev.previousModeLabel === bridge.previousModeLabel &&
        prev.onGoBack === bridge.onGoBack &&
        prev.onGoHome === bridge.onGoHome
      ) {
        return prev;
      }
      return bridge;
    });
  }, []);

  const refreshCatalogState = useCallback(async () => {
    try {
      setCatalogLoading(true);
      const res = await fetch('/api/catalog-state');
      if (!res.ok) return;
      const data = (await res.json()) as {
        overrides?: Record<string, CatalogOverrideRecord>;
        customItems?: UnifiedCatalogItem[];
      };
      setCatalogOverrides(data.overrides ?? {});
      setCustomItems(Array.isArray(data.customItems) ? data.customItems : []);
    } catch {
      // Keep base static catalog if server offline
    } finally {
      setCatalogLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshCatalogState();
  }, [refreshCatalogState]);

  useEffect(() => {
    let active = true;
    const profileId = understandingProfile.profileId;
    if (!profileId) return;
    void fetch(`/api/understanding-profile/${encodeURIComponent(profileId)}`)
      .then(async (res) => {
        if (!res.ok) return;
        const data = (await res.json()) as { profile?: UnderstandingProfileRecord };
        if (!active || !data.profile) return;
        const serverTs = Date.parse(data.profile.updatedAt || '');
        const localTs = Date.parse(understandingProfile.updatedAt || '');
        if (!Number.isNaN(serverTs) && (Number.isNaN(localTs) || serverTs > localTs)) {
          setUnderstandingProfile(data.profile);
        }
      })
      .catch(() => {
        // Offline resilient
      });
    return () => {
      active = false;
    };
    // Hydrate once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    writeJsonStorage(STORAGE_KEYS.currency, currency);
  }, [currency]);

  useEffect(() => {
    writeJsonStorage(STORAGE_KEYS.cart, cartEntries);
  }, [cartEntries]);

  useEffect(() => {
    writeJsonStorage(STORAGE_KEYS.orders, savedOrders);
  }, [savedOrders]);

  useEffect(() => {
    writeJsonStorage(STORAGE_KEYS.profile, understandingProfile);
  }, [understandingProfile]);

  useEffect(() => {
    writeJsonStorage(STORAGE_KEYS.subscriber, subscriberSession);
  }, [subscriberSession]);

  const signInSubscriber = useCallback(
    (name: string, contact: string, planTier: SubscriberPlanTier = 'monthly_subscriber') => {
      const cleanName = name.trim() || 'مشترك مِحور';
      const cleanContact = contact.trim();
      setSubscriberSession({
        isLoggedIn: true,
        name: cleanName,
        contact: cleanContact,
        planTier,
        updatedAt: new Date().toISOString(),
      });
      setUnderstandingProfile((prev) => {
        const nextProfile: UnderstandingProfileRecord = {
          ...prev,
          learnerName: cleanName,
          updatedAt: new Date().toISOString(),
        };
        return nextProfile;
      });
    },
    []
  );

  const signOutSubscriber = useCallback(() => {
    setSubscriberSession(DEFAULT_SUBSCRIBER_SESSION);
  }, []);

  const catalogItems = useMemo(
    () => mergeCatalogWithOverrides(catalogOverrides, customItems),
    [catalogOverrides, customItems]
  );

  const catalogAudit = useMemo(() => computeCatalogAudit(catalogItems), [catalogItems]);

  const selectedCatalogItem = useMemo(() => {
    if (!selectedCatalogItemId) return null;
    return catalogItems.find((i) => i.id === selectedCatalogItemId) ?? null;
  }, [catalogItems, selectedCatalogItemId]);

  const totalCartCount = useMemo(
    () => cartEntries.reduce((sum, item) => sum + item.quantity, 0),
    [cartEntries]
  );

  const addToCart = useCallback(
    (productId: string, useCohortRate = false, openDrawer = false) => {
      const target = catalogItems.find((i) => i.id === productId);
      if (
        target &&
        (!target.isOrderable ||
          target.publishStatus === 'archived' ||
          target.publishStatus === 'under_preparation' ||
          target.publishStatus === 'draft' ||
          target.availabilityStatus === 'under_preparation' ||
          target.availabilityStatus === 'out_of_stock')
      ) {
        return;
      }
      const defaultQty = useCohortRate ? 5 : 1;
      setCartEntries((prev) => {
        const existing = prev.find(
          (entry) => entry.productId === productId && entry.useCohortRate === useCohortRate
        );
        if (existing) {
          return prev.map((entry) =>
            entry.productId === productId && entry.useCohortRate === useCohortRate
              ? { ...entry, quantity: entry.quantity + 1 }
              : entry
          );
        }
        return [...prev, { productId, quantity: defaultQty, useCohortRate }];
      });
      if (openDrawer) setIsCartOpen(true);
    },
    [catalogItems]
  );

  const updateCartQty = useCallback((productId: string, useCohortRate: boolean, delta: number) => {
    setCartEntries((prev) =>
      prev
        .map((entry) =>
          entry.productId === productId && entry.useCohortRate === useCohortRate
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const removeCartItem = useCallback((productId: string, useCohortRate: boolean) => {
    setCartEntries((prev) =>
      prev.filter(
        (entry) => !(entry.productId === productId && entry.useCohortRate === useCohortRate)
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartEntries([]);
  }, []);

  const openCatalogItemModal = useCallback((itemOrId: UnifiedCatalogItem | string) => {
    const id = typeof itemOrId === 'string' ? itemOrId : itemOrId.id;
    setSelectedCatalogItemId(id);
  }, []);

  const submitCartOrder = useCallback(
    async (
      input: SubmitOrderInput
    ): Promise<{ ok: true; order: ServerOrderRecord } | { ok: false; error: string }> => {
      if (cartEntries.length === 0) {
        return { ok: false, error: 'السلة فارغة حاليًا.' };
      }
      try {
        const res = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            customerName: input.customerName,
            phone: input.phone,
            email: input.email ?? '',
            city: input.city,
            address: input.address ?? '',
            notes: input.notes ?? '',
            currency,
            paymentMethodRequested: input.paymentMethodRequested,
            items: cartEntries,
          }),
        });
        const data = (await res.json()) as { order?: ServerOrderRecord; error?: string };
        if (!res.ok || !data.order) {
          return { ok: false, error: data.error ?? 'تعذر إرسال الطلب حاليًا.' };
        }
        const savedOrder = data.order;
        setSavedOrders((prev) => [
          savedOrder,
          ...prev.filter((o) => o.orderCode !== savedOrder.orderCode),
        ]);
        setCartEntries([]);
        return { ok: true, order: savedOrder };
      } catch {
        return { ok: false, error: 'حدث خطأ أثناء الاتصال بالخادم. يرجى المحاولة مرة أخرى.' };
      }
    },
    [cartEntries, currency]
  );

  const lookupCustomerOrder = useCallback(
    async (
      orderCode: string,
      phone: string
    ): Promise<{ ok: true; order: ServerOrderRecord } | { ok: false; error: string }> => {
      try {
        const params = new URLSearchParams({
          orderCode: orderCode.trim(),
          phone: phone.trim(),
        });
        const res = await fetch(`/api/orders/lookup?${params.toString()}`);
        const data = (await res.json()) as { order?: ServerOrderRecord; error?: string };
        if (!res.ok || !data.order) {
          return { ok: false, error: data.error ?? 'لم يتم العثور على الطلب.' };
        }
        const found = data.order;
        setSavedOrders((prev) => [
          found,
          ...prev.filter((o) => o.orderCode !== found.orderCode),
        ]);
        return { ok: true, order: found };
      } catch {
        return { ok: false, error: 'تعذر التحقق من الطلب حاليًا.' };
      }
    },
    []
  );

  const [refreshingOrders, setRefreshingOrders] = useState<boolean>(false);

  const refreshSavedOrders = useCallback(async () => {
    if (savedOrders.length === 0) return;
    setRefreshingOrders(true);
    try {
      const updated = await Promise.all(
        savedOrders.map(async (ord) => {
          try {
            const params = new URLSearchParams({
              orderCode: ord.orderCode,
              phone: ord.phone,
            });
            const res = await fetch(`/api/orders/lookup?${params.toString()}`);
            if (!res.ok) return ord;
            const data = (await res.json()) as { order?: ServerOrderRecord };
            return data.order ?? ord;
          } catch {
            return ord;
          }
        })
      );
      setSavedOrders(updated);
    } finally {
      setRefreshingOrders(false);
    }
  }, [savedOrders]);

  const syncProfileToServer = useCallback((nextProfile: UnderstandingProfileRecord) => {
    void fetch('/api/understanding-profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nextProfile),
    }).catch(() => {
      // Offline resilient: already persisted in localStorage
    });
  }, []);

  const recordLessonProgress = useCallback(
    (
      lessonId: string,
      _lessonTitle: string,
      dimensionId: MihwarUnderstandingDimension['id']
    ) => {
      setUnderstandingProfile((prev) => {
        const alreadyDone = prev.completedLessonIds.includes(lessonId);
        const currentScore = prev.scores[dimensionId] ?? 60;
        const nextScore = alreadyDone ? currentScore : Math.min(100, currentScore + 5);
        const nextProfile: UnderstandingProfileRecord = {
          ...prev,
          updatedAt: new Date().toISOString(),
          completedLessonIds: alreadyDone
            ? prev.completedLessonIds
            : [...prev.completedLessonIds, lessonId],
          scores: {
            ...prev.scores,
            [dimensionId]: nextScore,
          },
        };
        syncProfileToServer(nextProfile);
        return nextProfile;
      });
    },
    [syncProfileToServer]
  );

  const addProfileReflection = useCallback(
    (lessonTitle: string, note: string) => {
      const cleanNote = note.trim();
      if (!cleanNote) return;
      setUnderstandingProfile((prev) => {
        const nextProfile: UnderstandingProfileRecord = {
          ...prev,
          updatedAt: new Date().toISOString(),
          scores: {
            ...prev.scores,
            curiosity: Math.min(100, (prev.scores.curiosity ?? 70) + 3),
          },
          reflections: [
            {
              id: `ref-${Date.now().toString(36)}`,
              lessonTitle,
              note: cleanNote,
              createdAt: new Date().toISOString(),
            },
            ...prev.reflections,
          ].slice(0, 50),
        };
        syncProfileToServer(nextProfile);
        return nextProfile;
      });
    },
    [syncProfileToServer]
  );

  const updateLearnerInfo = useCallback(
    (learnerName: string, gradeLabel: string) => {
      setUnderstandingProfile((prev) => {
        const nextProfile: UnderstandingProfileRecord = {
          ...prev,
          learnerName: learnerName.trim() || prev.learnerName,
          gradeLabel: gradeLabel.trim() || prev.gradeLabel,
          updatedAt: new Date().toISOString(),
        };
        syncProfileToServer(nextProfile);
        return nextProfile;
      });
    },
    [syncProfileToServer]
  );

  const adjustDimensionScore = useCallback(
    (dimensionId: MihwarUnderstandingDimension['id'], score: number) => {
      const bounded = Math.max(20, Math.min(100, Math.round(score)));
      setUnderstandingProfile((prev) => {
        const nextProfile: UnderstandingProfileRecord = {
          ...prev,
          updatedAt: new Date().toISOString(),
          scores: {
            ...prev.scores,
            [dimensionId]: bounded,
          },
        };
        syncProfileToServer(nextProfile);
        return nextProfile;
      });
    },
    [syncProfileToServer]
  );

  const value: MihwarPlatformContextValue = {
    catalogItems: catalogItems.length > 0 ? catalogItems : BASE_UNIFIED_CATALOG,
    catalogOverrides,
    customItems,
    catalogAudit,
    catalogLoading,
    refreshCatalogState,

    currency,
    setCurrency,

    cartEntries,
    totalCartCount,
    addToCart,
    updateCartQty,
    removeCartItem,
    clearCart,

    isCartOpen,
    openCartDrawer: () => setIsCartOpen(true),
    closeCartDrawer: () => setIsCartOpen(false),

    selectedCatalogItem,
    openCatalogItemModal,
    closeCatalogItemModal: () => setSelectedCatalogItemId(null),

    savedOrders,
    refreshingOrders,
    refreshSavedOrders,
    submitCartOrder,
    lookupCustomerOrder,

    understandingProfile,
    recordLessonProgress,
    addProfileReflection,
    updateLearnerInfo,
    adjustDimensionScore,

    adminToken,
    setAdminToken,

    subscriberSession,
    signInSubscriber,
    signOutSubscriber,

    isAuthModalOpen,
    authModalTab,
    openAuthModal: (tab = 'login') => {
      setAuthModalTab(tab);
      setIsAuthModalOpen(true);
    },
    closeAuthModal: () => setIsAuthModalOpen(false),

    navigationBridge,
    registerNavigationBridge,
  };

  return <MihwarPlatformContext.Provider value={value}>{children}</MihwarPlatformContext.Provider>;
};

export function useMihwarPlatform(): MihwarPlatformContextValue {
  const ctx = useContext(MihwarPlatformContext);
  if (!ctx) {
    throw new Error('useMihwarPlatform must be used within MihwarPlatformProvider');
  }
  return ctx;
}
