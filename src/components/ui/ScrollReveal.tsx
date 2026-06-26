"use client";

import type { ReactNode, CSSProperties } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  /** Use the darken-text variant instead of fade-slide */
  darken?: boolean;
  /** Use light-text darken variant (for dark section backgrounds) */
  light?: boolean;
  as?: "div" | "h2" | "h3" | "p" | "span";
  id?: string;
  role?: string;
}

export default function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
  darken = false,
  light = false,
  as = "div",
  id,
  role,
}: ScrollRevealProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const baseClass = darken
    ? `darken-on-scroll ${light ? "darken-on-scroll--light" : ""}`
    : "reveal";
  const finalClassName = `${baseClass} ${isVisible ? "is-visible" : ""} ${className}`;
  const style = { "--reveal-delay": `${delayMs}ms` } as CSSProperties;
  const commonProps = { id, role, className: finalClassName, style };

  switch (as) {
    case "h2":
      return (
        <h2 ref={ref as React.Ref<HTMLHeadingElement>} {...commonProps}>
          {children}
        </h2>
      );
    case "h3":
      return (
        <h3 ref={ref as React.Ref<HTMLHeadingElement>} {...commonProps}>
          {children}
        </h3>
      );
    case "p":
      return (
        <p ref={ref as React.Ref<HTMLParagraphElement>} {...commonProps}>
          {children}
        </p>
      );
    case "span":
      return (
        <span ref={ref as React.Ref<HTMLSpanElement>} {...commonProps}>
          {children}
        </span>
      );
    default:
      return (
        <div ref={ref as React.Ref<HTMLDivElement>} {...commonProps}>
          {children}
        </div>
      );
  }
}
