import type { Locale } from "@/content/locale";

/** A page's address in a language, from its English one: "/about" is
 * "/es/about" in Spanish. English has no prefix (ADR 0011) */
export const localePath = (lang: Locale, path: `/${string}`): string => {
  if (lang === "en") {
    return path;
  }
  // "/es" rather than "/es/", which Next.js would redirect
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
};
