// The languages the site is built in. Every page lives under app/[lang],
// and a rewrite in next.config.ts serves English at the plain addresses
export const LOCALES = ["en"] as const;

export type Locale = (typeof LOCALES)[number];

// For the [lang] segment of an address, which can be any text
export const isLocale = (value: string): value is Locale =>
  LOCALES.some((locale) => locale === value);
