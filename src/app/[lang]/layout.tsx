import type { Metadata } from "next";
import { Document } from "@/components/layout/Document/Document";
import { LOCALES } from "@/content/locale";
import { readLocale } from "./read-locale";
import { SITE_METADATA } from "../site-metadata";
import "../globals.css";

export const metadata: Metadata = SITE_METADATA;

// Only the languages in LOCALES exist; anything else is a 404
export const dynamicParams = false;

export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

const RootLayout = async ({ children, params }: LayoutProps<"/[lang]">) => {
  const lang = await readLocale(params);

  return <Document lang={lang}>{children}</Document>;
};

export default RootLayout;
