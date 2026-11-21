"use client";

import { type ReactNode, type Ref, useRef } from "react";
import styles from "./Dialog.module.css";

type DialogProps = {
  /**
   * Open it with ref.current.showModal() from an event handler. Only
   * showModal moves focus into the dialog, makes the rest of the page
   * inert, and closes it on Esc; on close, the browser returns focus to
   * the button that opened it.
   */
  ref: Ref<HTMLDialogElement>;
  /** Accessible name of the dialog */
  label: string;
  /** Also close on a click on the content, not only on the backdrop */
  closeOnContentClick?: boolean;
  children: ReactNode;
};

export const Dialog = ({
  ref,
  label,
  closeOnContentClick = false,
  children,
}: DialogProps) => {
  // A click that starts on the content and ends on the backdrop also
  // targets the dialog, so the press has to start on the backdrop too
  const pressedOnBackdrop = useRef(false);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={styles.dialog}
      onPointerDown={(event) => {
        pressedOnBackdrop.current = event.target === event.currentTarget;
      }}
      // A click on the backdrop targets the dialog itself; Esc and the
      // Close button cover keyboard users
      onClick={(event) => {
        const onBackdrop =
          pressedOnBackdrop.current && event.target === event.currentTarget;

        if (closeOnContentClick || onBackdrop) {
          event.currentTarget.close();
        }
      }}
    >
      {/* method="dialog" closes the dialog natively, without a handler */}
      <form method="dialog" className={styles.bar}>
        <button className={styles.close} aria-label="Close">
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M5 5l10 10M15 5L5 15" />
          </svg>
        </button>
      </form>
      {children}
    </dialog>
  );
};
