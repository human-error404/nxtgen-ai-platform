"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Brief entry loader. Mounts, holds for ~350ms (well under the 500ms
 * entry budget), fades out over 200ms, then unmounts.
 * Page content renders underneath immediately — never blocks TTI.
 */
export default function Loader() {
  const [phase, setPhase] = useState<"in" | "out" | "done">("in");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Hold for 300ms, then start fade-out
    timerRef.current = setTimeout(() => setPhase("out"), 300);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Remove from DOM after fade-out transition completes (200ms)
  useEffect(() => {
    if (phase !== "out") return;
    timerRef.current = setTimeout(() => setPhase("done"), 220);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-noir"
      style={{
        opacity: phase === "in" ? 1 : 0,
        transition: "opacity 200ms ease-out",
        pointerEvents: "none",
      }}
    >
      <div className="font-mono text-sm tracking-widest text-forsythia">
        <span className="inline-block animate-pulse-glow">STREAMLINE</span>
      </div>
    </div>
  );
}
