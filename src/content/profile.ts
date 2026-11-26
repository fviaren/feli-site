/** CEFR levels, plus the two that describe a first language */
export type LanguageLevel =
  "native" | "bilingual" | "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type Language = {
  name: string;
  level: LanguageLevel;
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
    name: "Testing",
    skills: ["Playwright", "Cypress", "Unit tests", "Integration tests"],
  },
  {
    name: "APIs and data",
    skills: [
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
  { name: "English", level: "bilingual" },
  { name: "Spanish", level: "native" },
  { name: "German", level: "B2" },
  { name: "French", level: "B2" },
];

export const SUMMARY =
  "I'm a frontend-leaning product engineer who builds web products in TypeScript and React, with full stack experience in Kotlin and Python. I've owned advertiser-facing tools and consumer-web ad surfaces from RFC to rollout, working closely with product, design and backend engineers. I joined Wolt as an intern after six years in digital marketing and earlier administrative and analyst roles, so I see the business behind each feature and what the company and its users need. Colleagues know me for ownership beyond the code, for care for the people who use what I build, from accessibility to edge cases and the small details that make a product easy to use, and for helping new colleagues get started. I'm bilingual in English and Spanish and used to distributed international teams.";

export const EXPERIENCE: readonly ResumeItem[] = [
  {
    title: "Frontend Engineer, AdTech",
    organization: "Wolt",
    location: "Berlin",
    start: { year: 2023, month: 6 },
    highlights: [
      "Led frontend delivery of a self-serve tool that lets large brands set up and manage their own ad campaigns, as DRI for campaign management: wrote the RFCs, broke down and estimated the work, coordinated four other workstreams, and agreed OpenAPI contracts with backend engineers. Delivered on a tight deadline.",
      "Led frontend delivery of a self-serve tool that lets venues create their own ad campaigns: designed the API with backend engineers, built the campaign list and form end to end, and coordinated with another team and three designers.",
      "Owned ad surfaces and telemetry on the consumer website, including the tracking behind revenue reporting. Delivered the legally required DSA (Digital Services Act) features under a tight deadline, flagged a risky telemetry change before it caused an incident, and led the root-cause fix for a production bug.",
      "Shipped two new campaign types across two internal tools and the web app, releasing API and frontend changes together. Migrated our ads tool to a new API version in three testable steps behind feature flags, then restructured the app after it was split in two.",
      "Owned the internal frontend app for brand advertising, including the MVP of a campaign debug tool and an advertisers admin tab, built on own initiative, that removed a recurring manual backend task.",
      "Raised team speed and quality with verification guides for four country launches, telemetry testing documentation, a migration to design tokens, and the first accessibility audit of the AdTech apps, with a plan tied to EU accessibility law.",
      "Onboarded and mentored colleagues, including an intern, gave knowledge-sharing sessions, and took part in frontend hiring.",
    ],
  },
  {
    title: "Frontend Engineer, Wolt.com (core consumer web app team)",
    organization: "Wolt",
    location: "Berlin",
    start: { year: 2021, month: 11 },
    end: { year: 2023, month: 6 },
    highlights: [
      "Contributed to the redesign and migration of the venue page, a large project with a new design and new backend endpoints, and owned bug reports after release.",
      "Contributed to an accessibility sprint that fixed more than 100 issues from a third-party audit and helped the web app earn local accessibility certification, and to a screen-reader audit that produced an actionable list.",
      "Built and improved UI across the app with a product designer, moved old code away from Redux and class components to React Query, and migrated end-to-end tests from Cypress to Playwright.",
    ],
  },
  {
    title: "Full Stack Engineer, Invoicing Tech",
    organization: "Wolt",
    location: "Berlin",
    start: { year: 2021, month: 3 },
    end: { year: 2021, month: 11 },
    note: "joined as an intern, then full-time engineer",
    highlights: [
      "Wrote and ran a script that corrected more than 10,000 faulty invoices for a country while still an intern, coordinating with a local Finance colleague for compliance and safety.",
      "Implemented the invoicing logic and frontend for a country's invoices and receipts, became the team's point of contact for them, and maintained the integration with another country's tax authority.",
      "Built backend endpoints with tests and the internal-tool frontends that use them in TypeScript, Python and Kotlin, and onboarded a new frontend engineer.",
    ],
  },
];

export const EARLIER_EXPERIENCE: readonly ResumeItem[] = [
  {
    title: "Digital Marketing",
    organization: "Kleiderkreisel (Vinted), 8fit, Auto1, Nestpick, Goal Games",
    location: "Berlin",
    start: { year: 2014, month: 2 },
    end: { year: 2020, month: 4 },
    highlights: [
      "Planned and launched new marketing channels end to end at Vinted and Auto1, from strategy and budget to tracking and reporting, coordinating creative, data and copy teams.",
      "At 8fit, set up a close working process with the data team that improved data accuracy and made creative and geographic testing possible.",
      "Automated data streaming at Auto1 with Python scripts and VBA macros.",
    ],
  },
  {
    title: "Analyst and administrative roles",
    organization: "ExxonMobil, Accenture, Teofarma",
    location: "Buenos Aires",
    start: { year: 2010, month: 2 },
    end: { year: 2012, month: 8 },
    highlights: [],
  },
];

export const EDUCATION: readonly ResumeItem[] = [
  {
    title: "Master in Management",
    organization: "ESCP Europe Business School",
    location: "Paris",
    start: { year: 2012 },
    end: { year: 2013 },
    highlights: [],
  },
  {
    title: "Bachelor in Business Administration",
    organization: "Universidad de San Andrés",
    location: "Buenos Aires",
    start: { year: 2006 },
    end: { year: 2012 },
    highlights: [
      "Including an exchange semester at Université Lumière Lyon 3.",
    ],
  },
];

export const CONTACT_LINKS: readonly ContactLink[] = [
  { label: "github.com/fviaren", href: "https://github.com/fviaren" },
  {
    label: "linkedin.com/in/fviarenghi",
    href: "https://www.linkedin.com/in/fviarenghi",
  },
];
