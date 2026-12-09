import Image from "next/image";
import type { Picture } from "@/content/picture";
import styles from "./Illustration.module.css";

type IllustrationProps = {
  /** A line drawing on a transparent background */
  picture: Picture;
  /** How wide the drawing is shown, for picking its file size */
  sizes: string;
  /** Layout from the parent, like its corners or its width */
  className?: string;
};

// A drawing in its own frame. The frame gives the transparent drawing
// a surface to sit on, separate from the drawing itself, so dark mode can
// turn the lines light without also turning the surface light
export const Illustration = ({
  picture,
  sizes,
  className,
}: IllustrationProps) => (
  <div className={[styles.frame, className].filter(Boolean).join(" ")}>
    <Image
      src={picture.image}
      alt={picture.alt}
      sizes={sizes}
      className={styles.image}
    />
  </div>
);
