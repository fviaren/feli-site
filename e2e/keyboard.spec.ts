import { expect, type Page, test } from "@playwright/test";

// The section around each carousel is a region with the same name, so
// narrow it down to the carousel itself
const getCarousel = (page: Page, name: string) =>
  page
    .getByRole("region", { name })
    .and(page.locator('[aria-roledescription="carousel"]'));

test.describe("skip link", () => {
  test("is the first tab stop and skips past the navigation", async ({
    page,
    browserName,
  }) => {
    // Safari's Tab skips links unless a setting is on, and Option+Tab, which
    // reaches them on a Mac, does nothing in Playwright's WebKit. Checked by
    // hand in Safari instead
    test.skip(browserName === "webkit", "WebKit's Tab key skips links");
    await page.goto("/about");

    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Skip to content" }),
    ).toBeFocused();

    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    // The next tab stop is inside the page content, not back in the header
    await expect(page.locator("main").locator(":focus")).toHaveCount(1);
  });
});

// A link to another page swaps the content without a full page load
test.describe("changing page", () => {
  test("starts the new page at its heading, not in the header", async ({
    page,
  }) => {
    await page.goto("/about");
    await page
      .getByRole("banner")
      .getByRole("link", { name: "Beyond code" })
      .press("Enter");
    await expect(page).toHaveURL(/\/beyond-code$/);

    await expect(
      page.getByRole("heading", { level: 1, name: "Life beyond code" }),
    ).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.locator("main").locator(":focus")).toHaveCount(1);
  });
});

test.describe("carousel", () => {
  // Instant scrolling, so the current slide doesn't depend on animation timing
  test.use({ reducedMotion: "reduce" });

  test("moves between images with the arrow, Home and End keys", async ({
    page,
  }) => {
    await page.goto("/beyond-code");
    const carousel = getCarousel(page, "Drawings and paintings");
    const imageIn = (slide: string) =>
      carousel
        .getByRole("group", { name: slide, exact: true })
        .getByRole("button");

    await imageIn("1 of 8").focus();

    await page.keyboard.press("ArrowRight");
    await expect(imageIn("2 of 8")).toBeFocused();

    await page.keyboard.press("End");
    await expect(imageIn("8 of 8")).toBeFocused();

    // Pressed before the scroll has settled, and already at the end, so it
    // stays put instead of wrapping around or counting from a stale index
    await page.keyboard.press("ArrowRight");
    await expect(imageIn("8 of 8")).toBeFocused();

    await page.keyboard.press("Home");
    await expect(imageIn("1 of 8")).toBeFocused();
  });

  test("is a single tab stop, so Tab can leave it", async ({ page }) => {
    await page.goto("/beyond-code");
    const carousel = getCarousel(page, "Drawings and paintings");

    // Roving tabindex: only the current image is reachable with Tab
    await expect(
      carousel
        .getByRole("group")
        .getByRole("button")
        .and(page.locator('[tabindex="0"]')),
    ).toHaveCount(1);
  });

  test("opens the zoomed image and returns focus when it closes", async ({
    page,
  }) => {
    await page.goto("/beyond-code");
    const carousel = getCarousel(page, "Drawings and paintings");
    const image = carousel
      .getByRole("group", { name: "1 of 8", exact: true })
      .getByRole("button");
    const lightbox = page.getByRole("dialog", {
      name: "Drawings and paintings",
    });

    await image.focus();
    await page.keyboard.press("Enter");
    await expect(lightbox).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(lightbox).toBeHidden();
    await expect(image).toBeFocused();
  });

  test("shows the opened image from the moment it opens", async ({ page }) => {
    await page.goto("/beyond-code");
    const carousel = getCarousel(page, "Fluffy");
    const imageIn = (slide: string) =>
      carousel
        .getByRole("group", { name: slide, exact: true })
        .getByRole("button");

    // Zoom in on the first image and out again, so the lightbox has
    // already shown a picture
    await imageIn("1 of 10").press("Enter");
    await expect(page.getByRole("dialog", { name: "Fluffy" })).toBeVisible();
    await page.keyboard.press("Escape");

    await page.keyboard.press("ArrowRight");
    const second = imageIn("2 of 10");
    await expect(carousel.locator("[data-current]")).toHaveAttribute(
      "aria-label",
      "2 of 10",
    );

    // Reads the lightbox in the same instant the click opens it, before
    // React would get to render on its own
    const altWhenOpened = await second.evaluate((button: HTMLElement) => {
      button.click();
      return document.querySelector("dialog[open] img")?.getAttribute("alt");
    });
    expect(altWhenOpened).toBe(
      await second.getByRole("img").getAttribute("alt"),
    );
  });
});

// Smooth scrolling on, unlike the tests above: the bug only shows while a
// scroll is on its way
test("a dot marks its image right away, not each one passed", async ({
  page,
}) => {
  await page.goto("/beyond-code");
  const carousel = getCarousel(page, "Fluffy");
  // Records every dot that becomes the current one from here on
  await carousel.evaluate((element) => {
    const marked: string[] = [];
    (window as unknown as { marked: string[] }).marked = marked;
    new MutationObserver((records) => {
      for (const { target } of records) {
        if (target instanceof Element && target.hasAttribute("aria-current")) {
          marked.push(target.getAttribute("aria-label") ?? "");
        }
      }
    }).observe(element, {
      attributeFilter: ["aria-current"],
      subtree: true,
    });
  });

  await carousel.getByRole("button", { name: "Image 5 of 10" }).click();
  await expect(carousel.locator("[data-current]")).toHaveAttribute(
    "aria-label",
    "5 of 10",
  );
  // Once the scroll has settled too
  await expect
    .poll(() =>
      carousel
        .getByRole("group", { name: "5 of 10", exact: true })
        .evaluate(
          (slide) =>
            Math.abs(
              slide.getBoundingClientRect().left +
                slide.getBoundingClientRect().width / 2 -
                (slide.parentElement?.getBoundingClientRect().left ?? 0) -
                (slide.parentElement?.clientWidth ?? 0) / 2,
            ) < 2,
        ),
    )
    .toBe(true);

  expect(
    await page.evaluate(
      () => (window as unknown as { marked: string[] }).marked,
    ),
  ).toEqual(["Image 5 of 10"]);
});

test.describe("read more dialog", () => {
  test("opens, closes with Escape and with Close, and returns focus", async ({
    page,
  }) => {
    await page.goto("/beyond-code");
    // Long enough to be clamped on any screen width
    const button = page.getByRole("button", {
      name: "Read more about Well-being",
    });
    const dialog = page.getByRole("dialog", { name: "Well-being" });

    await button.focus();
    await page.keyboard.press("Enter");
    await expect(dialog).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();

    await page.keyboard.press("Enter");
    await dialog.getByRole("button", { name: "Close" }).press("Enter");
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();
  });
});

test("an unknown project shows the not found page", async ({ page }) => {
  const response = await page.goto("/projects/not-a-project");

  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "Page not found" }),
  ).toBeVisible();
});
