import type { Metadata } from "next";
import { Nunito, Quicksand } from "next/font/google";
import { Container } from "@/components/layout/Container/Container";
import { Header } from "@/components/layout/Header/Header";
import { SkipLink } from "@/components/layout/SkipLink/SkipLink";
import { Footer } from "@/components/layout/Footer/Footer";
import { NavigationFocus } from "@/components/layout/NavigationFocus/NavigationFocus";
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
  title: {
    default: "Felicitas Viarenghi",
    template: "%s | Felicitas Viarenghi",
  },
  description:
    "Frontend-leaning product engineer in Buenos Aires. I build web products in TypeScript and React.",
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
