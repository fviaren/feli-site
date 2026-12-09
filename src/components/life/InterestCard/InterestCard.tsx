import { InterestDescription } from "@/components/life/InterestDescription/InterestDescription";
import { Illustration } from "@/components/ui/Illustration/Illustration";
import type { Interest } from "@/content/life";
import styles from "./InterestCard.module.css";

type InterestCardProps = {
  interest: Interest;
};

export const InterestCard = ({ interest }: InterestCardProps) => {
  const { title, picture } = interest;

  return (
    <article className={styles.card}>
      <Illustration
        picture={picture}
        sizes="(max-width: 30rem) 100vw, 15rem"
        className={styles.image}
      />
      <h3 className={styles.title}>{title}</h3>
      <InterestDescription interest={interest} />
    </article>
  );
};
