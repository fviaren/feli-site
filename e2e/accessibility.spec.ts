import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { NOT_FOUND_PAGE, PAGES } from "./pages";

const ALL_PAGES = [...PAGES, NOT_FOUND_PAGE];

const expectNoViolations = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  // Rule ids and elements read better in a failure than the full report
  expect(
    violations.map(({ id, nodes }) => ({
      id,
      targets: nodes.map(({ target }) => target.join(" ")),
    })),
  ).toEqual([]);
};

// Dark mode has its own colors, so contrast has to pass in both
for (const colorScheme of ["light", "dark"] as const) {
  test.describe(`${colorScheme} mode`, () => {
    test.use({ colorScheme });

    for (const path of ALL_PAGES) {
      test(`${path} has no detectable accessibility issues`, async ({
        page,
      }) => {
        await page.goto(path);
        await expectNoViolations(page);
      });
    }
  });
}

// The phone layout has its own navigation and spacing, so it can break
// things the desktop one doesn't, like tap target sizes. Light mode only:
// the colors don't change with the width, and dark mode is checked above
test.describe("phone width", () => {
  test.use({ viewport: { width: 375, height: 700 } });

  for (const path of ALL_PAGES) {
    test(`${path} has no detectable accessibility issues`, async ({ page }) => {
      await page.goto(path);
      await expectNoViolations(page);
    });
  }
});

// Landmarks mark a page's main areas, for jumping between them. A section
// named after its heading became one too, so NVDA read every section name
// twice, as a region and as its heading. On Beyond code, only the two
// carousels are regions
test("sections aren't announced as regions", async ({ page }) => {
  await page.goto("/beyond-code");

  await expect(page.getByRole("region")).toHaveCount(2);
  await expect(
    page
      .getByRole("region")
      .and(page.locator('[aria-roledescription="carousel"]')),
  ).toHaveCount(2);
});

// Safari stops announcing a list as a list once its bullets are hidden,
// unless it's in a nav or says role="list". Playwright works out roles on
// its own rather than asking Safari, so this checks the rule, not what
// VoiceOver says
for (const path of ALL_PAGES) {
  test(`${path} marks its bulletless lists as lists`, async ({ page }) => {
    await page.goto(path);

    const unmarked = await page.evaluate(() =>
      [...document.querySelectorAll("ul, ol")]
        .filter(
          (list) =>
            getComputedStyle(list).listStyleType === "none" &&
            !list.closest("nav") &&
            list.getAttribute("role") !== "list",
        )
        .map(
          (list) => `<${list.tagName.toLowerCase()} class="${list.className}">`,
        ),
    );
    expect(unmarked).toEqual([]);
  });
}
