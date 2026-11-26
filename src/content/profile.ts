// Placeholder content — replace with real data

export type Language = {
  name: string;
  /** e.g. "native", "C1" */
  level: string;
};

/** 1 to 12, as people count them (JavaScript's Date counts from 0) */
export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

/** A date known to the year, and to the month when that's known */
export type PartialDate = {
  year: number;
  /** Leave out when only the year is known */
  month?: Month;
};

export type ResumeItem = {
  title: string;
  organization: string;
  location?: string;
  start: PartialDate;
  /** Leave out for a current role */
  end?: PartialDate;
  /** Short context shown after the dates, e.g. "joined as an intern" */
  note?: string;
  highlights: readonly string[];
};

export type ContactLink = {
  /** Shown as text, so it also reads well on a printed resume */
  label: string;
  href: string;
};

export type SkillGroup = {
  name: string;
  skills: readonly [string, ...string[]];
};

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    name: "Programming languages",
    skills: ["TypeScript", "JavaScript", "Kotlin", "Python", "SQL"],
  },
  {
    name: "Frontend",
    skills: [
      "React",
      "React Query",
      "Svelte",
      "HTML",
      "CSS",
      "Responsive layouts",
      "Accessibility",
    ],
  },
  {
    name: "Testing, APIs and data",
    skills: [
      "Playwright",
      "Cypress",
      "Unit tests",
      "Integration tests",
      "OpenAPI contracts",
      "Event tracking (Avo)",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    name: "Practices",
    skills: [
      "RFCs",
      "Technical documentation",
      "Code review",
      "Cross-team delivery",
      "Mentoring",
      "Interviewing",
      "Public speaking",
    ],
  },
  {
    name: "Tools",
    skills: [
      "Git",
      "GitHub",
      "Jira",
      "Claude Code",
      "Cursor",
      "GitHub Copilot",
    ],
  },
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
    start: { year: 2024, month: 1 },
    highlights: [
      "Placeholder: outcome achieved, with a number if possible.",
      "Placeholder: something built or improved, and the impact.",
    ],
  },
  {
    title: "Previous job title",
    organization: "Previous company",
    location: "City, Country",
    start: { year: 2021, month: 6 },
    end: { year: 2023, month: 12 },
    highlights: ["Placeholder: a key responsibility or achievement."],
  },
];

export const EDUCATION: readonly ResumeItem[] = [
  {
    title: "Degree or course",
    organization: "School or platform",
    start: { year: 2017, month: 3 },
    end: { year: 2021, month: 3 },
    highlights: [],
  },
];

export const CONTACT_LINKS: readonly ContactLink[] = [
  { label: "github.com/username", href: "https://github.com/" },
  { label: "linkedin.com/in/handle", href: "https://www.linkedin.com/" },
];
