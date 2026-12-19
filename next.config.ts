import type { NextConfig } from "next";
import { LOCALES } from "./src/content/locale";

const nextConfig: NextConfig = {
  experimental: {
    // For app/global-not-found.tsx, the 404 page for addresses that match
    // no page (ADR 0011). In 16.4.6 the production build uses the file even
    // without it, but the development server doesn't. Experimental, so the
    // 404 tests run without JavaScript and catch a change on each upgrade
    globalNotFound: true,
  },
  // Every page lives under app/[lang]. English is served at the plain
  // addresses, like /about, so links shared before other languages existed
  // keep working. afterFiles runs after static files and fixed routes, like
  // the icons, sitemap and resume PDF, so those are served as they are
  rewrites: async () => ({
    beforeFiles: [],
    afterFiles: [
      // The other languages keep their prefix. Listed first, or the English
      // rule would turn /es/about into /en/es/about
      ...LOCALES.filter((lang) => lang !== "en").map((lang) => ({
        source: `/${lang}/:path*`,
        destination: `/${lang}/:path*`,
      })),
      { source: "/:path*", destination: "/en/:path*" },
    ],
    fallback: [],
  }),
};

export default nextConfig;
