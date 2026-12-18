import { InterestDescription } from "@/components/life/InterestDescription/InterestDescription";
import { Illustration } from "@/components/ui/Illustration/Illustration";
import type { Interest } from "@/content/life";
import type { Locale } from "@/content/locale";
import { getUi } from "@/content/ui";
import styles from "./InterestCard.module.css";

type InterestCardProps = {
  interest: Interest;
  lang: Locale;
};

export const InterestCard = ({ interest, lang }: InterestCardProps) => {
  const { title, picture } = interest;
  const { dialog, interestCard } = getUi(lang).components;

  return (
    <article className={styles.card}>
      <Illustration
        picture={picture}
        sizes="(max-width: 30rem) 100vw, 15rem"
        className={styles.image}
      />
      <h3 className={styles.title}>{title}</h3>
      <InterestDescription
        interest={interest}
        labels={{
          readMore: interestCard.readMore,
          readMoreNamed: interestCard.readMoreNamed(title),
          close: dialog.close,
        }}
      />
    </article>
  );
};
