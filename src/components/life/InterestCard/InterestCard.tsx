import Image from "next/image";
import { InterestDescription } from "@/components/life/InterestDescription/InterestDescription";
import type { Interest } from "@/content/life";
import styles from "./InterestCard.module.css";

type InterestCardProps = {
  interest: Interest;
};

export const InterestCard = ({ interest }: InterestCardProps) => {
  const { title, picture } = interest;

  return (
    <article className={styles.card}>
      <Image
        src={picture.src}
        alt={picture.alt}
        width={picture.width}
        height={picture.height}
        sizes="(max-width: 30rem) 100vw, 15rem"
        className={styles.image}
      />
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <InterestDescription interest={interest} />
      </div>
    </article>
  );
};
