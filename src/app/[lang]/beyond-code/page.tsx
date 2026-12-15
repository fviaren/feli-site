import type { Metadata } from "next";
import { InterestList } from "@/components/life/InterestList/InterestList";
import { PlaceTimeline } from "@/components/life/PlaceTimeline/PlaceTimeline";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { Carousel } from "@/components/ui/Carousel/Carousel";
import { Section } from "@/components/ui/Section/Section";
import {
  ART,
  CAT,
  INTERESTS,
  LIFE_INTRO,
  LIFE_SECTION_INTROS,
  PLACES,
} from "@/content/life";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Life beyond code",
  description: "The places I've lived, my cat, my art, and what else I enjoy.",
  alternates: { canonical: "/beyond-code" },
};

const BeyondCodePage = () => (
  <article className={styles.page}>
    <PageHeader title="Life beyond code" lead={LIFE_INTRO} />

    <Section id="places" title="Places I've lived">
      <p>{LIFE_SECTION_INTROS.places}</p>
      <PlaceTimeline places={PLACES} />
    </Section>

    <Section id="cat" title="Meet Fluffy">
      <p>{LIFE_SECTION_INTROS.cat}</p>
      <Carousel label="Fluffy" images={CAT} />
    </Section>

    <Section id="art" title="Drawings and paintings">
      <p>{LIFE_SECTION_INTROS.art}</p>
      <Carousel label="Drawings and paintings" images={ART} fit="contain" />
    </Section>

    <Section id="interests" title="Other interests">
      <p>{LIFE_SECTION_INTROS.interests}</p>
      <InterestList interests={INTERESTS} />
    </Section>
  </article>
);

export default BeyondCodePage;
