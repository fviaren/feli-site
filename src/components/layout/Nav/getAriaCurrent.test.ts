import { describe, expect, it } from "vitest";
import { getAriaCurrent } from "./getAriaCurrent";

describe("getAriaCurrent", () => {
  it("marks the exact page", () => {
    expect(getAriaCurrent("/projects", "/projects")).toBe("page");
    expect(getAriaCurrent("/", "/")).toBe("page");
  });

  it("marks the parent section of a nested page", () => {
    expect(getAriaCurrent("/projects/this-website", "/projects")).toBe("true");
  });

  it("doesn't let Home match every page", () => {
    expect(getAriaCurrent("/about", "/")).toBeUndefined();
  });

  it("doesn't match a path that only shares the start of the name", () => {
    expect(getAriaCurrent("/projects-archive", "/projects")).toBeUndefined();
  });

  it("leaves unrelated pages unmarked", () => {
    expect(getAriaCurrent("/about", "/resume")).toBeUndefined();
  });
});
