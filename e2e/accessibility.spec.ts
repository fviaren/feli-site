import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { NOT_FOUND_PAGE, PAGES } from "./pages";

const ALL_PAGES = [...PAGES, NOT_FOUND_PAGE];

const expectNoViolations = async (page: Page) => {
  // Three times the usual limit. axe opens a page of its own and checks
  // every element, and on a long page like Beyond code that took about
  // 25 seconds when the other test workers kept the machine busy. A
  // violation still fails at once; only the time allowed changes
  test.slow();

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

// WCAG 2.2 lets a target be smaller than 24px when it has room around it,
// which is why axe passes them, but under 24px is small for a thumb. Links
// inside a sentence are left out: they're as tall as the text around them
test.describe("tap targets on a phone", () => {
  test.use({ viewport: { width: 375, height: 700 } });

  for (const path of ALL_PAGES) {
    test(`${path} has links and buttons at least 24px each way`, async ({
      page,
    }) => {
      await page.goto(path);
      // The Read more buttons appear once the cards have measured their
      // text, so they're waited for, or they'd be missed
      if (path === "/beyond-code") {
        await expect(
          page.getByRole("button", { name: /^Read more about/ }).first(),
        ).toBeVisible();
      }

      const small = await page.evaluate(() =>
        [...document.querySelectorAll("a, button")]
          .filter((target) => {
            const box = target.getBoundingClientRect();
            const isShown = box.width > 0 && !target.closest("dialog");
            const isInSentence =
              getComputedStyle(target).display === "inline" &&
              target.parentElement?.closest("p") !== null;
            return (
              isShown && !isInSentence && (box.width < 24 || box.height < 24)
            );
          })
          .map((target) => {
            const box = target.getBoundingClientRect();
            return `${target.textContent?.trim()} (${Math.round(box.width)}x${Math.round(box.height)})`;
          }),
      );
      expect(small).toEqual([]);
    });
  }
});
