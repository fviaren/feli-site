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
