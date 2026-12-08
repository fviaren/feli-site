import { expect, type Page, test } from "@playwright/test";
import { PAGES } from "./pages";

// A phone, where the header takes the most room. No slide, so each check
// doesn't depend on how far an animation got
test.use({ viewport: { width: 375, height: 700 }, reducedMotion: "reduce" });

const getHeader = (page: Page) => page.getByRole("banner");

// The header publishes its height once its component runs in the browser,
// and that's also when it starts listening for scrolls. Scrolling earlier
// would go unnoticed, and make the tests depend on timing
const openPage = async (page: Page, path: string) => {
  await page.goto(path);
  await page.waitForFunction(() =>
    document.documentElement.style.getPropertyValue("--header-height"),
  );
};

// Instant, unlike a mouse wheel, whose scrolling Chromium animates: a
// wheel scroll could still be moving the page when the next step starts
const scrollBy = (page: Page, y: number) =>
  page.evaluate((distance) => window.scrollBy(0, distance), y);

// 360px is one of the most common phone widths. Checked 20px narrower, so
// a phone whose font renders a little wider still fits. The current page's
// link is bold and so wider, which is why each page is checked
test.describe("menu on a 360px phone", () => {
  test.use({ viewport: { width: 340, height: 700 } });

  for (const path of PAGES) {
    test(`${path} keeps the menu on one row`, async ({ page }) => {
      await page.goto(path);
      const links = getHeader(page).getByRole("navigation").getByRole("link");

      const tops = await links.evaluateAll((elements) =>
        elements.map((link) => Math.round(link.getBoundingClientRect().top)),
      );
      expect(new Set(tops).size).toBe(1);
    });
  }
});

test.describe("header", () => {
  test("hides on a scroll down and comes back on a scroll up", async ({
    page,
  }) => {
    await openPage(page, "/beyond-code");
    const header = getHeader(page);
    await expect(header).toBeInViewport();

    await scrollBy(page, 800);
    await expect(header).not.toBeInViewport();

    await scrollBy(page, -100);
    await expect(header).toBeInViewport();
  });

  test("stays visible while one of its links has focus", async ({ page }) => {
    await openPage(page, "/beyond-code");
    const header = getHeader(page);
    await scrollBy(page, 800);
    await expect(header).not.toBeInViewport();

    // Without scrolling, so only the focus can bring the header back
    await header
      .getByRole("link", { name: "Resume" })
      .evaluate((link: HTMLElement) => link.focus({ preventScroll: true }));
    await expect(header).toBeInViewport();
  });

  // Chrome focuses a link when it's clicked or tapped, and the header stays
  // on screen across pages, so the focus would stay in it
  test("still hides after a nav link was used to change page", async ({
    page,
  }) => {
    await openPage(page, "/about");
    const header = getHeader(page);
    await header.getByRole("link", { name: "Beyond code" }).click();
    await expect(page).toHaveURL(/\/beyond-code$/);

    await scrollBy(page, 800);
    await expect(header).not.toBeInViewport();
  });

  // A #link scrolls its target to the top edge, where the header sits.
  // (Chrome scrolls a focused item to the middle of the screen, so focus
  // alone wouldn't show the problem there, but Firefox and Safari don't)
  test("doesn't cover the target of a #link higher up the page", async ({
    page,
  }) => {
    await openPage(page, "/beyond-code");
    const header = getHeader(page);
    await scrollBy(page, 5000);
    // Both jumps within one frame would reach the page as a single scroll,
    // from the top down to the heading, and keep the header hidden
    await expect(header).not.toBeInViewport();

    // Going up the page brings the header back
    await page.evaluate(() => {
      location.hash = "art";
    });
    await expect(header).toBeInViewport();

    const headerBox = await header.boundingBox();
    const targetBox = await page.locator("#art").boundingBox();
    expect(targetBox?.y).toBeGreaterThanOrEqual(
      (headerBox?.y ?? 0) + (headerBox?.height ?? 0),
    );
  });
});
