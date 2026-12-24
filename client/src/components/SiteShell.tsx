import { Link } from "wouter";
import { ArrowUpRight, BookOpenCheck, Globe2, LogIn, LogOut, Menu, Sparkles, ChevronDown } from "lucide-react";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { t, type Language } from "@/lib/i18n";
import type { CurrentUser } from "@/lib/types";

export function Brand({ small = false }: { small?: boolean }) {
  return (
    <Link href="/" className={`brand-lockup ${small ? "brand-lockup-small" : ""}`} aria-label="مِحور Mihwar home">
      <span className="brand-mark" aria-hidden="true">
        <img className="brand-mark-image" src="/images/mihwar-earth-logo.webp" alt="" width="44" height="44" />
      </span>
      <span className="brand-wordmark"><strong>مِحور</strong><span>Mihwar</span></span>
    </Link>
  );
}

export function SiteShell({
  children,
  lang,
  setLang,
  user,
  onLogin,
}: {
  children: React.ReactNode;
  lang: Language;
  setLang: (language: Language) => void;
  user: CurrentUser | null;
  onLogin: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const logout = trpc.auth.logout.useMutation({ onSuccess: () => window.location.assign("/") });
  const sectorNav = [
    ["/curricula", t(lang, "Education & knowledge", "التعليم والمعرفة")],
    ["/marketplace", t(lang, "Marketplace", "السوق")],
    ["/engineering-hub", t(lang, "Professional services", "الخدمات المهنية")],
    ["/curricula/mihwar?tab=agritech", t(lang, "Agriculture & innovation", "الزراعة والابتكار")],
  ] as const;
  const exploreGroups = [
    {
      key: "start",
      title: t(lang, "Choose a learning path", "ابدأ من هدفك"),
      items: [
        ["/paths", t(lang, "Pathway map", "خريطة المنصة")],
        ["/academy", t(lang, "Applied academy", "الأكاديمية التطبيقية")],
        ["/university", t(lang, "University pathways", "مسارات الجامعة")],
        ["/offers", t(lang, "Courses & digital offers", "الكورسات والعروض الرقمية")],
      ],
    },
    {
      key: "knowledge",
      title: t(lang, "Knowledge & libraries", "المعرفة والمكتبات"),
      items: [
        ["/library", t(lang, "Learning library", "المكتبة التعليمية")],
        ["/resources", t(lang, "Specialist resources", "الموارد المتخصصة")],
        ["/books-suite", t(lang, "Public library", "المكتبة العامة")],
        ["/literary-library", t(lang, "Literature & heritage", "الأدب والتراث")],
        ["/library/prophets-stories", t(lang, "Stories for learning", "قصص تعليمية")],
      ],
    },
    {
      key: "application",
      title: t(lang, "Apply & explore", "التطبيق والاستكشاف"),
      items: [
        ["/ai-engineering-office", t(lang, "AI & practical skills", "الذكاء الاصطناعي والمهارات")],
        ["/marketplace/agritech", t(lang, "AgriTech market", "سوق الزراعة")],
        ["/marketplace/students", t(lang, "Student market", "سوق الطلاب")],
        ["/discover", t(lang, "Challenges & discovery", "التحديات والاستكشاف")],
      ],
    },
    {
      key: "community",
      title: t(lang, "People & institutions", "المجتمع والمؤسسات"),
      items: [
        ["/parent", t(lang, "Parent & student portal", "بوابة ولي الأمر والطالب")],
        ["/teacher", t(lang, "Teacher portal", "بوابة المعلم")],
        ["/teachers", t(lang, "Teacher directory (soon)", "دليل المعلمين (قريبًا)")],
        ["/teacher/apply", t(lang, "Teach with Mihwar", "انضم كمعلم")],
        ["/careers", t(lang, "Jobs & opportunities", "بوابة الوظائف")],
        ["/academy/b2b", t(lang, "For institutions", "للجهات والمؤسسات")],
        ["/founder-vision", t(lang, "Mihwar vision", "رؤية مِحور")],
        ["/contact", t(lang, "Contact", "تواصل معنا")],
      ],
    },
  ] as const;

  return (
    <div className="site-frame" dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="announcement-bar"><span className="announcement-dot" />{t(lang, "Mihwar · A thoughtful path from understanding to awareness", "مِحور · مسار هادف من الفهم إلى الوعي")}<ArrowUpRight size={14} /></div>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav className={`main-nav ${menuOpen ? "main-nav-open" : ""}`} aria-label={t(lang, "Main navigation", "التنقل الرئيسي")}>
            {sectorNav.map(([href, label]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</Link>)}
            <details className="main-nav-more"><summary>{t(lang, "Explore by purpose", "استكشف حسب هدفك")} <ChevronDown size={14}/></summary><div className="main-nav-dropdown">{exploreGroups.map(group => <section className="main-nav-dropdown-group" key={group.key}><h2>{group.title}</h2>{group.items.map(([href, label]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</Link>)}</section>)}</div></details>
          </nav>
          <div className="header-actions">
            <Link href="/paths" className="nav-book-btn" aria-label={t(lang, "View all Mihwar pathways", "اعرض خريطة مسارات مِحور")}><BookOpenCheck size={15} aria-hidden="true" /><span>{t(lang, "Pathway map", "خريطة المسارات")}</span></Link>
            <button className="language-button" onClick={() => setLang(lang === "ar" ? "en" : "ar")} aria-label={t(lang, "Switch language", "تغيير اللغة")}><Globe2 size={17} /><span>{lang === "ar" ? "EN" : "عربي"}</span></button>
            {user ? <>
              <Link className="header-user" href={user.role === "admin" ? "/admin" : user.role === "teacher" ? "/teacher" : "/parent"}><span className="user-dot" />{user.name || t(lang, "My account", "حسابي")}</Link>
              <button className="icon-button signout-button" onClick={() => logout.mutate()} aria-label={t(lang, "Sign out", "تسجيل الخروج")}><LogOut size={16} /></button>
            </> : <><Link className="nav-login-btn" href="/login"><LogIn size={15}/><span>{t(lang, "Sign in", "تسجيل الدخول")}</span></Link><Link className="nav-register-btn" href="/login?mode=register">{t(lang, "Create account", "إنشاء حساب")}</Link></>}
            <button className="menu-toggle" onClick={() => setMenuOpen(value => !value)} aria-label={t(lang, "Toggle menu", "فتح القائمة")}><Menu size={21} /></button>
          </div>
        </div>
      </header>
      {children}
      <a
        href="https://wa.me/201035075006?text=%D9%85%D8%B1%D8%AD%D8%A8%D9%8B%D8%A7%20%D9%85%D9%90%D8%AD%D9%88%D8%B1%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%A3%D9%88%20%D8%A7%D9%84%D8%B7%D9%84%D8%A8"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t(lang, "WhatsApp Support", "تواصل واتساب")}
        style={{
          position: "fixed",
          bottom: "20px",
          left: lang === "ar" ? "20px" : "auto",
          right: lang === "ar" ? "auto" : "20px",
          zIndex: 45,
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          padding: "11px 16px",
          borderRadius: "999px",
          background: "linear-gradient(135deg, #16a34a, #0d9488)",
          color: "#ffffff",
          fontWeight: 800,
          fontSize: "13px",
          boxShadow: "0 10px 28px rgba(13, 148, 136, 0.4)",
          textDecoration: "none",
        }}
      >
        <span>واتساب مِحور</span>
      </a>
      <footer className="site-footer" id="contact">
        <div className="footer-main">
          <div className="footer-brand-block"><Brand small /><p>{t(lang, "From information to awareness. We learn to understand life.", "من المعلومة إلى الوعي. نتعلم لفهم الحياة.")}</p></div>
          <div className="footer-col"><h3>{t(lang, "Explore", "اكتشف")}</h3><Link href="/teachers">{t(lang, "Find a teacher", "ابحث عن معلّم")}</Link><Link href="/teacher/apply">{t(lang, "For teachers", "للمعلمين")}</Link><Link href="/library">{t(lang, "Digital library", "المكتبة الرقمية")}</Link><Link href="/reviews">{t(lang, "Study reviews", "المراجعات التعليمية")}</Link></div>
          <div className="footer-col"><h3>{t(lang, "The Mihwar promise", "وعد محور")}</h3><span>{t(lang, "Profiles reviewed before listing", "مراجعة الملفات قبل عرضها")}</span><span>{t(lang, "Clear lesson requests", "طلبات دروس واضحة")}</span><span>{t(lang, "Progress parents can follow", "تقدم يمكن لولي الأمر متابعته")}</span></div>
          <div className="footer-col"><h3>{t(lang, "Important", "معلومات وتواصل")}</h3><a href="/#faq">{t(lang, "Frequently asked questions", "الأسئلة الشائعة")}</a><Link href="/contact">{t(lang, "Contact", "التواصل")}</Link><a href="mailto:info@mihwar-edu.com">info@mihwar-edu.com</a><a href="https://wa.me/201035075006" target="_blank" rel="noopener noreferrer">{t(lang, "WhatsApp Orders & Support", "واتساب الطلبات والدعم")}</a><a href="https://www.facebook.com/profile.php?id=61596990059773" target="_blank" rel="noopener noreferrer">Facebook · Mihwar-edu</a><a href="https://www.instagram.com/mihwar_edu/" target="_blank" rel="noopener noreferrer">Instagram · @mihwar_edu</a><a href="https://www.linkedin.com/in/mihwar-edu-%D9%85%D9%90%D8%AD%D9%88%D8%B1-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85%D9%8A%D8%A9-963518454" target="_blank" rel="noopener noreferrer">LinkedIn · Mihwar-edu</a><Link href="/privacy">{t(lang, "Privacy notice", "سياسة الخصوصية")}</Link><Link href="/terms">{t(lang, "Terms of use", "شروط الاستخدام")}</Link></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Mihwar</span><span>{t(lang, "A clear path to progress.", "طريق أوضح نحو التقدم.")}</span><span><BookOpenCheck size={14} />{t(lang, "Learning, with intention", "تعلّم بقصد")}</span></div>
      </footer>
    </div>
  );
}

export default SiteShell;

export function SectionEyebrow({ icon = true, children }: { icon?: boolean; children: React.ReactNode }) {
  return <div className="section-eyebrow">{icon && <Sparkles size={14} />}{children}</div>;
}
