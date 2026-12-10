import { expect, test } from "@playwright/test";
import { PAGES } from "./pages";

const SITE_URL = "https://www.felicitasviarenghi.com";

// The live address, with no trailing slash on the home page, as Next.js
// writes it
const liveUrl = (path: string) => (path === "/" ? SITE_URL : SITE_URL + path);

for (const path of PAGES) {
  test(`${path} names its own live address as canonical`, async ({ page }) => {
    await page.goto(path);

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      liveUrl(path),
    );
  });
}

test("the sitemap lists every page", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const listed = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url);

  expect(listed.sort()).toEqual(PAGES.map(liveUrl).sort());
});

test("robots.txt points crawlers to the sitemap", async ({ request }) => {
  const text = await (await request.get("/robots.txt")).text();

  expect(text).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
});
