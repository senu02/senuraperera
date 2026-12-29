"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import type LocomotiveScroll from "locomotive-scroll";

// Keep in step with scroll-padding-top in globals.css.
const HEADER_OFFSET = 88;

/**
 * Smooth scrolling for the mouse wheel and for links to sections on the same
 * page. Next.js handles scroll position when moving between pages.
 */
export default function PageScrollWrapper({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let scroll: LocomotiveScroll | undefined;

    import("locomotive-scroll").then(({ default: Scroll }) => {
      // The page may have changed while the library was loading.
      if (!cancelled) {
        scroll = new Scroll({
          // Stop section links just below the 72px sticky header.
          lenisOptions: { anchors: { offset: -HEADER_OFFSET } },
        });
      }
    });

    return () => {
      cancelled = true;
      scroll?.destroy();
    };
  }, [pathname]);

  return children;
}
