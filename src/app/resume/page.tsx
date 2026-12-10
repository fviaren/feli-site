import type { Metadata } from "next";
import { ResumeList } from "@/components/resume/ResumeList/ResumeList";
import { ContactLinks } from "@/components/ui/ContactLinks/ContactLinks";
import { LanguageList } from "@/components/ui/LanguageList/LanguageList";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { Section } from "@/components/ui/Section/Section";
import { SkillGroupList } from "@/components/profile/SkillGroupList/SkillGroupList";
import {
  EARLIER_EXPERIENCE,
  EDUCATION,
  EXPERIENCE,
  HEADLINE,
  LANGUAGES,
  SKILL_GROUPS,
  SUMMARY,
} from "@/content/profile";
import { Icon } from "@/components/ui/Icon/Icon";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Felicitas Viarenghi: experience, education, and skills.",
  alternates: { canonical: "/resume" },
};

const ResumePage = () => (
  <article className={styles.resume}>
    <div className={styles.intro}>
      <PageHeader title="Felicitas Viarenghi" lead={HEADLINE} />
      <ContactLinks />
      <a
        className={styles.download}
        href="/Felicitas-Viarenghi-Resume.pdf"
        download
      >
        <Icon name="download" className={styles.icon} />
        Download resume (PDF)
      </a>
    </div>

    <Section id="summary" title="Summary">
      <p>{SUMMARY}</p>
    </Section>

    <Section id="experience" title="Experience">
      <ResumeList items={EXPERIENCE} />
    </Section>

    <Section id="earlier-experience" title="Earlier experience">
      <ResumeList items={EARLIER_EXPERIENCE} />
    </Section>

    <Section id="education" title="Education">
      <ResumeList items={EDUCATION} />
    </Section>

    <Section id="skills" title="Skills">
      <SkillGroupList groups={SKILL_GROUPS} />
    </Section>

    <Section id="languages" title="Languages">
      <LanguageList languages={LANGUAGES} />
    </Section>
  </article>
);

export default ResumePage;
