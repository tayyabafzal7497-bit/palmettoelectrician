import type { Metadata } from "next";
import { Source_Serif_4, Inter_Tight } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { Tracking } from "@/components/Tracking";
import { siteGraph } from "@/lib/schema";
import { SITE_URL } from "@/lib/seo";
import { allCities, publishedServices } from "@/content";

const serif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-serif",
});

const sans = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Palmetto Electrician | Palmetto House Electricians",
  description:
    "Palmetto Electrician connects Palmetto & Manatee County homeowners with independent local electricians for interior, exterior and cabinet electrical work. Get a free quote.",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <JsonLd data={siteGraph(allCities, publishedServices)} />
        <Tracking />
        {children}
      </body>
    </html>
  );
}
