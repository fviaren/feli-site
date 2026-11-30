import type { ResumeItem } from "@/content/profile";
import { formatDate, toDateTime } from "./partialDate";
import styles from "./ResumeEntry.module.css";

type ResumeEntryProps = {
  item: ResumeItem;
};

export const ResumeEntry = ({ item }: ResumeEntryProps) => {
  const { title, organization, location, start, end, note, highlights } = item;

  return (
    <article className={styles.entry}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.meta}>
        {organization}
        {location && ` · ${location}`}
      </p>
      <p className={styles.meta}>
        <time dateTime={toDateTime(start)}>{formatDate(start)}</time>
        {" – "}
        {end ? (
          <time dateTime={toDateTime(end)}>{formatDate(end)}</time>
        ) : (
          "Present"
        )}
        {note && ` · ${note}`}
      </p>
      {highlights.length > 0 && (
        <ul className={styles.highlights}>
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}
    </article>
  );
};
