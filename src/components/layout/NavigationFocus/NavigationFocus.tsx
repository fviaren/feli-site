"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type NavigationFocusProps = {
  /** id of the element holding each page's content, usually <main> */
  containerId: string;
};

// A link to another page swaps the content without a full page load, and
// the browser leaves focus on the link that was used. For a link in the
// header, the next Tab then goes to the next link in the header instead of
// into the new page. Moving focus to the new page's heading starts it where
// reading starts, and screen readers read out the new page's title
export const NavigationFocus = ({ containerId }: NavigationFocusProps) => {
  const pathname = usePathname();
  // The page that already has focus handled, so the first load, where the
  // browser starts at the top as usual, and a link to a part of the same
  // page (#…) are both left alone
  const handledPathname = useRef(pathname);

  // An effect: the new page arrives from the router, after the click that
  // asked for it, so there's no event of its own to handle
  useEffect(() => {
    if (pathname === handledPathname.current) {
      return;
    }
    handledPathname.current = pathname;
    // preventScroll: going back and forward restores where the page was
    // scrolled to, which a jump to the heading would undo
    document
      .querySelector<HTMLElement>(`#${containerId} h1`)
      ?.focus({ preventScroll: true });
  }, [pathname, containerId]);

  return null;
};
