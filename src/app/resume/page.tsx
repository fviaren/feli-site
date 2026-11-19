import type { Metadata } from "next";
import { ResumeList } from "@/components/resume/ResumeList/ResumeList";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { Section } from "@/components/ui/Section/Section";
import { CONTACT_LINKS, EDUCATION, EXPERIENCE } from "@/content/profile";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Felicitas Viarenghi: experience and education.",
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
  </article>
);

export default ResumePage;
