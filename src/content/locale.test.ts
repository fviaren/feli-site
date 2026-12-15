import { describe, expect, it } from "vitest";
import { isLocale } from "./locale";

describe("isLocale", () => {
  it("accepts a language the site is built in", () => {
    expect(isLocale("en")).toBe(true);
  });

  it("rejects any other segment of an address", () => {
    expect(isLocale("about")).toBe(false);
    expect(isLocale("")).toBe(false);
  });

  // Addresses are case-sensitive, so /EN would be a second address for
  // the same pages
  it("is case-sensitive", () => {
    expect(isLocale("EN")).toBe(false);
  });
});
