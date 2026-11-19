import { Container } from "@/components/layout/Container/Container";
import styles from "./Footer.module.css";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container>
        <p>© {year} Felicitas Viarenghi</p>
      </Container>
    </footer>
  );
};
