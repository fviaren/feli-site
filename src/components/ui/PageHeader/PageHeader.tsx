import styles from "./PageHeader.module.css";

type PageHeaderProps = {
  title: string;
  lead?: string;
};

export const PageHeader = ({ title, lead }: PageHeaderProps) => (
  <header className={styles.header}>
    {/* Focusable from script only, not with Tab: focus moves here when a
        link leads to another page (NavigationFocus) */}
    <h1 tabIndex={-1} className={styles.title}>
      {title}
    </h1>
    {lead && <p className={styles.lead}>{lead}</p>}
  </header>
);
