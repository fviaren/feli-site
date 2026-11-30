import styles from "./InlineList.module.css";

type InlineListProps = {
  items: readonly string[];
};

export const InlineList = ({ items }: InlineListProps) => (
  <ul className={styles.list}>
    {items.map((item) => (
      <li key={item} className={styles.item}>
        {item}
      </li>
    ))}
  </ul>
);
