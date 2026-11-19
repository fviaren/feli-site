import { ResumeEntry } from "@/components/resume/ResumeEntry/ResumeEntry";
import type { ResumeItem } from "@/content/profile";
import styles from "./ResumeList.module.css";

type ResumeListProps = {
  items: readonly ResumeItem[];
};

export const ResumeList = ({ items }: ResumeListProps) => (
  <div className={styles.list}>
    {items.map((item) => (
      <ResumeEntry key={`${item.organization}-${item.start}`} item={item} />
    ))}
  </div>
);
