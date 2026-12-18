import { InterestCard } from "@/components/life/InterestCard/InterestCard";
import type { Interest } from "@/content/life";
import type { Locale } from "@/content/locale";
import styles from "./InterestList.module.css";

type InterestListProps = {
  interests: readonly Interest[];
  lang: Locale;
};

export const InterestList = ({ interests, lang }: InterestListProps) => (
  // role="list": Safari stops announcing a list once its bullets are
  // hidden. VoiceOver read these items one by one, without the list
  <ul role="list" className={styles.grid}>
    {interests.map((interest) => (
      <li key={interest.id}>
        <InterestCard interest={interest} lang={lang} />
      </li>
    ))}
  </ul>
);
