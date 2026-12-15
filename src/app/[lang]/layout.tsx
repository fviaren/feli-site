import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Document } from "@/components/layout/Document/Document";
import { isLocale, LOCALES } from "@/content/locale";
import { SITE_METADATA } from "../site-metadata";
import "../globals.css";

export const metadata: Metadata = SITE_METADATA;

// Only the languages in LOCALES exist; anything else is a 404
export const dynamicParams = false;

export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

const RootLayout = async ({ children, params }: LayoutProps<"/[lang]">) => {
  const { lang } = await params;

  // Never true with dynamicParams = false, but params are typed as plain
  // strings, and this narrows lang to a Locale for the document
  if (!isLocale(lang)) {
    notFound();
  }

  return <Document lang={lang}>{children}</Document>;
};

export default RootLayout;
