export type Tier = "starter" | "pro" | "enterprise";
export type Cycle = "monthly" | "annual";
export type Currency = "INR" | "USD" | "EUR";

export interface TierConfig {
  id: Tier;
  name: string;
  tagline: string;
  monthlyBase: Record<Currency, number>;
  features: string[];
  highlighted?: boolean;
  ctaLabel: string;
}

export const ANNUAL_DISCOUNT = 0.2; // 20% off when billed annually

export const CURRENCIES: { code: Currency; symbol: string; label: string }[] = [
  { code: "USD", symbol: "$", label: "USD" },
  { code: "EUR", symbol: "€", label: "EUR" },
  { code: "INR", symbol: "₹", label: "INR" },
];

// Base monthly price per currency, set independently per market (not FX-converted)
// so a hackathon judge toggling currency sees deliberate, non-trivial numbers.
export const PRICING_MATRIX: TierConfig[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For teams validating their first pipeline",
    monthlyBase: { USD: 29, EUR: 27, INR: 1999 },
    features: [
      "Up to 3 active pipelines",
      "10K rows processed / month",
      "Community support",
      "Standard connectors",
    ],
    ctaLabel: "Start free trial",
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For teams running production workloads",
    monthlyBase: { USD: 99, EUR: 92, INR: 6999 },
    features: [
      "Unlimited pipelines",
      "1M rows processed / month",
      "Priority support, 24h SLA",
      "Advanced connectors + webhooks",
      "Custom workflow builder",
    ],
    highlighted: true,
    ctaLabel: "Start free trial",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For orgs with compliance & scale needs",
    monthlyBase: { USD: 299, EUR: 279, INR: 21999 },
    features: [
      "Unlimited rows & pipelines",
      "Dedicated infrastructure",
      "SSO + audit logs",
      "Dedicated success engineer",
      "Custom SLA & contract terms",
    ],
    ctaLabel: "Talk to sales",
  },
];
