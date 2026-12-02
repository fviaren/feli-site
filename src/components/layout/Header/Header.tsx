import { Container } from "@/components/layout/Container/Container";
import { Nav } from "@/components/layout/Nav/Nav";
import { HomeLink } from "./HomeLink";
import styles from "./Header.module.css";

export const Header = () => (
  <header className={styles.header}>
    <Container>
      <div className={styles.bar}>
        <HomeLink />
        <Nav />
      </div>
    </Container>
  </header>
);
