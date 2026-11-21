"use client";

import { type ReactNode, useEffect, useRef } from "react";
import styles from "./Dialog.module.css";

type DialogProps = {
  /** Accessible name of the dialog */
  label: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
};

export const Dialog = ({ label, open, onClose, children }: DialogProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // showModal(), not the open attribute: only showModal moves focus into
  // the dialog, makes the rest of the page inert, and closes it on Esc.
  // On close, the browser returns focus to the button that opened it.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (open && dialog && !dialog.open) {
      dialog.showModal();
    }
    if (!open && dialog?.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      className={styles.dialog}
      onClose={onClose}
      // A click on the backdrop targets the dialog itself; Esc and the
      // Close button cover keyboard users
      onClick={(event) => {
        if (event.target === event.currentTarget) {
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
