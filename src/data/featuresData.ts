export interface FeatureCard {
  id: string;
  icon: string; // filename in public/svgs
  title: string;
  description: string;
  diagramLabel: string; // small label rendered inside the bento diagram visual
  accentColor: "forsythia" | "saffron" | "mint";
}

export const FEATURES_DATA: FeatureCard[] = [
  {
    id: "pipelines",
    icon: "arrow-path.svg",
    title: "Data Pipelines",
    description:
      "Connect any source, transform on schedule, and land clean data exactly where your team works.",
    diagramLabel: "Source → Transform → Sink",
    accentColor: "forsythia",
  },
  {
    id: "analytics",
    icon: "arrow-trending-up.svg",
    title: "Performance Analytics",
    description:
      "Track throughput, latency, and failure rate per pipeline with alerts before they become incidents.",
    diagramLabel: "p50 · p95 · p99",
    accentColor: "saffron",
  },
  {
    id: "insights",
    icon: "chart-pie.svg",
    title: "Insights Dashboard",
    description:
      "Auto-generated breakdowns of where your data volume, cost, and errors actually come from.",
    diagramLabel: "Cost by source",
    accentColor: "mint",
  },
  {
    id: "workflows",
    icon: "cog-8-tooth.svg",
    title: "Custom Workflows",
    description:
      "Branch, retry, and gate steps with a visual builder — no YAML, no redeploys to change logic.",
    diagramLabel: "If → Retry → Notify",
    accentColor: "forsythia",
  },
  {
    id: "integrations",
    icon: "link-solid.svg",
    title: "Integrations",
    description:
      "Native connectors for the warehouses, queues, and SaaS tools your stack already runs on.",
    diagramLabel: "40+ connectors",
    accentColor: "saffron",
  },
];
