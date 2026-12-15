import type { Metadata } from "next";
import { FULL_NAME, SITE_URL } from "@/content/profile";
import { alt, contentType, size } from "./opengraph-image";

// Shared by the root layout and global-not-found.tsx, which Next.js renders
// without the layout, so it doesn't inherit the layout's metadata
export const SITE_METADATA = {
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
    // Listed here rather than left to opengraph-image.tsx, which only adds
    // itself to the metadata of its own segment, the app root. Pages get
    // theirs from the [lang] layout, whose openGraph replaces the root's
    // whole, images included
    images: [{ url: "/opengraph-image", ...size, alt, type: contentType }],
  },
} satisfies Metadata;
