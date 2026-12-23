import path from "node:path";

/** One printed page: its height, and where each column's content ends,
 * padding included, measured from the top of the page */
export type SheetMeasure = {
  height: number;
  columns: readonly number[];
};

const COLUMN_NAMES = ["sidebar", "main column"];

/** What doesn't fit, one line per column, empty when everything does:
 * "es, page 1, main column: 16px too long". A page without its two
 * columns counts as a problem too, so a change to the page's structure
 * can't make the check pass by measuring nothing */
export const describeOverflows = (
  label: string,
  sheets: readonly SheetMeasure[],
): string[] => {
  if (sheets.length === 0) {
    return [`${label}: found no pages to measure`];
  }

  return sheets.flatMap(({ height, columns }, sheet) => {
    const page = `${label}, page ${sheet + 1}`;

    if (columns.length !== COLUMN_NAMES.length) {
      return [`${page}: found ${columns.length} columns instead of 2`];
    }

    return columns.flatMap((bottom, column) =>
      bottom > height
        ? [`${page}, ${COLUMN_NAMES[column]}: ${bottom - height}px too long`]
        : [],
    );
  });
};

/** Whether a folder is the repository itself or inside it. The PDFs with
 * the email must never land where git could pick them up */
export const isInside = (folder: string, repository: string): boolean => {
  const relative = path.relative(repository, folder);

  // ".." as a whole step up, so a folder named "..private" inside the
  // repository still counts as inside
  const leaves = relative === ".." || relative.startsWith(`..${path.sep}`);

  return !leaves && !path.isAbsolute(relative);
};
