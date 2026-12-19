import type { Locale } from "@/content/locale";
import { UI_EN } from "@/content/ui.en";
import { UI_ES } from "@/content/ui.es";

/** English sets the shape. The other languages end with
 * `satisfies UiText`, so a missing label fails the build */
export type UiText = typeof UI_EN;

// A Record over every Locale, so adding a language to LOCALES fails the
// build until its words exist
const UI_TEXT: Record<Locale, UiText> = {
  en: UI_EN,
  es: UI_ES,
};

export const getUi = (lang: Locale): UiText => UI_TEXT[lang];
