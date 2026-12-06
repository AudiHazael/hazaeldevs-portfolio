import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import CTA from "@/components/sections/CTA";
import IndustriesLinkOut from "@/components/industry/IndustriesLinkOut";
import Image from "next/image";
import { ArrowLongRightIcon } from "@heroicons/react/24/outline";
import {
  GlobeAltIcon,
  MegaphoneIcon,
  CpuChipIcon,
  DevicePhoneMobileIcon,
  BoltIcon,
  MagnifyingGlassIcon,
  ClipboardDocumentCheckIcon,
  CodeBracketIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/outline";

// ─── STRUCTURED DATA ─────────────────────────────────────────────────────────

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Solutions for Businesses",
  serviceType:
    "Website development, custom web applications, business management systems, workflow automation and digital marketing experiences",
  description:
    "DigitalThrive provides integrated digital solutions that help businesses establish their online presence, streamline operations and build systems that support growth.",
  provider: {
    "@id": "https://www.digitalthrive.com.ng/#organization",
  },
  areaServed: [
    { "@type": "Country", name: "Nigeria" },
    { "@type": "Place", name: "Lagos, Nigeria" },
    { "@type": "Place", name: "International" },
  ],
  hasOfferCatalog: [
    {
      "@type": "OfferCatalog",
      name: "DigitalThrive Services",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Website Design and Development",
        },
        {
          "@type": "OfferCatalog",
          name: "Custom Web Applications",
        },
        {
          "@type": "OfferCatalog",
          name: "Business Management Systems",
        },
        {
          "@type": "OfferCatalog",
          name: "Workflow Automation and Integrations",
        },
        {
          "@type": "OfferCatalog",
          name: "Landing Pages and Sales Funnels",
        },
      ],
    },
    {
      "@type": "OfferCatalog",
      name: "Website Packages",
      itemListElement: [
        {
          "@type": "Offer",
          name: "Starter Website",
          description:
            "A 1–3 page mobile-responsive website with a contact form and basic on-page SEO.",
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "USD",
            minPrice: 300,
            maxPrice: 500,
          },
        },
        {
          "@type": "Offer",
          name: "Standard Website",
          description:
            "A 4–6 page custom-designed website with SEO optimisation and an optional CMS.",
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "USD",
            minPrice: 600,
            maxPrice: 1200,
          },
        },
        {
          "@type": "Offer",
          name: "Growth Website",
          description:
            "A larger website with integrations, animations and optional business systems.",
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "USD",
            minPrice: 1500,
          },
        },
      ],
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.digitalthrive.com.ng",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: "https://www.digitalthrive.com.ng/services",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What digital services does DigitalThrive provide?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "DigitalThrive provides website design and development, custom web applications, business management systems, workflow automation and integrations, and landing pages and sales funnels.",
      },
    },
    {
      "@type": "Question",
      name: "How much does a business website cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Starter website packages typically range from $300 to $500, while Standard packages range from $600 to $1,200. Larger website projects start from $1,500. Final pricing depends on the project scope and requirements.",
      },
    },
    {
      "@type": "Question",
      name: "Does DigitalThrive build custom business software?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. DigitalThrive develops custom web applications, internal management systems, operational dashboards and workflow integrations based on a business's requirements.",
      },
    },
    {
      "@type": "Question",
      name: "Does DigitalThrive work with businesses outside Nigeria?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. DigitalThrive works remotely with businesses in Nigeria and internationally.",
      },
    },
    {
      "@type": "Question",
      name: "How does a project begin?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Projects begin with a discussion of the business, its requirements and desired outcomes. DigitalThrive then defines the scope, timeline and quotation before development begins.",
      },
    },
  ],
};

// ─── SEO METADATA ────────────────────────────────────────────────────────────

