// Placeholder content — replace with real data

export type Language = {
  name: string;
  /** e.g. "native", "C1" */
  level: string;
};

export type ResumeItem = {
  title: string;
  organization: string;
  location?: string;
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM"; omit for a current role */
  end?: string;
  highlights: readonly string[];
};

export type ContactLink = {
  /** Shown as text, so it also reads well on a printed resume */
  label: string;
  href: string;
};

export const SKILLS: readonly string[] = [
  "TypeScript",
  "React",
  "Next.js",
  "HTML & CSS",
  "Node.js",
  "Accessibility",
];

export const LANGUAGES: readonly Language[] = [
  { name: "Language one", level: "native" },
  { name: "Language two", level: "C1" },
];

export const EXPERIENCE: readonly ResumeItem[] = [
  {
    title: "Job title",
    organization: "Company name",
    location: "Remote",
    start: "2024-01",
    highlights: [
      "Placeholder: outcome achieved, with a number if possible.",
      "Placeholder: something built or improved, and the impact.",
    ],
  },
  {
    title: "Previous job title",
    organization: "Previous company",
    location: "City, Country",
    start: "2021-06",
    end: "2023-12",
    highlights: ["Placeholder: a key responsibility or achievement."],
  },
];

export const EDUCATION: readonly ResumeItem[] = [
  {
    title: "Degree or course",
    organization: "School or platform",
    start: "2017-03",
    end: "2021-03",
    highlights: [],
  },
];

export const CONTACT_LINKS: readonly ContactLink[] = [
  { label: "github.com/username", href: "https://github.com/" },
  { label: "linkedin.com/in/handle", href: "https://www.linkedin.com/" },
];
