"use client";

import { useEffect, useRef } from "react";
import type { Currency, Cycle, Tier } from "@/data/pricingMatrix";
import { computeAnnualTotal, computePrice, formatPrice } from "@/lib/pricing";
import { usePricingSubscriber, type PricingChangeDetail } from "@/hooks/usePricingEngine";

interface PriceDisplayProps {
  tier: Tier;
  initialCycle: Cycle;
  initialCurrency: Currency;
  /** Pass true for cards on dark backgrounds so text is arctic instead of noir */
  dark?: boolean;
}

export default function PriceDisplay({
  tier,
  initialCycle,
  initialCurrency,
  dark = false,
}: PriceDisplayProps) {
  const priceRef = useRef<HTMLSpanElement | null>(null);
  const periodRef = useRef<HTMLSpanElement | null>(null);
  const billedRef = useRef<HTMLParagraphElement | null>(null);
  const cycleRef = useRef<Cycle>(initialCycle);
  const currencyRef = useRef<Currency>(initialCurrency);

  const render = () => {
    const price = computePrice(tier, cycleRef.current, currencyRef.current);
    if (priceRef.current) {
      priceRef.current.textContent = formatPrice(price, currencyRef.current);
    }
    if (periodRef.current) {
      periodRef.current.textContent =
        cycleRef.current === "annual" ? "/mo, billed yearly" : "/mo";
    }
    if (billedRef.current) {
      if (cycleRef.current === "annual") {
        const total = computeAnnualTotal(tier, currencyRef.current);
        billedRef.current.textContent = `${formatPrice(total, currencyRef.current)} billed annually`;
      } else {
        billedRef.current.textContent = "";
      }
    }
  };

  useEffect(() => {
    render();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  usePricingSubscriber((detail: PricingChangeDetail) => {
    if (detail.cycle !== undefined) cycleRef.current = detail.cycle;
    if (detail.currency !== undefined) currencyRef.current = detail.currency;
    render();
  });

  return (
    <div>
      <div className="flex items-baseline gap-1.5">
        <span
          ref={priceRef}
          className={`font-mono text-4xl font-bold ${dark ? "text-arctic" : "text-noir"}`}
        />
        <span
          ref={periodRef}
          className={`font-sans text-sm ${dark ? "text-arctic/50" : "text-noir/50"}`}
        />
      </div>
      <p
        ref={billedRef}
        className={`mt-1 font-sans text-xs ${dark ? "text-arctic/40" : "text-noir/40"}`}
      />
    </div>
  );
}
