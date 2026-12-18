import type { Locale } from "@/content/locale";
import type { Picture } from "@/content/picture";
import { getUi } from "@/content/ui";

export type CarouselLabels = {
  role: string;
  slideRole: string;
  previous: string;
  next: string;
  close: string;
  /** One per image, in order */
  slides: readonly string[];
  /** One per image, in order */
  dots: readonly string[];
};

/** The carousel's words, for a Server Component to pass as a prop. Every
 * numbered label is written out here because a function can't be passed
 * to a Client Component, and importing the dictionary there would send all
 * of it to the browser */
export const getCarouselLabels = (
  lang: Locale,
  images: readonly Picture[],
): CarouselLabels => {
  const { carousel, dialog } = getUi(lang).components;
  const total = images.length;

  return {
    role: carousel.role,
    slideRole: carousel.slideRole,
    previous: carousel.previous,
    next: carousel.next,
    close: dialog.close,
    slides: images.map((_, index) => carousel.slide(index + 1, total)),
    dots: images.map((_, index) => carousel.goTo(index + 1, total)),
  };
};
