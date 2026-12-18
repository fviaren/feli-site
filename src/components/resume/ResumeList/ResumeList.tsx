import { ResumeEntry } from "@/components/resume/ResumeEntry/ResumeEntry";
import type { Locale } from "@/content/locale";
import type { ResumeItem } from "@/content/profile";
import styles from "./ResumeList.module.css";

type ResumeListProps = {
  items: readonly ResumeItem[];
  lang: Locale;
};

export const ResumeList = ({ items, lang }: ResumeListProps) => (
  <div className={styles.list}>
    {items.map((item) => (
      <ResumeEntry key={item.id} item={item} lang={lang} />
    ))}
  </div>
);
