import { useState, type FormEvent } from "react";
import { ArrowUpLeft, ArrowUpRight, BadgeCheck, GraduationCap, ShieldCheck } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { t } from "@/lib/i18n";
import { curricula, curriculumLabel } from "@/lib/curricula";
import type { SharedPageProps } from "@/pages/Home";
import { trpc } from "@/lib/trpc";

const subjects = ["Mathematics", "Physics", "Chemistry", "Biology", "English", "Arabic", "Islamic Education", "General Science", "Computer Science"] as const;
const countries = [
  { value: "EG", en: "Egypt", ar: "مصر" },
  { value: "AE", en: "United Arab Emirates", ar: "الإمارات العربية المتحدة" },
  { value: "SA", en: "Saudi Arabia", ar: "المملكة العربية السعودية" },
  { value: "both", en: "Egypt and UAE", ar: "مصر والإمارات" },
  { value: "other", en: "Other", ar: "أخرى" },
] as const;
type Subject = (typeof subjects)[number];
type Curriculum = (typeof curricula)[number]["value"];
type Country = (typeof countries)[number]["value"];

const emptyForm = {
  fullName: "",
  phone: "",
  whatsappNumber: "",
  email: "",
  countryCode: "EG" as Country,
  city: "",
  subjects: [] as Subject[],
  curricula: [] as Curriculum[],
  grades: "",
  experienceYears: "",
  languages: "",
  qualificationSummary: "",
  professionalSummary: "",
  cvDriveUrl: "",
  certificatesDriveUrl: "",
  introVideoDriveUrl: "",
  contactConsent: false,
  website: "",
};

