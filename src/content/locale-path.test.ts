import { describe, expect, it } from "vitest";
import { localePath } from "./locale-path";

describe("localePath", () => {
  it("leaves English addresses as they are", () => {
    expect(localePath("en", "/")).toBe("/");
    expect(localePath("en", "/about")).toBe("/about");
  });

  it("puts other languages under their own prefix", () => {
    expect(localePath("es", "/about")).toBe("/es/about");
    expect(localePath("es", "/projects/ombukeep")).toBe(
      "/es/projects/ombukeep",
    );
  });

  it("has no slash at the end of the home page", () => {
    expect(localePath("es", "/")).toBe("/es");
  });
});
