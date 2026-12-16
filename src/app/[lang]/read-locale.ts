import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/content/locale";

/** The [lang] segment as a Locale. Next.js types params as plain strings;
 * with dynamicParams = false only built languages get here, and anything
 * else would be a 404 anyway */
export const readLocale = async (
  params: Promise<{ lang: string }>,
): Promise<Locale> => {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  return lang;
};
