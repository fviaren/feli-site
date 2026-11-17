import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className={styles.notFound}>
      <PageHeader
        title="Page not found"
        lead="The page you're looking for doesn't exist or has moved."
      />
      <p>
        <Link href="/">Go to the home page</Link>
      </p>
    </div>
  );
}
