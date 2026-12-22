import type { Locale } from "@/content/locale";
import type { PartialDate } from "@/content/profile";
import { getUi } from "@/content/ui";
import { formatDate, toDateTime } from "./partialDate";

type DateRangeProps = {
  start: PartialDate;
  /** Leave out for something still going on */
  end?: PartialDate;
  lang: Locale;
  className?: string;
};

// "Mar 2021 – Nov 2021", or "Jun 2023 – Present"
export const DateRange = ({ start, end, lang, className }: DateRangeProps) => (
  <p className={className}>
    <time dateTime={toDateTime(start)}>{formatDate(start, lang)}</time>
    {" – "}
    {end ? (
      <time dateTime={toDateTime(end)}>{formatDate(end, lang)}</time>
    ) : (
      getUi(lang).components.present
    )}
  </p>
);
