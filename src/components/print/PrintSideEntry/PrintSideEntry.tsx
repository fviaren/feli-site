import type { ReactNode } from "react";
import styles from "./PrintSideEntry.module.css";

type PrintSideEntryProps = {
  title: string;
  /** Where: "Universidad de San Andrés, Buenos Aires" */
  place?: string;
  /** The dates, under the place */
  dates: ReactNode;
  highlights: readonly string[];
  /** Points as a bulleted list, or lines that read as one block */
  highlightsAs: "list" | "lines";
};

// An entry in the printed resume's narrow sidebar, stacked rather than on
// one line, since the column is too narrow for title and dates side by side
export const PrintSideEntry = ({
  title,
  place,
  dates,
  highlights,
  highlightsAs,
}: PrintSideEntryProps) => (
  <article className={styles.entry}>
    <h3 className={styles.title}>{title}</h3>
    {place && <p>{place}</p>}
    {dates}
    {highlights.length > 0 &&
      (highlightsAs === "list" ? (
        <ul className={styles.list}>
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      ) : (
        highlights.map((highlight) => <p key={highlight}>{highlight}</p>)
      ))}
  </article>
);
