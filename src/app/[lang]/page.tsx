import type { Metadata } from "next";
import Link from "next/link";
import { Mark } from "@/components/ui/Mark/Mark";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { getProfile } from "@/content/profile";
import { readLocale } from "./read-locale";
import styles from "./page.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const HomePage = async ({ params }: PageProps<"/[lang]">) => {
  const { tagline, pitch, lookingForSummary } = getProfile(
    await readLocale(params),
  );

  return (
    <div className={styles.home}>
      <div className={styles.intro}>
        <Mark />
        <PageHeader title="Hi, I'm Felicitas." lead={tagline} />
      </div>
      <p>{pitch}</p>
      <p>{lookingForSummary}</p>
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
};

export default HomePage;
