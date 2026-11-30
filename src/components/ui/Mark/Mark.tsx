import styles from "./Mark.module.css";

type MarkProps = {
  className?: string;
};

// Three paint drops rising on a diagonal, like a splash from a pour.
// Decorative, so screen readers skip it; it never carries meaning.
export const Mark = ({ className }: MarkProps) => (
  <svg
    className={className ? `${styles.mark} ${className}` : styles.mark}
    viewBox="0 0 44 26"
    aria-hidden="true"
    focusable="false"
  >
    <circle className={styles.deep} cx="9" cy="18" r="7" />
    <circle className={styles.light} cx="24" cy="10" r="4.5" />
    <circle className={styles.gold} cx="36" cy="4" r="2.8" />
  </svg>
);
