import type { ReactNode } from "react";
import styles from "./Section.module.css";

type SectionProps = {
  /** Unique on the page. The section's id, so links can point to it
   *  (/resume#skills), and the start of its heading's id */
  id: string;
  title: string;
  children: ReactNode;
};

export const Section = ({ id, title, children }: SectionProps) => {
  const headingId = `${id}-title`;

  return (
    <section id={id} className={styles.section} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.heading}>
        {title}
      </h2>
      {children}
    </section>
  );
};
