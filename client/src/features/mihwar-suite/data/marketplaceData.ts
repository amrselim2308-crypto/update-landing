import heroAgritechImg from '../assets/images/market_hero_agritech_1795996063371.jpg';

export type MarketDivision = 'all' | 'agritech' | 'students' | 'bundles';
export type MarketSubcategory =
  | 'all'
  | 'hydroponics_home'
  | 'aquaculture_home'
  | 'meters_sensors'
  | 'seeds_inputs'
  | 'school_prep'
  | 'engineering_tools'
  | 'medical_wax'
  | 'college_bundles'
  | 'subscriptions';

export type CurrencyCode = 'EGP' | 'SAR' | 'AED';

export interface MarketProduct {
  id: string;
  sku: string;
  division: Exclude<MarketDivision, 'all'>;
  subcategory: Exclude<MarketSubcategory, 'all'>;
  categoryLabelAr: string;
  titleAr: string;
  subtitleAr: string;
  descriptionAr: string;
  specs: string[];
  /** Base price in EGP (converted cleanly to SAR / AED) */
  priceEgp: number;
  originalPriceEgp?: number;
  discountPercent?: number;
  marketBenchmarkNote?: string;
  cohortPriceEgp?: number;
  cohortLabel?: string;
  unitLabel: string;
  rating: number;
  reviewCount: number;
  stockStatus:
    | 'متوفر للشحن الفوري'
    | 'متوفر · كمية محدودة'
    | 'اشتراك رقمي فوري + شحن';
  image?: string;
  imageAlt: string;
  bundleGalleryImages?: { src: string; alt: string }[];
  linkedPlatformBenefit?: string;
}

export const MARKET_HERO_IMAGE = heroAgritechImg;

export const CURRENCY_CONFIG: Record<
  CurrencyCode,
  { symbol: string; labelAr: string; rateFromEgp: number; freeShippingMin: number }
> = {
  EGP: { symbol: 'ج.م', labelAr: 'مصر (ج.م)', rateFromEgp: 1, freeShippingMin: 2500 },
  SAR: { symbol: 'ر.س', labelAr: 'السعودية (ر.س)', rateFromEgp: 0.08, freeShippingMin: 220 },
  AED: { symbol: 'د.إ', labelAr: 'الإمارات (د.إ)', rateFromEgp: 0.078, freeShippingMin: 215 },
};

export function formatMarketPrice(amountEgp: number, currency: CurrencyCode): string {
  const cfg = CURRENCY_CONFIG[currency];
  const converted =
    currency === 'EGP' ? Math.round(amountEgp) : Math.round(amountEgp * cfg.rateFromEgp);
  return `${converted.toLocaleString('en-US')} ${cfg.symbol}`;
}

/** Empty until real stock, prices and suppliers are confirmed. Previous list is in git history. */
export const MARKET_PRODUCTS: MarketProduct[] = [];
