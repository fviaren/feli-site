export type Locale = "en" | "es";

const RELEASED: readonly Locale[] = ["en"];

// Being written. Moving one to RELEASED publishes it
const DRAFTS: readonly Locale[] = ["es"];

// Drafts show where we work on them, in `next dev` and on Vercel's preview
// deployments. Read when the site is built, so the pages stay static, and
// the live site doesn't contain the drafts at all
const showDrafts =
  process.env.NODE_ENV === "development" ||
  process.env.VERCEL_ENV === "preview";

// The languages the site is built in. Every page lives under app/[lang],
// and a rewrite in next.config.ts serves English at the plain addresses
export const LOCALES: readonly Locale[] = showDrafts
  ? [...RELEASED, ...DRAFTS]
  : RELEASED;

// For the [lang] segment of an address, which can be any text
export const isLocale = (value: string): value is Locale =>
  LOCALES.some((locale) => locale === value);
