import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { Section } from "@/components/ui/Section/Section";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Felicitas Viarenghi: background, skills, and the roles I'm looking for.",
};

// Placeholder list — replace with the real stack
const SKILLS: readonly string[] = [
  "TypeScript",
  "React",
  "Next.js",
  "HTML & CSS",
  "Node.js",
  "Accessibility",
];

type Language = {
  name: string;
  level: string;
};

// Placeholder list — replace with real languages and levels (e.g. "native", "C1")
const LANGUAGES: readonly Language[] = [
  { name: "Language one", level: "native" },
  { name: "Language two", level: "C1" },
];

export default function AboutPage() {
  return (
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
        <ul className={styles.skills}>
          {SKILLS.map((skill) => (
            <li key={skill} className={styles.skill}>
              {skill}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="looking-for" title="What I'm looking for">
        <p>
          Placeholder: frontend or full stack roles, remote, on international
          teams, and what matters to me in a team.
        </p>
      </Section>

      <Section id="languages" title="Languages">
        <ul>
          {LANGUAGES.map(({ name, level }) => (
            <li key={name}>
              {name} ({level})
            </li>
          ))}
        </ul>
      </Section>

      <Section id="outside-work" title="Outside of work">
        <p>
          Placeholder: two to four specific sentences about hobbies or
          interests. Specific beats generic.
        </p>
      </Section>
    </article>
  );
}
