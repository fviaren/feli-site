import Image from "next/image";
import { Dialog } from "@/components/ui/Dialog/Dialog";
import type { Picture } from "@/content/picture";
import styles from "./Lightbox.module.css";

type LightboxProps = {
  /** Accessible name of the dialog, e.g. "Drawings and paintings" */
  label: string;
  picture: Picture;
  open: boolean;
  onClose: () => void;
};

export const Lightbox = ({ label, picture, open, onClose }: LightboxProps) => (
  <Dialog label={label} open={open} onClose={onClose}>
    <Image
      src={picture.src}
      alt={picture.alt}
      width={picture.width}
      height={picture.height}
      sizes="90vw"
      className={styles.image}
    />
  </Dialog>
);
