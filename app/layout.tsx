import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", weight: ["400","500","600","700","800","900"], display: "swap" });

export const metadata: Metadata = {
  title: "PremierKey Real Estate | Sydney NSW | Award-Winning Property Agent",
  description: "Sydney's trusted real estate agent. Expert property sales, auctions, and buyer representation. Local market knowledge across Eastern Suburbs, Inner West, and North Shore.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
