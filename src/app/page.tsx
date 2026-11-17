import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.home}>
      <PageHeader
        title="Hi, I'm Felicitas."
        lead="Placeholder intro: a short line about the kind of frontend and full stack work I do, and what I'm looking for next."
      />
    </div>
  );
}
