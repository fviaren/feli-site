import type { Metadata } from "next";
import { InterestList } from "@/components/life/InterestList/InterestList";
import { PlaceTimeline } from "@/components/life/PlaceTimeline/PlaceTimeline";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { Carousel } from "@/components/ui/Carousel/Carousel";
import { Section } from "@/components/ui/Section/Section";
import {
  ART,
  CAT,
  GARDEN,
  INTERESTS,
  LIFE_INTRO,
  LIFE_SECTION_INTROS,
  PLACES,
} from "@/content/life";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Life beyond code",
  description:
    "Life beyond code: the places I've lived, my art, my garden, and what else I love.",
};

const BeyondCodePage = () => (
  <article className={styles.page}>
    <PageHeader title="Life beyond code" lead={LIFE_INTRO} />

    <Section id="places" title="Places I've lived">
      <p>{LIFE_SECTION_INTROS.places}</p>
      <PlaceTimeline places={PLACES} />
    </Section>

    <Section id="art" title="Drawings and paintings">
      <p>{LIFE_SECTION_INTROS.art}</p>
      <Carousel label="Drawings and paintings" images={ART} />
    </Section>

    <Section id="garden" title="Garden">
      <p>{LIFE_SECTION_INTROS.garden}</p>
      <Carousel label="Garden" images={GARDEN} />
    </Section>

    <Section id="cat" title="The ship's cat">
      <p>{LIFE_SECTION_INTROS.cat}</p>
      <Carousel label="The ship's cat" images={CAT} />
    </Section>

    <Section id="interests" title="Other interests">
      <p>{LIFE_SECTION_INTROS.interests}</p>
      <InterestList interests={INTERESTS} />
    </Section>
  </article>
);

export default BeyondCodePage;
