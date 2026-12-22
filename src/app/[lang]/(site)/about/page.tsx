import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { PointList } from "@/components/ui/PointList/PointList";
import { Section } from "@/components/ui/Section/Section";
import { InlineList } from "@/components/ui/InlineList/InlineList";
import { localePath } from "@/content/locale-path";
import { getProfile } from "@/content/profile";
import { getUi } from "@/content/ui";
import { readLocale } from "../../read-locale";
import { Icon } from "@/components/ui/Icon/Icon";
import styles from "./page.module.css";

export const generateMetadata = async ({
  params,
}: PageProps<"/[lang]/about">): Promise<Metadata> => ({
  ...getUi(await readLocale(params)).metadata.about,
  alternates: { canonical: "/about" },
});

const AboutPage = async ({ params }: PageProps<"/[lang]/about">) => {
  const lang = await readLocale(params);
  const {
    intro,
    careerStory,
    workPrinciples,
    lookingFor,
    coreSkills,
    interestsSummary,
  } = getProfile(lang);
  const { about } = getUi(lang).pages;

  return (
    <article className={styles.about}>
      <PageHeader title={about.title} lead={intro} />

      <Section id="how-i-got-here" title={about.careerStory}>
        {careerStory.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Section>

      <Section id="how-i-work" title={about.workPrinciples}>
        <PointList points={workPrinciples} />
      </Section>

      <Section id="looking-for" title={about.lookingFor}>
        <p>{lookingFor}</p>
      </Section>

      <Section id="skills" title={about.skills}>
        <InlineList items={coreSkills} />
        <p>
          <Link href={localePath(lang, "/resume")}>
            {about.moreOnResume} <Icon name="arrow-right" />
          </Link>
        </p>
      </Section>

      <Section id="beyond-code" title={about.beyondCode}>
        <p>{interestsSummary}</p>
        <p>
          <Link href={localePath(lang, "/beyond-code")}>
            {about.moreOnBeyondCode} <Icon name="arrow-right" />
          </Link>
        </p>
      </Section>
    </article>
  );
};

export default AboutPage;
