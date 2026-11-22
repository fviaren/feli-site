import type { PartialDate, ResumeItem } from "@/content/profile";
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

// "Mar 2021", or just "2012" when there's no month
const formatDate = ({ year, month }: PartialDate): string =>
  month
    ? // Date counts months from 0, people from 1
      monthYear.format(new Date(Date.UTC(year, month - 1)))
    : String(year);

// The machine-readable form for <time dateTime>: "2021-03" or "2012"
const toDateTime = ({ year, month }: PartialDate): string =>
  month ? `${year}-${String(month).padStart(2, "0")}` : String(year);

export const ResumeEntry = ({ item }: ResumeEntryProps) => {
  const { title, organization, location, start, end, note, highlights } =
    item;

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
