export type CurriculumCountry = "uae" | "saudi";

export type CurriculumAsset = {
  labelAr: string;
  labelEn: string;
  href: string;
};

export type CurriculumStage = {
  id: string;
  labelAr: string;
  labelEn: string;
  rangeAr: string;
  rangeEn: string;
  pdf: CurriculumAsset;
  video: CurriculumAsset;
};

export type CurriculumResourceSet = {
  countryAr: string;
  countryEn: string;
  flag: string;
  productSlug: string;
  previewStageId: string;
  masterbook: CurriculumAsset;
  stages: CurriculumStage[];
  examGuide: CurriculumAsset;
  examVideo: CurriculumAsset;
  supportingFiles: CurriculumAsset[];
};

const asset = (labelAr: string, labelEn: string, href: string): CurriculumAsset => ({ labelAr, labelEn, href });

export const curriculumResourceCatalog: Record<CurriculumCountry, CurriculumResourceSet> = {
  uae: {
    countryAr: "الإمارات العربية المتحدة",
    countryEn: "United Arab Emirates",
    flag: "🇦🇪",
    productSlug: "uae-curriculum-resources",
    previewStageId: "cycle-1",
    masterbook: asset("الكتاب المعرفي الشامل — الإمارات", "UAE cognitive masterbook", "/mihwar-content/curricula/uae/00_MIHWAR_UAE_Cognitive_Masterbook.pdf"),
    stages: [
      {
        id: "cycle-1",
        labelAr: "الحلقة الأولى",
        labelEn: "Cycle 1",
        rangeAr: "الصفوف 1–4 · الهوية والعلوم والتقنية",
        rangeEn: "Grades 1–4 · identity, science, and technology",
        pdf: asset("ملف الحلقة الأولى", "Cycle 1 guide", "/mihwar-content/curricula/uae/01_Stage_Cognitive_PDFs/01_UAE_Cycle1_G1_G4_Identity_STEM.pdf"),
        video: asset("مسرح الفهم — الحلقة الأولى", "Cognitive theatre — Cycle 1", "/mihwar-content/curricula/uae/03_Cognitive_Theatre_Videos_MP4/01_UAE_Cycle1_G1_G4_Cognitive_Theatre.mp4"),
      },
      {
        id: "cycle-2",
        labelAr: "الحلقة الثانية",
        labelEn: "Cycle 2",
        rangeAr: "الصفوف 5–8 · جسر نحو الذكاء الاصطناعي",
        rangeEn: "Grades 5–8 · bridge to AI",
        pdf: asset("ملف الحلقة الثانية", "Cycle 2 guide", "/mihwar-content/curricula/uae/01_Stage_Cognitive_PDFs/02_UAE_Cycle2_G5_G8_Bridge_AI.pdf"),
        video: asset("مسرح الفهم — الحلقة الثانية", "Cognitive theatre — Cycle 2", "/mihwar-content/curricula/uae/03_Cognitive_Theatre_Videos_MP4/02_UAE_Cycle2_G5_G8_Cognitive_Theatre.mp4"),
      },
      {
        id: "cycle-3",
        labelAr: "الحلقة الثالثة",
        labelEn: "Cycle 3",
        rangeAr: "الصفوف 9–12 · مسار متقدم وفق منهج وزارة التربية (أُلغي EmSAT للصف 12)",
        rangeEn: "Grades 9–12 · advanced MOE track (EmSAT cancelled for Grade 12)",
        pdf: asset("ملف الحلقة الثالثة المتقدم", "Cycle 3 advanced guide", "/mihwar-content/curricula/uae/01_Stage_Cognitive_PDFs/03_UAE_Cycle3_G9_G12_Advanced_EmSAT.pdf"),
        video: asset("مسرح الفهم — الحلقة الثالثة", "Cognitive theatre — Cycle 3", "/mihwar-content/curricula/uae/03_Cognitive_Theatre_Videos_MP4/03_UAE_Cycle3_G9_G12_Advanced_Theatre.mp4"),
      },
    ],
    examGuide: asset("دليل الاستدلال والتدريبات الاسترشادية (منهج وزارة التربية)", "MOE reasoning and practice guide (archived exam skills)", "/mihwar-content/curricula/uae/02_National_Exams_Solved/01_UAE_MOE_And_EmSAT_Solved_Radar.pdf"),
    examVideo: asset("مقطع مهارات الاستدلال العليا (تدريب أرشيفي)", "Higher-order reasoning skills video (archived practice)", "/mihwar-content/curricula/uae/03_Cognitive_Theatre_Videos_MP4/04_UAE_EmSAT_Achieve_Mastery_Radar.mp4"),
    supportingFiles: [
      asset("بنك الأسئلة والامتحانات بصيغة JSON", "Cognitive and exam bank (JSON)", "/mihwar-content/curricula/uae/04_Socratic_Scripts_And_Bank/UAE_Cognitive_And_Exam_Bank.json"),
      asset("نصوص سقراطية بصوتين", "Dual-voice Socratic scripts", "/mihwar-content/curricula/uae/04_Socratic_Scripts_And_Bank/UAE_Dual_Voice_Socratic_Scripts.txt"),
      asset("اللوحات القصصية للفيديوهات", "Video storyboards", "/mihwar-content/curricula/uae/04_Socratic_Scripts_And_Bank/UAE_Video_Storyboards.txt"),
    ],
  },
  saudi: {
    countryAr: "المملكة العربية السعودية",
    countryEn: "Kingdom of Saudi Arabia",
    flag: "🇸🇦",
    productSlug: "saudi-curriculum-resources",
    previewStageId: "stage-primary",
    masterbook: asset("الكتاب المعرفي الشامل — السعودية", "Saudi cognitive masterbook", "/mihwar-content/curricula/saudi/00_MIHWAR_KSA_Cognitive_Masterbook.pdf"),
    stages: [
      {
        id: "stage-primary",
        labelAr: "المرحلة الابتدائية",
        labelEn: "Primary",
        rangeAr: "الصفوف 1–6",
        rangeEn: "Grades 1–6",
        pdf: asset("ملف المرحلة الابتدائية", "Primary-stage guide", "/mihwar-content/curricula/saudi/01_Stage_Cognitive_PDFs/01_KSA_Primary_G1_G6_Cognitive.pdf"),
        video: asset("مسرح الفهم — المرحلة الابتدائية", "Cognitive theatre — Primary", "/mihwar-content/curricula/saudi/03_Cognitive_Theatre_Videos_MP4/01_KSA_Primary_G1_G6_Cognitive_Theatre.mp4"),
      },
      {
        id: "stage-middle",
        labelAr: "المرحلة المتوسطة",
        labelEn: "Intermediate",
        rangeAr: "الصفوف 7–9",
        rangeEn: "Grades 7–9",
        pdf: asset("ملف المرحلة المتوسطة", "Intermediate-stage guide", "/mihwar-content/curricula/saudi/01_Stage_Cognitive_PDFs/02_KSA_Intermediate_G7_G9_Cognitive.pdf"),
        video: asset("مسرح الفهم — المرحلة المتوسطة", "Cognitive theatre — Intermediate", "/mihwar-content/curricula/saudi/03_Cognitive_Theatre_Videos_MP4/02_KSA_Intermediate_G7_G9_Cognitive_Theatre.mp4"),
      },
      {
        id: "stage-secondary",
        labelAr: "المرحلة الثانوية",
        labelEn: "Secondary",
        rangeAr: "الصفوف 10–12 · مسارات وتحصيلي",
        rangeEn: "Grades 10–12 · pathways and Tahsili preparation",
        pdf: asset("ملف المرحلة الثانوية والمسارات", "Secondary-stage and pathways guide", "/mihwar-content/curricula/saudi/01_Stage_Cognitive_PDFs/03_KSA_Secondary_Masarat_Tahseeli_Cognitive.pdf"),
        video: asset("مسرح الفهم — المرحلة الثانوية", "Cognitive theatre — Secondary", "/mihwar-content/curricula/saudi/03_Cognitive_Theatre_Videos_MP4/03_KSA_Secondary_Masarat_Cognitive_Theatre.mp4"),
      },
    ],
    examGuide: asset("دليل NAFS والقدرات والتحصيلي", "NAFS, Qudurat, and Tahsili solved-exam radar", "/mihwar-content/curricula/saudi/02_National_Exams_Solved/01_KSA_NAFS_Qudurat_Tahseeli_Solved_Radar.pdf"),
    examVideo: asset("رادار فخاخ القدرات والتحصيلي", "Qudurat and Tahsili trap radar", "/mihwar-content/curricula/saudi/03_Cognitive_Theatre_Videos_MP4/04_KSA_Qudurat_Tahseeli_Trap_Radar.mp4"),
    supportingFiles: [
      asset("بنك الأسئلة والامتحانات بصيغة JSON", "Cognitive and exam bank (JSON)", "/mihwar-content/curricula/saudi/04_Socratic_Scripts_And_Bank/KSA_Cognitive_And_Exam_Bank.json"),
      asset("نصوص سقراطية بصوتين", "Dual-voice Socratic scripts", "/mihwar-content/curricula/saudi/04_Socratic_Scripts_And_Bank/KSA_Dual_Voice_Socratic_Scripts.txt"),
      asset("اللوحات القصصية للفيديوهات", "Video storyboards", "/mihwar-content/curricula/saudi/04_Socratic_Scripts_And_Bank/KSA_Video_Storyboards.txt"),
    ],
  },
};
