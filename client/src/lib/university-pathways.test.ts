import { describe, expect, it } from "vitest";
import universityLibrary from "@/features/mihwar-suite/data/universityLibrary.json";
import { UNIVERSITY_PATHWAYS } from "./university-pathways";

describe("university pathway directory", () => {
  it("exposes one direct, focused route for each available college", () => {
    const collegeIds = universityLibrary.colleges.map((college) => college.id);
    const pathwayIds = UNIVERSITY_PATHWAYS.map((pathway) => pathway.collegeId);

    expect(pathwayIds).toEqual(collegeIds);
    expect(new Set(pathwayIds).size).toBe(collegeIds.length);
    expect(UNIVERSITY_PATHWAYS).toHaveLength(8);
    UNIVERSITY_PATHWAYS.forEach((pathway) => {
      expect(pathway.href).toBe(`/curricula/university-library?college=${pathway.collegeId}`);
      expect(pathway.titleAr.trim()).not.toBe("");
      expect(pathway.titleEn.trim()).not.toBe("");
      expect(pathway.courseCount).toBeGreaterThan(0);
    });
  });
});
