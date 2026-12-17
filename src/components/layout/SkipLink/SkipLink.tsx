import styles from "./SkipLink.module.css";

type SkipLinkProps = {
  /** id of the element to jump to, usually <main> */
  targetId: string;
  label: string;
};

export const SkipLink = ({ targetId, label }: SkipLinkProps) => (
  <a href={`#${targetId}`} className={styles.skipLink}>
    {label}
  </a>
);
