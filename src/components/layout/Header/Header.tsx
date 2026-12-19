import { Container } from "@/components/layout/Container/Container";
import { Nav } from "@/components/layout/Nav/Nav";
import type { Locale } from "@/content/locale";
import type { UiText } from "@/content/ui";
import { AutoHideHeader } from "./AutoHideHeader";
import { HomeLink } from "./HomeLink";
import styles from "./Header.module.css";

type HeaderProps = {
  lang: Locale;
  navLabels: UiText["layout"]["nav"];
};

export const Header = ({ lang, navLabels }: HeaderProps) => (
  <AutoHideHeader>
    <Container>
      <div className={styles.bar}>
        <HomeLink lang={lang} />
        <Nav lang={lang} labels={navLabels} />
      </div>
    </Container>
  </AutoHideHeader>
);
