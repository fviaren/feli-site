import { describe, expect, it } from "vitest";
import { getLife } from "@/content/life";
import { LOCALES } from "@/content/locale";
import { getProfile } from "@/content/profile";
import { getProjects, PROJECT_SLUGS } from "@/content/projects";

// Types can't say "unique", so these catch duplicate URLs, heading ids and
// React keys. Returning the duplicates makes a failure name the culprit.
const findDuplicates = <T>(values: readonly T[]): T[] =>
  values.filter((value, index) => values.indexOf(value) !== index);

describe("projects", () => {
  it("have unique slugs, since each one is a URL", () => {
    expect(findDuplicates(PROJECT_SLUGS)).toEqual([]);
  });
});

describe.each(LOCALES)("projects in %s", (lang) => {
  const { projects } = getProjects(lang);

  it.each(projects)("$slug has unique case study section ids", (project) => {
    // "tech" is the page's own Tech stack section
    const ids = ["tech", ...project.caseStudy.map(({ id }) => id)];

    expect(findDuplicates(ids)).toEqual([]);
  });
});

describe.each(LOCALES)("resume in %s", (lang) => {
  const { experience, earlierExperience, education } = getProfile(lang);

  it.each([
    ["experience", experience],
    ["earlier experience", earlierExperience],
    ["education", education],
  ] as const)("%s entries are unique", (_, items) => {
    // The id is ResumeList's key
    expect(findDuplicates(items.map(({ id }) => id))).toEqual([]);
  });
});

describe.each(LOCALES)("life beyond code in %s", (lang) => {
  const { places, interests, art, cat } = getLife(lang);

  // The ids are PlaceTimeline's and InterestList's keys
  it("places are unique, even when one appears twice", () => {
    expect(findDuplicates(places.map(({ id }) => id))).toEqual([]);
  });

  it("interests are unique", () => {
    expect(findDuplicates(interests.map(({ id }) => id))).toEqual([]);
  });

  it.each([
    ["art", art],
    ["cat", cat],
  ] as const)("%s carousel has no repeated image", (_, images) => {
    // The imports themselves: the same file always imports as the same value
    expect(findDuplicates(images.map(({ image }) => image))).toEqual([]);
  });
});
