import type { Locale } from "@/content/locale";
import type { Point } from "@/content/point";
import { PROJECTS_EN } from "@/content/projects.en";
import { PROJECTS_ES } from "@/content/projects.es";

/** Paragraphs, points or a bulleted list, one kind per section. Each is
 * non-empty, so a section can't render as a heading with nothing under it */
type CaseStudyContent =
  | { kind: "paragraphs"; paragraphs: readonly [string, ...string[]] }
  | { kind: "points"; points: readonly [Point, ...Point[]] }
  | {
      kind: "list";
      /** A sentence that leads into the list */
      intro?: string;
      items: readonly [string, ...string[]];
      /** A sentence after the list */
      outro?: string;
    };

export type CaseStudySection = CaseStudyContent & {
  /** Unique within the case study; used for the section's heading id */
  id: string;
  title: string;
};

/** Leave out on a project that's done */
export type ProjectStatus = "in-development";

export type Project = {
  /** URL-safe id, used in /projects/[slug], and the React key */
  slug: string;
  title: string;
  status?: ProjectStatus;
  summary: string;
  /** What it is and how it's built, in one paragraph that reads on its
   * own, as on the printed resume */
  overview: string;
  tech: readonly string[];
  links: {
    live?: string;
    repo?: string;
  };
  caseStudy: readonly CaseStudySection[];
};

type ProjectFacts = Pick<Project, "slug" | "status" | "tech" | "links">;

// The same in every language. Tool names aren't translated, and a link or a
// status can't be updated in one language and forgotten in the other.
// In the order the projects page lists them
const PROJECT_FACTS = [
  {
    slug: "ombukeep",
    status: "in-development",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Zod",
      "CSS Modules",
      "PostgreSQL",
      "Drizzle",
      "Better Auth",
      "Cloudflare R2",
      "Vitest",
      "Playwright",
      "axe",
      "Vercel",
    ],
    links: {
      live: "https://www.ombukeep.com",
      repo: "https://github.com/fviaren/ombukeep",
    },
  },
  {
    slug: "this-website",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "CSS Modules",
      "Vitest",
      "Playwright",
      "axe",
      "Vercel",
    ],
    links: { repo: "https://github.com/fviaren/feli-site" },
  },
] as const satisfies readonly ProjectFacts[];

type ProjectSlug = (typeof PROJECT_FACTS)[number]["slug"];

/** Everything a language file writes, checked by `satisfies ProjectsText`,
 * so a missing field or project fails the build */
export type ProjectsText = {
  intro: string;
  projects: Record<
    ProjectSlug,
    Pick<Project, "title" | "summary" | "overview" | "caseStudy">
  >;
};

// A Record over every Locale, so adding a language to LOCALES fails the
// build until its text exists
const PROJECTS_TEXT: Record<Locale, ProjectsText> = {
  en: PROJECTS_EN,
  es: PROJECTS_ES,
};

/** Every project's address, the same in every language */
export const PROJECT_SLUGS: readonly ProjectSlug[] = PROJECT_FACTS.map(
  ({ slug }) => slug,
);

/** The projects page's content in one language */
export const getProjects = (lang: Locale) => {
  const { intro, projects } = PROJECTS_TEXT[lang];

  return {
    intro,
    projects: PROJECT_FACTS.map((facts): Project => ({
      ...facts,
      ...projects[facts.slug],
    })),
  };
};

export const findProject = (lang: Locale, slug: string): Project | undefined =>
  getProjects(lang).projects.find((project) => project.slug === slug);
