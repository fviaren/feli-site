"use client";

import { useCallback, useRef, useState } from "react";
import { Dialog } from "@/components/ui/Dialog/Dialog";
import { Illustration } from "@/components/ui/Illustration/Illustration";
import type { Interest } from "@/content/life";
import styles from "./InterestDescription.module.css";

type InterestDescriptionProps = {
  interest: Interest;
  /** Finished text from the server, so the dictionary isn't sent to the
   * browser */
  labels: {
    readMore: string;
    /** What screen readers announce; names the interest */
    readMoreNamed: string;
    close: string;
  };
};

export const InterestDescription = ({
  interest,
  labels,
}: InterestDescriptionProps) => {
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
          {/* The full name in aria-label, so eight "Read more" buttons are
              told apart in a list of controls. Not text hidden inside the
              button: NVDA read the visible and hidden parts as one word,
              "moreabout". It starts with the visible text, so voice control
              users can still say "click Read more" */}
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label={labels.readMoreNamed}
            className={styles.more}
            onClick={() => dialogRef.current?.showModal()}
          >
            {labels.readMore}
          </button>

          <Dialog ref={dialogRef} label={title} closeLabel={labels.close}>
            <div className={styles.box}>
              <Illustration
                picture={picture}
                sizes="(max-width: 34rem) 100vw, 32rem"
                className={styles.image}
              />
              <div className={styles.body}>
                <h2 className={styles.title}>{title}</h2>
                <div className={styles.scroll}>
                  <p className={styles.description}>{description}</p>
                </div>
              </div>
            </div>
          </Dialog>
        </>
      )}
    </>
  );
};
