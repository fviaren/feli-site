import type { Metadata } from "next";
import { InterestList } from "@/components/life/InterestList/InterestList";
import { PlaceTimeline } from "@/components/life/PlaceTimeline/PlaceTimeline";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { Carousel } from "@/components/ui/Carousel/Carousel";
import { Section } from "@/components/ui/Section/Section";
import { getLife } from "@/content/life";
import { readLocale } from "../read-locale";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Life beyond code",
  description: "The places I've lived, my cat, my art, and what else I enjoy.",
  alternates: { canonical: "/beyond-code" },
};

const BeyondCodePage = async ({ params }: PageProps<"/[lang]/beyond-code">) => {
  const { intro, sectionIntros, places, cat, art, interests } = getLife(
    await readLocale(params),
  );

  return (
    <article className={styles.page}>
      <PageHeader title="Life beyond code" lead={intro} />

      <Section id="places" title="Places I've lived">
        <p>{sectionIntros.places}</p>
        <PlaceTimeline places={places} />
      </Section>

      <Section id="cat" title="Meet Fluffy">
        <p>{sectionIntros.cat}</p>
        <Carousel label="Fluffy" images={cat} />
      </Section>

      <Section id="art" title="Drawings and paintings">
        <p>{sectionIntros.art}</p>
        <Carousel label="Drawings and paintings" images={art} fit="contain" />
      </Section>

      <Section id="interests" title="Other interests">
        <p>{sectionIntros.interests}</p>
        <InterestList interests={interests} />
      </Section>
    </article>
  );
};

export default BeyondCodePage;
