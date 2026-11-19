import type { ResumeItem } from "@/content/profile";
import styles from "./ResumeEntry.module.css";

type ResumeEntryProps = {
  item: ResumeItem;
};

// UTC so the server's time zone can't shift the month
const monthYear = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const formatMonth = (value: string): string =>
  monthYear.format(new Date(`${value}-01T00:00:00Z`));

export const ResumeEntry = ({ item }: ResumeEntryProps) => {
  const { title, organization, location, start, end, highlights } = item;

  return (
    <article className={styles.entry}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.meta}>
        {organization}
        {location && ` · ${location}`}
      </p>
      <p className={styles.meta}>
        <time dateTime={start}>{formatMonth(start)}</time>
        {" – "}
        {end ? <time dateTime={end}>{formatMonth(end)}</time> : "Present"}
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
