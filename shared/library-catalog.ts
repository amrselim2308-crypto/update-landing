export type LibraryCountry = "EG" | "AE" | "SA";
export type LibrarySubject =
  | "arabic"
  | "english"
  | "mathematics"
  | "science"
  | "physics"
  | "chemistry"
  | "biology"
  | "social_studies"
  | "islamic_studies"
  | "ict"
  | "french"
  | "german";
export type LibraryTerm = "term_1" | "term_2" | "term_3" | "full_year";
export type LibraryCategory =
  | "official_textbook"
  | "authorized_reference"
  | "study_notes"
  | "past_exams"
  | "question_bank";
export type LibraryFormat = "pdf" | "external_link" | "video_summary" | "interactive_quiz";

export type LocalizedOption<T extends string = string> = {
  value: T;
  en: string;
  ar: string;
};

export type LibraryGrade = {
  gradeCode: string;
  stageLabelEn: string;
  stageLabelAr: string;
  gradeLabelEn: string;
  gradeLabelAr: string;
};

export const LIBRARY_COUNTRIES: readonly LibraryCountry[] = ["EG", "AE", "SA"] as const;

export const LIBRARY_COUNTRY_LABELS: Record<LibraryCountry, { en: string; ar: string }> = {
  EG: { en: "Egypt", ar: "مصر" },
  AE: { en: "UAE", ar: "الإمارات" },
  SA: { en: "Saudi Arabia", ar: "السعودية" },
};

export const LIBRARY_CURRICULUM_BY_COUNTRY: Record<LibraryCountry, string> = {
  EG: "eg_moe",
  AE: "ae_moe",
  SA: "sa_moe",
};

export const LIBRARY_SUBJECTS: readonly LocalizedOption<LibrarySubject>[] = [
  { value: "arabic", en: "Arabic", ar: "اللغة العربية" },
  { value: "english", en: "English", ar: "اللغة الإنجليزية" },
  { value: "mathematics", en: "Mathematics", ar: "الرياضيات" },
  { value: "science", en: "Science", ar: "العلوم" },
  { value: "physics", en: "Physics", ar: "الفيزياء" },
  { value: "chemistry", en: "Chemistry", ar: "الكيمياء" },
  { value: "biology", en: "Biology", ar: "الأحياء" },
  { value: "social_studies", en: "Social Studies", ar: "الدراسات الاجتماعية" },
  { value: "islamic_studies", en: "Islamic Studies", ar: "التربية الإسلامية" },
  { value: "ict", en: "ICT & Computing", ar: "تكنولوجيا المعلومات" },
  { value: "french", en: "French", ar: "اللغة الفرنسية" },
  { value: "german", en: "German", ar: "اللغة الألمانية" },
] as const;

export const LIBRARY_TERMS: readonly LocalizedOption<LibraryTerm>[] = [
  { value: "term_1", en: "Term 1", ar: "الفصل الأول" },
  { value: "term_2", en: "Term 2", ar: "الفصل الثاني" },
  { value: "term_3", en: "Term 3", ar: "الفصل الثالث" },
  { value: "full_year", en: "Full Year", ar: "العام كاملًا" },
] as const;

export const LIBRARY_CATEGORIES: readonly LocalizedOption<LibraryCategory>[] = [
  { value: "official_textbook", en: "Official Textbook", ar: "كتاب دراسي رسمي" },
  { value: "authorized_reference", en: "Authorized Reference", ar: "مرجع مرخّص" },
  { value: "study_notes", en: "Study Notes & Summaries", ar: "مذكرات وملخصات" },
  { value: "past_exams", en: "Past Exams", ar: "امتحانات سابقة" },
  { value: "question_bank", en: "Question Bank", ar: "بنك أسئلة" },
] as const;

export const TEACHER_LIBRARY_CATEGORIES = [
  "authorized_reference",
  "study_notes",
  "past_exams",
  "question_bank",
] as const;

export const LIBRARY_FORMATS: readonly LocalizedOption<LibraryFormat>[] = [
  { value: "pdf", en: "PDF", ar: "ملف PDF" },
  { value: "external_link", en: "External Link", ar: "رابط خارجي" },
  { value: "video_summary", en: "Video Summary", ar: "ملخص فيديو" },
  { value: "interactive_quiz", en: "Interactive Quiz", ar: "اختبار تفاعلي" },
] as const;

function makeGrades(country: LibraryCountry): LibraryGrade[] {
  const grades: LibraryGrade[] = [];
  for (let i = 1; i <= 12; i++) {
    let stageLabelEn = "Primary";
    let stageLabelAr = "ابتدائي";
    if (country === "EG") {
      if (i >= 7 && i <= 9) {
        stageLabelEn = "Preparatory";
        stageLabelAr = "إعدادي";
      } else if (i >= 10) {
        stageLabelEn = "Secondary";
        stageLabelAr = "ثانوي";
      }
    } else if (country === "AE") {
      if (i <= 4) {
        stageLabelEn = "Cycle 1";
        stageLabelAr = "الحلقة الأولى";
      } else if (i <= 8) {
        stageLabelEn = "Cycle 2";
        stageLabelAr = "الحلقة الثانية";
      } else {
        stageLabelEn = "Cycle 3";
        stageLabelAr = "الحلقة الثالثة";
      }
    } else {
      if (i >= 7 && i <= 9) {
        stageLabelEn = "Intermediate";
        stageLabelAr = "متوسط";
      } else if (i >= 10) {
        stageLabelEn = "Secondary";
        stageLabelAr = "ثانوي";
      }
    }
    grades.push({
      gradeCode: `${country}_G${i}`,
      stageLabelEn,
      stageLabelAr,
      gradeLabelEn: `Grade ${i}`,
      gradeLabelAr: `الصف ${i}`,
    });
  }
  return grades;
}

const GRADES_BY_COUNTRY: Record<LibraryCountry, LibraryGrade[]> = {
  EG: makeGrades("EG"),
  AE: makeGrades("AE"),
  SA: makeGrades("SA"),
};

export function gradesForCountry(country: LibraryCountry): LibraryGrade[] {
  return GRADES_BY_COUNTRY[country] ?? [];
}

export function gradeForCode(country: LibraryCountry, gradeCode: string): LibraryGrade | undefined {
  return gradesForCountry(country).find(g => g.gradeCode === gradeCode);
}

export function localizedOption(option: { en: string; ar: string }, lang: "ar" | "en"): string {
  return lang === "ar" ? option.ar : option.en;
}
