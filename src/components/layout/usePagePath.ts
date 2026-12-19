import { usePathname } from "next/navigation";
import { toPagePath } from "./toPagePath";

/** The page's address as visitors see it. usePathname alone gives
 * "/en/about" while the HTML is built and "/about" in the browser, because
 * of the rewrite in next.config.ts (ADR 0011). React doesn't correct an
 * attribute that differs between the two, so the menu lost its mark for
 * the current page on every page opened directly */
export const usePagePath = (): string => toPagePath(usePathname());
