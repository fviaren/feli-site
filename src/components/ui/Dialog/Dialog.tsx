"use client";

import { type ReactNode, type Ref, useRef } from "react";
import { Icon } from "@/components/ui/Icon/Icon";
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
  /** Accessible name of the Close button, which only shows an icon */
  closeLabel: string;
  /** Also close on a click on the content, not only on the backdrop */
  closeOnContentClick?: boolean;
  children: ReactNode;
};

export const Dialog = ({
  ref,
  label,
  closeLabel,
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
      {/* A plain button rather than a <form method="dialog">, which closes
          the dialog without a handler but that Chrome exposes as a form:
          NVDA announced "form landmark" each time the dialog opened */}
      <div className={styles.bar}>
        <button
          type="button"
          className={styles.close}
          aria-label={closeLabel}
          onClick={(event) => event.currentTarget.closest("dialog")?.close()}
        >
          <Icon name="close" className={styles.closeIcon} />
        </button>
      </div>
      {children}
    </dialog>
  );
};
