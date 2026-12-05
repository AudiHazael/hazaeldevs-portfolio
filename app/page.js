import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import TrustBar from "@/components/sections/TrustBar";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import CTA from "@/components/sections/CTA";
import Reviews from "@/components/sections/Reviews/ReviewComp";
import ClientLogoSwiper from "@/components/sections/ClientLogoSwiper";
import Tools from "@/components/sections/Tools";
import Process from "@/components/sections/Process";
import HaulConnectPreview from "@/components/sections/HaulConnectPreview";
import Contact from "@/components/sections/Contact";

// ─── METADATA ────────────────────────────────────────────────────────────────
export const metadata = {
  title: "DigitalThrive | Website Design & Development in Nigeria",
  description:
    "DigitalThrive builds professional websites, custom web applications and business management systems to help businesses work smarter and grow.",
  keywords: [
    "website design company in Nigeria",
    "website development company in Nigeria",
    "business website design",
    "website designers in Lagos",
    "custom web application development",
    "business management systems",
    "business process automation services",
  ],
  alternates: {
    canonical: "https://www.digitalthrive.com.ng",
  },
  openGraph: {
    title: "DigitalThrive | Website Design & Development in Nigeria",
    description:
      "Professional websites, custom web applications and business management systems for businesses across Nigeria.",
    url: "https://www.digitalthrive.com.ng/",
    images: [
      {
        url: "/og-preview.png",
        width: 1200,
        height: 630,
        alt: "DigitalThrive website and business systems",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DigitalThrive | Website Design & Development in Nigeria",
    description:
      "Professional websites, custom web applications and business management systems for businesses across Nigeria.",
    images: ["/og-preview.png"],
  },
};

// ─── JSON-LD SCHEMAS ─────────────────────────────────────────────────────────
// WebSite: enables Google Sitelinks search box and establishes the site entity.
// ProfessionalService: local SEO signal — appears in Google Business-style results.
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.digitalthrive.com.ng/#website",
  name: "DigitalThrive",
  url: "https://www.digitalthrive.com.ng/",
  description:
    "Websites, web applications, business management systems and workflow automation for businesses in Nigeria and internationally.",
  author: { "@id": "https://www.digitalthrive.com.ng/about#person" },
  publisher: { "@id": "https://www.digitalthrive.com.ng/#organization" },
  potentialAction: {
    "@type": "SearchAction",
    target: "https://www.digitalthrive.com.ng/?s={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "DigitalThrive",
  "@id": "https://www.digitalthrive.com.ng/#organization",
  url: "https://www.digitalthrive.com.ng/",
  logo: "https://www.digitalthrive.com.ng/logo.png",
  image: "https://www.digitalthrive.com.ng/og-preview.png",
  description:
    "Website design, custom web application development, business management systems, workflow automation and landing pages for businesses across Nigeria and internationally.",
  founder: {
    "@type": "Person",
    "@id": "https://www.digitalthrive.com.ng/about#person",
    name: "Audi Hazael",
    sameAs: ["https://x.com/hazaeltweets", "https://github.com/AudiHazael"],
  },
  areaServed: [
    { "@type": "Country", name: "Nigeria" },
    { "@type": "Place", name: "Lagos, Nigeria" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Business Website" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Landing Page" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Sales Funnel" },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Business Systems & Workflows",
        },
      },
    ],
  },
};

// ─── PAGE ────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(professionalServiceSchema),
        }}
      />

      <Navbar />
      <main>
        <Hero />
        <About />
        <ClientLogoSwiper />
        <Services />
        <Tools />
        <Portfolio />
        <HaulConnectPreview />
        <Reviews />
        <CTA />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
