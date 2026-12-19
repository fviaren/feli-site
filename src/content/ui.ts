import type { Locale } from "@/content/locale";
import { UI_EN } from "@/content/ui.en";

/** English sets the shape. The other languages end with
 * `satisfies UiText`, so a missing label fails the build */
export type UiText = typeof UI_EN;

// A Record over every Locale, so adding a language to LOCALES fails the
// build until its words exist
const UI_TEXT: Record<Locale, UiText> = {
  en: UI_EN,
  // English until the Spanish text is written
  es: UI_EN,
};

export const getUi = (lang: Locale): UiText => UI_TEXT[lang];
