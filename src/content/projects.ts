export type CaseStudySection = {
  /** Unique within the case study; used for the section's heading id */
  id: string;
  title: string;
  // Non-empty, so a section can't render as a heading with nothing under it
  paragraphs: readonly [string, ...string[]];
};

export type Project = {
  /** URL-safe id, used in /projects/[slug] */
  slug: string;
  title: string;
  summary: string;
  tech: readonly string[];
  links: {
    live?: string;
    repo?: string;
  };
  caseStudy: readonly CaseStudySection[];
};

export const PROJECTS_INTRO =
  "Ahoy, a chest of treasures hauled up from the deep, each one polished till it shines.";

export const PROJECTS: readonly Project[] = [
  {
    slug: "this-website",
    title: "This website",
    summary:
      "Arr, a fine vessel built plank by plank, with charts drawn true and every cannon tested before she sets sail.",
    tech: ["Next.js", "React", "TypeScript", "CSS Modules"],
    links: {},
    caseStudy: [
      {
        id: "context",
        title: "Context",
        paragraphs: [
          "Ahoy! Every captain needs a ship, and this one was drawn up on a napkin in the galley, between the hardtack and the grog.",
        ],
      },
      {
        id: "decisions",
        title: "Decisions",
        paragraphs: [
          "The crew chose sturdy oak for the hull and stitched every sail by hand, so no storm could tear her apart.",
          "Each cannon was named, numbered, and tested twice, for a pirate who trusts an untested cannon soon trusts nothing at all.",
        ],
      },
      {
        id: "trade-offs",
        title: "Trade-offs",
        paragraphs: [
          "A faster ship would carry less treasure, and a bigger ship would never slip past the harbour guards. The captain chose the middle course.",
        ],
      },
      {
        id: "whats-next",
        title: "What's next",
        paragraphs: [
          "Charts point to an island beyond the fog. The anchor is up, the parrot is restless, and the horizon is wide.",
        ],
      },
    ],
  },
];

export const findProject = (slug: string): Project | undefined =>
  PROJECTS.find((project) => project.slug === slug);
