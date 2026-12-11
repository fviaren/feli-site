import styles from "./BulletList.module.css";

type BulletListProps = {
  items: readonly string[];
};

// Bullets stay visible, so Safari keeps announcing it as a list and it
// needs no role="list"
export const BulletList = ({ items }: BulletListProps) => (
  <ul className={styles.list}>
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);
