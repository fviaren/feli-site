import type { Point } from "@/content/point";
import styles from "./PointList.module.css";

type PointListProps = {
  points: readonly Point[];
};

export const PointList = ({ points }: PointListProps) => (
  // role="list": Safari stops announcing a list once its bullets are
  // hidden. VoiceOver read these items one by one, without the list
  <ul role="list" className={styles.list}>
    {points.map(({ lead, detail }) => (
      <li key={lead}>
        {/* The space keeps lead and detail apart when the text is copied
            or the styles don't load */}
        <strong className={styles.lead}>{lead}</strong> {detail}
      </li>
    ))}
  </ul>
);
