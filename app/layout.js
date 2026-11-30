import "./globals.css";

import { Geist, Outfit } from "next/font/google";

import Analytics from "@/components/ui/Analytics";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-body",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
});

// ─── Site-wide default metadata ─────────────────────────────────────────────
// Every page inherits this and can override specific fields via its own
// `export const metadata` — no react-helmet-async needed.
export const metadata = {
  metadataBase: new URL("https://digitalthrive.com.ng"),

  title: {
    default: "Web Designer & Developer for Small Businesses | HazaelDevs",
    template: "%s | HazaelDevs",
  },

  description:
    "I build fast, conversion-focused websites, landing pages and business systems for startups and small businesses, working with clients worldwide.",

  keywords: [
    "web designer for small business",
    "lead generation website developer",
    "website that converts leads",
    "small business website developer Nigeria",
    "business growth systems developer",
    "landing page developer for lead generation",
    "workflow automation developer Nigeria",
    "hire Next.js developer",
    "HazaellDevs",
    "Audi Hazael",
  ],
  authors: [{ name: "Audi Hazael", url: "https://digitalthrive.com.ng" }],
  creator: "Audi Hazael",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://digitalthrive.com.ng",
    siteName: "HazaelDevs",
    title: "Web Design & Business Systems Developer | HazaelDevs",
    description:
      "Conversion-focused websites, landing pages, and business systems for small businesses and startups.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "HazaelDevs — React Developer for Small Business Websites",
      },
    ],
    icons: {
      icon: "/icon.png",
    },
  },

  twitter: {
    card: "summary_large_image",
    site: "@hazaeltweets",
    creator: "@hazaeltweets",
    title: "Web Design & Business Systems Developer | HazaelDevs",
    description:
      "Conversion-focused websites, landing pages, and business systems for small businesses and startups.",
    images: ["/hazaeldevs_og_preview.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical: "https://digitalthrive.com.ng",
  },
};

export const viewport = {
  themeColor: "#0f172a",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${outfit.variable}`}>
      <body>
        <Analytics />
        {children}
      </body>
    </html>
  );
}
