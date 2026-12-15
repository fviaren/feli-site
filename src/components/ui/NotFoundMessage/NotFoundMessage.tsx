import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import styles from "./NotFoundMessage.module.css";

export const NotFoundMessage = () => (
  <div className={styles.notFoundMessage}>
    <PageHeader
      title="Page not found"
      lead="The page you're looking for doesn't exist or has moved."
    />
    <p>
      <Link href="/">Go to the home page</Link>
    </p>
  </div>
);
