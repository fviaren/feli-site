import type { ReactNode } from "react";
import styles from "./PageHeader.module.css";

type PageHeaderProps = {
  title: string;
  lead?: string;
  /** Shown beside the title, outside the heading, like a status label */
  badge?: ReactNode;
};

export const PageHeader = ({ title, lead, badge }: PageHeaderProps) => (
  <header className={styles.header}>
    <div className={styles.titleRow}>
      {/* Focusable from script only, not with Tab: focus moves here when a
          link leads to another page (NavigationFocus) */}
      <h1 tabIndex={-1} className={styles.title}>
        {title}
      </h1>
      {badge}
    </div>
    {lead && <p className={styles.lead}>{lead}</p>}
  </header>
);
