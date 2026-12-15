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

// The dark mode filter puts the drawing on its own layer, which painted
// over the Close button before it and took its clicks
test("the Close button can be clicked over a drawing in dark mode", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/beyond-code");
  const dialog = page.getByRole("dialog", { name: "Well-being" });

  await page
    .getByRole("button", { name: "Read more about Well-being" })
    .click();
  await expect(dialog).toBeVisible();

  await dialog.getByRole("button", { name: "Close" }).click({ timeout: 5000 });
  await expect(dialog).toBeHidden();
});
