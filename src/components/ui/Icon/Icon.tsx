import type { ReactNode } from "react";
import styles from "./Icon.module.css";

// Hand-drawn feel: slightly curved strokes with round ends and joins,
// drawn on a 24px grid. Kept to a fixed set so a misspelled name fails to
// compile, and inline so there's no icon library to load
const PATHS = {
  "arrow-right": (
    <>
      <path d="M4 12.75c5-2 10-1.75 15.5-.75" />
      <path d="M14.25 6.75 19.5 12l-5.5 5.25" />
    </>
  ),
  "arrow-left": (
    <>
      <path d="M20 12.75c-5-2-10-1.75-15.5-.75" />
      <path d="M9.75 6.75 4.5 12l5.5 5.25" />
    </>
  ),
  // For links that leave the site. Same curved shaft and round ends as
  // the other arrows, pointing up and out
  "arrow-up-right": (
    <>
      <path d="M6 18.5c2-4.75 5.5-9 11.5-12" />
      <path d="M9.75 6c2.75-.5 5.25-.5 8 0 .5 2.75.5 5.25 0 8" />
    </>
  ),
  close: (
    <>
      <path d="M6.5 6.5l11 11" />
      <path d="M17.5 6.5l-11 11" />
    </>
  ),
  // Poured into the tray from the top left, like the pour paintings
  download: (
    <>
      <path d="M5 4c4.5.25 7.25 3.5 7 10.5" />
      <path d="M8.25 11c1.5.9 2.75 2.1 3.75 3.5 1-1.4 2.25-2.6 3.75-3.5" />
      <path d="M4.5 14v2.25A3.75 3.75 0 0 0 8.25 20h7.5a3.75 3.75 0 0 0 3.75-3.75V14" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof PATHS;

type IconProps = {
  name: IconName;
  className?: string;
};

// Decoration only: always next to text or inside a labelled button, which
// already says what it does. focusable="false" keeps old Edge and IE from
// adding the SVG to the tab order
// Arrows get a class for their direction, so a link around them can nudge
// them that way on hover (see the CSS)
const DIRECTION: Partial<Record<IconName, string>> = {
  "arrow-right": styles.forward,
  "arrow-left": styles.back,
  "arrow-up-right": styles.outward,
};

export const Icon = ({ name, className }: IconProps) => (
  <svg
    className={[styles.icon, DIRECTION[name], className]
      .filter(Boolean)
      .join(" ")}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.25"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    {PATHS[name]}
  </svg>
);
