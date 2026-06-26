import type { Currency, Cycle, TierConfig } from "@/data/pricingMatrix";
import { computeAnnualTotal, computePrice, formatPrice } from "@/lib/pricing";
import Button from "@/components/ui/Button";

interface PricingCardProps {
  config: TierConfig;
  cycle: Cycle;
  currency: Currency;
}

export default function PricingCard({ config, cycle, currency }: PricingCardProps) {
  const hl = config.highlighted;
  const price = computePrice(config.id, cycle, currency);
  const annualTotal = cycle === "annual" ? computeAnnualTotal(config.id, currency) : null;

  return (
    <div
      className={`flex flex-col rounded-2xl p-7 transition-transform duration-[180ms] ease-out hover:-translate-y-1 ${
        hl ? "bg-nocturnal text-arctic ring-2 ring-forsythia" : "bg-mint/40 text-noir"
      }`}
    >
      {hl && (
        <span className="mb-3 inline-flex w-fit rounded-full bg-forsythia px-3 py-1 font-mono text-[11px] font-semibold text-noir">
          MOST POPULAR
        </span>
      )}

      <h3 className="font-mono text-xl font-bold">{config.name}</h3>
      <p className={`mt-1.5 font-sans text-sm ${hl ? "text-arctic/60" : "text-noir/60"}`}>
        {config.tagline}
      </p>

      {/* Price display — rendered directly, always correct */}
      <div className="mt-6">
        <div className="flex items-baseline gap-1.5">
          <span className={`font-mono text-4xl font-bold ${hl ? "text-arctic" : "text-noir"}`}>
            {formatPrice(price, currency)}
          </span>
          <span className={`font-sans text-sm ${hl ? "text-arctic/50" : "text-noir/50"}`}>
            {cycle === "annual" ? "/mo, billed yearly" : "/mo"}
          </span>
        </div>
        {annualTotal && (
          <p className={`mt-1 font-sans text-xs ${hl ? "text-arctic/40" : "text-noir/40"}`}>
            {formatPrice(annualTotal, currency)} billed annually
          </p>
        )}
      </div>

      <ul className="mt-7 flex flex-1 flex-col gap-3">
        {config.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 font-sans text-sm">
            <span
              className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                hl ? "bg-forsythia/20 text-forsythia" : "bg-forsythia/25 text-saffron"
              }`}
            >
              <svg viewBox="0 0 12 12" width="8" height="8" fill="none" aria-hidden="true">
                <path
                  d="M2 6.2 4.6 9 10 3"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className={hl ? "text-arctic/85" : "text-noir/80"}>{feature}</span>
          </li>
        ))}
      </ul>

      <Button
        variant={hl ? "primary" : "secondary"}
        className={`mt-8 w-full ${
          !hl ? "border-noir/20 text-noir hover:border-noir/40 hover:bg-noir/5" : ""
        }`}
      >
        {config.ctaLabel}
      </Button>
    </div>
  );
}
