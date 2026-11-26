import type { Language } from "@/content/profile";
import styles from "./LanguageList.module.css";

type LanguageListProps = {
  languages: readonly Language[];
};

export const LanguageList = ({ languages }: LanguageListProps) => (
  <ul className={styles.list}>
    {languages.map(({ name, level }) => (
      <li key={name} className={styles.item}>
        {name} ({level})
      </li>
    ))}
  </ul>
);
