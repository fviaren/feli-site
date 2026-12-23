import type { Locale } from "@/content/locale";

/** The resume PDF's file name in public/, in each language. "CV" is the
 * usual word in Spanish. The export command writes these files */
export const RESUME_PDF: Record<Locale, string> = {
  en: "Felicitas-Viarenghi-Resume.pdf",
  es: "Felicitas-Viarenghi-CV.pdf",
};
