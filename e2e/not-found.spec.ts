import { expect, test } from "@playwright/test";

// Without JavaScript, so the test sees the HTML the server sends. An empty
// shell that JavaScript fills in afterwards looks the same once it has
// run, so a test with JavaScript would pass either way
test.use({ javaScriptEnabled: false });

const UNKNOWN_ADDRESSES = [
  "/not-a-page",
  "/projects/not-a-project",
  // Only English, at the plain addresses: no second copy under /en
  "/en/about",
  // A draft language, which only development and previews show
  "/es",
  "/a/b/c",
];

for (const path of UNKNOWN_ADDRESSES) {
  test(`${path} is a 404 page in the HTML itself`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(404);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(
      page.getByRole("heading", { level: 1, name: "Page not found" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Go to the home page" }),
    ).toBeVisible();
  });
}
