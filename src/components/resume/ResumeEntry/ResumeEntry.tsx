import type { Locale } from "@/content/locale";
import type { ResumeItem } from "@/content/profile";
import { getUi } from "@/content/ui";
import { formatDate, toDateTime } from "./partialDate";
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
        <p className={styles.dates}>
          <time dateTime={toDateTime(start)}>{formatDate(start, lang)}</time>
          {" – "}
          {end ? (
            <time dateTime={toDateTime(end)}>{formatDate(end, lang)}</time>
          ) : (
            getUi(lang).components.present
          )}
        </p>
      </div>
      <p className={styles.meta}>
        <span className={styles.organization}>{organization}</span>
        {location && ` · ${location}`}
      </p>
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
