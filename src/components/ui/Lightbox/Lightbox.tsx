import Image from "next/image";
import type { Ref } from "react";
import { Dialog } from "@/components/ui/Dialog/Dialog";
import type { Picture } from "@/content/picture";
import styles from "./Lightbox.module.css";

type LightboxProps = {
  /** Open it with ref.current.showModal(); see Dialog */
  ref: Ref<HTMLDialogElement>;
  /** Accessible name of the dialog, e.g. "Drawings and paintings" */
  label: string;
  closeLabel: string;
  picture: Picture;
};

export const Lightbox = ({
  ref,
  label,
  closeLabel,
  picture,
}: LightboxProps) => (
  // A click on the image zooms back out, mirroring the click that opened it
  <Dialog ref={ref} label={label} closeLabel={closeLabel} closeOnContentClick>
    <Image
      // A new <img> per picture: an <img> whose src changes keeps showing
      // the old picture until the new one has loaded
      key={picture.image.src}
      src={picture.image}
      alt={picture.alt}
      sizes="90vw"
      // Otherwise the browser drags a ghost copy of the image
      draggable={false}
      className={styles.image}
    />
  </Dialog>
);
