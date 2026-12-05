"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { getHeaderVisibility } from "./getHeaderVisibility";
import styles from "./AutoHideHeader.module.css";

type AutoHideHeaderProps = { children: ReactNode };

// A client component only for the scroll behavior; the header's content
// comes in as children, so it stays server-rendered
export const AutoHideHeader = ({ children }: AutoHideHeaderProps) => {
  const ref = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);

  // An effect, not an event handler: scrolling is the browser's, so no
  // React event fires for it
  useEffect(() => {
    // The visible part of the page, which on phones changes as the
    // browser's address bar slides in and out
    const getVisibleHeight = () =>
      window.visualViewport?.height ?? window.innerHeight;
    let previousY = window.scrollY;
    let visibleHeight = getVisibleHeight();

    const handleScroll = () => {
      const header = ref.current;
      if (!header) {
        return;
      }
      const currentY = window.scrollY;
      // While Chrome on Android slides its address bar away, it grows the
      // visible area frame by frame and lowers the scroll position by the
      // same amount, keeping the bottom edge in place: a scroll up, while
      // the reader is scrolling down. (And the reverse as the bar comes
      // back.) That isn't the reader, so start counting again from here.
      // window.innerHeight only changes once the bar is fully gone, too late
      const currentHeight = getVisibleHeight();
      if (currentHeight !== visibleHeight) {
        visibleHeight = currentHeight;
        previousY = currentY;
        return;
      }
      const visibility = getHeaderVisibility({
        previousY,
        currentY,
        topZone: header.offsetHeight,
      });
      if (visibility === "unchanged") {
        return;
      }
      previousY = currentY;
      setHidden(visibility === "hidden");
    };

    // Passive: the handler never cancels scrolling, so the browser can
    // scroll right away without waiting for it
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Shares the header's height with CSS, which keeps focused items from
  // ending up behind it (scroll-padding-top in globals.css). The height
  // changes when the nav wraps onto a second row, or with the text size
  useEffect(() => {
    const header = ref.current;
    if (!header) {
      return;
    }
    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      root.style.setProperty("--header-height", `${header.offsetHeight}px`);
    });
    observer.observe(header);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--header-height");
    };
  }, []);

  return (
    <header
      ref={ref}
      className={styles.header}
      data-hidden={hidden || undefined}
    >
      {children}
    </header>
  );
};
