import { describe, expect, it } from "vitest";
import { formatDate, toDateTime } from "./partialDate";

describe("formatDate", () => {
  it("shows the short month and the year", () => {
    expect(formatDate({ year: 2021, month: 3 })).toBe("Mar 2021");
  });

  // Date counts months from 0, so these are where an off-by-one would show
  it("keeps January and December in the right year", () => {
    expect(formatDate({ year: 2021, month: 1 })).toBe("Jan 2021");
    expect(formatDate({ year: 2021, month: 12 })).toBe("Dec 2021");
  });

  it("shows only the year when there's no month", () => {
    expect(formatDate({ year: 2012 })).toBe("2012");
  });
});

describe("toDateTime", () => {
  it("zero-pads the month", () => {
    expect(toDateTime({ year: 2021, month: 3 })).toBe("2021-03");
    expect(toDateTime({ year: 2021, month: 12 })).toBe("2021-12");
  });

  it("returns only the year when there's no month", () => {
    expect(toDateTime({ year: 2012 })).toBe("2012");
  });
});
