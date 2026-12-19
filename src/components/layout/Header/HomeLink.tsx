"use client";

import Link from "next/link";
import type { Locale } from "@/content/locale";
import { localePath } from "@/content/locale-path";
import { usePagePath } from "../usePagePath";
import styles from "./HomeLink.module.css";

// The site name is the only link home (the nav has no Home item), so on the
// home page it carries aria-current, the cue a Home nav link used to give
export const HomeLink = ({ lang }: { lang: Locale }) => {
  const pathname = usePagePath();
  const href = localePath(lang, "/");

  return (
    <Link
      href={href}
      className={styles.name}
      aria-current={pathname === href ? "page" : undefined}
    >
      Felicitas
    </Link>
  );
};
