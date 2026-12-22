import type { Locale } from "@/content/locale";
import type { PartialDate } from "@/content/profile";

// "Mar 2021" in English, or just "2012" when there's no month
export const formatDate = (
  { year, month }: PartialDate,
  lang: Locale,
): string =>
  month
    ? new Intl.DateTimeFormat(lang, {
        month: "short",
        year: "numeric",
        // UTC so the server's time zone can't shift the month
        timeZone: "UTC",
      }).format(
        // Date counts months from 0, people from 1
        new Date(Date.UTC(year, month - 1)),
      )
    : String(year);

// The machine-readable form for <time dateTime>: "2021-03" or "2012"
export const toDateTime = ({ year, month }: PartialDate): string =>
  month ? `${year}-${String(month).padStart(2, "0")}` : String(year);
