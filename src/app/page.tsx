import styles from "./page.module.css";

export default function Home() {
  return (
    <section className={styles.intro} aria-labelledby="intro-title">
      <h1 id="intro-title" className={styles.title}>
        Hi, I&apos;m Felicitas.
      </h1>
      <p className={styles.lead}>
        Placeholder intro: a short line about the kind of frontend and full
        stack work I do, and what I&apos;m looking for next.
      </p>
    </section>
  );
}
