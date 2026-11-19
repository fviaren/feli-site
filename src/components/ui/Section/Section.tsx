import type { ReactNode } from "react";
import styles from "./Section.module.css";

type SectionProps = {
  /** Unique on the page; used to link the heading to the section */
  id: string;
  title: string;
  children: ReactNode;
};

export const Section = ({ id, title, children }: SectionProps) => {
  const headingId = `${id}-title`;

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.heading}>
        {title}
      </h2>
      {children}
    </section>
  );
};
