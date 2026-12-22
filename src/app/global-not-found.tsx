import type { Metadata } from "next";
import { Document } from "@/components/layout/Document/Document";
import { SiteFrame } from "@/components/layout/SiteFrame/SiteFrame";
import { NotFoundMessage } from "@/components/ui/NotFoundMessage/NotFoundMessage";
import { FULL_NAME } from "@/content/profile";
import { SITE_METADATA } from "./site-metadata";
import "./globals.css";

// The site's only 404 page, for any address that matches no page,
// including an unknown language or project (dynamicParams = false). The
// root layout sits inside [lang], so without this Next.js would answer
// with an empty shell that only JavaScript fills in. Next.js serves this
// page without any layout, so it brings its own document, styles and
// metadata. The title template comes from a layout, so the full title is
// written out here
export const metadata: Metadata = {
  ...SITE_METADATA,
  title: `Page not found | ${FULL_NAME}`,
};

const GlobalNotFound = () => (
  <Document lang="en">
    <SiteFrame lang="en">
      <NotFoundMessage />
    </SiteFrame>
  </Document>
);

export default GlobalNotFound;
