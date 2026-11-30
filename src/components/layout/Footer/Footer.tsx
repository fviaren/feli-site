import { Container } from "@/components/layout/Container/Container";
import { ContactLinks } from "@/components/ui/ContactLinks/ContactLinks";
import { Mark } from "@/components/ui/Mark/Mark";
import styles from "./Footer.module.css";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.bar}>
          <div className={styles.signature}>
            <Mark />
            <p>© {year} Felicitas</p>
          </div>
          <ContactLinks />
        </div>
      </Container>
    </footer>
  );
};
