import type { Metadata } from "next";
import { ResumeList } from "@/components/resume/ResumeList/ResumeList";
import { LanguageList } from "@/components/ui/LanguageList/LanguageList";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { Section } from "@/components/ui/Section/Section";
import { TagList } from "@/components/ui/TagList/TagList";
import {
  CONTACT_LINKS,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
  SKILLS,
} from "@/content/profile";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Felicitas Viarenghi: experience, education, and skills.",
};

const ResumePage = () => (
  <article className={styles.resume}>
    <div className={styles.intro}>
      <PageHeader
        title="Felicitas Viarenghi"
        lead="Placeholder: Frontend / Full Stack Developer · Remote"
      />
      <ul className={styles.contact}>
        {CONTACT_LINKS.map(({ label, href }) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
    </div>

    <Section id="experience" title="Experience">
      <ResumeList items={EXPERIENCE} />
    </Section>

    <Section id="education" title="Education">
      <ResumeList items={EDUCATION} />
    </Section>

    <Section id="skills" title="Skills">
      <TagList items={SKILLS} />
    </Section>

    <Section id="languages" title="Languages">
      <LanguageList languages={LANGUAGES} />
    </Section>
  </article>
);

export default ResumePage;
