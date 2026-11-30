import { ResumeEntry } from "@/components/resume/ResumeEntry/ResumeEntry";
import type { ResumeItem } from "@/content/profile";
import styles from "./ResumeList.module.css";

type ResumeListProps = {
  items: readonly ResumeItem[];
};

export const ResumeList = ({ items }: ResumeListProps) => (
  <div className={styles.list}>
    {items.map((item) => (
      // Not the start date: it's an object, so every key at one organization
      // would read "Wolt-[object Object]"
      <ResumeEntry key={`${item.organization}-${item.title}`} item={item} />
    ))}
  </div>
);
