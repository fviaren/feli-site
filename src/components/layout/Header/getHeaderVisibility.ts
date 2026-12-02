export type HeaderVisibility = "visible" | "hidden";

type ScrollPositions = {
  /** Where the page was scrolled the last time the header changed */
  previousY: number;
  currentY: number;
  /** Near the top of the page the header always shows; usually its height */
  topZone: number;
};

// Scrolls smaller than this don't count: a shaky thumb or a trackpad's
// slow drift would otherwise make the header flicker in and out
export const SCROLL_THRESHOLD = 8;

// "unchanged" lets the caller keep its previous position until the scroll
// adds up to the threshold, so many tiny scrolls still count in the end
export const getHeaderVisibility = ({
  previousY,
  currentY,
  topZone,
}: ScrollPositions): HeaderVisibility | "unchanged" => {
  // Also covers negative positions, from the bounce past the top on iPhone
  if (currentY <= topZone) {
    return "visible";
  }
  const distance = currentY - previousY;
  if (Math.abs(distance) < SCROLL_THRESHOLD) {
    return "unchanged";
  }
  return distance > 0 ? "hidden" : "visible";
};
