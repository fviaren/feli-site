import type { Metadata } from "next";
import { ResumeList } from "@/components/resume/ResumeList/ResumeList";
import { ContactLinks } from "@/components/ui/ContactLinks/ContactLinks";
import { LanguageList } from "@/components/ui/LanguageList/LanguageList";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { Section } from "@/components/ui/Section/Section";
import { SkillGroupList } from "@/components/profile/SkillGroupList/SkillGroupList";
import { getProfile } from "@/content/profile";
import { readLocale } from "../read-locale";
import { Icon } from "@/components/ui/Icon/Icon";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Felicitas Viarenghi: experience, education, and skills.",
  alternates: { canonical: "/resume" },
};

const ResumePage = async ({ params }: PageProps<"/[lang]/resume">) => {
  const {
    headline,
    summary,
    experience,
    earlierExperience,
    education,
    skillGroups,
    languages,
  } = getProfile(await readLocale(params));

  return (
    <article className={styles.resume}>
      <div className={styles.intro}>
        <PageHeader title="Felicitas Viarenghi" lead={headline} />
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
        <p>{summary}</p>
      </Section>

      <Section id="experience" title="Experience">
        <ResumeList items={experience} />
      </Section>

      <Section id="earlier-experience" title="Earlier experience">
        <ResumeList items={earlierExperience} />
      </Section>

      <Section id="education" title="Education">
        <ResumeList items={education} />
      </Section>

      <Section id="skills" title="Skills">
        <SkillGroupList groups={skillGroups} />
      </Section>

      <Section id="languages" title="Languages">
        <LanguageList languages={languages} />
      </Section>
    </article>
  );
};

export default ResumePage;
