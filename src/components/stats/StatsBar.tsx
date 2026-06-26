"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

const STATS: Stat[] = [
  { value: 1200000, suffix: "+", label: "rows processed daily" },
  { value: 99, suffix: ".97%", label: "pipeline uptime" },
  { value: 40, suffix: "ms", label: "median transform latency" },
  { value: 6, suffix: "min", label: "average setup to first pipeline" },
];

function formatValue(value: number, raw: number): string {
  if (raw >= 1000000) return (value / 1000000).toFixed(value < 1000000 ? 1 : 0) + "M";
  return value.toLocaleString();
}

function StatItem({ stat, isActive }: { stat: Stat; isActive: boolean }) {
  const animated = useAnimatedCounter(stat.value, isActive);
  const display = stat.value >= 1000000 ? formatValue(animated, stat.value) : animated;

  return (
    <div className="flex flex-col">
      <span className="font-mono text-3xl font-bold text-noir sm:text-4xl">
        {display}
        <span className="text-saffron">{stat.suffix}</span>
      </span>
      <span className="mt-1 font-sans text-sm text-noir/60">{stat.label}</span>
    </div>
  );
}

export default function StatsBar() {
  const { ref, isVisible } = useScrollReveal(0.3);

  return (
    <section className="bg-mint px-6 py-14 lg:px-8" aria-label="Platform performance metrics">
      <div
        ref={ref}
        className="mx-auto grid max-w-7xl grid-cols-2 gap-8 sm:grid-cols-4 lg:gap-12"
      >
        {STATS.map((stat) => (
          <StatItem key={stat.label} stat={stat} isActive={isVisible} />
        ))}
      </div>
    </section>
  );
}
