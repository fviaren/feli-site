import { Icon } from "@/components/ui/Icon/Icon";
import { CONTACT_LINKS } from "@/content/profile";
import styles from "./ContactLinks.module.css";

export const ContactLinks = () => (
  // role="list": Safari stops announcing a list once its bullets are
  // hidden. VoiceOver read these items one by one, without the list
  <ul role="list" className={styles.list}>
    {CONTACT_LINKS.map(({ label, href }) => (
      <li key={href}>
        {/* The arrow marks a link that leaves the site. It opens in the
            same tab, so the reader decides where it goes */}
        <a href={href}>
          {label} <Icon name="arrow-up-right" />
        </a>
      </li>
    ))}
  </ul>
);
