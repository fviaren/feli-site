import type { Place } from "@/content/life";
import styles from "./PlaceTimeline.module.css";

type PlaceTimelineProps = {
  places: readonly Place[];
};

export const PlaceTimeline = ({ places }: PlaceTimelineProps) => (
  <ol className={styles.timeline}>
    {places.map(({ name, period, work, life }) => (
      <li key={name} className={styles.place}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.period}>{period}</p>
        <p>{work}</p>
        <p>{life}</p>
      </li>
    ))}
  </ol>
);
