"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { UiText } from "@/content/ui";
import { getAriaCurrent } from "./getAriaCurrent";
import styles from "./Nav.module.css";

type NavLabels = UiText["layout"]["nav"];

type NavItem = {
  href: string;
  label: Exclude<keyof NavLabels, "name">;
};

const NAV_ITEMS: readonly NavItem[] = [
  { href: "/about", label: "about" },
  { href: "/projects", label: "projects" },
  { href: "/beyond-code", label: "beyondCode" },
  { href: "/resume", label: "resume" },
];

type NavProps = {
  /** Plain strings, so they can be passed from the server to this client
   * component */
  labels: NavLabels;
};

export const Nav = ({ labels }: NavProps) => {
  const pathname = usePathname();

  return (
    <nav aria-label={labels.name}>
      <ul className={styles.list}>
        {NAV_ITEMS.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className={styles.link}
              aria-current={getAriaCurrent(pathname, href)}
            >
              {labels[label]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};
