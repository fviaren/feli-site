import { Container } from "@/components/layout/Container/Container";
import { Nav } from "@/components/layout/Nav/Nav";
import { AutoHideHeader } from "./AutoHideHeader";
import { HomeLink } from "./HomeLink";
import styles from "./Header.module.css";

export const Header = () => (
  <AutoHideHeader>
    <Container>
      <div className={styles.bar}>
        <HomeLink />
        <Nav />
      </div>
    </Container>
  </AutoHideHeader>
);
