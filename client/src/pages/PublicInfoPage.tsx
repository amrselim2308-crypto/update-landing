import { Link } from "wouter";
import { ArrowUpLeft, ArrowUpRight, ExternalLink, ShieldCheck } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import type { SharedPageProps } from "@/pages/Home";
import { t } from "@/lib/i18n";

const SUPPORT_PROFILE = "https://www.linkedin.com/in/mihwar-edu-%D9%85%D9%90%D8%AD%D9%88%D8%B1-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85%D9%8A%D8%A9-963518454";
const FACEBOOK_PAGE = "https://www.facebook.com/profile.php?id=61596990059773";
const INSTAGRAM_PROFILE = "https://www.instagram.com/mihwar_edu/";
const WHATSAPP_SUPPORT = "https://wa.me/201035075006";
const OFFICIAL_EMAIL = "info@mihwar-edu.com";

type PublicInfoPageProps = SharedPageProps & {
  kind: "contact" | "privacy" | "terms";
};

export default function PublicInfoPage({ kind, lang, setLang, user, onLogin }: PublicInfoPageProps) {
  const isContact = kind === "contact";
  const isPrivacy = kind === "privacy";
  const title = isContact
    ? t(lang, "Contact Mihwar", "تواصل مع مِحور")
    : isPrivacy
      ? t(lang, "Privacy Policy", "سياسة الخصوصية")
      : t(lang, "Terms of Use", "شروط الاستخدام");

  return (
    <SiteShell lang={lang} setLang={setLang} user={user} onLogin={onLogin}>
      <main className="portal-page">
        <section className={`dashboard-panel mihwar-contact-panel max-w-3xl mx-auto ${isContact ? "mihwar-image-hero" : ""}`}>
          <div className="panel-heading">
            <div>
              <span className="section-eyebrow">{t(lang, "Mihwar-edu · Egypt", "Mihwar-edu · مصر")}</span>
              <h1>{title}</h1>
            </div>
            {isContact ? <ExternalLink size={23} className="accent-icon" /> : <ShieldCheck size={23} className="accent-icon" />}
          </div>

          {isContact ? (
            <>
              <p className="panel-description">
                {t(lang, "For course enrollments, digital packages, marketplace orders, or partnerships, contact the Mihwar team directly via WhatsApp, email, or our official social channels.", "للاستفسار عن الكورسات، أو طلب الحقائب الرقمية ومنتجات السوق، أو الشراكات التعليمية، تواصل معنا مباشرة عبر واتساب أو البريد الرسمي أو حساباتنا الاجتماعية.")}
              </p>
              <div className="flex flex-wrap gap-3 mt-4">
                <a className="button button-primary" href={WHATSAPP_SUPPORT} target="_blank" rel="noopener noreferrer">
                  {t(lang, "Order / Support on WhatsApp", "واتساب الطلبات والاستفسارات")}
                  <ExternalLink size={16} />
                </a>
                <a className="button button-outline" href={`mailto:${OFFICIAL_EMAIL}`}>
                  {OFFICIAL_EMAIL}
                  <ExternalLink size={16} />
                </a>
                <a className="button button-outline" href={FACEBOOK_PAGE} target="_blank" rel="noopener noreferrer">
                  Facebook · Mihwar-edu
                  <ExternalLink size={16} />
                </a>
                <a className="button button-outline" href={INSTAGRAM_PROFILE} target="_blank" rel="noopener noreferrer">
                  Instagram · @mihwar_edu
                  <ExternalLink size={16} />
                </a>
                <a className="button button-outline" href={SUPPORT_PROFILE} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                  <ExternalLink size={16} />
                </a>
              </div>
            </>
          ) : isPrivacy ? (
            <div className="space-y-4 text-sm leading-7">
              <p className="panel-description">
                {t(
                  lang,
                  "Mihwar Educational Platform respects your privacy. This policy explains what information we collect and how we use it when you browse our platform, submit a teacher application, or place an inquiry.",
                  "تحترم منصة مِحور التعليمية خصوصيتك. توضح هذه السياسة طبيعة البيانات التي نجمعها وكيفية استخدامها عند تصفحك للمنصة أو تقديم طلب انضمام أو إرسال طلب شراء أو استفسار."
                )}
              </p>
              <div className="space-y-2">
                <h2 className="text-base font-bold text-white">{t(lang, "1. Information We Collect", "1. البيانات التي نجمعها")}</h2>
                <p className="panel-description">
                  {t(
                    lang,
                    "We collect only the details you voluntarily submit, such as your name, email address, phone/WhatsApp number, educational track, or teacher application links, plus basic browser preferences (language and theme).",
                    "نجمع فقط البيانات التي تزودنا بها طواعية مثل الاسم، البريد الإلكتروني، رقم الهاتف أو الواتساب، المسار التعليمي، أو روابط التقديم كمعلم، بالإضافة إلى تفضيلات المتصفح الأساسية (اللغة والمظهر)."
                  )}
                </p>
              </div>
              <div className="space-y-2">
                <h2 className="text-base font-bold text-white">{t(lang, "2. How We Use Information", "2. كيفية استخدام البيانات")}</h2>
                <p className="panel-description">
                  {t(
                    lang,
                    "Information is used strictly to respond to your course/marketplace requests, review teacher applications, improve learning experiences, and communicate support updates. We never sell or rent your personal data to third parties.",
                    "تُستخدم البيانات فقط للرد على طلبات الكورسات والباقات والسوق، ومراجعة طلبات المعلمين، وتحسين تجربة التعلم والدعم الفني. لا نبيع أو نؤجر بياناتك الشخصية لأي طرف ثالث."
                  )}
                </p>
              </div>
              <div className="space-y-2">
                <h2 className="text-base font-bold text-white">{t(lang, "3. Data Deletion & Inquiries", "3. حذف البيانات والتواصل")}</h2>
                <p className="panel-description">
                  {t(
                    lang,
                    "You may request to update or delete your submitted contact or application data at any time by emailing info@mihwar-edu.com.",
                    "يمكنك طلب تعديل أو حذف بياناتك المرسلة في أي وقت عبر مراسلتنا على البريد الرسمي info@mihwar-edu.com."
                  )}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4 text-sm leading-7">
              <p className="panel-description">
                {t(
                  lang,
                  "By accessing or using Mihwar Educational Platform (mihwar-edu.com), you agree to these Terms of Use.",
                  "باستخدامك لمنصة مِحور التعليمية (mihwar-edu.com)، فإنك توافق على شروط الاستخدام الموضحة أدناه."
                )}
              </p>
              <div className="space-y-2">
                <h2 className="text-base font-bold text-white">{t(lang, "1. Platform Services", "1. خدمات المنصة")}</h2>
                <p className="panel-description">
                  {t(
                    lang,
                    "Mihwar provides open educational books, school revision guides, professional academy tracks, and specialized engineering/AgriTech toolkits and marketplace products.",
                    "تقدّم منصة مِحور كتبًا تعليمية مفتوحة، ومراجعات دراسية، ومسارات تدريبية مهنية، وحقائب وأدوات متخصصة في الهندسة والتقنيات الزراعية والطلابية."
                  )}
                </p>
              </div>
              <div className="space-y-2">
                <h2 className="text-base font-bold text-white">{t(lang, "2. Intellectual Property", "2. الملكية الفكرية")}</h2>
                <p className="panel-description">
                  {t(
                    lang,
                    "Original books, digital toolkits, course syllabi, and brand assets published on Mihwar are protected. Open-source reading materials may be used for personal study with attribution, and commercial redistribution is prohibited without written permission.",
                    "جميع الكتب الأصلية والحقائب الرقمية والمناهج والهوية البصرية المنشورة على مِحور محفوظة الحقوق. يُسمح باستخدام المواد المفتوحة للدراسة الشخصية مع الإشارة للمصدر، ويُمنع إعادة البيع أو التوزيع التجاري دون إذن كتابي."
                  )}
                </p>
              </div>
              <div className="space-y-2">
                <h2 className="text-base font-bold text-white">{t(lang, "3. Orders & Support", "3. الطلبات والدعم")}</h2>
                <p className="panel-description">
                  {t(
                    lang,
                    "Digital packages, academy enrollments, and marketplace items are confirmed directly with our team via official WhatsApp or email (info@mihwar-edu.com) with clear pricing and delivery details prior to confirmation.",
                    "يتم تأكيد طلبات الحقائب الرقمية واشتراكات الأكاديمية ومنتجات السوق مباشرة مع فريقنا عبر واتساب الرسمي أو البريد الإلكتروني (info@mihwar-edu.com) مع توضيح السعر وتفاصيل التسليم قبل التأكيد."
                  )}
                </p>
              </div>
            </div>
          )}

          <div className="mt-7">
            <Link href="/" className="text-link">
              {t(lang, "Back to home", "العودة إلى الرئيسية")}
              {lang === "ar" ? <ArrowUpRight size={16} /> : <ArrowUpLeft size={16} />}
            </Link>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
