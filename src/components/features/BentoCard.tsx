"use client";

import SvgIcon from "@/components/ui/SvgIcon";
import type { FeatureCard } from "@/data/featuresData";

const ACCENT_BG: Record<FeatureCard["accentColor"], string> = {
  forsythia: "bg-forsythia/15 text-forsythia",
  saffron: "bg-saffron/15 text-saffron",
  mint: "bg-mint/40 text-nocturnal",
};

const ACCENT_BORDER: Record<FeatureCard["accentColor"], string> = {
  forsythia: "hover:border-forsythia/50",
  saffron: "hover:border-saffron/50",
  mint: "hover:border-mint",
};

interface BentoCardProps {
  feature: FeatureCard;
  isActive: boolean;
  onHover: () => void;
  /** Index used by the parent to transfer context on resize */
  index: number;
}

export default function BentoCard({ feature, isActive, onHover }: BentoCardProps) {
  return (
    <button
      onMouseEnter={onHover}
      onFocus={onHover}
      aria-pressed={isActive}
      className={`group flex w-full flex-col gap-4 rounded-2xl border-2 bg-nocturnal/40 p-6 text-left transition-all duration-hover ease-out-hover ${
        isActive ? "border-forsythia bg-nocturnal/70" : "border-transparent"
      } ${ACCENT_BORDER[feature.accentColor]}`}
    >
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl ${ACCENT_BG[feature.accentColor]}`}
      >
        <SvgIcon name={feature.icon} alt="" size={20} />
      </div>

      <div>
        <h3 className="font-mono text-base font-semibold text-arctic">{feature.title}</h3>
        <p className="mt-1.5 font-sans text-sm leading-relaxed text-arctic/60">
          {feature.description}
        </p>
      </div>

      {/* Mini diagram/flowchart visual, revealed on active state */}
      <div
        className={`overflow-hidden transition-all duration-layout ease-layout ${
          isActive ? "max-h-12 opacity-100" : "max-h-0 opacity-0"
        }`}
        aria-hidden={!isActive}
      >
        <div className="flex items-center gap-2 rounded-lg bg-noir/40 px-3 py-2 font-mono text-xs text-forsythia">
          {feature.diagramLabel}
        </div>
      </div>
    </button>
  );
}
