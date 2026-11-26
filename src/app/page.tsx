import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { PITCH, TAGLINE } from "@/content/profile";
import styles from "./page.module.css";

const HomePage = () => (
  <div className={styles.home}>
    <PageHeader title="Hi, I'm Felicitas." lead={TAGLINE} />
    <p>{PITCH}</p>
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
