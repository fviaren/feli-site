import styles from "./TagList.module.css";

type TagListProps = {
  items: readonly string[];
};

export const TagList = ({ items }: TagListProps) => (
  <ul className={styles.list}>
    {items.map((item) => (
      <li key={item} className={styles.tag}>
        {item}
      </li>
    ))}
  </ul>
);
