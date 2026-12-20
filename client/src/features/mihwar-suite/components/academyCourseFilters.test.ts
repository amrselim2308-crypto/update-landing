import { describe, expect, it } from "vitest";
import type { CourseSpec } from "../data/academy/types";
import { filterAcademyCourses } from "./academyCourseFilters";

function makeCourse(overrides: Partial<CourseSpec> = {}): CourseSpec {
  return {
    id: 1,
    code: "MIH-01",
    trackId: 1,
    titleAr: "مدخل إلى الجاهزية المهنية",
    titleEn: "Professional Readiness",
    level: "تأسيسي",
    hours: 12,
    definition: "مدخل إلى بناء المهارات المهنية.",
    problemAddressed: "صعوبة الانتقال من الدراسة إلى سوق العمل.",
    generalObjective: "تحديد المهارات والخطوات التالية.",
    targetAudience: "الخريجون والمهندسون الجدد.",
    prerequisites: "لا يوجد.",
    competencies: ["تحليل المهارات المهنية"],
    modules: [
      {
        moduleNumber: 1,
        title: "التخطيط المهني",
        summary: "تحديد الهدف والخطوة التالية.",
        lessons: [
          {
            id: "mih-01-l1",
            title: "بناء خارطة مهنية",
            durationMinutes: 15,
            keyTerms: [
              { term: "تحليل SWOT", explanation: "تحليل نقاط القوة والفرص." },
            ],
            explanation: "شرح تطبيقي.",
            practicalExample: "مثال عملي.",
            commonPitfall: "خطأ شائع.",
          },
        ],
      },
    ],
    exercises: [],
    finalProject: {
      title: "خطة مهنية",
      scope: "نطاق المشروع.",
      deliverables: [],
    },
    assessment: { methods: ["تقييم عملي"], passingCriteria: "معيار الاجتياز." },
    measurableOutcomes: ["إنتاج خطة واضحة."],
    ...overrides,
  };
}

const courses = [
  makeCourse(),
  makeCourse({
    id: 2,
    code: "MIH-14",
    trackId: 3,
    titleAr: "تصميم شبكات المياه",
    titleEn: "Water Network Design",
    level: "متوسط",
    definition: "تصميم وتحليل شبكات المرافق.",
    generalObjective: "تحديد ضغوط المياه المناسبة للشبكة.",
    competencies: ["تحليل الشبكة"],
    modules: [
      {
        moduleNumber: 1,
        title: "التحليل الهيدروليكي",
        summary: "أساسيات التحليل.",
        lessons: [
          {
            id: "mih-14-l1",
            title: "نمذجة الشبكات",
            durationMinutes: 20,
            keyTerms: [{ term: "EPANET", explanation: "أداة لنمذجة الشبكات." }],
            explanation: "شرح تطبيقي.",
            practicalExample: "مثال عملي.",
            commonPitfall: "خطأ شائع.",
          },
        ],
      },
    ],
  }),
];

describe("academy course filters", () => {
  it("combines specialty and level filters", () => {
    expect(filterAcademyCourses(courses, 3, "متوسط", "")).toEqual([courses[1]]);
    expect(filterAcademyCourses(courses, 1, "متوسط", "")).toEqual([]);
  });

  it("searches course codes, module summaries, lesson titles, and technical terms", () => {
    expect(filterAcademyCourses(courses, "all", "all", "mih-14")).toEqual([
      courses[1],
    ]);
    expect(
      filterAcademyCourses(courses, "all", "all", "أساسيات التحليل")
    ).toEqual([courses[1]]);
    expect(
      filterAcademyCourses(courses, "all", "all", "نمذجة الشبكات")
    ).toEqual([courses[1]]);
    expect(filterAcademyCourses(courses, "all", "all", "epanet")).toEqual([
      courses[1],
    ]);
    expect(
      filterAcademyCourses(courses, "all", "all", "ضغوط المياه المناسبة")
    ).toEqual([courses[1]]);
  });

  it("trims case-insensitive search text and returns an empty result for no match", () => {
    expect(
      filterAcademyCourses(courses, "all", "all", "  PROFESSIONAL  ")
    ).toEqual([courses[0]]);
    expect(filterAcademyCourses(courses, "all", "all", "no-match")).toEqual([]);
  });
});
