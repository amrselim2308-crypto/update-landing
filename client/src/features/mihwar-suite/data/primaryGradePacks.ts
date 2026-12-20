export type PrimaryPackSubject = {
  code: string;
  titleAr: string;
  titleEn: string;
  freePreviewPath: string;
  termPrice: number;
  yearPrice: number;
};

export type PrimaryGradePack = {
  grade: 1 | 2 | 3 | 4 | 5 | 6;
  titleAr: string;
  titleEn: string;
  bundleProductId: string;
  termBundlePrice: number;
  yearBundlePrice: number;
  subjects: PrimaryPackSubject[];
};

const subject = (grade: number, code: string, titleAr: string, titleEn: string, termPrice: number, yearPrice: number): PrimaryPackSubject => ({
  code,
  titleAr,
  titleEn,
  freePreviewPath: `/downloads/primary-g1-g6/${code}/FREE_Lesson1_And_MockExam.pdf`,
  termPrice,
  yearPrice,
});

export const PRIMARY_GRADE_PACKS: Record<1 | 2 | 3 | 4 | 5 | 6, PrimaryGradePack> = {
  1: {
    grade: 1,
    titleAr: 'الصف الأول الابتدائي',
    titleEn: 'Primary Grade 1',
    bundleProductId: 'prod-g1-full-bundle',
    termBundlePrice: 449,
    yearBundlePrice: 799,
    subjects: [
      subject(1, 'G1-ARB', 'اللغة العربية', 'Arabic', 129, 219),
      subject(1, 'G1-MTH', 'الرياضيات', 'Mathematics', 129, 219),
      subject(1, 'G1-ENG', 'اللغة الإنجليزية Connect 1', 'English Connect 1', 129, 219),
      subject(1, 'G1-DSC', 'متعدد التخصصات «اكتشف»', 'Discover', 109, 189),
      subject(1, 'G1-REL', 'التربية الدينية الإسلامية', 'Islamic Religious Education', 99, 169),
      subject(1, 'G1-APE', 'التربية البدنية والفنية والتوكاتسو', 'Arts, PE & Tokatsu', 99, 169),
    ],
  },
  2: {
    grade: 2,
    titleAr: 'الصف الثاني الابتدائي',
    titleEn: 'Primary Grade 2',
    bundleProductId: 'prod-g2-full-bundle',
    termBundlePrice: 449,
    yearBundlePrice: 799,
    subjects: [
      subject(2, 'G2-ARB', 'اللغة العربية', 'Arabic', 129, 219),
      subject(2, 'G2-MTH', 'الرياضيات', 'Mathematics', 129, 219),
      subject(2, 'G2-ENG', 'اللغة الإنجليزية Connect 2', 'English Connect 2', 129, 219),
      subject(2, 'G2-DSC', 'متعدد التخصصات «اكتشف»', 'Discover', 109, 189),
      subject(2, 'G2-REL', 'التربية الدينية الإسلامية', 'Islamic Religious Education', 99, 169),
      subject(2, 'G2-APE', 'التربية البدنية والفنية', 'Arts & PE', 99, 169),
    ],
  },
  3: {
    grade: 3,
    titleAr: 'الصف الثالث الابتدائي',
    titleEn: 'Primary Grade 3',
    bundleProductId: 'prod-g3-full-bundle',
    termBundlePrice: 379,
    yearBundlePrice: 679,
    subjects: [
      subject(3, 'G3-SCI', 'العلوم (ضمن «اكتشف»)', 'Science (Discover)', 129, 219),
      subject(3, 'G3-SOC', 'الدراسات الاجتماعية (ضمن «اكتشف»)', 'Social Studies (Discover)', 129, 219),
      subject(3, 'G3-ICT', 'تكنولوجيا المعلومات والاتصالات', 'ICT', 129, 219),
      subject(3, 'G3-REL', 'التربية الدينية الإسلامية', 'Islamic Religious Education', 99, 169),
      subject(3, 'G3-APE', 'التربية الفنية والبدنية والصحية', 'Arts, PE & Health', 99, 169),
    ],
  },
  4: {
    grade: 4,
    titleAr: 'الصف الرابع الابتدائي',
    titleEn: 'Primary Grade 4',
    bundleProductId: 'prod-g4-full-bundle',
    termBundlePrice: 139,
    yearBundlePrice: 249,
    subjects: [
      subject(4, 'G4-PE', 'التربية البدنية والصحية', 'PE & Health', 79, 139),
      subject(4, 'G4-ART', 'التربية الفنية', 'Art', 79, 139),
    ],
  },
  5: {
    grade: 5,
    titleAr: 'الصف الخامس الابتدائي',
    titleEn: 'Primary Grade 5',
    bundleProductId: 'prod-g5-printed-bundle',
    termBundlePrice: 219,
    yearBundlePrice: 389,
    subjects: [
      subject(5, 'G5-REL', 'التربية الدينية الإسلامية', 'Islamic Religious Education', 99, 169),
      subject(5, 'G5-PE', 'التربية البدنية والصحية', 'PE & Health', 79, 139),
      subject(5, 'G5-ART', 'التربية الفنية', 'Art', 79, 139),
    ],
  },
  6: {
    grade: 6,
    titleAr: 'الصف السادس الابتدائي',
    titleEn: 'Primary Grade 6',
    bundleProductId: 'prod-g6-full-bundle',
    termBundlePrice: 549,
    yearBundlePrice: 949,
    subjects: [
      subject(6, 'G6-ARB', 'اللغة العربية', 'Arabic', 149, 259),
      subject(6, 'G6-MTH', 'الرياضيات', 'Mathematics', 149, 259),
      subject(6, 'G6-ENG', 'اللغة الإنجليزية Connect 6', 'English Connect 6', 149, 259),
      subject(6, 'G6-SCI', 'العلوم', 'Science', 149, 259),
      subject(6, 'G6-SOC', 'الدراسات الاجتماعية', 'Social Studies', 149, 259),
      subject(6, 'G6-ICT', 'تكنولوجيا المعلومات والاتصالات ICT', 'ICT', 149, 259),
      subject(6, 'G6-REL', 'التربية الدينية الإسلامية', 'Islamic Religious Education', 149, 259),
      subject(6, 'G6-APE', 'التربية الفنية والبدنية والصحية', 'Arts, PE & Health', 149, 259),
    ],
  },
};
