import { expect, type Locator, type Page, test } from "@playwright/test";
import { NOT_FOUND_PAGE, PAGES } from "./pages";

// WCAG 1.4.12 Text Spacing: people who need more room between lines,
// letters or words set it with their own stylesheet or a browser
// extension. At these values, no text should be cut off or overlap
const TEXT_SPACING = `
  * {
    line-height: 1.5 !important;
    letter-spacing: 0.12em !important;
    word-spacing: 0.16em !important;
  }
  p {
    margin-bottom: 2em !important;
  }
`;

const applyTextSpacing = (page: Page) =>
  page.addStyleTag({ content: TEXT_SPACING });

// The two ways extra spacing breaks text, each listed so a failure names
// the culprit.
// Cut off: a box that hides what doesn't fit, with more than fits. Two are
// meant to be there: text hidden for screen readers only, and the
// two-line interest text, as long as its "Read more" button, which opens
// the full text, has appeared
const findCutOffText = (scope: Locator) =>
  scope.evaluate((root) =>
    [root, ...root.querySelectorAll("*")]
      .filter((element) => {
        const style = getComputedStyle(element);
        const hides = [style.overflowX, style.overflowY].some(
          (overflow) => overflow === "hidden" || overflow === "clip",
        );
        // 1px of slack for subpixel rounding
        const overflows =
          element.scrollHeight > element.clientHeight + 1 ||
          element.scrollWidth > element.clientWidth + 1;
        const isScreenReaderOnly = style.clipPath === "inset(50%)";
        const isClampedWithReadMore =
          style.webkitLineClamp !== "none" &&
          element.nextElementSibling?.tagName === "BUTTON";
        return (
          hides && overflows && !isScreenReaderOnly && !isClampedWithReadMore
        );
      })
      .map((element) => {
        const text = element.textContent?.trim().slice(0, 40);
        return `<${element.tagName.toLowerCase()} class="${element.getAttribute("class")}"> ${text}`;
      }),
  );

// Overlapping: lines of text drawn over each other, which is what a box
// with a fixed height does when its text grows past it. Measures the lines
// themselves, since boxes can overlap harmlessly, like a margin spilling out
const findOverlappingText = (scope: Locator) =>
  scope.evaluate((root) => {
    // Hidden on purpose: screen reader text, and the lines past the clamp
    const isHiddenOnPurpose = (element: Element | null): boolean => {
      if (!element || element === root) {
        return false;
      }
      const style = getComputedStyle(element);
      return (
        style.clipPath === "inset(50%)" ||
        style.webkitLineClamp !== "none" ||
        isHiddenOnPurpose(element.parentElement)
      );
    };

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const lines: { text: string; box: DOMRect }[] = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent?.trim();
      if (!text || isHiddenOnPurpose(node.parentElement)) {
        continue;
      }
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const box of range.getClientRects()) {
        if (box.width > 0 && box.height > 0) {
          lines.push({ text: text.slice(0, 30), box });
        }
      }
    }

    // More than 2px each way, so lines that merely touch don't count
    const overlap = (a: DOMRect, b: DOMRect) =>
      Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 &&
      Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2;

    return lines.flatMap((a, i) =>
      lines
        .slice(i + 1)
        .filter((b) => overlap(a.box, b.box))
        .map((b) => `"${a.text}" overlaps "${b.text}"`),
    );
  });

const VIEWPORTS = [
  { name: "desktop", width: 1280, height: 720 },
  { name: "phone", width: 375, height: 700 },
] as const;

for (const { name, width, height } of VIEWPORTS) {
  test.describe(`text spacing on ${name}`, () => {
    test.use({ viewport: { width, height } });

    for (const path of [...PAGES, NOT_FOUND_PAGE]) {
      test(`${path} keeps all its text`, async ({ page }) => {
        await page.goto(path);
        await applyTextSpacing(page);

        // Polled: the interest cards measure their text after the new
        // spacing has laid it out, then add their "Read more" button
        const body = page.locator("body");
        await expect.poll(() => findCutOffText(body)).toEqual([]);
        await expect.poll(() => findOverlappingText(body)).toEqual([]);
      });
    }

    test("the Read more dialog keeps all its text", async ({ page }) => {
      await page.goto("/beyond-code");
      await applyTextSpacing(page);
      await page
        .getByRole("button", { name: "Read more about Well-being" })
        .click();
      const dialog = page.getByRole("dialog", { name: "Well-being" });
      await expect(dialog).toBeVisible();

      await expect.poll(() => findCutOffText(dialog)).toEqual([]);
      await expect.poll(() => findOverlappingText(dialog)).toEqual([]);
    });
  });
}
