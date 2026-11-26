import type { Metadata } from "next";
import { LanguageList } from "@/components/ui/LanguageList/LanguageList";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { Section } from "@/components/ui/Section/Section";
import { SkillGroupList } from "@/components/profile/SkillGroupList/SkillGroupList";
import { LANGUAGES, SKILL_GROUPS } from "@/content/profile";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Felicitas Viarenghi: background, skills, and the roles I'm looking for.",
};

const AboutPage = () => (
  <article className={styles.about}>
    <PageHeader
      title="About me"
      lead="Placeholder: one or two sentences on who I am and what kind of developer I am."
    />

    <Section id="background" title="Background">
      <p>
        Placeholder: where I come from, how I got into development, and what I
        have worked on so far.
      </p>
    </Section>

    <Section id="skills" title="Skills">
      <SkillGroupList groups={SKILL_GROUPS} />
    </Section>

    <Section id="looking-for" title="What I'm looking for">
      <p>
        Placeholder: frontend or full stack roles, remote, on international
        teams, and what matters to me in a team.
      </p>
    </Section>

    <Section id="languages" title="Languages">
      <LanguageList languages={LANGUAGES} />
    </Section>

    <Section id="outside-work" title="Outside of work">
      <p>
        Placeholder: two to four specific sentences about hobbies or
        interests. Specific beats generic.
      </p>
    </Section>
  </article>
);

export default AboutPage;