export const metadata = {
  title: "Digital Solutions & Website Development Services | DigitalThrive",
  description:
    "DigitalThrive provides website development, custom web applications, business management systems and workflow automation for businesses in Nigeria and beyond.",
  keywords: [
    "digital solutions company in Nigeria",
    "technology company in Nigeria",
    "website design company in Nigeria",
    "website development company in Nigeria",
    "custom web application development",
    "business management systems",
    "business process automation",
    "workflow automation services",
    "landing page design services",
    "website designers in Lagos",
  ],
  alternates: {
    canonical: "https://www.digitalthrive.com.ng/services",
  },
  openGraph: {
    type: "website",
    title: "Digital Solutions & Technology Services | DigitalThrive",
    description:
      "Websites, custom applications, business systems and workflow automation designed to help businesses grow and operate more effectively.",
    url: "https://www.digitalthrive.com.ng/services",
    images: [
      {
        url: "/og-preview.png",
        width: 1200,
        height: 630,
        alt: "DigitalThrive digital solutions and technology services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Solutions & Technology Services | DigitalThrive",
    description:
      "Websites, custom applications, business systems and workflow automation for modern businesses.",
    images: ["/og-preview.png"],
  },
};

// ─── DATA ────────────────────────────────────────────────────────────────────

const offerings = [
  {
    icon: GlobeAltIcon,
    tag: "Core service",
    title: "Website Design & Development",
    desc: "Build a professional online presence that communicates your value, establishes credibility and gives potential customers a clear way to engage with your business.",
    deliverables: [
      "Business and corporate websites",
      "Service and industry-specific pages",
      "Responsive layouts for mobile and desktop",
      "Contact forms and enquiry flows",
      "Technical and on-page SEO foundations",
    ],
    img: "/business.png",
    cta: "Discuss your website",
  },
  {
    icon: CodeBracketIcon,
    tag: null,
    title: "Custom Web Applications",
    desc: "When off-the-shelf tools do not fit the way your business works, a custom web application can bring your processes, information and users into one purpose-built digital environment.",
    deliverables: [
      "Custom business web applications",
      "User accounts and access-controlled areas",
      "Interactive forms and data collection",
      "Application dashboards and interfaces",
      "Third-party API integrations",
    ],
    img: "/ecommerce.png",
    cta: "Discuss an application",
  },
  {
    icon: CpuChipIcon,
    tag: null,
    title: "Business Management Systems",
    desc: "Bring important business activities into a more organised system. Replace scattered records and disconnected spreadsheets with tools that make information easier to manage and work easier to track.",
    deliverables: [
      "Administrative dashboards",
      "Customer and lead management",
      "Order and workflow tracking",
      "Business reporting and data management",
      "PDF and document generation",
    ],
    img: "/ecommerce.png",
    cta: "Discuss a business system",
    ctaHref: "/systems",
  },
  {
    icon: Cog6ToothIcon,
    tag: "Efficiency",
    title: "Workflow Automation & Integrations",
    desc: "Reduce repetitive administrative work by connecting the tools your business uses and automating routine steps. Make information move more efficiently between people, platforms and processes.",
    deliverables: [
      "Automated email notifications",
      "Form and enquiry processing",
      "WhatsApp workflow integrations",
      "Data transfer between connected tools",
      "Automated document and report generation",
    ],
    img: "/ecommerce.png",
    cta: "Explore automation",
  },
  {
    icon: MegaphoneIcon,
    tag: null,
    title: "Landing Pages & Sales Funnels",
    desc: "Give a product, service or campaign a focused digital experience. Each page is structured around a clear action, helping visitors understand the offer and take the next step.",
    deliverables: [
      "Campaign and promotional landing pages",
      "Lead-generation pages",
      "Booking and enquiry flows",
      "Conversion-focused content structure",
      "Analytics-ready implementation",
    ],
    img: "/landing.png",
    cta: "Build a landing page",
  },
];

const process = [
  {
    step: "01",
    title: "Discovery",
    desc: "We begin by understanding your business, the challenge you want to solve and what a successful outcome should look like. You can start with a WhatsApp message or email.",
  },
  {
    step: "02",
    title: "Scope & Proposal",
    desc: "Your requirements are translated into a clear project scope, deliverables, timeline and quotation. Everything is agreed in writing before development begins.",
  },
  {
    step: "03",
    title: "Design & Development",
    desc: "The solution is designed and developed around the agreed requirements. Progress updates are provided at key milestones so you can follow the work.",
  },
  {
    step: "04",
    title: "Review & Refinement",
    desc: "You review the work against the agreed scope. Feedback and included revisions are addressed before the project is prepared for launch.",
  },
  {
    step: "05",
    title: "Launch & Handover",
    desc: "Once approved, the solution is deployed and handed over with the relevant project files, access details and guidance for using or managing it.",
  },
];

const qualities = [
  {
    icon: DevicePhoneMobileIcon,
    title: "Responsive by design",
    desc: "Solutions are designed to work across mobile phones, tablets and desktop screens, with usability considered at every stage.",
  },
  {
    icon: BoltIcon,
    title: "Performance-conscious",
    desc: "Development considers loading performance, efficient assets and appropriate technical choices to create a responsive experience.",
  },
  {
    icon: MagnifyingGlassIcon,
    title: "Search-ready foundations",
    desc: "Websites are built with semantic structure, relevant metadata, crawlable pages and appropriate technical SEO foundations.",
  },
  {
    icon: ClipboardDocumentCheckIcon,
    title: "Clear project scope",
    desc: "Deliverables, responsibilities, pricing and timelines are documented before work begins. This keeps expectations clear throughout the project.",
  },
];

const plans = [
  {
    name: "Starter",
    price: "$300 – $500",
    desc: "For businesses that need a clean, credible online presence.",
    features: [
      "1–3 pages",
      "Mobile-responsive design",
      "Contact form",
      "Basic on-page SEO",
      "Deployment and handover",
    ],
    highlight: false,
    cta: "Get a quote",
  },
  {
    name: "Standard",
    price: "$600 – $1,200",
    desc: "For businesses ready to invest in a more complete website.",
    features: [
      "4–6 pages",
      "Custom design",
      "SEO-optimised structure",
      "CMS, if required",
      "2 rounds of revisions",
      "30-day post-launch support",
    ],
    highlight: true,
    cta: "Get a quote",
  },
  {
    name: "Growth",
    price: "$1,500+",
    desc: "For businesses that need a larger website and additional functionality.",
    features: [
      "6+ pages",
      "Animations and interactions",
      "Third-party integrations",
      "Optional business systems or dashboards",
      "Ongoing support available",
      "Custom project quotation",
    ],
    highlight: false,
    cta: "Discuss your project",
  },
];

const projectBoundaries = [
  [
    "Specialist e-commerce platforms",
    "Large online stores with extensive product catalogues, inventory operations and complex checkout requirements are not part of the standard website packages.",
  ],
  [
    "Complex enterprise platforms",
    "Large-scale enterprise systems and highly complex multi-tenant SaaS products require separate technical assessment and project arrangements.",
  ],
  [
    "Logo and brand identity design",
    "Projects are developed around your existing brand identity. Specialist branding work can be referred to an appropriate provider.",
  ],
  [
    "Maintenance-only contracts",
    "The standard engagement focuses on building and handing over a solution. Ongoing support may be discussed separately where available.",
  ],
];

const waLink = (msg) =>
  `https://wa.me/2347039404909?text=${encodeURIComponent(msg)}`;

// ─── PAGE ────────────────────────────────────────────────────────────────────

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Navbar />

      <main className="pt-24 text-zinc-100">
        {/* ── HERO ── */}
        <section className="px-6 md:px-10 pt-16 pb-20 md:max-w-[80%] mx-auto">
          <span className="text-purple-300/50 text-sm font-semibold uppercase tracking-widest">
            Our Services
          </span>

          <h1 className="mt-3 text-4xl md:text-5xl font-bold text-zinc-50 leading-tight tracking-tight max-w-4xl">
            Technology solutions that{" "}
            <span className="bg-clip-text text-transparent bg-linear-to-r from-purple-300 to-fuchsia-400">
              move your business forward.
            </span>
          </h1>

          <p className="mt-6 text-gray-300 text-lg max-w-3xl leading-relaxed">
            DigitalThrive helps businesses establish a stronger online presence,
            streamline operations and build digital systems that support growth.
            From professional websites and custom applications to business
            management systems and workflow automation, we develop practical
            technology solutions around the way your business works.
          </p>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-gray-400">
            {[
              "Based in Nigeria, working globally",
              "Clear project scope and pricing",
              "Modern web technologies",
              "Written project updates",
            ].map((signal) => (
              <span key={signal} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400/60 shrink-0" />
                {signal}
              </span>
            ))}
          </div>
        </section>

        {/* ── OUR SERVICES ── */}
        <section
          id="offerings"
          className="relative px-6 md:px-10 py-20 md:py-28 border-t border-zinc-800 overflow-hidden"
        >
          <div className="relative w-full max-w-7xl mx-auto space-y-12">
            {/* Introduction */}
            <div className="max-w-3xl">
              <span className="text-purple-300/70 text-sm font-semibold uppercase tracking-widest">
                What we do
              </span>

              <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-50 leading-tight tracking-tight">
                Technology solutions built around{" "}
                <span className="bg-clip-text text-transparent bg-linear-to-r from-purple-300 to-fuchsia-400">
                  your business.
                </span>
              </h2>

              <p className="mt-5 text-gray-400 text-base md:text-lg leading-relaxed max-w-2xl">
                We help businesses establish their online presence, improve
                operations and build digital solutions that support growth.
              </p>
            </div>

            {/* Service cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {offerings.map(({ icon: Icon, title, desc }, index) => (
                <div
                  key={title}
                  className="group relative flex items-center justify-between gap-5 min-h-52.5 p-6 md:p-7 rounded-2xl border border-zinc-800 bg-zinc-900/40 hover:border-purple-500/40 hover:bg-zinc-900/70 transition-all duration-300"
                >
                  {/* Text content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 shrink-0 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-purple-300" />
                      </div>

                      <span className="text-xs font-semibold tracking-widest text-zinc-600">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="text-lg md:text-xl font-semibold text-zinc-100 leading-snug">
                      {title}
                    </h3>

                    <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                      {desc}
                    </p>

                    <a
                      href={waLink(
                        `Hello DigitalThrive, I'd like to discuss your ${title} service.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-purple-300 hover:text-purple-200 transition-colors"
                    >
                      Learn more
                      <ArrowLongRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>

                  {/* Image */}
                </div>
              ))}
            </div>

            {/* Closing CTA */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 pt-3">
              <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-2xl">
                Not sure what your business needs? Let&apos;s discuss your goals
                and identify the right digital solution.
              </p>

              <a
                href={waLink(
                  "Hello DigitalThrive, I'd like to discuss a digital solution for my business.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-linear-to-r from-purple-500 to-fuchsia-500 text-white text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Discuss a project
                <ArrowLongRightIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section className="px-6 md:px-10 py-20 border-t border-zinc-800">
          <div className="md:max-w-[80%] mx-auto">
            <div className="mb-14">
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-50">
                How we work
              </h2>
              <p className="mt-2 text-gray-400 max-w-lg">
                A structured process that keeps your project clear, organised
                and moving towards delivery.
              </p>
            </div>

            <div className="relative">
              <div className="hidden md:block absolute left-4.75 top-2 bottom-2 w-px bg-zinc-800" />

              <div className="space-y-10">
                {process.map(({ step, title, desc }) => (
                  <div key={step} className="flex gap-8 items-start">
                    <div className="shrink-0 w-10 h-10 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center z-10">
                      <span className="text-xs font-bold text-purple-400">
                        {step}
                      </span>
                    </div>

                    <div className="pb-2">
                      <h3 className="font-semibold text-zinc-50 text-lg">
                        {title}
                      </h3>
                      <p className="mt-1 text-gray-400 text-sm leading-relaxed max-w-xl">
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── OUR STANDARDS ── */}
        <section className="relative px-6 md:px-10 py-20 md:py-24 border-t border-zinc-800 overflow-hidden">
          {/* Subtle background accent */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />

          <div className="relative w-full max-w-6xl mx-auto space-y-12">
            {/* Section introduction */}
            <div className="max-w-3xl">
              <span className="text-purple-300/60 text-sm font-semibold uppercase tracking-widest">
                Our approach
              </span>

              <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-50 leading-tight tracking-tight">
                Technology should solve problems,{" "}
                <span className="bg-clip-text text-transparent bg-linear-to-r from-purple-300 to-fuchsia-400">
                  not create new ones.
                </span>
              </h2>

              <p className="mt-5 text-gray-400 text-base md:text-lg leading-relaxed max-w-2xl">
                We believe effective digital solutions should be reliable, easy
                to use and built around real business needs. Every project
                follows practical development standards designed to deliver
                lasting value.
              </p>
            </div>

            {/* Standards grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {qualities.map(({ icon: Icon, title, desc }, index) => (
                <div
                  key={title}
                  className="group relative bg-zinc-900/50 border border-zinc-800 hover:border-purple-500/30 rounded-2xl p-6 md:p-7 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-7">
                    <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/15 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-purple-300" />
                    </div>

                    <span className="text-xs font-semibold tracking-widest text-zinc-600">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-zinc-100">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                    {desc}
                  </p>

                  <div className="absolute bottom-0 left-6 right-6 h-px bg-linear-to-r from-purple-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>

            {/* Closing statement */}
            <div className="relative rounded-2xl border border-zinc-800 bg-linear-to-br from-purple-950/30 via-zinc-900/60 to-zinc-900/30 p-7 md:p-10 overflow-hidden">
              <div className="absolute -right-16 -top-20 w-64 h-64 rounded-full bg-purple-500/10 blur-[80px] pointer-events-none" />

              <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-7">
                <div className="max-w-2xl">
                  <h3 className="text-xl md:text-2xl font-bold text-zinc-50">
                    Built with purpose. Delivered with clarity.
                  </h3>

                  <p className="mt-3 text-gray-400 leading-relaxed">
                    From the first conversation to final handover, we keep
                    requirements clear, communicate progress and focus on
                    building solutions that serve a genuine business purpose.
                  </p>
                </div>

                <a
                  href={waLink(
                    "Hello DigitalThrive, I'd like to discuss a digital solution for my business: [brief description]",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-linear-to-r from-purple-500 to-fuchsia-500 hover:opacity-90 text-white text-sm font-semibold transition-opacity"
                >
                  Discuss a project
                  <ArrowLongRightIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            <IndustriesLinkOut />
          </div>
        </section>

        {/* ── PRICING ── */}
        <section
          className="px-6 md:px-10 py-20 border-t border-zinc-800"
          id="pricing"
        >
          <div className="md:max-w-[80%] mx-auto space-y-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-50">
                Website packages & pricing
              </h2>
              <p className="mt-2 text-gray-400 max-w-2xl">
                These packages provide a starting point for website projects.
                Custom applications, business systems and automation projects
                are scoped and quoted separately based on their requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {plans.map(({ name, price, desc, features, highlight, cta }) => (
                <div
                  key={name}
                  className={`relative flex flex-col rounded-2xl p-7 border transition-all duration-200 ${
                    highlight
                      ? "bg-purple-900/20 border-purple-500/40"
                      : "bg-zinc-900/40 border-zinc-800 hover:border-zinc-700"
                  }`}
                >
                  {highlight && (
                    <span className="absolute -top-3 left-6 text-xs font-semibold px-3 py-1 rounded-full bg-purple-500 text-white">
                      Most chosen
                    </span>
                  )}

                  <div className="space-y-1 mb-6">
                    <h3 className="font-bold text-zinc-50 text-xl">{name}</h3>
                    <p className="text-2xl font-bold text-purple-300">
                      {price}
                    </p>
                    <p className="text-gray-400 text-sm leading-snug pt-1">
                      {desc}
                    </p>
                  </div>

                  <ul className="space-y-2.5 flex-1 mb-8">
                    {features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-gray-300"
                      >
                        <span className="text-purple-400 shrink-0 mt-0.5">
                          ✦
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={waLink(
                      `Hello DigitalThrive, I'm interested in the ${name} website package. Here's what I need: [brief description]`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full text-center py-3 rounded-full text-sm font-semibold transition ${
                      highlight
                        ? "bg-linear-to-r from-purple-500 to-fuchsia-500 hover:opacity-90 text-white"
                        : "border border-zinc-700 hover:border-purple-500/50 text-zinc-300 hover:text-white"
                    }`}
                  >
                    {cta}
                  </a>
                </div>
              ))}
            </div>

            <p className="text-sm text-gray-500 text-center">
              All prices are in USD. Nigerian businesses can pay in the NGN
              equivalent. Final pricing depends on the agreed project scope. A
              written quotation is provided before work begins.
            </p>
          </div>
        </section>

        {/* ── PROJECT SCOPE ── */}
        <section className="px-6 md:px-10 py-16 border-t border-zinc-800">
          <div className="md:max-w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl font-bold text-zinc-50">
                Project scope & specialist services
              </h2>

              <p className="mt-2 text-gray-400 text-sm leading-relaxed max-w-sm">
                Not every project fits a standard package. These boundaries help
                set clear expectations before an engagement begins.
              </p>

              <ul className="mt-6 space-y-3">
                {projectBoundaries.map(([title, desc]) => (
                  <li key={title} className="flex gap-3 text-sm">
                    <span className="text-zinc-600 mt-0.5 shrink-0">•</span>
                    <span>
                      <span className="text-zinc-300 font-medium">{title}</span>
                      <span className="text-gray-500"> — {desc}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-7 space-y-4">
              <h3 className="font-bold text-zinc-50 text-lg">
                Have a project in mind?
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                Tell us what your business needs to achieve. We will assess the
                requirements, explain what is practical and provide a clear
                direction for the project. If a request falls outside our
                capabilities, we will be upfront about it.
              </p>

              <a
                href={waLink(
                  "Hello DigitalThrive, I have a project I'd like to discuss: [brief description]",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-purple-300 hover:text-white transition-colors group"
              >
                Discuss your project
                <ArrowLongRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </a>
            </div>
          </div>
        </section>

        <CTA />
      </main>

      <Footer />
    </>
  );
}
