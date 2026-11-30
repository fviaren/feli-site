import type { PartialDate } from "@/content/profile";

// UTC so the server's time zone can't shift the month
const monthYear = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

// "Mar 2021", or just "2012" when there's no month
export const formatDate = ({ year, month }: PartialDate): string =>
  month
    ? // Date counts months from 0, people from 1
      monthYear.format(new Date(Date.UTC(year, month - 1)))
    : String(year);

// The machine-readable form for <time dateTime>: "2021-03" or "2012"
export const toDateTime = ({ year, month }: PartialDate): string =>
  month ? `${year}-${String(month).padStart(2, "0")}` : String(year);