export default function TeacherApplyPage(props: SharedPageProps) {
  const { lang, setLang, user, onLogin } = props;
  const [form, setForm] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const application = trpc.teachers.submitPublicApplication.useMutation({ onSuccess: () => setSubmitted(true) });
  const Arrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;
  const setField = <K extends keyof typeof emptyForm>(key: K, value: (typeof emptyForm)[K]) => {
    setForm(current => ({ ...current, [key]: value }));
  };
  const toggleSubject = (subject: Subject) => setForm(current => ({
    ...current,
    subjects: current.subjects.includes(subject)
      ? current.subjects.filter(item => item !== subject)
      : [...current.subjects, subject],
  }));
  const toggleCurriculum = (curriculum: Curriculum) => setForm(current => ({
    ...current,
    curricula: current.curricula.includes(curriculum)
      ? current.curricula.filter(item => item !== curriculum)
      : [...current.curricula, curriculum],
  }));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.contactConsent) return;
    application.mutate({
      fullName: form.fullName,
      phone: form.phone,
      whatsappNumber: form.whatsappNumber,
      email: form.email,
      countryCode: form.countryCode,
      city: form.city,
      subjects: form.subjects,
      curricula: form.curricula,
      grades: form.grades,
      experienceYears: Number(form.experienceYears),
      languages: form.languages,
      qualificationSummary: form.qualificationSummary,
      professionalSummary: form.professionalSummary,
      cvDriveUrl: form.cvDriveUrl,
      certificatesDriveUrl: form.certificatesDriveUrl,
      introVideoDriveUrl: form.introVideoDriveUrl,
      contactConsent: true,
      website: form.website,
    });
  };

  return <SiteShell lang={lang} setLang={setLang} user={user} onLogin={onLogin}>
    <main className="portal-page teacher-public-apply-page">
      <div className="portal-welcome portal-welcome-compact">
        <div>
          <span className="section-eyebrow">{t(lang, "TEACH WITH MIHWAR", "التدريس مع محور")}</span>
          <h1>{t(lang, "Start with a simple application.", "ابدأ بطلب انضمام بسيط.")}</h1>
          <p>{t(lang, "Send your teaching details directly through Mihwar. No prior account is needed to apply.", "قدّم بياناتك التعليمية مباشرة عبر محور، بدون الحاجة إلى حساب مسبق لإرسال الطلب.")}</p>
        </div>
        <div className="portal-side-mark"><GraduationCap size={25} />MIHWAR / EDU</div>
      </div>

      {submitted ? <section className="dashboard-panel teacher-apply-success" role="status">
        <div className="empty-emblem"><BadgeCheck size={28} /></div>
        <h2>{t(lang, "Your application has been received.", "وصل طلبك لمحور.")}</h2>
        <p>{t(lang, "Your application will be reviewed by the Mihwar administration. Your files stay in Google Drive and their access follows the sharing permissions you selected. This is not an account or automatic approval.", "ستراجع إدارة محور طلبك. تظل ملفاتك على Google Drive وتخضع صلاحية الوصول لإعدادات المشاركة التي اخترتها. هذا لا ينشئ حسابًا ولا يعني اعتمادًا تلقائيًا.")}</p>
        <a className="button button-outline" href="/">{t(lang, "Back to Mihwar", "العودة إلى محور")}<Arrow size={16} /></a>
      </section> : <section className="dashboard-panel teacher-public-apply-panel">
        <div className="panel-heading">
          <div><span className="section-eyebrow">{t(lang, "TEACHER APPLICATION", "طلب انضمام مدرس")}</span><h2>{t(lang, "Tell us what you teach.", "عرّفنا بتخصصك وخبرتك.")}</h2></div>
          <ShieldCheck size={24} className="accent-icon" />
        </div>
        <p className="panel-description">{t(lang, "Only the information needed for an initial review and follow-up is requested. Your application stays private and does not create a Mihwar account or make a public teacher profile.", "هنطلب بس المعلومات اللازمة للمراجعة الأولية والتواصل. طلبك يظل خاصًا، ولا ينشئ حسابًا على محور أو ملف مدرس ظاهرًا للعامة.")}</p>

        <form className="teacher-application-form teacher-public-apply-form" onSubmit={submit}>
          <div className="form-grid-two">
            <label className="field-label">{t(lang, "Full name", "الاسم الكامل")}<input required minLength={2} maxLength={160} autoComplete="name" value={form.fullName} onChange={event => setField("fullName", event.target.value)} /></label>
            <label className="field-label">{t(lang, "Phone number", "رقم الهاتف")}<input required type="tel" pattern={"(?=(?:\\D*\\d){8,15}\\D*$)\\+?[0-9][0-9 ()-]{7,25}"} title={t(lang, "Enter 8–15 digits; spaces, parentheses and hyphens are allowed.", "اكتب من 8 إلى 15 رقمًا؛ يمكن استخدام المسافات والأقواس والشرطات.")} maxLength={32} autoComplete="tel" placeholder="+20 10 1234 5678" value={form.phone} onChange={event => setField("phone", event.target.value)} /></label>
            <label className="field-label">{t(lang, "WhatsApp number (international format)", "رقم واتساب بكود الدولة")}<input required type="tel" inputMode="tel" pattern={"\\+[1-9][0-9]{7,14}"} title={t(lang, "Include + and your country code, e.g. +201012345678.", "اكتب + وكود الدولة، مثال: +201012345678.")} maxLength={16} autoComplete="tel" placeholder="+20 10 1234 5678" value={form.whatsappNumber} onChange={event => setField("whatsappNumber", event.target.value.replace(/[\s()-]/g, ""))} /></label>
            <label className="field-label">{t(lang, "Email (optional)", "البريد الإلكتروني (اختياري)")}<input type="email" maxLength={320} autoComplete="email" value={form.email} onChange={event => setField("email", event.target.value)} /></label>
            <label className="field-label">{t(lang, "Where do you teach?", "أين تدرّس?")}<select required value={form.countryCode} onChange={event => setField("countryCode", event.target.value as Country)}>{countries.map(country => <option key={country.value} value={country.value}>{t(lang, country.en, country.ar)}</option>)}</select></label>
            <label className="field-label">{t(lang, "City / area", "المدينة أو المنطقة")}<input required minLength={2} maxLength={120} autoComplete="address-level2" value={form.city} onChange={event => setField("city", event.target.value)} /></label>
            <label className="field-label">{t(lang, "Years of teaching experience", "سنوات الخبرة في التدريس")}<input required type="number" min={0} max={60} step={1} value={form.experienceYears} onChange={event => setField("experienceYears", event.target.value)} /></label>
          </div>

          <fieldset className="teacher-choice-group">
            <legend>{t(lang, "Subjects you teach", "المواد التي تدرّسها")}</legend>
            <div className="form-grid-two">{subjects.map(subject => <label className="checkbox-line" key={subject}><input type="checkbox" checked={form.subjects.includes(subject)} onChange={() => toggleSubject(subject)} />{t(lang, subject, subject === "Mathematics" ? "رياضيات" : subject === "Physics" ? "فيزياء" : subject === "Chemistry" ? "كيمياء" : subject === "Biology" ? "أحياء" : subject === "English" ? "لغة إنجليزية" : subject === "Arabic" ? "لغة عربية" : subject === "Islamic Education" ? "تربية إسلامية" : subject === "General Science" ? "علوم عامة" : "علوم الحاسب")}</label>)}</div>
            {form.subjects.length === 0 && <span className="teacher-choice-hint">{t(lang, "Choose at least one subject.", "اختر مادة واحدة على الأقل.")}</span>}
          </fieldset>

          <fieldset className="teacher-choice-group">
            <legend>{t(lang, "Curricula you know", "المناهج التي تعرفها")}</legend>
            <div className="form-grid-two">{curricula.map(item => <label className="checkbox-line" key={item.value}><input type="checkbox" checked={form.curricula.includes(item.value)} onChange={() => toggleCurriculum(item.value)} />{curriculumLabel(item.value, lang)}</label>)}</div>
            {form.curricula.length === 0 && <span className="teacher-choice-hint">{t(lang, "Choose at least one curriculum.", "اختر منهجًا واحدًا على الأقل.")}</span>}
          </fieldset>

          <div className="form-grid-two">
            <label className="field-label">{t(lang, "Grades / year groups", "الصفوف الدراسية")}<input required maxLength={300} placeholder={t(lang, "e.g. Primary 1–5", "مثال: الابتدائي من الأول إلى الخامس")} value={form.grades} onChange={event => setField("grades", event.target.value)} /></label>
            <label className="field-label">{t(lang, "Languages you teach in", "لغات التدريس")}<input required minLength={2} maxLength={120} placeholder="Arabic, English" value={form.languages} onChange={event => setField("languages", event.target.value)} /></label>
          </div>
          <label className="field-label">{t(lang, "Qualifications (optional, summary only)", "المؤهل العلمي (اختياري، وصف مختصر فقط)")}<input maxLength={255} value={form.qualificationSummary} onChange={event => setField("qualificationSummary", event.target.value)} /></label>
          <label className="field-label">{t(lang, "Short professional introduction (optional)", "نبذة مهنية قصيرة (اختيارية)")}<textarea maxLength={1500} rows={4} value={form.professionalSummary} onChange={event => setField("professionalSummary", event.target.value)} /></label>

          <section className="teacher-upload-fields">
            <h3>{t(lang, "Your Google Drive links", "روابط ملفاتك على Google Drive")}</h3>
            <p>{t(lang, "Upload your files to Google Drive, set link access to Anyone with the link – Viewer, then paste each sharing link below. Anyone who gets that link may be able to view the file, so share only the specific file or folder intended for Mihwar. Do not share a folder containing unrelated personal files.", "ارفع ملفاتك على Google Drive، واضبط صلاحية المشاركة على أي شخص لديه الرابط – مشاهد، ثم الصق روابط المشاركة هنا. أي شخص يحصل على الرابط قد يتمكن من مشاهدة الملف؛ لذلك شارك الملف أو المجلد المطلوب فقط، ولا تشارك مجلدًا يحتوي على ملفات شخصية أخرى.")}</p>
            <p className="teacher-choice-hint">{t(lang, "At least one of the CV or teaching video links is required. Certificates are optional.", "يجب إضافة رابط السيرة الذاتية أو الفيديو التعليمي على الأقل. رابط الشهادات اختياري.")}</p>
            <label className="field-label">{t(lang, "CV / Resume link", "رابط السيرة الذاتية")}<input type="url" maxLength={1024} placeholder="https://drive.google.com/file/d/…" value={form.cvDriveUrl} onChange={event => setField("cvDriveUrl", event.target.value)} /></label>
            <label className="field-label">{t(lang, "Certificates and experience link (optional)", "رابط الشهادات والخبرات (اختياري)")}<input type="url" maxLength={1024} placeholder="https://drive.google.com/drive/folders/…" value={form.certificatesDriveUrl} onChange={event => setField("certificatesDriveUrl", event.target.value)} /></label>
            <label className="field-label">{t(lang, "Introduction / sample teaching video link", "رابط الفيديو التعريفي أو عينة الشرح")}<input type="url" maxLength={1024} placeholder="https://drive.google.com/file/d/…" value={form.introVideoDriveUrl} onChange={event => setField("introVideoDriveUrl", event.target.value)} /></label>
          </section>
          <label className="checkbox-line teacher-consent-line"><input required type="checkbox" checked={form.contactConsent} onChange={event => setField("contactConsent", event.target.checked)} />{t(lang, "I agree that Mihwar may use my details to review my application and contact me about joining.", "أوافق على استخدام بياناتي لمراجعة الطلب والتواصل معي بشأن الانضمام.")}</label>

          <div className="teacher-honeypot" aria-hidden="true"><label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={form.website} onChange={event => setField("website", event.target.value)} /></label></div>
          <button type="submit" className="button button-primary" disabled={application.isPending || form.subjects.length === 0 || form.curricula.length === 0 || !form.contactConsent || (!form.cvDriveUrl.trim() && !form.introVideoDriveUrl.trim())}>
            {application.isPending ? t(lang, "Sending application…", "جارٍ إرسال الطلب…") : t(lang, "Send application", "إرسال طلب الانضمام")}<Arrow size={16} />
          </button>
          {application.error && <p className="form-feedback form-error" role="alert">{t(lang, "The application could not be sent. Please check the form and try again.", "تعذر إرسال الطلب. راجع البيانات وحاول مرة أخرى.")}</p>}
        </form>
        <p className="teacher-existing-account">{t(lang, "Already have a Mihwar teacher account?", "عندك حساب مدرس على محور بالفعل?")} <a href="/teacher">{t(lang, "Sign in to your portal", "سجّل الدخول لبوابتك")}</a></p>
      </section>}
    </main>
  </SiteShell>;
}
