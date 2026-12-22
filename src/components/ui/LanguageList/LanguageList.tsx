import type { Locale } from "@/content/locale";
import type { Language } from "@/content/profile";
import { languageLabel } from "@/lib/languageLabel";
import styles from "./LanguageList.module.css";

type LanguageListProps = {
  languages: readonly Language[];
  lang: Locale;
};

export const LanguageList = ({ languages, lang }: LanguageListProps) => (
  <ul className={styles.list}>
    {languages.map((language) => (
      <li key={language.id} className={styles.item}>
        {languageLabel(language, lang)}
      </li>
    ))}
  </ul>
);
