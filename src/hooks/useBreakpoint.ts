"use client";

import { useEffect, useState } from "react";
import { BREAKPOINTS, type Breakpoint } from "@/lib/constants";

/**
 * Returns the current breakpoint via matchMedia, updating on resize.
 * Used to decide which layout (bento vs accordion) is interactive,
 * while both remain mounted in the DOM via CSS visibility classes.
 */
export function useBreakpoint(): Breakpoint {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>("mobile");

  useEffect(() => {
    const desktopQuery = window.matchMedia(`(min-width: ${BREAKPOINTS.desktop}px)`);
    const tabletQuery = window.matchMedia(`(min-width: ${BREAKPOINTS.tablet}px)`);

    const evaluate = () => {
      if (desktopQuery.matches) setBreakpoint("desktop");
      else if (tabletQuery.matches) setBreakpoint("tablet");
      else setBreakpoint("mobile");
    };

    evaluate();
    desktopQuery.addEventListener("change", evaluate);
    tabletQuery.addEventListener("change", evaluate);

    return () => {
      desktopQuery.removeEventListener("change", evaluate);
      tabletQuery.removeEventListener("change", evaluate);
    };
  }, []);

  return breakpoint;
}
