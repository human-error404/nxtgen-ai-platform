import {
  ANNUAL_DISCOUNT,
  CURRENCIES,
  PRICING_MATRIX,
  type Currency,
  type Cycle,
  type Tier,
} from "@/data/pricingMatrix";

/**
 * Computes the display price for a given tier, billing cycle, and currency.
 * Single source of truth — every price shown in the UI must flow through here.
 * Annual cycle shows the discounted *monthly-equivalent* rate, billed yearly.
 */
export function computePrice(tier: Tier, cycle: Cycle, currency: Currency): number {
  const config = PRICING_MATRIX.find((t) => t.id === tier);
  if (!config) throw new Error(`Unknown tier: ${tier}`);

  const base = config.monthlyBase[currency];
  if (cycle === "annual") {
    const discounted = base * (1 - ANNUAL_DISCOUNT);
    return roundForCurrency(discounted, currency);
  }
  return roundForCurrency(base, currency);
}

/** Annual total billed up-front, for the "billed annually" microcopy. */
export function computeAnnualTotal(tier: Tier, currency: Currency): number {
  const monthlyEquivalent = computePrice(tier, "annual", currency);
  return roundForCurrency(monthlyEquivalent * 12, currency);
}

function roundForCurrency(amount: number, _currency: Currency): number {
  // All three supported currencies (USD, EUR, INR) round to whole units for
  // clean pricing-card display. Currency is still threaded through so a
  // future currency needing different rounding (e.g. zero-decimal JPY,
  // 3-decimal BHD) only requires a change in this one function.
  return Math.round(amount);
}

export function formatPrice(amount: number, currency: Currency): string {
  const meta = CURRENCIES.find((c) => c.code === currency);
  const symbol = meta?.symbol ?? "";
  return `${symbol}${amount.toLocaleString(currency === "INR" ? "en-IN" : "en-US")}`;
}
