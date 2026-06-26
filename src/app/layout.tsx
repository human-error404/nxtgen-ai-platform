import type { Metadata } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://example-ai-data-platform.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Streamline — AI Data Automation Platform",
  description:
    "Connect any source, automate transformation, and ship clean data on autopilot. Pipelines, analytics, and workflows built for teams who'd rather not babysit data.",
  keywords: [
    "data automation",
    "AI pipelines",
    "data integration platform",
    "workflow automation",
    "data analytics",
  ],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Streamline — AI Data Automation Platform",
    description:
      "Connect any source, automate transformation, and ship clean data on autopilot.",
    url: siteUrl,
    siteName: "Streamline",
    type: "website",
    images: [
      {
        url: `${siteUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Streamline — AI Data Automation Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Streamline — AI Data Automation Platform",
    description:
      "Connect any source, automate transformation, and ship clean data on autopilot.",
    images: [`${siteUrl}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} ${inter.variable}`}>
      <body className="bg-arctic font-sans text-noir antialiased">{children}</body>
    </html>
  );
}
