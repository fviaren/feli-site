import type { Interest } from "@/content/life";
import styles from "./InterestList.module.css";

type InterestListProps = {
  interests: readonly Interest[];
};

export const InterestList = ({ interests }: InterestListProps) => (
  <ul className={styles.list}>
    {interests.map(({ title, description }) => (
      <li key={title} className={styles.interest}>
        <h3 className={styles.title}>{title}</h3>
        <p>{description}</p>
      </li>
    ))}
  </ul>
);
