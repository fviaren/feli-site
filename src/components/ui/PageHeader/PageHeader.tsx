import styles from "./PageHeader.module.css";

type PageHeaderProps = {
  title: string;
  lead?: string;
};

export const PageHeader = ({ title, lead }: PageHeaderProps) => (
  <header className={styles.header}>
    <h1 className={styles.title}>{title}</h1>
    {lead && <p className={styles.lead}>{lead}</p>}
  </header>
);
