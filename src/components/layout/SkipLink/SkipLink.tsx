import styles from "./SkipLink.module.css";

type SkipLinkProps = {
  /** id of the element to jump to, usually <main> */
  targetId: string;
};

export const SkipLink = ({ targetId }: SkipLinkProps) => (
  <a href={`#${targetId}`} className={styles.skipLink}>
    Skip to content
  </a>
);
