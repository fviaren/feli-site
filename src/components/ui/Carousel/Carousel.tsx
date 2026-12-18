"use client";

import Image from "next/image";
import { type KeyboardEvent, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Lightbox } from "@/components/ui/Lightbox/Lightbox";
import type { Picture } from "@/content/picture";
import { Icon, type IconName } from "@/components/ui/Icon/Icon";
import styles from "./Carousel.module.css";
import type { CarouselLabels } from "./carouselLabels";
import { useDragScroll } from "./useDragScroll";

type CarouselProps = {
  /** Accessible name, e.g. "Drawings and paintings" */
  label: string;
  images: readonly Picture[];
  /** From getCarouselLabels, called on the server with the same images */
  labels: CarouselLabels;
  /** How a picture fills its 4:3 slide: "cover" crops it to fill the slide
   *  (photos), "contain" shows it whole (art, which shouldn't lose any part) */
  fit?: "cover" | "contain";
};

// Every slide is one step apart, so scroll position and index map directly
const getStep = (track: HTMLElement): number => {
  const slide = track.firstElementChild;
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;

  return slide instanceof HTMLElement ? slide.offsetWidth + gap : 0;
};

// Follows the WAI-ARIA APG carousel pattern; scrolling works without
// JavaScript, and the controls are an enhancement on top
export const Carousel = ({
  label,
  images,
  labels,
  fit = "cover",
}: CarouselProps) => {
  const trackId = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [current, setCurrent] = useState(0);
  const lightboxRef = useRef<HTMLDialogElement>(null);
  // Kept after closing, so the picture stays visible while the dialog fades out
  const [zoomed, setZoomed] = useState(0);
  const last = images.length - 1;
  // Where a smooth scroll started by goTo is heading. Until it gets there,
  // `current` stays on the destination instead of following the scroll
  // through every image in between, which would make the dots count up
  // one by one and a screen reader announce each image passed
  const destination = useRef<number | null>(null);

  const handleScroll = (track: HTMLDivElement) => {
    const step = getStep(track);

    if (step <= 0) {
      return;
    }
    const index = Math.min(
      last,
      Math.max(0, Math.round(track.scrollLeft / step)),
    );
    if (destination.current !== null) {
      if (index !== destination.current) {
        return;
      }
      destination.current = null;
    }
    setCurrent(index);
  };

  const goTo = (index: number) => {
    const track = trackRef.current;

    if (track) {
      // Already there, there's no scroll to wait for
      if (index !== current) {
        destination.current = index;
        setCurrent(index);
      }
      // No behavior option, so CSS decides and reduced motion is respected
      track.scrollTo({ left: index * getStep(track) });
    }
  };

  // A swipe, wheel or drag takes over from a scroll that's still on its
  // way, so `current` follows the scroll again
  const releaseDestination = () => {
    destination.current = null;
  };

  // After a mouse drag, settle on whichever image is now closest
  const dragHandlers = useDragScroll((track) => {
    goTo(Math.round(track.scrollLeft / getStep(track)));
  });

  // The current image zooms; a click on a neighbour brings it to the centre
  const handleImageClick = (index: number) => {
    if (index === current) {
      // flushSync puts the new picture in the dialog before it opens;
      // otherwise it would open still showing the last one zoomed
      flushSync(() => setZoomed(index));
      // Opened here in the handler rather than synced from state in a
      // useEffect: one render less, and it opens where the click happens
      lightboxRef.current?.showModal();
    } else {
      goTo(index);
    }
  };

  // Roving tabindex: the images are one tab stop, and the arrow keys move
  // between them, so Tab can leave the carousel without visiting each image.
  // Keys count from the focused image rather than `current`, which only
  // updates once the scroll event arrives; a quick End then ArrowRight would
  // otherwise count from a stale index and jump back to the second image.
  const handleImageKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const targets: Record<string, number> = {
      ArrowLeft: index - 1,
      ArrowRight: index + 1,
      Home: 0,
      End: last,
    };
    const target = targets[event.key];

    if (target === undefined) {
      return;
    }

    // Also stops the browser's own arrow-key scrolling from doubling up
    event.preventDefault();
    const next = Math.min(last, Math.max(0, target));
    // preventScroll, so goTo's smooth scroll isn't cut short by a jump
    imageRefs.current[next]?.focus({ preventScroll: true });
    goTo(next);
  };

  return (
    <div
      role="region"
      aria-roledescription={labels.role}
      aria-label={label}
      data-fit={fit}
      className={styles.carousel}
    >
      <div
        id={trackId}
        ref={trackRef}
        className={styles.track}
        onScroll={(event) => handleScroll(event.currentTarget)}
        onTouchStart={releaseDestination}
        onWheel={releaseDestination}
        {...dragHandlers}
        onPointerDown={(event) => {
          releaseDestination();
          dragHandlers.onPointerDown(event);
        }}
      >
        {images.map((image, index) => {
          const isCurrent = index === current;

          return (
            <div
              key={image.image.src}
              role="group"
              aria-roledescription={labels.slideRole}
              aria-label={labels.slides[index]}
              data-current={isCurrent ? "" : undefined}
              className={styles.slide}
            >
              {/* The image's alt text names the button. Only the current
                  one is a tab stop; see handleImageKeyDown. */}
              <button
                ref={(element) => {
                  imageRefs.current[index] = element;
                }}
                type="button"
                tabIndex={isCurrent ? 0 : -1}
                aria-haspopup={isCurrent ? "dialog" : undefined}
                className={styles.zoom}
                onClick={() => handleImageClick(index)}
                onKeyDown={(event) => handleImageKeyDown(event, index)}
              >
                <Image
                  src={image.image}
                  alt={image.alt}
                  // The slide's width: 70% of the window until that
                  // reaches 30rem (see --slide-width)
                  sizes="(max-width: 43rem) 70vw, 30rem"
                  // Data, not design, so inline: a value per picture
                  style={
                    image.focusY === undefined
                      ? undefined
                      : { objectPosition: `50% ${image.focusY}%` }
                  }
                  // Otherwise the browser drags a ghost copy of the image
                  draggable={false}
                  className={styles.image}
                />
              </button>
            </div>
          );
        })}
      </div>

      {images.length > 1 && (
        <div className={styles.controls}>
          <ArrowButton
            label={labels.previous}
            icon="arrow-left"
            controls={trackId}
            disabled={current === 0}
            onClick={() => goTo(current - 1)}
          />
          {/* Not in the tab order: for keyboard users they only repeat the
              arrows. Pointer and screen reader users can still use them. */}
          <div className={styles.dots}>
            {images.map((image, index) => (
              <button
                key={image.image.src}
                type="button"
                tabIndex={-1}
                aria-label={labels.dots[index]}
                aria-controls={trackId}
                aria-current={index === current ? "true" : undefined}
                className={styles.dot}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
          <ArrowButton
            label={labels.next}
            icon="arrow-right"
            controls={trackId}
            disabled={current === last}
            onClick={() => goTo(current + 1)}
          />
        </div>
      )}

      {images.length > 0 && (
        <Lightbox
          ref={lightboxRef}
          label={label}
          closeLabel={labels.close}
          picture={images[zoomed]}
        />
      )}
    </div>
  );
};

type ArrowButtonProps = {
  label: string;
  icon: IconName;
  controls: string;
  disabled: boolean;
  onClick: () => void;
};

// aria-disabled instead of disabled: a disabled button drops focus, so
// keyboard users would be thrown back to the top of the page at either end
const ArrowButton = ({
  label,
  icon,
  controls,
  disabled,
  onClick,
}: ArrowButtonProps) => (
  <button
    type="button"
    aria-label={label}
    aria-controls={controls}
    aria-disabled={disabled}
    className={styles.arrow}
    onClick={disabled ? undefined : onClick}
  >
    <Icon name={icon} className={styles.arrowIcon} />
  </button>
);
