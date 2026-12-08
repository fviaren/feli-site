import type { Place } from "@/content/life";
import styles from "./PlaceTimeline.module.css";

type PlaceTimelineProps = {
  places: readonly Place[];
};

export const PlaceTimeline = ({ places }: PlaceTimelineProps) => (
  // role="list": Safari stops announcing a list once its bullets are
  // hidden. VoiceOver read these items one by one, without the list
  <ol role="list" className={styles.timeline}>
    {places.map(({ name, period, story }) => (
      // A place can appear twice (moving back), so the name alone isn't unique
      <li key={`${name}-${period}`} className={styles.place}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.period}>{period}</p>
        {story.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </li>
    ))}
  </ol>
);
