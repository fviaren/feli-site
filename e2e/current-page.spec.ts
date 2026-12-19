import { expect, test } from "@playwright/test";

// Opens each address directly, as from a shared link or a reload. After a
// click in the menu the mark was right even when the page's HTML was wrong
const CURRENT = [
  { path: "/", link: "Felicitas", state: "page" },
  { path: "/about", link: "About", state: "page" },
  { path: "/projects", link: "Projects", state: "page" },
  { path: "/projects/ombukeep", link: "Projects", state: "true" },
  { path: "/beyond-code", link: "Beyond code", state: "page" },
  { path: "/resume", link: "Resume", state: "page" },
];

for (const { path, link, state } of CURRENT) {
  test(`${path} is marked in the header when opened directly`, async ({
    page,
  }) => {
    await page.goto(path);
    const current = page.getByRole("banner").locator("[aria-current]");

    // The only one marked, so no other link claims to be the current page
    await expect(current).toHaveCount(1);
    await expect(current).toHaveText(link);
    await expect(current).toHaveAttribute("aria-current", state);
  });
}
