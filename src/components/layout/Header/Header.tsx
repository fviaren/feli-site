import Link from "next/link";
import { Container } from "@/components/layout/Container/Container";
import { Nav } from "@/components/layout/Nav/Nav";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.bar}>
          <Link href="/" className={styles.name}>
            Felicitas Viarenghi
          </Link>
          <Nav />
        </div>
      </Container>
    </header>
  );
}
