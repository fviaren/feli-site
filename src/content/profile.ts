import { type IdOf, withText } from "@/content/by-id";
import type { Locale } from "@/content/locale";
import type { Point } from "@/content/point";
import { PROFILE_EN } from "@/content/profile.en";
import { PROFILE_ES } from "@/content/profile.es";

/** CEFR levels, plus the two that describe a first language */
export type LanguageLevel =
  "native" | "bilingual" | "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type Language = {
  /** Matches the language file's entry, and is the React key */
  id: string;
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
  /** Matches the language files' entry, and is the React key */
  id: string;
  title: string;
  /** Leave out where there's none, like training from several sources */
  organization?: string;
  location?: string;
  start: PartialDate;
  /** Leave out for a current role */
  end?: PartialDate;
  /** Short context on its own line under the organization, e.g. "Joined as an intern" */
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

/** The live site's address, without a trailing slash. With `www`, because
 * that's the address Vercel serves; the one without redirects to it */
export const SITE_URL = "https://www.felicitasviarenghi.com";

export const FULL_NAME = "Felicitas Viarenghi";

export const CONTACT_LINKS: readonly ContactLink[] = [
  { label: "github.com/fviaren", href: "https://github.com/fviaren" },
  {
    label: "linkedin.com/in/fviarenghi",
    href: "https://www.linkedin.com/in/fviarenghi",
  },
];

// The facts of each resume entry, the same in every language, so a date
// can't be corrected in one and forgotten in the other. Each language
// gives the words for every id
type ResumeFacts = Pick<ResumeItem, "id" | "organization" | "start" | "end">;

const EXPERIENCE_FACTS = [
  {
    id: "wolt-adtech",
    organization: "Wolt",
    start: { year: 2023, month: 6 },
  },
  {
    id: "wolt-consumer-web",
    organization: "Wolt",
    start: { year: 2021, month: 11 },
    end: { year: 2023, month: 6 },
  },
  {
    id: "wolt-invoicing",
    organization: "Wolt",
    start: { year: 2021, month: 3 },
    end: { year: 2021, month: 11 },
  },
] as const satisfies readonly ResumeFacts[];

const EARLIER_EXPERIENCE_FACTS = [
  {
    id: "digital-marketing",
    organization: "Kleiderkreisel (Vinted), 8fit, Auto1, Nestpick, Goal Games",
    start: { year: 2014, month: 2 },
    end: { year: 2020, month: 4 },
  },
  {
    id: "analyst-roles",
    organization: "ExxonMobil, Accenture, Teofarma",
    start: { year: 2010, month: 2 },
    end: { year: 2012, month: 8 },
  },
] as const satisfies readonly ResumeFacts[];

const EDUCATION_FACTS = [
  {
    id: "escp",
    organization: "ESCP Europe Business School",
    start: { year: 2012 },
    end: { year: 2013 },
  },
  {
    id: "san-andres",
    organization: "Universidad de San Andrés",
    start: { year: 2006 },
    end: { year: 2012 },
  },
  {
    id: "training",
    start: { year: 2020 },
    end: { year: 2021 },
  },
] as const satisfies readonly ResumeFacts[];

const LANGUAGE_LEVELS = [
  { id: "english", level: "bilingual" },
  { id: "spanish", level: "native" },
  { id: "german", level: "B2" },
  { id: "french", level: "B2" },
] as const satisfies readonly { id: string; level: LanguageLevel }[];

type ResumeText = Pick<
  ResumeItem,
  "title" | "location" | "note" | "highlights"
>;

/** Everything a language file writes, checked by `satisfies ProfileText`,
 * so a missing field or entry fails the build */
export type ProfileText = {
  role: string;
  /** Where I am, after the role in the headline */
  location: string;
  tagline: string;
  pitch: string;
  intro: string;
  /** The kind of role I'm after, for the About page */
  lookingFor: string;
  /** The same in one line, for the home page */
  lookingForSummary: string;
  /** The same as a phrase without a verb, to read under a "Looking for"
   * heading on the resume */
  lookingForRole: string;
  /** How I moved into engineering, one string per paragraph */
  careerStory: readonly [string, ...string[]];
  workPrinciples: readonly Point[];
  interestsSummary: string;
  summary: string;
  skillGroups: readonly SkillGroup[];
  /** A short selection for the About page; the Resume shows every group */
  coreSkills: readonly [string, ...string[]];
  languages: Record<IdOf<typeof LANGUAGE_LEVELS>, string>;
  experience: Record<IdOf<typeof EXPERIENCE_FACTS>, ResumeText>;
  earlierExperience: Record<IdOf<typeof EARLIER_EXPERIENCE_FACTS>, ResumeText>;
  education: Record<IdOf<typeof EDUCATION_FACTS>, ResumeText>;
};

// A Record over every Locale, so adding a language to LOCALES fails the
// build until its profile exists
const PROFILE_TEXT: Record<Locale, ProfileText> = {
  en: PROFILE_EN,
  es: PROFILE_ES,
};

/** The profile in one language, with the shared facts filled in */
export const getProfile = (lang: Locale) => {
  const {
    location,
    languages,
    experience,
    earlierExperience,
    education,
    ...text
  } = PROFILE_TEXT[lang];

  return {
    ...text,
    location,
    /** One line: role and location, as at the top of the resume */
    headline: `${text.role} · ${location}`,
    languages: LANGUAGE_LEVELS.map(({ id, level }): Language => ({
      id,
      name: languages[id],
      level,
    })),
    experience: withText(EXPERIENCE_FACTS, experience),
    earlierExperience: withText(EARLIER_EXPERIENCE_FACTS, earlierExperience),
    education: withText(EDUCATION_FACTS, education),
  };
};
