import { describe, expect, it } from "vitest";
import { FOUNDER_PERSON_JSON_LD, getPageSeo, isKnownAppRoute, SITE_IDENTITY_JSON_LD, SITE_NAME, VERIFIED_PERSONAL_LINKEDIN, VERIFIED_SOCIAL_LINKS } from "@shared/siteSeo";

describe("Mihwar site SEO metadata", () => {
  it("defines the bilingual site name and homepage identity", () => {
    const home = getPageSeo("/");
    const schema = JSON.parse(SITE_IDENTITY_JSON_LD) as { "@graph": Array<Record<string, unknown>> };

    expect(SITE_NAME).toBe("مِحور | Mihwar");
    expect(home.title).toContain("مِحور");
    expect(home.title).toContain("Mihwar");
    expect(home.canonical).toBe("https://mihwar-edu.com/");
    expect(home.noindex).toBe(false);
    expect(schema["@graph"][0]?.name).toBe(SITE_NAME);
    expect(schema["@graph"][1]?.name).toBe(SITE_NAME);
    expect(schema["@graph"][1]?.founder).toEqual({ "@id": "https://mihwar-edu.com/founder-vision#person" });
  });

  it("defines executive founder SEO, portrait metadata, and Person/ProfilePage JSON-LD", () => {
    const ar = getPageSeo("/founder-vision", "", "ar");
    const en = getPageSeo("/founder-vision", "", "en");
    const schema = JSON.parse(FOUNDER_PERSON_JSON_LD) as { "@graph": Array<Record<string, unknown>> };
    const person = schema["@graph"].find(node => node["@type"] === "Person");
    const profilePage = schema["@graph"].find(node => node["@type"] === "ProfilePage");

    expect(ar.canonical).toBe("https://mihwar-edu.com/founder-vision");
    expect(ar.ogType).toBe("profile");
    expect(ar.image).toBe("https://mihwar-edu.com/images/eng_amr_selim.jpg");
    expect(ar.title).toContain("عمرو عبدالشافي سليم");
    expect(en.title).toContain("Amr Abdelshafy Selim");
    expect(ar.noindex).toBe(false);
    expect(person?.name).toBe("Amr Abdelshafy Selim");
    expect(person?.alternateName).toContain("عمرو عبدالشافي سليم");
    expect(person?.sameAs).toEqual([VERIFIED_PERSONAL_LINKEDIN, ...VERIFIED_SOCIAL_LINKS]);
    expect(Array.isArray(person?.hasCredential)).toBe(true);
    expect(profilePage?.mainEntity).toEqual({ "@id": "https://mihwar-edu.com/founder-vision#person" });
  });

  it("uses self-canonical URLs and page-specific copy for public routes", () => {
    const curricula = getPageSeo("/curricula");
    const university = getPageSeo("/university");

    expect(curricula.canonical).toBe("https://mihwar-edu.com/curricula");
    expect(university.canonical).toBe("https://mihwar-edu.com/university");
    expect(curricula.title).not.toBe(university.title);
    expect(curricula.noindex).toBe(false);
    expect(university.noindex).toBe(false);
  });

  it("preserves only valid university-college variants in canonical URLs", () => {
    const engineering = getPageSeo("/curricula/university-library", "?college=engineering");
    const invalid = getPageSeo("/curricula/university-library", "?college=not-a-college");

    expect(engineering.title).toContain("الهندسة");
    expect(engineering.canonical).toBe("https://mihwar-edu.com/curricula/university-library?college=engineering");
    expect(engineering.noindex).toBe(false);
    expect(invalid.canonical).toBeNull();
    expect(invalid.noindex).toBe(true);
  });

  it("indexes the new curriculum resources and informational academy catalogue", () => {
    const routes = ["/curricula/uae/resources", "/curricula/saudi/resources", "/academy/heavy-tracks"];
    for (const route of routes) {
      expect(isKnownAppRoute(route)).toBe(true);
      expect(getPageSeo(route).noindex).toBe(false);
      expect(getPageSeo(route).canonical).toBe(`https://mihwar-edu.com${route}`);
    }
    expect(getPageSeo("/academy/heavy-tracks").title).toContain("P05–P09");
  });

  it("keeps private, search-result, and unknown URLs out of the index", () => {
    expect(getPageSeo("/admin").noindex).toBe(true);
    expect(getPageSeo("/teachers", "?query=math").noindex).toBe(true);
    expect(getPageSeo("/not-a-route").noindex).toBe(true);
    expect(getPageSeo("/not-a-route").canonical).toBeNull();
    expect(isKnownAppRoute("/teachers/42")).toBe(true);
    for (const slug of ["com-01", "com-02", "com-03", "com-04", "com-05", "com-06", "com-07", "com-08"]) {
      expect(isKnownAppRoute(`/offers/${slug}`)).toBe(true);
      expect(getPageSeo(`/offers/${slug}`).noindex).toBe(false);
    }
    expect(isKnownAppRoute("/not-a-route")).toBe(false);
    expect(isKnownAppRoute("/offers/not-a-real-offer")).toBe(false);
  });
});
