import { expect, test } from "@playwright/test";
import { NOT_FOUND_PAGE, PAGES } from "./pages";

// WCAG 1.4.10 Reflow: at 320px wide, which is also a 1280px screen zoomed
// to 400%, nothing should need scrolling sideways to be read
test.use({ viewport: { width: 320, height: 640 } });

for (const path of [...PAGES, NOT_FOUND_PAGE]) {
  test(`${path} fits a 320px wide screen`, async ({ page }) => {
    await page.goto(path);

    // The elements past the right edge, so a failure names the culprit.
    // Content inside something built to scroll sideways, like a carousel
    // track, is meant to be there
    const overflowing = await page.evaluate(() => {
      const width = document.documentElement.clientWidth;
      const isInSideScroller = (element: Element): boolean => {
        const parent = element.parentElement;
        if (!parent) {
          return false;
        }
        const { overflowX } = getComputedStyle(parent);
        return overflowX === "auto" || overflowX === "scroll"
          ? true
          : isInSideScroller(parent);
      };

      return [...document.body.querySelectorAll("*")]
        .filter((element) => {
          const box = element.getBoundingClientRect();
          // Half a pixel of slack for subpixel rounding
          return (
            box.width > 0 &&
            box.right > width + 0.5 &&
            !isInSideScroller(element)
          );
        })
        .map((element) => {
          const text = element.textContent?.trim().slice(0, 40);
          return `<${element.tagName.toLowerCase()} class="${element.getAttribute("class")}"> ${text}`;
        });
    });

    expect(overflowing).toEqual([]);
    // And the page itself, in case something sticks out without a box
    // of its own, like a long word overflowing its line
    const scrollWidth = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    expect(scrollWidth).toBeLessThanOrEqual(320);
  });
}
