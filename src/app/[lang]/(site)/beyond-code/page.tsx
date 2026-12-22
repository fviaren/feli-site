import type { Metadata } from "next";
import { InterestList } from "@/components/life/InterestList/InterestList";
import { PlaceTimeline } from "@/components/life/PlaceTimeline/PlaceTimeline";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { Carousel } from "@/components/ui/Carousel/Carousel";
import { getCarouselLabels } from "@/components/ui/Carousel/carouselLabels";
import { Section } from "@/components/ui/Section/Section";
import { getLife } from "@/content/life";
import { getUi } from "@/content/ui";
import { readLocale } from "../../read-locale";
import styles from "./page.module.css";

export const generateMetadata = async ({
  params,
}: PageProps<"/[lang]/beyond-code">): Promise<Metadata> => ({
  ...getUi(await readLocale(params)).metadata.beyondCode,
  alternates: { canonical: "/beyond-code" },
});

const BeyondCodePage = async ({ params }: PageProps<"/[lang]/beyond-code">) => {
  const lang = await readLocale(params);
  const { intro, sectionIntros, places, cat, art, interests } = getLife(lang);
  const { beyondCode } = getUi(lang).pages;

  return (
    <article className={styles.page}>
      <PageHeader title={beyondCode.title} lead={intro} />

      <Section id="places" title={beyondCode.places}>
        <p>{sectionIntros.places}</p>
        <PlaceTimeline places={places} />
      </Section>

      <Section id="cat" title={beyondCode.cat}>
        <p>{sectionIntros.cat}</p>
        <Carousel
          label={beyondCode.catCarousel}
          images={cat}
          labels={getCarouselLabels(lang, cat)}
        />
      </Section>

      <Section id="art" title={beyondCode.art}>
        <p>{sectionIntros.art}</p>
        <Carousel
          label={beyondCode.art}
          images={art}
          labels={getCarouselLabels(lang, art)}
          fit="contain"
        />
      </Section>

      <Section id="interests" title={beyondCode.interests}>
        <p>{sectionIntros.interests}</p>
        <InterestList interests={interests} lang={lang} />
      </Section>
    </article>
  );
};

export default BeyondCodePage;
