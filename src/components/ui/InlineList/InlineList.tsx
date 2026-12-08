import styles from "./InlineList.module.css";

type InlineListProps = {
  items: readonly string[];
};

export const InlineList = ({ items }: InlineListProps) => (
  // role="list": Safari stops announcing a list once its bullets are
  // hidden. VoiceOver read these items one by one, without the list
  <ul role="list" className={styles.list}>
    {items.map((item) => (
      <li key={item} className={styles.item}>
        {item}
      </li>
    ))}
  </ul>
);
