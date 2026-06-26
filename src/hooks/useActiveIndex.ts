"use client";

import { useState } from "react";

/**
 * Single shared index used by both BentoGrid (desktop) and AccordionList (mobile).
 * Both components are always mounted (CSS hidden/block toggle), so this state
 * is never lost on resize — it lives above both, not inside either.
 */
export function useActiveIndex(initial = 0) {
  const [activeIndex, setActiveIndex] = useState(initial);
  return { activeIndex, setActiveIndex };
}
