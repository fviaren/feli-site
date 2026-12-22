import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// The resume as two A4 pages, which the PDF is saved from. Only English
// is built for production, so these run on the English version
const PRINT_PAGE = "/resume/print";

test("the print version of the resume stays out of search results", async ({
  page,
}) => {
  await page.goto(PRINT_PAGE);

  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex, nofollow",
  );
});

test("the print version of the resume has none of the site around it", async ({
  page,
}) => {
  await page.goto(PRINT_PAGE);

  await expect(page.getByRole("navigation")).toHaveCount(0);
  await expect(page.getByRole("contentinfo")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Skip to content" })).toHaveCount(
    0,
  );
  await expect(
    page.getByRole("heading", { level: 1, name: "Felicitas Viarenghi" }),
  ).toBeVisible();
});

// Each sheet has a fixed A4 height and hides what doesn't fit, so text
// that grows past the bottom would be cut off without any error. Each
// column's content, plus its bottom padding, has to end within the sheet
test("everything on the print version of the resume fits on its page", async ({
  page,
}) => {
  await page.goto(PRINT_PAGE);
  await page.evaluate(() => document.fonts.ready);

  const sheets = await page.evaluate(() =>
    [...document.querySelectorAll("main > div")].map((sheet) => {
      const { top, height } = sheet.getBoundingClientRect();
      // The sidebar and main column, inside the row below the header band
      const columns = [...sheet.querySelectorAll(":scope > div > div")].map(
        (column) => {
          const contentBottom = Math.max(
            ...[...column.children].map(
              (child) => child.getBoundingClientRect().bottom,
            ),
          );
          const padding = parseFloat(getComputedStyle(column).paddingBottom);

          return Math.ceil(contentBottom + padding - top);
        },
      );

      return { height: Math.round(height), columns };
    }),
  );

  expect(sheets).toHaveLength(2);
  for (const { height, columns } of sheets) {
    // A4 at the browser's 96 pixels to the inch
    expect(height).toBe(1123);
    expect(columns).toHaveLength(2);
    for (const bottom of columns) {
      expect(bottom).toBeLessThanOrEqual(height);
    }
  }
});

test("the print version of the resume has no detectable accessibility issues", async ({
  page,
}) => {
  test.slow();
  await page.goto(PRINT_PAGE);

  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(
    violations.map(({ id, nodes }) => ({
      id,
      targets: nodes.map(({ target }) => target.join(" ")),
    })),
  ).toEqual([]);
});

// "This website" points at nothing in a PDF, so on paper the site has its
// own name, with its address
test("the print version of the resume names the site with its address", async ({
  page,
}) => {
  await page.goto(PRINT_PAGE);

  await expect(
    page.getByRole("heading", { level: 3, name: "My website" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 3, name: "This website" }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "felicitasviarenghi.com" }),
  ).toHaveCount(2);
});
