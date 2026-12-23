import path from "node:path";
import { describe, expect, it } from "vitest";
import { describeOverflows, isInside } from "./resume-checks.mts";

describe("describeOverflows", () => {
  it("finds nothing when every column ends within its page", () => {
    expect(
      describeOverflows("en", [
        { height: 1123, columns: [1072, 1123] },
        { height: 1123, columns: [1045, 889] },
      ]),
    ).toEqual([]);
  });

  it("names the page, column and how much is too long", () => {
    expect(
      describeOverflows("es", [
        { height: 1123, columns: [1110, 1139] },
        { height: 1123, columns: [1124, 950] },
      ]),
    ).toEqual([
      "es, page 1, main column: 16px too long",
      "es, page 2, sidebar: 1px too long",
    ]);
  });

  it("counts a missing page or column as a problem", () => {
    expect(describeOverflows("en", [])).toEqual([
      "en: found no pages to measure",
    ]);
    expect(describeOverflows("en", [{ height: 1123, columns: [900] }])).toEqual(
      ["en, page 1: found 1 columns instead of 2"],
    );
  });
});

describe("isInside", () => {
  const repository = path.resolve("/dev/feli-site");

  it("is true for the repository and folders in it", () => {
    expect(isInside(repository, repository)).toBe(true);
    expect(isInside(path.join(repository, "public"), repository)).toBe(true);
    expect(isInside(path.join(repository, "..private"), repository)).toBe(true);
  });

  it("is false for folders beside or above it", () => {
    expect(isInside(path.resolve("/dev/feli-site-private"), repository)).toBe(
      false,
    );
    expect(isInside(path.resolve("/dev"), repository)).toBe(false);
  });
});
