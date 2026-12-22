import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container/Container";
import { Footer } from "@/components/layout/Footer/Footer";
import { Header } from "@/components/layout/Header/Header";
import { NavigationFocus } from "@/components/layout/NavigationFocus/NavigationFocus";
import { SkipLink } from "@/components/layout/SkipLink/SkipLink";
import type { Locale } from "@/content/locale";
import { getUi } from "@/content/ui";
import styles from "./SiteFrame.module.css";

const MAIN_ID = "main";

type SiteFrameProps = {
  lang: Locale;
  children: ReactNode;
};

// The header, main area and footer around each page of the site. Shared by
// the site's layout and the 404 page for unknown addresses, which Next.js
// renders without any layout
export const SiteFrame = ({ lang, children }: SiteFrameProps) => {
  const { layout } = getUi(lang);

  return (
    <>
      <SkipLink targetId={MAIN_ID} label={layout.skipLink} />
      <Header lang={lang} navLabels={layout.nav} />
      <main id={MAIN_ID} className={styles.main}>
        <Container>{children}</Container>
      </main>
      <Footer copyright={layout.copyright} />
      <NavigationFocus containerId={MAIN_ID} />
    </>
  );
};
