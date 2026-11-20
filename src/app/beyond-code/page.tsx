import type { Metadata } from "next";
import { InterestList } from "@/components/life/InterestList/InterestList";
import { PlaceTimeline } from "@/components/life/PlaceTimeline/PlaceTimeline";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { Carousel } from "@/components/ui/Carousel/Carousel";
import { Section } from "@/components/ui/Section/Section";
import { ART, CAT, GARDEN, INTERESTS, PLACES } from "@/content/life";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Life beyond code",
  description:
    "Life beyond code: the places I've lived, my art, my garden, and what else I love.",
};

const BeyondCodePage = () => (
  <article className={styles.page}>
    <PageHeader
      title="Life beyond code"
      lead="When the ship is at anchor, the crew has a life of its own, arr."
    />

    <Section id="places" title="Places I've lived">
      <p>
        Many harbours, one compass. Each port left a little salt in the
        blood and a new word in the log.
      </p>
      <PlaceTimeline places={PLACES} />
    </Section>

    <Section id="art" title="Drawings and paintings">
      <p>
        Maps of islands no one has found yet, sketched in ink and finished
        with whatever paint was left in the hold.
      </p>
      <Carousel label="Drawings and paintings" images={ART} />
    </Section>

    <Section id="garden" title="Garden">
      <p>
        A few crates of soil on the quarterdeck, where limes grow to keep the
        scurvy away.
      </p>
      <Carousel label="Garden" images={GARDEN} />
    </Section>

    <Section id="cat" title="The ship's cat">
      <p>
        Keeper of the hold, terror of the rats, and the true captain of this
        vessel.
      </p>
      <Carousel label="The ship's cat" images={CAT} />
    </Section>

    <Section id="interests" title="Other interests">
      <p>
        What keeps a sailor happy between voyages, from the galley to the
        crow&apos;s nest.
      </p>
      <InterestList interests={INTERESTS} />
    </Section>
  </article>
);

export default BeyondCodePage;
