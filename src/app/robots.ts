import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/profile";

// Preview deployments aren't indexed, because Vercel sends them with a noindex header
const robots = (): MetadataRoute.Robots => ({
  rules: { userAgent: "*", allow: "/" },
  sitemap: `${SITE_URL}/sitemap.xml`,
});

export default robots;
