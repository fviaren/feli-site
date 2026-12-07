import type { ReactNode } from "react";
import styles from "./Section.module.css";

type SectionProps = {
  /** Unique on the page. The section's id, so links can point to it
   *  (/resume#skills) */
  id: string;
  title: string;
  children: ReactNode;
};

// Not named after its heading (aria-labelledby): a named section becomes a
// region landmark, so NVDA read each name twice, as the region and then as
// the heading. The headings already let screen reader users move between
// sections, and landmarks stay for the page's main areas
export const Section = ({ id, title, children }: SectionProps) => (
  <section id={id} className={styles.section}>
    <h2 className={styles.heading}>{title}</h2>
    {children}
  </section>
);
