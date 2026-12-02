"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./HomeLink.module.css";

// The site name is the only link home (the nav has no Home item), so on the
// home page it carries aria-current, the cue a Home nav link used to give
export const HomeLink = () => {
  const pathname = usePathname();

  return (
    <Link
      href="/"
      className={styles.name}
      aria-current={pathname === "/" ? "page" : undefined}
    >
      Felicitas
    </Link>
  );
};
