/**
 * @typedef {Object} HeroHeadlinePart
 * @property {string} text
 * @property {boolean} [accent] - true renders this segment with the accent treatment
 *
 * @typedef {Object} PainPoint
 * @property {string} title
 * @property {string} description
 *
 * @typedef {Object} FixPoint
 * @property {string} title
 * @property {string} description
 *
 * @typedef {Object} FaqItem
 * @property {string} q
 * @property {string} a
 *
 * @typedef {Object} HeroStat
 * @property {string} label
 * @property {string} value
 *
 * @typedef {Object} IndustryData
 * @property {string} slug
 * @property {string} name
 * @property {'law'|'contractor'|'clinic'} theme
 * @property {string} eyebrow
 * @property {HeroHeadlinePart[]} heroHeadline
 * @property {string} heroSubhead
 * @property {HeroStat} [heroStat]
 * @property {PainPoint[]} painPoints
 * @property {FixPoint[]} fixPoints
 * @property {FaqItem[]} faq
 * @property {string} ctaHeadline
 * @property {string} ctaSubtext
 * @property {string} metaTitle
 * @property {string} metaDescription
 * @property {string[]} keywords
 * @property {string} targetKeyword
 */

/** @type {IndustryData[]} */
export const industries = [
  {
    slug: "law-firms",
    name: "Law Firms",
    theme: "law",
    eyebrow: "For Law Firms & Legal Practices",
    heroHeadline: [
      { text: "Your next client is already " },
      { text: "searching", accent: true },
      { text: "." },
    ],
    heroSubhead:
      "A slow site or a missed enquiry form isn't losing you traffic — it's losing you retainers. I build law firm websites with real intake systems behind them, so qualified leads reach you before they call the firm next door.",
    painPoints: [
      {
        title: "The Vanishing Contact Form",
        description:
          "Most firm sites route enquiries into an inbox nobody checks until Monday. By then, the prospect has already called three other firms.",
      },
      {
        title: "No After-Hours Coverage",
        description:
          "Legal problems don't happen 9-to-5. A site with no way to capture an after-hours enquiry hands that lead straight to a competitor.",
      },
      {
        title: "A Credibility Gap",
        description:
          "Outdated design reads as an outdated practice — even to visitors who never say so out loud.",
      },
      {
        title: "No Way to Qualify Leads",
        description:
          "Every enquiry gets treated the same, so your time goes to tire-kickers instead of real cases.",
      },
    ],
    fixPoints: [
      {
        title: "Structured Intake, Not a Contact Form",
        description:
          "A short qualifying form captures case type, urgency, and contact details — organized before you even open your inbox.",
      },
      {
        title: "Instant Acknowledgment",
        description:
          "Every enquiry gets an immediate, branded confirmation, so a prospect never wonders if their message went through.",
      },
      {
        title: "A Pipeline You Can See",
        description:
          "The same structured pipeline thinking behind a logistics operator's lead system applies here — enquiries land somewhere you can track, not lost in an inbox.",
      },
    ],
    faq: [
      {
        q: "How long does a law firm website take to build?",
        a: "Most firm sites are ready in 2–4 weeks, depending on the number of practice areas and whether an intake system is included.",
      },
      {
        q: "Can you add an intake form that filters serious cases from spam?",
        a: "Yes — a short qualifying form is standard on every law firm build, so unqualified enquiries don't reach your inbox.",
      },
      {
        q: "Do you work with firms outside Nigeria?",
        a: "Yes, I work with law firms and legal practices globally, with pricing in USD.",
      },
    ],
    ctaHeadline: "See what a lead-ready website looks like for your firm.",
    ctaSubtext:
      "Fill out a short discovery survey — no call required — and get a clear breakdown of what your site needs.",
    metaTitle: "Law Firm Website Design for Lead Generation | DigitalThrive",
    metaDescription:
      "Websites and intake systems built to turn searches into signed clients — for solo and small law firms.",
    keywords: [
      "law firm website design",
      "lawyer website that converts leads",
      "law firm lead generation website",
      "attorney intake form website",
      "personal injury lawyer web design",
    ],
    targetKeyword: "law firm website design for lead generation",
  },
  {
    slug: "home-service-contractors",
    name: "Home Service Contractors",
    theme: "contractor",
    eyebrow: "For Roofers, HVAC, Electricians & Remodelers",
    heroHeadline: [
      { text: "Every hour your site loads slow, a job " },
      { text: "goes to a competitor", accent: true },
      { text: "." },
    ],
    heroSubhead:
      "Emergency jobs get won in minutes, not days. I build contractor websites with fast-loading pages and lead capture built to catch the call before it goes to the next name on Google.",
    heroStat: { label: "Mobile visitors lost to a slow site", value: "~50%" },
    painPoints: [
      {
        title: "The Slow Load, Lost Job",
        description:
          "A slow site kills mobile leads outright, and most emergency searches happen on a phone, on the spot.",
      },
      {
        title: "No Real Quote Request Flow",
        description:
          "A single generic contact form makes visitors guess what info to include, so many leave without submitting.",
      },
      {
        title: "The Missed-Call Black Hole",
        description:
          "No follow-up system means a missed call is a lost job, not a delayed one.",
      },
      {
        title: "No Way to Show Proof of Work",
        description:
          "Without a real project gallery, pricing conversations start from zero trust.",
      },
    ],
    fixPoints: [
      {
        title: "Fast-Loading, Mobile-First Build",
        description:
          "Every page is built to load fast on mobile networks, so an urgent search doesn't bounce before it reaches you.",
      },
      {
        title: "Job-Specific Quote Requests",
        description:
          "A short structured form captures job type, location, and urgency — so you know what you're walking into before you call back.",
      },
      {
        title: "Automated Lead Notifications",
        description:
          "The same follow-up logic used to keep a logistics operator's dispatch pipeline moving now routes every quote request straight to your phone.",
      },
    ],
    faq: [
      {
        q: "How fast can I get a contractor website live?",
        a: "Most contractor sites launch in 2–3 weeks, including a mobile-first design and a structured quote request form.",
      },
      {
        q: "Can leads notify me by text or WhatsApp?",
        a: "Yes — new enquiries can trigger an instant WhatsApp or email notification, so you never miss a job.",
      },
      {
        q: "I already have a site. Can you just fix the lead capture?",
        a: "Yes — I regularly rebuild just the intake and follow-up layer without touching the rest of the site.",
      },
    ],
    ctaHeadline: "Stop losing jobs to a slow website.",
    ctaSubtext:
      "Send a short breakdown of your business and get a clear plan — no sales call required.",
    metaTitle: "Contractor Website Design for Lead Generation | DigitalThrive",
    metaDescription:
      "Fast, mobile-first websites and quote-request systems built to win jobs before your competitor's site loads.",
    keywords: [
      "contractor website lead generation",
      "website for roofing company",
      "HVAC company website design",
      "get more leads for contracting business",
      "website that generates leads for contractors",
    ],
    targetKeyword: "contractor website lead generation",
  },

  {
    slug: "medical-dental-clinics",
    name: "Medical & Dental Clinics",
    theme: "clinic",
    eyebrow: "Digital Solutions for Medical & Dental Practices",
    heroHeadline: [
      { text: "Make it easier for patients to " },
      { text: "choose your practice", accent: true },
      { text: "." },
    ],
    heroSubhead:
      "Your website is often the first interaction a potential patient has with your clinic. DigitalThrive creates professional, patient-focused websites and practical enquiry systems that make it easier for people to understand your services, build confidence and take the next step towards an appointment.",

    painPoints: [
      {
        title: "Difficult Appointment Enquiries",
        description:
          "When patients have to navigate unclear contact details or rely entirely on phone calls, arranging an appointment can become unnecessarily difficult.",
      },
      {
        title: "Unclear Service Information",
        description:
          "Visitors need to understand the treatments you offer, who provides them and how to access your services. Poorly organised information creates uncertainty.",
      },
      {
        title: "A Website That Doesn't Build Confidence",
        description:
          "An outdated or poorly presented website can make it harder for prospective patients to feel comfortable choosing your practice.",
      },
      {
        title: "Missed Enquiries and Inconsistent Follow-Up",
        description:
          "Without a reliable process for receiving and managing enquiries, prospective patients can be overlooked or left waiting for a response.",
      },
    ],

    fixPoints: [
      {
        title: "Clear, Patient-Focused Websites",
        description:
          "Present your practice, services, facilities and professional team in a clear, organised way that helps visitors understand what to expect.",
      },
      {
        title: "Convenient Appointment Enquiries",
        description:
          "Give patients a straightforward way to request appointments or contact your clinic, with enquiry flows designed around your existing scheduling process.",
      },
      {
        title: "Organised Enquiry Management",
        description:
          "Connect website enquiries to practical notification and follow-up workflows, helping your team keep track of requests and respond more consistently.",
      },
    ],

    faq: [
      {
        q: "Can patients request appointments through the website?",
        a: "Yes. We can build appointment enquiry forms or integrate suitable booking tools, depending on your clinic's scheduling requirements.",
      },
      {
        q: "Can you integrate our existing appointment booking software?",
        a: "Where the booking platform provides suitable integration options, we can assess the available options and connect it to your website. The specific requirements are reviewed before development.",
      },
      {
        q: "Can we display our doctors, dentists and medical services?",
        a: "Yes. Your website can include professional profiles, qualifications supplied by your practice, service descriptions, clinic information and other relevant details.",
      },
      {
        q: "How do you handle patient information submitted through forms?",
        a: "We consider the type of information collected, how it is transmitted and where it is stored when designing enquiry workflows. We recommend collecting only the information necessary for the intended purpose. Any specific regulatory or compliance requirements must be assessed separately.",
      },
      {
        q: "How long does it take to build a clinic website?",
        a: "The timeline depends on the number of pages, the content available, design requirements and any booking or integration features. We establish a realistic delivery schedule after reviewing the project scope.",
      },
    ],

    ctaHeadline: "Give patients a clearer path to your practice.",
    ctaSubtext:
      "Tell us about your clinic, the services you provide and what you want your website to achieve. DigitalThrive will recommend a practical digital solution for your practice.",

    metaTitle: "Medical & Dental Clinic Website Design | DigitalThrive",
    metaDescription:
      "Professional medical and dental clinic websites with patient-focused service pages, appointment enquiry forms and practical booking integrations.",

    keywords: [
      "medical clinic website design",
      "dental clinic website design",
      "healthcare website design",
      "medical practice website development",
      "dental appointment booking website",
      "clinic website development",
      "patient appointment enquiry system",
    ],

    targetKeyword: "medical and dental clinic website design",
  },
];

/**
 * @param {string} slug
 * @returns {IndustryData | undefined}
 */
export function getIndustryBySlug(slug) {
  return industries.find((industry) => industry.slug === slug);
}
