import type { Locale } from "@/content/locale";
import type { Language } from "@/content/profile";
import { getUi } from "@/content/ui";

// "English (bilingual)". The levels that are words are translated, and a
// CEFR level like B2 reads the same in any language
export const languageLabel = (
  { name, level }: Language,
  lang: Locale,
): string => {
  const { languageLevels } = getUi(lang).components;
  const levelLabel =
    level === "native" || level === "bilingual" ? languageLevels[level] : level;

  return `${name} (${levelLabel})`;
};
