import type { ReactNode } from "react";
import { Nunito, Quicksand } from "next/font/google";
import type { Locale } from "@/content/locale";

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

type DocumentProps = {
  /** The page's language, for screen reader pronunciation and translation */
  lang: Locale;
  children: ReactNode;
};

// The HTML document around every page: language and fonts, and nothing
// visible. The site's header and footer are in SiteFrame, so a page that
// isn't part of the browsable site, like the printable resume, can leave
// them out
export const Document = ({ lang, children }: DocumentProps) => (
  <html lang={lang} className={`${nunito.variable} ${quicksand.variable}`}>
    <body>{children}</body>
  </html>
);
