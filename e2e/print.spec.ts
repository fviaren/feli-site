import { expect, test } from "@playwright/test";

// A printed or saved-as-PDF resume keeps only the resume: the site's
// navigation and the download button do nothing on paper. Where the pages
// break still needs a look at the PDF itself
test("the printed Resume leaves out the site around it", async ({ page }) => {
  await page.goto("/resume");
  await page.emulateMedia({ media: "print" });

  await expect(page.getByRole("banner")).toBeHidden();
  await expect(page.getByRole("contentinfo")).toBeHidden();
  await expect(
    page.getByRole("link", { name: "Skip to content", includeHidden: true }),
  ).toBeHidden();
  await expect(
    page.getByRole("link", { name: /Download resume/ }),
  ).toBeHidden();

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Experience", exact: true }),
  ).toBeVisible();
});
