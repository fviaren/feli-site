import { DateRange } from "@/components/resume/DateRange/DateRange";
import type { Locale } from "@/content/locale";
import type { ResumeItem } from "@/content/profile";
import styles from "./ResumeEntry.module.css";

type ResumeEntryProps = {
  item: ResumeItem;
  lang: Locale;
};

export const ResumeEntry = ({ item, lang }: ResumeEntryProps) => {
  const { title, organization, location, start, end, note, highlights } = item;

  return (
    <article className={styles.entry}>
      {/* Role and dates share a row while there's room; the dates wrap
          below the role on narrow screens, without a breakpoint */}
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <DateRange
          start={start}
          end={end}
          lang={lang}
          className={styles.dates}
        />
      </div>
      {(organization || location) && (
        <p className={styles.meta}>
          {organization && (
            <span className={styles.organization}>{organization}</span>
          )}
          {organization && location && " · "}
          {location}
        </p>
      )}
      {note && <p className={styles.meta}>{note}</p>}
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
