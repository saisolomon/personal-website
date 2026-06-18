import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://isaiahsolomon.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Isaiah Solomon — Finance Student · Two-Time Founder · Stablecoin & Fintech",
  description:
    "Isaiah 'Sai' Solomon — finance student, two-time founder, and SDR on the Stablecoin Sales Team at Jeeves. Stablecoins, cross-border payments, and AI, based in Jacksonville, FL.",
  keywords: [
    "Isaiah Solomon",
    "fintech",
    "stablecoins",
    "cross-border payments",
    "Jeeves",
    "sales development representative",
    "founder",
    "finance",
    "AI agents",
    "Jacksonville",
  ],
  authors: [{ name: "Isaiah Solomon" }],
  openGraph: {
    title: "Isaiah Solomon — Finance Student · Two-Time Founder · Stablecoin & Fintech",
    description:
      "Finance student, two-time founder, and SDR on the Stablecoin Sales Team at Jeeves — stablecoins, cross-border payments, and the AI tools reshaping how business gets done.",
    url: siteUrl,
    siteName: "Isaiah Solomon",
    type: "website",
    images: [{ url: "/isaiah.jpg", width: 880, height: 1140, alt: "Isaiah Solomon" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Isaiah Solomon — Finance Student · Two-Time Founder · Stablecoin & Fintech",
    description:
      "Finance student, two-time founder, and SDR on the Stablecoin Sales Team at Jeeves, based in Jacksonville, FL.",
    images: ["/isaiah.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body className="font-sans antialiased selection:text-white">{children}</body>
    </html>
  );
}
