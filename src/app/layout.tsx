import type { Metadata } from "next";
import { Nunito, Quicksand } from "next/font/google";
import { Container } from "@/components/layout/Container/Container";
import { Header } from "@/components/layout/Header/Header";
import { SkipLink } from "@/components/layout/SkipLink/SkipLink";
import { Footer } from "@/components/layout/Footer/Footer";
import { NavigationFocus } from "@/components/layout/NavigationFocus/NavigationFocus";
import { FULL_NAME, SITE_URL } from "@/content/profile";
import "./globals.css";
import styles from "./layout.module.css";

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

export const metadata: Metadata = {
  // Each page sets its own canonical link rather than this layout, because
  // metadata merges shallowly. One set here would be inherited by every
  // page that doesn't set its own, all pointing at the home page
  metadataBase: new URL(SITE_URL),
  title: {
    default: FULL_NAME,
    template: `%s | ${FULL_NAME}`,
  },
  description:
    "Frontend-leaning product engineer in Buenos Aires. I build web products in TypeScript and React.",
  // Only the fields every page shares. Next.js fills the preview's title and
  // description from each page's own. A title here would be inherited by
  // every page that doesn't set its own openGraph, labelling them all like
  // the home page
  openGraph: {
    siteName: FULL_NAME,
    type: "website",
    locale: "en_US",
  },
};

const RootLayout = ({ children }: LayoutProps<"/">) => (
  <html lang="en" className={`${nunito.variable} ${quicksand.variable}`}>
    <body>
      <SkipLink targetId={MAIN_ID} />
      <Header />
      <main id={MAIN_ID} className={styles.main}>
        <Container>{children}</Container>
      </main>
      <Footer />
      <NavigationFocus containerId={MAIN_ID} />
    </body>
  </html>
);

export default RootLayout;
