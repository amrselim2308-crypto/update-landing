import type { CourseLevel, CourseSpec } from "../data/academy/types";

export function filterAcademyCourses(
  courses: readonly CourseSpec[],
  selectedTrackId: number | "all",
  levelFilter: "all" | CourseLevel,
  searchQuery: string
): CourseSpec[] {
  const query = searchQuery.trim().toLowerCase();

  return courses.filter(course => {
    if (selectedTrackId !== "all" && course.trackId !== selectedTrackId) {
      return false;
    }
    if (levelFilter !== "all" && course.level !== levelFilter) {
      return false;
    }
    if (!query) return true;

    return (
      course.titleAr.toLowerCase().includes(query) ||
      course.titleEn.toLowerCase().includes(query) ||
      course.code.toLowerCase().includes(query) ||
      course.definition.toLowerCase().includes(query) ||
      course.problemAddressed.toLowerCase().includes(query) ||
      course.generalObjective.toLowerCase().includes(query) ||
      course.targetAudience.toLowerCase().includes(query) ||
      course.prerequisites.toLowerCase().includes(query) ||
      course.competencies.some(competency =>
        competency.toLowerCase().includes(query)
      ) ||
      course.modules.some(
        module =>
          module.title.toLowerCase().includes(query) ||
          module.summary.toLowerCase().includes(query) ||
          module.lessons.some(
            lesson =>
              lesson.title.toLowerCase().includes(query) ||
              lesson.keyTerms.some(
                term =>
                  term.term.toLowerCase().includes(query) ||
                  term.explanation.toLowerCase().includes(query)
              )
          )
      )
    );
  });
}
