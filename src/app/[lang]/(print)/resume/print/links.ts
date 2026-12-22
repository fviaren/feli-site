import type { Locale } from "@/content/locale";
import { localePath } from "@/content/locale-path";
import { SITE_URL } from "@/content/profile";

/** The site's home page in a language, as a full address, so a reader of
 * the Spanish resume lands on the Spanish site */
export const siteHome = (lang: Locale): string => {
  const path = localePath(lang, "/");

  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
};

/** An address as it's printed: "ombukeep.com" for
 * "https://www.ombukeep.com". Paper can't be clicked, so the text is the
 * link, and the parts everyone assumes are left out */
export const linkLabel = (href: string): string =>
  href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
