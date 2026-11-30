import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
  "/",
  "/about",
  "/projects",
  "/projects/this-website",
  "/beyond-code",
  "/resume",
  "/not-a-page",
];

// Dark mode has its own colors, so contrast has to pass in both
for (const colorScheme of ["light", "dark"] as const) {
  test.describe(`${colorScheme} mode`, () => {
    test.use({ colorScheme });

    for (const path of PAGES) {
      test(`${path} has no detectable accessibility issues`, async ({
        page,
      }) => {
        await page.goto(path);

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
      });
    }
  });
}
