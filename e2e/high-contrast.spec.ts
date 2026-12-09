import { expect, type Locator, type Page, test } from "@playwright/test";

// Windows high contrast mode, where the browser replaces the site's colours
// with the reader's own and paints every background in the page colour.
// Anything drawn only with a background disappears. Chromium is the only
// engine Playwright can emulate it in, and Chrome and Edge are where
// Windows readers use it
test.use({ forcedColors: "active" });
test.skip(
  ({ browserName }) => browserName !== "chromium",
  "Only Chromium emulates forced colours",
);

const getPageColor = (page: Page) =>
  page.evaluate(() => getComputedStyle(document.body).backgroundColor);

const getBackground = (element: Locator, pseudo: "::before" | "::after") =>
  element.evaluate(
    (node, pseudoElement) =>
      getComputedStyle(node, pseudoElement).backgroundColor,
    pseudo,
  );

test("the current carousel dot stays filled", async ({ page }) => {
  await page.goto("/beyond-code");
  const dots = page.getByRole("button", { name: /^Image \d+ of \d+$/ });
  const current = dots.and(page.locator("[aria-current]")).first();
  const other = dots.and(page.locator(":not([aria-current])")).first();

  // Filled with the same colour as its ring, unlike the empty ones
  const currentDot = await current.evaluate((node) => {
    const style = getComputedStyle(node, "::before");
    return { fill: style.backgroundColor, ring: style.borderTopColor };
  });
  expect(currentDot.fill).toBe(currentDot.ring);
  expect(await getBackground(other, "::before")).not.toBe(currentDot.fill);
});

test("the timeline keeps its line and dots", async ({ page }) => {
  await page.goto("/beyond-code");
  const pageColor = await getPageColor(page);
  const places = page
    .getByRole("list")
    .filter({ has: page.getByText("Berlin, Germany", { exact: true }) })
    .getByRole("listitem");

  for (const place of [places.first(), places.last()]) {
    expect(await getBackground(place, "::before")).not.toBe(pageColor);
    expect(await getBackground(place, "::after")).not.toBe(pageColor);
  }
  // Where I live now stands out from the other stops
  expect(await getBackground(places.last(), "::before")).not.toBe(
    await getBackground(places.first(), "::before"),
  );
});

test("the Read more dialog has a visible edge", async ({ page }) => {
  await page.goto("/beyond-code");
  await page
    .getByRole("button", { name: "Read more about Well-being" })
    .click();
  const dialog = page.getByRole("dialog", { name: "Well-being" });
  await expect(dialog).toBeVisible();

  // The box inside, around the picture and text. Found by the picture,
  // not by position: the Close button's wrapper comes before it
  const box = await dialog
    .locator("div", { has: page.getByRole("img") })
    .first()
    .evaluate((node) => {
      const style = getComputedStyle(node);
      return {
        edge: style.outlineStyle === "none" ? null : style.outlineColor,
        fill: style.backgroundColor,
      };
    });
  expect(box.edge).not.toBeNull();
  expect(box.edge).not.toBe(box.fill);
});

test("the interest drawings keep their black lines on white", async ({
  page,
}) => {
  // With dark mode on, high contrast turns the frame black, so this shows
  // the frame is kept white
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/beyond-code");
  const drawing = page.getByRole("img", { name: /^Ink drawing of a lotus/ });

  // Black on white, like the drawing on paper, whatever the theme
  const frame = await drawing.evaluate((image) => ({
    surface: getComputedStyle(image.parentElement!).backgroundColor,
    filter: getComputedStyle(image).filter,
  }));
  expect(frame).toEqual({ surface: "rgb(255, 255, 255)", filter: "none" });
});
