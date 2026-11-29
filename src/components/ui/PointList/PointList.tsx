import type { Point } from "@/content/point";
import styles from "./PointList.module.css";

type PointListProps = {
  points: readonly Point[];
};

export const PointList = ({ points }: PointListProps) => (
  <ul className={styles.list}>
    {points.map(({ lead, detail }) => (
      <li key={lead}>
        <strong>{lead}</strong> {detail}
      </li>
    ))}
  </ul>
);
