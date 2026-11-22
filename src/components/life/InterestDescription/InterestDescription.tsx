"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { Dialog } from "@/components/ui/Dialog/Dialog";
import type { Interest } from "@/content/life";
import styles from "./InterestDescription.module.css";

type InterestDescriptionProps = {
  interest: Interest;
};

export const InterestDescription = ({ interest }: InterestDescriptionProps) => {
  const { title, description, picture } = interest;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isClamped, setIsClamped] = useState(false);

  // CSS can't tell whether line-clamp cut the text, so measure it. A
  // ResizeObserver re-checks when the card's width changes, since the same
  // text can fit in two lines on a wide screen and not on a narrow one.
  // A ref callback with cleanup (React 19) rather than an effect: it runs
  // when the element is attached and cleans up when it's removed.
  // useCallback keeps it stable; a new function on every render would make
  // React disconnect and recreate the observer each time.
  const observeClamp = useCallback((text: HTMLParagraphElement) => {
    const observer = new ResizeObserver(() => {
      // 1px tolerance for rounding on high-DPI screens
      setIsClamped(text.scrollHeight > text.clientHeight + 1);
    });
    observer.observe(text);

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <p ref={observeClamp} className={styles.text}>
        {description}
      </p>

      {/* Rendered only once measured, so it doesn't flash on cards whose
          text fits; the dialog likewise only exists when it can be opened */}
      {isClamped && (
        <>
          <button
            type="button"
            aria-haspopup="dialog"
            className={styles.more}
            onClick={() => dialogRef.current?.showModal()}
          >
            Read more
            {/* So eight "Read more" buttons are told apart in a list of
                controls */}
            <span className={styles.visuallyHidden}> about {title}</span>
          </button>

          <Dialog ref={dialogRef} label={title}>
            <div className={styles.box}>
              <Image
                src={picture.src}
                alt={picture.alt}
                width={picture.width}
                height={picture.height}
                sizes="(max-width: 34rem) 100vw, 32rem"
                className={styles.image}
              />
              {/* Scrolling and padding on separate elements: some browsers
                  drop the end padding of a scrolling flex container */}
              <div className={styles.scroll}>
                <div className={styles.content}>
                  <h2 className={styles.title}>{title}</h2>
                  <p>{description}</p>
                </div>
              </div>
            </div>
          </Dialog>
        </>
      )}
    </>
  );
};
