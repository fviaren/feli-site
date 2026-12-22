import type { Metadata } from "next";
import Link from "next/link";
import { Mark } from "@/components/ui/Mark/Mark";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { localePath } from "@/content/locale-path";
import { getProfile } from "@/content/profile";
import { getUi } from "@/content/ui";
import { readLocale } from "../read-locale";
import styles from "./page.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const HomePage = async ({ params }: PageProps<"/[lang]">) => {
  const lang = await readLocale(params);
  const { tagline, pitch, lookingForSummary } = getProfile(lang);
  const { home } = getUi(lang).pages;

  return (
    <div className={styles.home}>
      <div className={styles.intro}>
        <Mark />
        <PageHeader title={home.greeting} lead={tagline} />
      </div>
      <p>{pitch}</p>
      <p>{lookingForSummary}</p>
      <div className={styles.actions}>
        <Link href={localePath(lang, "/about")} className={styles.primary}>
          {home.aboutLink}
        </Link>
        <Link href={localePath(lang, "/resume")} className={styles.secondary}>
          {home.resumeLink}
        </Link>
      </div>
    </div>
  );
};

export default HomePage;
