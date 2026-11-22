import { InterestCard } from "@/components/life/InterestCard/InterestCard";
import type { Interest } from "@/content/life";
import styles from "./InterestList.module.css";

type InterestListProps = {
  interests: readonly Interest[];
};

export const InterestList = ({ interests }: InterestListProps) => (
  <ul className={styles.grid}>
    {interests.map((interest) => (
      <li key={interest.title}>
        <InterestCard interest={interest} />
      </li>
    ))}
  </ul>
);
