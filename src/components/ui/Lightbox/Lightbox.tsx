"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Picture } from "@/content/picture";
import styles from "./Lightbox.module.css";

type LightboxProps = {
  /** Accessible name of the dialog, e.g. "Drawings and paintings" */
  label: string;
  picture: Picture;
  open: boolean;
  onClose: () => void;
};

export const Lightbox = ({ label, picture, open, onClose }: LightboxProps) => {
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
      className={styles.lightbox}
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
      <Image
        src={picture.src}
        alt={picture.alt}
        width={picture.width}
        height={picture.height}
        sizes="90vw"
        className={styles.image}
      />
    </dialog>
  );
};
