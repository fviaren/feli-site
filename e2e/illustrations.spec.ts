import { expect, type Page, test } from "@playwright/test";

// The interest drawings are black ink on a transparent background
const getLineFilter = (page: Page) =>
  page
    .getByRole("img", { name: /^Ink drawing of a lotus/ })
    .evaluate((image) => getComputedStyle(image).filter);

test("the drawings' lines turn light in dark mode", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/beyond-code");

  expect(await getLineFilter(page)).toContain("invert(1)");
});

test("the drawings stay black on white when printed", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark", media: "print" });
  await page.goto("/beyond-code");

  expect(await getLineFilter(page)).toBe("none");
});
