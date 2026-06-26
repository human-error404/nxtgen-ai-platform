"use client";

import { useState } from "react";
import { PRICING_MATRIX, type Currency, type Cycle } from "@/data/pricingMatrix";
import PricingCard from "@/components/pricing/PricingCard";
import ScrollReveal from "@/components/ui/ScrollReveal";

const CURRENCIES: { code: Currency; symbol: string; label: string }[] = [
  { code: "USD", symbol: "$", label: "USD" },
  { code: "EUR", symbol: "€", label: "EUR" },
  { code: "INR", symbol: "₹", label: "INR" },
];

export default function PricingSection() {
  const [cycle, setCycle] = useState<Cycle>("monthly");
  const [currency, setCurrency] = useState<Currency>("USD");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const selectedCurrency = CURRENCIES.find((c) => c.code === currency)!;

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="bg-arctic px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center text-center">
          <ScrollReveal as="h2" id="pricing-heading" className="font-mono text-2xl font-bold text-noir sm:text-3xl">
            Plans that scale with your pipelines.
          </ScrollReveal>
          <ScrollReveal delayMs={80} className="mt-3 max-w-md font-sans text-base text-noir/60">
            Start free. Upgrade when your data volume — not a sales call — tells you to.
          </ScrollReveal>

          <ScrollReveal delayMs={140} className="mt-8 flex flex-wrap items-center justify-center gap-4">

            {/* Billing Toggle */}
            <div className="inline-flex items-center gap-1 rounded-full bg-mint/50 p-1">
              {(["monthly", "annual"] as Cycle[]).map((option) => (
                <button
                  key={option}
                  onClick={() => setCycle(option)}
                  aria-pressed={cycle === option}
                  className={`relative rounded-full px-5 py-2 font-mono text-sm font-medium capitalize transition-colors duration-[180ms] ease-out ${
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

            {/* Currency Switcher */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen((v) => !v)}
                aria-expanded={dropdownOpen}
                className="flex items-center gap-2 rounded-full border border-noir/15 bg-arctic px-4 py-2 font-mono text-sm font-medium text-noir transition-colors duration-[180ms] hover:border-noir/30"
              >
                {selectedCurrency.label} {selectedCurrency.symbol}
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" className={`transition-transform duration-[180ms] ${dropdownOpen ? "rotate-180" : ""}`}>
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                </svg>
              </button>

              {dropdownOpen && (
                <ul className="absolute right-0 top-full z-20 mt-2 w-36 overflow-hidden rounded-xl border border-noir/10 bg-arctic shadow-lg">
                  {CURRENCIES.map((c) => (
                    <li key={c.code}>
                      <button
                        onClick={() => { setCurrency(c.code); setDropdownOpen(false); }}
                        className={`flex w-full items-center justify-between px-4 py-2.5 text-left font-mono text-sm transition-colors duration-[180ms] hover:bg-mint/40 ${
                          currency === c.code ? "text-forsythia font-semibold" : "text-noir"
                        }`}
                      >
                        <span>{c.label}</span>
                        <span className="text-noir/50">{c.symbol}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

          </ScrollReveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3" role="list" aria-label="Pricing tiers">
          {PRICING_MATRIX.map((config, index) => (
            <ScrollReveal key={config.id} delayMs={index * 80} role="listitem">
              <PricingCard
                config={config}
                cycle={cycle}
                currency={currency}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
