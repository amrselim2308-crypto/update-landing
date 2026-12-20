/**
 * One uniform subject list for every primary grade, so each grade page and the
 * school hub read the same way. `href` is set only where Mihwar content exists.
 */
export interface GradeSubjectEntry { id: string; nameAr: string; href?: string; note?: string }

export const PRIMARY_SUBJECTS = [
  { id: "arabic", nameAr: "اللغة العربية" },
  { id: "math", nameAr: "الرياضيات" },
  { id: "english", nameAr: "اللغة الإنجليزية" },
  { id: "science", nameAr: "العلوم" },
  { id: "social", nameAr: "الدراسات الاجتماعية" },
  { id: "ict", nameAr: "تكنولوجيا المعلومات (ICT)" },
  { id: "religion", nameAr: "التربية الدينية" },
  { id: "pe", nameAr: "التربية البدنية" },
  { id: "art", nameAr: "التربية الفنية والموسيقى" },
] as const;

type SubjectId = (typeof PRIMARY_SUBJECTS)[number]["id"];

/** Where content exists. Anything not listed here is shown as "coming soon". */
const AVAILABLE: Record<number, Partial<Record<SubjectId, string>>> = {
  3: { arabic: "/curricula/grade-3", math: "/curricula/grade-3", english: "/curricula/grade-3", religion: "/curricula/grade-3", pe: "/curricula/grade-3" },
  4: { arabic: "/curricula/grade-4", math: "/curricula/grade-4", english: "/curricula/grade-4", science: "/curricula/grade-4", social: "/curricula/grade-4", ict: "/curricula/grade-4", religion: "/curricula/grade-4" },
  5: { arabic: "/curricula/grade-5/arabic", math: "/curricula/grade-5/math", english: "/curricula/grade-5/english", science: "/curricula/grade-5/science", social: "/curricula/grade-5/social-studies", ict: "/curricula/grade-5/ict" },
};

export function subjectsForGrade(grade: number): GradeSubjectEntry[] {
  return PRIMARY_SUBJECTS.map(s => ({ id: s.id, nameAr: s.nameAr, href: AVAILABLE[grade]?.[s.id] }));
}

/** Subjects each pack code covers (Discover covers science, social studies and ICT for early grades). */
const PACK_COVERS: Record<string, SubjectId[]> = {
  ARB: ["arabic"], MTH: ["math"], ENG: ["english"], SCI: ["science"], SOC: ["social"], ICT: ["ict"],
  REL: ["religion"], PE: ["pe"], ART: ["art"], APE: ["pe", "art"], DSC: ["science", "social", "ict"],
};

/** Interactive Mihwar content for the grade, grouped by destination. */
export function interactiveForGrade(grade: number) {
  const out: { id: string; nameAr: string; href: string }[] = [];
  for (const s of PRIMARY_SUBJECTS) {
    const href = AVAILABLE[grade]?.[s.id];
    if (href) out.push({ id: s.id, nameAr: s.nameAr, href });
  }
  return out;
}

/** Subjects with neither interactive content nor a pack yet (shown as "coming soon"). */
export function comingSoonForGrade(grade: number, packCodes: string[]) {
  const covered = new Set<string>(Object.keys(AVAILABLE[grade] ?? {}));
  for (const code of packCodes) for (const id of PACK_COVERS[code.split("-")[1]] ?? []) covered.add(id);
  return PRIMARY_SUBJECTS.filter(s => !covered.has(s.id));
}
