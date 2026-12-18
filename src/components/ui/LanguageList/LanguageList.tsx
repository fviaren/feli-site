import type { Locale } from "@/content/locale";
import type { Language } from "@/content/profile";
import { getUi } from "@/content/ui";
import styles from "./LanguageList.module.css";

type LanguageListProps = {
  languages: readonly Language[];
  lang: Locale;
};

export const LanguageList = ({ languages, lang }: LanguageListProps) => {
  const { languageLevels } = getUi(lang).components;

  return (
    <ul className={styles.list}>
      {languages.map(({ id, name, level }) => {
        const levelLabel =
          level === "native" || level === "bilingual"
            ? languageLevels[level]
            : level;

        return (
          <li key={id} className={styles.item}>
            {name} ({levelLabel})
          </li>
        );
      })}
    </ul>
  );
};
