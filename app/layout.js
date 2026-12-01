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
    default: "DigitalThrive | Website Design & Development in Nigeria",
    template: "%s | DigitalThrive",
  },

  description:
    "DigitalThrive builds professional websites, custom web applications and business management systems to help businesses work smarter and grow.",

  keywords: [
    "web designer for small business",
    "lead generation website developer",
    "website that converts leads",
    "small business website developer Nigeria",
    "business growth systems developer",
    "landing page developer for lead generation",
    "workflow automation developer Nigeria",
    "hire Next.js developer",
    "Audi Hazael",
  ],
  authors: [{ name: "Audi Hazael", url: "https://digitalthrive.com.ng" }],
  creator: "Audi Hazael",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://digitalthrive.com.ng",
    siteName: "DigitalThrive",
    title: "DigitalThrive | Website Design & Development in Nigeria",
    description:
      "Professional websites, custom web applications and business systems for businesses across Nigeria and internationally.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "DigitalThrive — Website and Business Systems Development",
      },
    ],
    icons: {
      icon: "/icon.png",
    },
  },

  twitter: {
    card: "summary_large_image",
    title: "DigitalThrive | Website Design & Development in Nigeria",
    description:
      "Professional websites, custom web applications and business systems for businesses across Nigeria and internationally.",
    images: ["/og-preview.png"],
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
