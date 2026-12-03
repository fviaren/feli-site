import { expect, test } from "@playwright/test";

const PAGES = [
  "/",
  "/about",
  "/projects",
  "/projects/this-website",
  "/beyond-code",
  "/resume",
];

// A link to a missing #id still works, it just doesn't go anywhere, so
// nothing else would notice when a section is renamed
test("every link to a part of a page points to something", async ({ page }) => {
  const targets = new Set<string>();
  for (const path of PAGES) {
    await page.goto(path);
    const hrefs = await page
      .locator('a[href*="#"]')
      .evaluateAll((links) =>
        links.map((link) => (link as HTMLAnchorElement).href),
      );
    for (const href of hrefs) {
      const url = new URL(href);
      if (url.origin === new URL(page.url()).origin) {
        targets.add(`${url.pathname}${url.hash}`);
      }
    }
  }

  expect(targets.size).toBeGreaterThan(0);
  for (const target of targets) {
    const [path, id] = target.split("#");
    await page.goto(path);
    await expect(page.locator(`[id="${id}"]`), target).toHaveCount(1);
  }
});
