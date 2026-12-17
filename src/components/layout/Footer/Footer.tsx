import { Container } from "@/components/layout/Container/Container";
import { ContactLinks } from "@/components/ui/ContactLinks/ContactLinks";
import { Mark } from "@/components/ui/Mark/Mark";
import type { UiText } from "@/content/ui";
import styles from "./Footer.module.css";

type FooterProps = {
  copyright: UiText["layout"]["copyright"];
};

export const Footer = ({ copyright }: FooterProps) => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.bar}>
          <div className={styles.signature}>
            <Mark />
            <p>{copyright(year)}</p>
          </div>
          <ContactLinks />
        </div>
      </Container>
    </footer>
  );
};
