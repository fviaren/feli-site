import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { PointList } from "@/components/ui/PointList/PointList";
import { Section } from "@/components/ui/Section/Section";
import { InlineList } from "@/components/ui/InlineList/InlineList";
import { getProfile } from "@/content/profile";
import { readLocale } from "../read-locale";
import { Icon } from "@/components/ui/Icon/Icon";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "How I moved from business and marketing into frontend engineering, and how I work.",
  alternates: { canonical: "/about" },
};

const AboutPage = async ({ params }: PageProps<"/[lang]/about">) => {
  const {
    intro,
    careerStory,
    workPrinciples,
    lookingFor,
    coreSkills,
    interestsSummary,
  } = getProfile(await readLocale(params));

  return (
    <article className={styles.about}>
      <PageHeader title="About me" lead={intro} />

      <Section id="how-i-got-here" title="How I got here">
        {careerStory.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Section>

      <Section id="how-i-work" title="How I work">
        <PointList points={workPrinciples} />
      </Section>

      <Section id="looking-for" title="What I'm looking for">
        <p>{lookingFor}</p>
      </Section>

      <Section id="skills" title="What I work with">
        <InlineList items={coreSkills} />
        <p>
          <Link href="/resume">
            More on my resume <Icon name="arrow-right" />
          </Link>
        </p>
      </Section>

      <Section id="beyond-code" title="Beyond code">
        <p>{interestsSummary}</p>
        <p>
          <Link href="/beyond-code">
            More on my Beyond code page <Icon name="arrow-right" />
          </Link>
        </p>
      </Section>
    </article>
  );
};

export default AboutPage;
