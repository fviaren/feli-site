"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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

// "page" for the exact page; "true" for a parent section, e.g. Projects on a
// case study page. "/" is excluded, since every path starts with it.
const getAriaCurrent = (
  pathname: string,
  href: string,
): "page" | "true" | undefined => {
  if (pathname === href) {
    return "page";
  }
  if (href !== "/" && pathname.startsWith(`${href}/`)) {
    return "true";
  }
  return undefined;
};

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
