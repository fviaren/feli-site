import type { ContactLink } from "@/content/profile";
import styles from "./PrintHeader.module.css";

type PrintHeaderProps = {
  name: string;
  role: string;
  location: string;
  links: readonly ContactLink[];
};

// The dark band across the top of the printed resume, like the site's ink
// header: the favicon's drops, the name, and the links on the right
export const PrintHeader = ({
  name,
  role,
  location,
  links,
}: PrintHeaderProps) => (
  <header className={styles.header}>
    <div className={styles.identity}>
      {/* The favicon's drops, in its colors for a dark background */}
      <svg
        className={styles.mark}
        viewBox="9 9 48 44"
        aria-hidden="true"
        focusable="false"
      >
        <circle className={styles.turquoise} cx="21" cy="40" r="11" />
        <circle className={styles.paper} cx="39" cy="26" r="7" />
        <circle className={styles.gold} cx="51" cy="15" r="4.5" />
      </svg>
      <div>
        <h1 className={styles.name}>{name}</h1>
        <p className={styles.headline}>
          {role} <span className={styles.location}>· {location}</span>
        </p>
      </div>
    </div>
    <ul role="list" className={styles.links}>
      {links.map(({ label, href }) => (
        <li key={href}>
          <a href={href}>{label}</a>
        </li>
      ))}
    </ul>
  </header>
);
