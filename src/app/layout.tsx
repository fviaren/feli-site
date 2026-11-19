import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Container } from "@/components/layout/Container/Container";
import { Header } from "@/components/layout/Header/Header";
import { SkipLink } from "@/components/layout/SkipLink/SkipLink";
import { Footer } from "@/components/layout/Footer/Footer";
import "./globals.css";
import styles from "./layout.module.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const MAIN_ID = "main";

export const metadata: Metadata = {
  title: {
    default: "Felicitas Viarenghi",
    template: "%s | Felicitas Viarenghi",
  },
  description: "Portfolio of Felicitas Viarenghi, frontend and full stack developer.",
};

const RootLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <SkipLink targetId={MAIN_ID} />
        <Header />
        <main id={MAIN_ID} className={styles.main}>
          <Container>{children}</Container>
        </main>
        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;
