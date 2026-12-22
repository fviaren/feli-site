import type { ReactNode } from "react";
import styles from "./PrintEntry.module.css";

type PrintEntryProps = {
  title: string;
  /** After the title, lighter: "Wolt · Berlin" */
  detail?: string;
  /** On the right of the title: the dates, or a link */
  aside: ReactNode;
  /** Short context on its own line under the title */
  note?: string;
  children: ReactNode;
};

// One role or project in the printed resume's main column, with the title
// and detail on one line, as on the site
export const PrintEntry = ({
  title,
  detail,
  aside,
  note,
  children,
}: PrintEntryProps) => (
  <article className={styles.entry}>
    <div className={styles.heading}>
      <h3 className={styles.title}>
        {title}
        {detail && <span className={styles.detail}> · {detail}</span>}
      </h3>
      {aside}
    </div>
    {note && <p className={styles.note}>{note}</p>}
    {children}
  </article>
);
