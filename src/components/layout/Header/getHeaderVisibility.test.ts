import { describe, expect, it } from "vitest";
import { getHeaderVisibility, SCROLL_THRESHOLD } from "./getHeaderVisibility";

const TOP_ZONE = 100;

describe("getHeaderVisibility", () => {
  it("hides on a scroll down", () => {
    expect(
      getHeaderVisibility({ previousY: 500, currentY: 600, topZone: TOP_ZONE }),
    ).toBe("hidden");
  });

  it("shows on a scroll up", () => {
    expect(
      getHeaderVisibility({ previousY: 600, currentY: 500, topZone: TOP_ZONE }),
    ).toBe("visible");
  });

  it("shows near the top, even while scrolling down", () => {
    expect(
      getHeaderVisibility({ previousY: 0, currentY: 90, topZone: TOP_ZONE }),
    ).toBe("visible");
    expect(
      getHeaderVisibility({ previousY: 0, currentY: 100, topZone: TOP_ZONE }),
    ).toBe("visible");
  });

  it("shows during the bounce past the top, where positions are negative", () => {
    expect(
      getHeaderVisibility({ previousY: 0, currentY: -40, topZone: TOP_ZONE }),
    ).toBe("visible");
  });

  it("ignores scrolls smaller than the threshold", () => {
    const small = SCROLL_THRESHOLD - 1;
    expect(
      getHeaderVisibility({
        previousY: 500,
        currentY: 500 + small,
        topZone: TOP_ZONE,
      }),
    ).toBe("unchanged");
    expect(
      getHeaderVisibility({
        previousY: 500,
        currentY: 500 - small,
        topZone: TOP_ZONE,
      }),
    ).toBe("unchanged");
  });

  it("counts a scroll of exactly the threshold", () => {
    expect(
      getHeaderVisibility({
        previousY: 500,
        currentY: 500 + SCROLL_THRESHOLD,
        topZone: TOP_ZONE,
      }),
    ).toBe("hidden");
  });

  it("treats the bottom of the top zone as outside it", () => {
    expect(
      getHeaderVisibility({ previousY: 50, currentY: 101, topZone: TOP_ZONE }),
    ).toBe("hidden");
  });
});
