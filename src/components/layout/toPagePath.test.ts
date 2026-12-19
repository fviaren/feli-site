import { describe, expect, it } from "vitest";
import { toPagePath } from "./toPagePath";

describe("toPagePath", () => {
  it("drops the English prefix", () => {
    expect(toPagePath("/en/about")).toBe("/about");
    expect(toPagePath("/en/projects/ombukeep")).toBe("/projects/ombukeep");
  });

  it("turns the English home page into /", () => {
    expect(toPagePath("/en")).toBe("/");
  });

  it("leaves addresses without the prefix as they are", () => {
    expect(toPagePath("/")).toBe("/");
    expect(toPagePath("/about")).toBe("/about");
  });

  it("only drops a whole segment", () => {
    expect(toPagePath("/energy")).toBe("/energy");
  });
});
