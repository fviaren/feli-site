import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { Section } from "@/components/ui/Section/Section";
import { TagList } from "@/components/ui/TagList/TagList";
import {
  CAREER_STORY,
  CORE_SKILLS,
  INTERESTS_SUMMARY,
  INTRO,
  WORK_PRINCIPLES,
} from "@/content/profile";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "How I moved from business and marketing into frontend engineering, and how I work.",
};

const AboutPage = () => (
  <article className={styles.about}>
    <PageHeader title="About me" lead={INTRO} />

    <Section id="how-i-got-here" title="How I got here">
      {CAREER_STORY.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </Section>

    <Section id="how-i-work" title="How I work">
      <ul className={styles.principles}>
        {WORK_PRINCIPLES.map(({ lead, detail }) => (
          <li key={lead}>
            <strong>{lead}</strong> {detail}
          </li>
        ))}
      </ul>
    </Section>

    <Section id="skills" title="What I work with">
      <TagList items={CORE_SKILLS} />
      <p>
        <Link href="/resume#skills">
          {/* The arrow is decoration; screen readers would read it as
              "right arrow" */}
          Full list on my resume<span aria-hidden="true"> →</span>
        </Link>
      </p>
    </Section>

    <Section id="beyond-code" title="Beyond code">
      <p>{INTERESTS_SUMMARY}</p>
      <p>
        <Link href="/beyond-code">
          More on my Beyond code page<span aria-hidden="true"> →</span>
        </Link>
      </p>
    </Section>
  </article>
);

export default AboutPage;
