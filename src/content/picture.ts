import type { StaticImageData } from "next/image";

export type Picture = {
  /** A static import, such as `import drawer from "./images/drawer.jpg"`.
   *  The build reads its size and puts a hash of its contents in its URL,
   *  so a changed image gets a new URL and no cache can serve the old one */
  image: StaticImageData;
  alt: string;
  /** How far down to keep in view when the picture is cropped to fit, such
   *  as an upright photo in a landscape frame, in percent: 0 keeps the top,
   *  100 the bottom. The middle when left out. A few steps are enough to
   *  frame a face, and a typo can't slip through */
  focusY?: 0 | 25 | 75 | 100;
};
