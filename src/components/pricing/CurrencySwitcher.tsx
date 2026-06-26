"use client";

import { useState, useRef, useEffect } from "react";
import { CURRENCIES, type Currency } from "@/data/pricingMatrix";
import { usePricingPublisher } from "@/hooks/usePricingEngine";
import SvgIcon from "@/components/ui/SvgIcon";

export default function CurrencySwitcher() {
  const [currency, setCurrency] = useState<Currency>("USD");
  const [open, setOpen] = useState(false);
  const publish = usePricingPublisher();
  const rootRef = useRef<HTMLDivElement | null>(null);

  const handleSelect = (next: Currency) => {
    setCurrency(next);
    publish({ currency: next });
    setOpen(false);
  };

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", onClickOutside);
    return () => document.removeEventListener("click", onClickOutside);
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full border border-noir/15 bg-arctic px-4 py-2 font-mono text-sm font-medium text-noir transition-colors duration-hover hover:border-noir/30"
      >
        {currency}
        <SvgIcon
          name="chevron-down.svg"
          alt=""
          size={14}
          className={`transition-transform duration-hover ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul className="absolute right-0 top-full z-20 mt-2 w-32 overflow-hidden rounded-xl border border-noir/10 bg-arctic shadow-lg">
          {CURRENCIES.map((c) => (
            <li key={c.code}>
              <button
                onClick={() => handleSelect(c.code)}
                className={`flex w-full items-center justify-between px-4 py-2.5 text-left font-mono text-sm transition-colors duration-hover hover:bg-mint/40 ${
                  currency === c.code ? "text-forsythia" : "text-noir"
                }`}
              >
                <span>{c.label}</span>
                <span className="text-noir/40">{c.symbol}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
