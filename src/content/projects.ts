import type { Point } from "@/content/point";

/** Either paragraphs or points, never both or neither. Both are non-empty,
 * so a section can't render as a heading with nothing under it */
type CaseStudyContent =
  | { kind: "paragraphs"; paragraphs: readonly [string, ...string[]] }
  | { kind: "points"; points: readonly [Point, ...Point[]] };

export type CaseStudySection = CaseStudyContent & {
  /** Unique within the case study; used for the section's heading id */
  id: string;
  title: string;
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
  "A closer look at things I've built, and why I built them the way I did.";

export const PROJECTS: readonly Project[] = [
  {
    slug: "this-website",
    title: "This website",
    summary:
      "The site you're reading. I built it with Next.js and TypeScript, with accessibility, typed content and small, reviewed commits from the start.",
    tech: ["Next.js", "React", "TypeScript", "CSS Modules", "Vercel"],
    links: {},
    caseStudy: [
      {
        id: "context",
        kind: "paragraphs",
        title: "Context",
        paragraphs: [
          "I built this site to support my applications for frontend and full stack roles. A resume lists what I've done, and a site can also show how I work, from how I structure code to how I make decisions and care for the people using it.",
          "It needed to be fast, accessible and easy to keep up to date, and to show who I am beyond work. I kept the scope small, worked in small steps, and wrote down the reasoning behind each choice.",
        ],
      },
      {
        id: "key-decisions",
        kind: "points",
        title: "Key decisions",
        points: [
          {
            lead: "Next.js with Server Components by default.",
            detail:
              "React is my main skill, and Next.js is the React framework most job listings ask for. Pages are rendered ahead of time as static HTML, and only four small parts run in the browser, the navigation, the carousel, the dialog and the read-more button. The cost is more framework than a small site needs, and one that changes fast, so I pin its version and upgrade on purpose.",
          },
          {
            lead: "Content as typed data.",
            detail:
              "All the copy lives in TypeScript files, typed so invalid values can't be written. A language level must be one of a fixed set, and a section can't be empty. The cost is that long text with links or formatting is harder to write than in MDX, so I'll revisit this if I add a blog-like section.",
          },
          {
            lead: "CSS Modules and design tokens.",
            detail:
              "Colors, spacing and type sizes are CSS custom properties, and each component has its own scoped stylesheet, with no library and no runtime cost. Dark mode follows the system setting. The cost is no utility classes, one more file per component, and no toggle for visitors who want the other theme.",
          },
          {
            lead: "Accessibility from the first commit.",
            detail:
              "Semantic HTML, a skip link, visible focus, keyboard support in the carousel and dialog, and reduced motion when the system asks for it. I built the carousel and dialog myself, on top of the native dialog element, instead of adding a library. It took longer, but I know exactly how they behave.",
          },
          {
            lead: "Conventions the tools enforce.",
            detail:
              "TypeScript runs in strict mode, ESLint checks rules like arrow functions and named exports, and every change is a small commit with a clear message. It took more setup at the start, and it leaves less to discuss in each change.",
          },
        ],
      },
      {
        id: "whats-next",
        kind: "paragraphs",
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
