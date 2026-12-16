import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/profile";
import { PROJECT_SLUGS } from "@/content/projects";

const PAGES = ["/", "/about", "/projects", "/beyond-code", "/resume"];

// Only the addresses. No last-modified dates, because nothing tracks them
// and a made-up date is worse than none, and no priority or change
// frequency, which Google ignores
const sitemap = (): MetadataRoute.Sitemap =>
  [...PAGES, ...PROJECT_SLUGS.map((slug) => `/projects/${slug}`)].map(
    (path) => ({ url: path === "/" ? SITE_URL : `${SITE_URL}${path}` }),
  );

export default sitemap;
