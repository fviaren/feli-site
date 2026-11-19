import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import styles from "./page.module.css";

const HomePage = () => (
  <div className={styles.home}>
    <PageHeader
      title="Hi, I'm Felicitas."
      lead="Ahoy! Plunder the code, hoist the mainsail, and splice the mainbrace."
    />
    <p className={styles.intro}>
      Shiver me timbers, the crew be sailin&apos; past the reef with a chest of
      doubloons and a parrot that knows too much. Weigh anchor, ye scallywags,
      for the horizon be wide and the grog be plenty.
    </p>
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
