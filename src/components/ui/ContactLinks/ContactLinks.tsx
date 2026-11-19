import { CONTACT_LINKS } from "@/content/profile";
import styles from "./ContactLinks.module.css";

export const ContactLinks = () => (
  <ul className={styles.list}>
    {CONTACT_LINKS.map(({ label, href }) => (
      <li key={href}>
        <a href={href}>{label}</a>
      </li>
    ))}
  </ul>
);
