import type { Point } from "@/content/point";
import styles from "./PointList.module.css";

type PointListProps = {
  points: readonly Point[];
};

export const PointList = ({ points }: PointListProps) => (
  <ul className={styles.list}>
    {points.map(({ lead, detail }) => (
      <li key={lead}>
        {/* The space keeps lead and detail apart when the text is copied
            or the styles don't load */}
        <strong className={styles.lead}>{lead}</strong> {detail}
      </li>
    ))}
  </ul>
);
