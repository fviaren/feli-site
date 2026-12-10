import { expect, test } from "@playwright/test";
import { PAGES } from "./pages";

const SITE_URL = "https://www.felicitasviarenghi.com";

for (const path of PAGES) {
  test(`${path} has a link preview of its own`, async ({ page }) => {
    await page.goto(path);
    const meta = (property: string) =>
      page.locator(`meta[property="${property}"]`);

    // Its own title, not one inherited from the layout
    await expect(meta("og:title")).toHaveAttribute(
      "content",
      await page.title(),
    );
    await expect(meta("og:site_name")).toHaveAttribute(
      "content",
      "Felicitas Viarenghi",
    );
    // A full address on the live domain, since the apps that fetch the
    // image don't know which site the page came from
    await expect(meta("og:image")).toHaveAttribute(
      "content",
      new RegExp(`^${SITE_URL}/opengraph-image`),
    );
  });
}

test("the preview image is a 1200 by 630 PNG", async ({ request }) => {
  const response = await request.get("/opengraph-image");
  const png = await response.body();

  expect(response.headers()["content-type"]).toBe("image/png");
  // A PNG keeps its width and height at bytes 16 to 23
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
});
