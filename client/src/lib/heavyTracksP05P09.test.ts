import { describe, expect, it } from "vitest";
import { heavyTracksP05P09 } from "../data/heavyTracksP05P09";

describe("P05–P09 applied-track catalogue", () => {
  it("contains five tracks with four complete course outlines each", () => {
    expect(heavyTracksP05P09).toHaveLength(5);
    expect(heavyTracksP05P09.reduce((total, track) => total + track.courses.length, 0)).toBe(20);
    for (const track of heavyTracksP05P09) {
      expect(track.trackCode).toMatch(/P0[5-9]$/);
      expect(track.title.length).toBeGreaterThan(10);
      expect(track.careerOrBusinessOutcome.length).toBeGreaterThan(10);
      expect(track.courses).toHaveLength(4);
      for (const course of track.courses) {
        expect(course.courseCode).toMatch(/^P0[5-9]-0[1-4]$/);
        expect(course.keyTopics.length).toBeGreaterThan(0);
        expect(course.coreEngineeringStandard).toBeTruthy();
        expect(course.criticalFieldTrap).toBeTruthy();
        expect(course.capstoneDeliverable).toBeTruthy();
      }
    }
  });
});
