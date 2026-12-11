import type { Metadata, Viewport } from "next";
import { Comfortaa } from "next/font/google";
import "./globals.css";

const comfortaa = Comfortaa({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-comfortaa",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3461");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sun Suko Boutique Retreat | Pemuteran, North West Bali",
  description:
    "A boutique retreat in Pemuteran, North West Bali: ten story-telling teakwood rooms, a natural spa, an open yoga hall, yoga retreats and island experiences near Menjangan.",
  openGraph: {
    title: "Sun Suko Boutique Retreat",
    description: "Boutique hotel, spa and yoga retreat in Pemuteran, North West Bali.",
    images: [{ url: "/images/hero-drone-1920.webp", width: 1920, height: 1279 }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#75654e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={comfortaa.variable}>
      <body>{children}</body>
    </html>
  );
}
