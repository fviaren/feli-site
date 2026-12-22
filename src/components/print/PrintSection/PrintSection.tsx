import type { ReactNode } from "react";
import styles from "./PrintSection.module.css";

type PrintSectionProps = {
  title: string;
  children: ReactNode;
};

export const PrintSection = ({ title, children }: PrintSectionProps) => (
  <section>
    <h2 className={styles.title}>{title}</h2>
    {children}
  </section>
);
