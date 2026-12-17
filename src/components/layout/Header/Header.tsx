import { Container } from "@/components/layout/Container/Container";
import { Nav } from "@/components/layout/Nav/Nav";
import type { UiText } from "@/content/ui";
import { AutoHideHeader } from "./AutoHideHeader";
import { HomeLink } from "./HomeLink";
import styles from "./Header.module.css";

type HeaderProps = {
  navLabels: UiText["layout"]["nav"];
};

export const Header = ({ navLabels }: HeaderProps) => (
  <AutoHideHeader>
    <Container>
      <div className={styles.bar}>
        <HomeLink />
        <Nav labels={navLabels} />
      </div>
    </Container>
  </AutoHideHeader>
);
