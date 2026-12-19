import type { ReactNode } from "react";
import { Nunito, Quicksand } from "next/font/google";
import { Container } from "@/components/layout/Container/Container";
import { Footer } from "@/components/layout/Footer/Footer";
import { Header } from "@/components/layout/Header/Header";
import { NavigationFocus } from "@/components/layout/NavigationFocus/NavigationFocus";
import { SkipLink } from "@/components/layout/SkipLink/SkipLink";
import type { Locale } from "@/content/locale";
import { getUi } from "@/content/ui";
import styles from "./Document.module.css";

// Self-hosted at build time, so visitors' browsers make no requests to Google
// and the fallback is size-matched, which avoids layout shift as fonts load
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
});

const MAIN_ID = "main";

type DocumentProps = {
  /** The page's language, for screen reader pronunciation and translation */
  lang: Locale;
  children: ReactNode;
};

// The whole HTML document around a page. Shared by the root layout and the
// 404 page for unknown addresses, which Next.js renders without any layout
export const Document = ({ lang, children }: DocumentProps) => {
  const { layout } = getUi(lang);

  return (
    <html lang={lang} className={`${nunito.variable} ${quicksand.variable}`}>
      <body>
        <SkipLink targetId={MAIN_ID} label={layout.skipLink} />
        <Header lang={lang} navLabels={layout.nav} />
        <main id={MAIN_ID} className={styles.main}>
          <Container>{children}</Container>
        </main>
        <Footer copyright={layout.copyright} />
        <NavigationFocus containerId={MAIN_ID} />
      </body>
    </html>
  );
};
