import { useEffect } from "react";
import { toast } from "sonner";

/**
 * Links to /api/library/files/* point at members-only downloads. Check access first so a visitor
 * without it sees a clear message instead of a raw JSON error page.
 */
export default function LibraryFileLinks({ lang }: { lang: "ar" | "en" }) {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href^='/api/library/files/']") as HTMLAnchorElement | null;
      if (!link) return;
      event.preventDefault();
      const href = link.getAttribute("href") as string;
      fetch(href, { method: "HEAD", credentials: "include" }).then(res => {
        if (res.ok) { window.location.assign(href); return; }
        const signedOut = res.status === 401;
        toast.info(lang === "ar"
          ? (signedOut ? "سجّل الدخول أولًا. هذا الملف متاح للمشتركين." : "هذا الملف متاح للمشتركين فقط. للاشتراك تواصل معنا عبر واتساب.")
          : (signedOut ? "Please sign in first. This file is for members." : "This file is for members only. Contact us on WhatsApp to subscribe."));
      }).catch(() => toast.error(lang === "ar" ? "تعذر التحقق من الملف الآن. حاول لاحقًا." : "Could not check the file right now. Try again later."));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lang]);
  return null;
}
