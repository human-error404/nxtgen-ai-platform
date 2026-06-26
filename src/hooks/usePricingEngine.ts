"use client";

import { useCallback, useEffect, useRef } from "react";
import type { Currency, Cycle } from "@/data/pricingMatrix";

export const PRICING_EVENT = "pricing-change";

export interface PricingChangeDetail {
  cycle?: Cycle;
  currency?: Currency;
}

/**
 * Pub/sub for pricing state. Publishers (BillingToggle, CurrencySwitcher)
 * dispatch a CustomEvent on `window`. Subscribers (PriceDisplay) read it
 * and mutate their own DOM node directly via ref — no React re-render,
 * no parent reflow, no useState anywhere in this chain.
 */
export function usePricingPublisher() {
  const publish = useCallback((detail: PricingChangeDetail) => {
    window.dispatchEvent(new CustomEvent<PricingChangeDetail>(PRICING_EVENT, { detail }));
  }, []);
  return publish;
}

export function usePricingSubscriber(onChange: (detail: PricingChangeDetail) => void) {
  const handlerRef = useRef(onChange);
  handlerRef.current = onChange;

  useEffect(() => {
    const listener = (e: Event) => {
      const custom = e as CustomEvent<PricingChangeDetail>;
      handlerRef.current(custom.detail);
    };
    window.addEventListener(PRICING_EVENT, listener);
    return () => window.removeEventListener(PRICING_EVENT, listener);
  }, []);
}
