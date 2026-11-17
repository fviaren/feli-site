import Link from "next/link";
import { Container } from "@/components/layout/Container/Container";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <Container>
        <Link href="/" className={styles.name}>
          Felicitas Viarenghi
        </Link>
      </Container>
    </header>
  );
}
