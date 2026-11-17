import type { Metadata } from "next";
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
      <header className={styles.intro}>
        <h1 className={styles.title}>About me</h1>
        <p className={styles.lead}>
          Placeholder: one or two sentences on who I am and what kind of
          developer I am.
        </p>
      </header>

      <section className={styles.section} aria-labelledby="background-title">
        <h2 id="background-title" className={styles.heading}>
          Background
        </h2>
        <p>
          Placeholder: where I come from, how I got into development, and what I
          have worked on so far.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="skills-title">
        <h2 id="skills-title" className={styles.heading}>
          Skills
        </h2>
        <ul className={styles.skills}>
          {SKILLS.map((skill) => (
            <li key={skill} className={styles.skill}>
              {skill}
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="looking-for-title">
        <h2 id="looking-for-title" className={styles.heading}>
          What I&apos;m looking for
        </h2>
        <p>
          Placeholder: frontend or full stack roles, remote, on international
          teams, and what matters to me in a team.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="languages-title">
        <h2 id="languages-title" className={styles.heading}>
          Languages
        </h2>
        <ul>
          {LANGUAGES.map(({ name, level }) => (
            <li key={name}>
              {name} ({level})
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="outside-work-title">
        <h2 id="outside-work-title" className={styles.heading}>
          Outside of work
        </h2>
        <p>
          Placeholder: two to four specific sentences about hobbies or
          interests. Specific beats generic.
        </p>
      </section>
    </article>
  );
}
