"use client";

import { useState } from "react";
import type { Cycle } from "@/data/pricingMatrix";
import { usePricingPublisher } from "@/hooks/usePricingEngine";

export default function BillingToggle() {
  const [cycle, setCycle] = useState<Cycle>("monthly");
  const publish = usePricingPublisher();

  const handleSelect = (next: Cycle) => {
    setCycle(next);
    publish({ cycle: next });
  };

  return (
    <div className="inline-flex items-center gap-1 rounded-full bg-mint/50 p-1">
      {(["monthly", "annual"] as Cycle[]).map((option) => (
        <button
          key={option}
          onClick={() => handleSelect(option)}
          aria-pressed={cycle === option}
          className={`relative rounded-full px-5 py-2 font-mono text-sm font-medium capitalize transition-colors duration-hover ease-out-hover ${
            cycle === option ? "bg-forsythia text-noir" : "text-noir/60 hover:text-noir"
          }`}
        >
          {option}
          {option === "annual" && (
            <span className="ml-1.5 rounded-full bg-noir/10 px-2 py-0.5 text-[10px] font-semibold">
              -20%
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
