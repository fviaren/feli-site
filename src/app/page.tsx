import type { Metadata } from "next";
import Link from "next/link";
import { Mark } from "@/components/ui/Mark/Mark";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { LOOKING_FOR_SUMMARY, PITCH, TAGLINE } from "@/content/profile";
import styles from "./page.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const HomePage = () => (
  <div className={styles.home}>
    <div className={styles.intro}>
      <Mark />
      <PageHeader title="Hi, I'm Felicitas." lead={TAGLINE} />
    </div>
    <p>{PITCH}</p>
    <p>{LOOKING_FOR_SUMMARY}</p>
    <div className={styles.actions}>
      <Link href="/about" className={styles.primary}>
        About me
      </Link>
      <Link href="/resume" className={styles.secondary}>
        View resume
      </Link>
    </div>
  </div>
);

export default HomePage;
