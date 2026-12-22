import type { Metadata } from "next";
import { ResumeList } from "@/components/resume/ResumeList/ResumeList";
import { ContactLinks } from "@/components/ui/ContactLinks/ContactLinks";
import { LanguageList } from "@/components/ui/LanguageList/LanguageList";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { Section } from "@/components/ui/Section/Section";
import { SkillGroupList } from "@/components/profile/SkillGroupList/SkillGroupList";
import { getProfile } from "@/content/profile";
import { getUi } from "@/content/ui";
import { readLocale } from "../../read-locale";
import { Icon } from "@/components/ui/Icon/Icon";
import styles from "./page.module.css";

export const generateMetadata = async ({
  params,
}: PageProps<"/[lang]/resume">): Promise<Metadata> => ({
  ...getUi(await readLocale(params)).metadata.resume,
  alternates: { canonical: "/resume" },
});

const ResumePage = async ({ params }: PageProps<"/[lang]/resume">) => {
  const lang = await readLocale(params);
  const {
    headline,
    summary,
    lookingForRole,
    experience,
    earlierExperience,
    education,
    skillGroups,
    languages,
  } = getProfile(lang);
  const { resume } = getUi(lang).pages;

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
          {resume.download}
        </a>
      </div>

      <Section id="summary" title={resume.summary}>
        <p>{summary}</p>
      </Section>

      <Section id="looking-for" title={resume.lookingFor}>
        <p>{lookingForRole}</p>
      </Section>

      <Section id="experience" title={resume.experience}>
        <ResumeList items={experience} lang={lang} />
      </Section>

      <Section id="earlier-experience" title={resume.earlierExperience}>
        <ResumeList items={earlierExperience} lang={lang} />
      </Section>

      <Section id="education" title={resume.education}>
        <ResumeList items={education} lang={lang} />
      </Section>

      <Section id="skills" title={resume.skills}>
        <SkillGroupList groups={skillGroups} />
      </Section>

      <Section id="languages" title={resume.languages}>
        <LanguageList languages={languages} lang={lang} />
      </Section>
    </article>
  );
};

export default ResumePage;
