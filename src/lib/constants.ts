export const BREAKPOINTS = {
  mobile: 0,
  tablet: 768,
  desktop: 1024,
} as const;

export type Breakpoint = keyof typeof BREAKPOINTS;

export const TIMINGS = {
  hoverMs: 180, // within plan's 150-200ms hover spec
  layoutMs: 350, // within plan's 300-400ms layout spec
} as const;

export const EASING = {
  hoverOut: "cubic-bezier(0.16, 1, 0.3, 1)", // ease-out
  layout: "cubic-bezier(0.65, 0, 0.35, 1)", // ease-in-out
} as const;
