"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getAriaCurrent } from "./getAriaCurrent";
import styles from "./Nav.module.css";

type NavItem = {
  href: string;
  label: string;
};

const NAV_ITEMS: readonly NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/beyond-code", label: "Beyond code" },
  { href: "/resume", label: "Resume" },
];

export const Nav = () => {
  const pathname = usePathname();

  return (
    <nav aria-label="Main">
      <ul className={styles.list}>
        {NAV_ITEMS.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className={styles.link}
              aria-current={getAriaCurrent(pathname, href)}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};
