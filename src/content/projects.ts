export type Project = {
  /** URL-safe id, for the future case study route */
  slug: string;
  title: string;
  summary: string;
  tech: readonly string[];
  links: {
    live?: string;
    repo?: string;
  };
};

export const PROJECTS: readonly Project[] = [
  {
    slug: "this-website",
    title: "This website",
    summary:
      "Arr, a fine vessel built plank by plank, with charts drawn true and every cannon tested before she sets sail.",
    tech: ["Next.js", "React", "TypeScript", "CSS Modules"],
    links: {},
  },
];

export const findProject = (slug: string): Project | undefined =>
  PROJECTS.find((project) => project.slug === slug);
