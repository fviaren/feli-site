import { expect, test } from "@playwright/test";

// A phone held sideways (a Pixel 9 Pro, with the address bar showing),
// where the height runs out first
test.use({ viewport: { width: 915, height: 360 } });

test("each carousel fits the screen, controls included", async ({ page }) => {
  await page.goto("/beyond-code");
  const carousels = page.locator('[aria-roledescription="carousel"]');
  await expect(carousels).toHaveCount(2);

  for (const carousel of await carousels.all()) {
    const box = await carousel.boundingBox();
    expect(box?.height).toBeLessThanOrEqual(360);
  }
});

test("the Read more text gets most of the dialog", async ({ page }) => {
  await page.goto("/beyond-code");
  await page
    .getByRole("button", { name: "Read more about Well-being" })
    .click();
  const dialog = page.getByRole("dialog", { name: "Well-being" });
  await expect(dialog).toBeVisible();

  // The height of the area the text scrolls in, which the picture shares
  // the dialog with
  const textHeight = await dialog
    .getByRole("heading", { name: "Well-being" })
    .evaluate((heading) => {
      let element = heading.parentElement;
      while (element && getComputedStyle(element).overflowY !== "auto") {
        element = element.parentElement;
      }
      return element?.clientHeight ?? 0;
    });
  expect(textHeight).toBeGreaterThanOrEqual(360 / 2);
});
