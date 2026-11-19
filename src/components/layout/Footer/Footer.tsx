import { Container } from "@/components/layout/Container/Container";
import { ContactLinks } from "@/components/ui/ContactLinks/ContactLinks";
import styles from "./Footer.module.css";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.bar}>
          <p>© {year} Felicitas Viarenghi</p>
          <ContactLinks />
        </div>
      </Container>
    </footer>
  );
};
