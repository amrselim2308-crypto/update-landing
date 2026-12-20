export type CommercialOfferWhatsAppInput = {
  code: string;
  title: string;
  egp?: string;
  sar?: string;
  bonus?: boolean;
};

const COMMERCIAL_SALES_WHATSAPP_NUMBER = "201035075006";
export const AMBASSADOR_REF_STORAGE_KEY = "mihwar-ambassador-ref";

export function getSavedAmbassadorRef(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const urlRef = params.get("ref")?.trim();
    if (urlRef) {
      window.localStorage.setItem(AMBASSADOR_REF_STORAGE_KEY, urlRef);
      return urlRef;
    }
    return window.localStorage.getItem(AMBASSADOR_REF_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function createCommercialOfferWhatsAppUrl(offer: CommercialOfferWhatsAppInput): string {
  const action = "مرحبًا، أرغب في شراء";
  const displayedPrices = [offer.egp, offer.sar].filter(Boolean).join(" / ");
  const priceNote = offer.bonus
    ? "هدية مجانية ضمن الحزمة"
    : `الأسعار المعروضة: ${displayedPrices}`;
  const refCode = getSavedAmbassadorRef();
  const refNote = refCode ? ` | كود السفير: ${refCode} (خصم 10%)` : "";
  const message = `${action} ${offer.title} (${offer.code}). ${priceNote}.${refNote}`;

  return `https://wa.me/${COMMERCIAL_SALES_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
