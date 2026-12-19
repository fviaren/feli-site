"use client";

import Link from "next/link";
import type { Locale } from "@/content/locale";
import { localePath } from "@/content/locale-path";
import type { UiText } from "@/content/ui";
import { getAriaCurrent } from "./getAriaCurrent";
import { usePagePath } from "../usePagePath";
import styles from "./Nav.module.css";

type NavLabels = UiText["layout"]["nav"];

type NavItem = {
  path: `/${string}`;
  label: Exclude<keyof NavLabels, "name">;
};

const NAV_ITEMS: readonly NavItem[] = [
  { path: "/about", label: "about" },
  { path: "/projects", label: "projects" },
  { path: "/beyond-code", label: "beyondCode" },
  { path: "/resume", label: "resume" },
];

type NavProps = {
  lang: Locale;
  /** Plain strings, so they can be passed from the server to this client
   * component */
  labels: NavLabels;
};

export const Nav = ({ lang, labels }: NavProps) => {
  const pathname = usePagePath();

  return (
    <nav aria-label={labels.name}>
      <ul className={styles.list}>
        {NAV_ITEMS.map(({ path, label }) => {
          const href = localePath(lang, path);

          return (
            <li key={path}>
              <Link
                href={href}
                className={styles.link}
                aria-current={getAriaCurrent(pathname, href)}
              >
                {labels[label]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
