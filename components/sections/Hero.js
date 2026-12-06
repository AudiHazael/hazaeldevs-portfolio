"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Fraunces } from "next/font/google";
import { ArrowLongRightIcon } from "@heroicons/react/24/outline";
import { FaTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const config = {
  description:
    "We design websites, build custom digital solutions and connect business systems that help companies attract customers, work smarter and grow.",

  valuePoints: [
    "Build credibility and visibility online",
    "Turn visitors into genuine enquiries",
    "Simplify everyday business operations",
  ],

  images: ["/hero-one.jpg"],

  ctaPrimary: {
    label: "Discuss a Project",
    href: `https://wa.me/2347039404909?text=${encodeURIComponent(
      "Hello DigitalThrive, I'd like to discuss a project. Business name: [Your business]. Project details: [Brief description].",
    )}`,
  },

  ctaSecondary: {
    label: "Explore Our Work",
    href: "#portfolio",
  },

  socials: [
    { label: "Twitter", href: "https://x.com/hazaeltweets", icon: FaTwitter },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/hazael-audi-8a9768417",
      icon: FaLinkedinIn,
    },
    {
      label: "GitHub",
      href: "https://github.com/AudiHazael/",
      icon: FaGithub,
    },
  ],
};

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.15,
    },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.8, 0.25, 1],
    },
  },
};

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (config.images.length <= 1) return;

    const slide = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % config.images.length);
    }, 6000);

    return () => clearInterval(slide);
  }, []);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen w-full items-center overflow-hidden px-6 py-28 text-white sm:px-10 md:px-20"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        {config.images.map((src, idx) => (
          <motion.div
            key={src}
            initial={{ opacity: 0 }}
            animate={{ opacity: currentIndex === idx ? 1 : 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-r from-[#09090F]/95 via-[#09090F]/80 to-[#09090F]/55" />

        {/* <div className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-purple-600/15 blur-[120px]" />

        <div className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-fuchsia-600/10 blur-[120px]" /> */}
      </div>

      {/* Social links */}
      <div className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-6 text-white/70 lg:flex">
        {config.socials.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="transition-colors hover:text-purple-400"
          >
            <Icon size={19} />
          </a>
        ))}

        <div className="mt-2 h-16 w-px bg-white/30" />
      </div>

      {/* Main content */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start gap-7"
      >
        {/* Eyebrow */}
        <motion.div variants={fadeInUp} className="flex items-center gap-3">
          <span className="h-px w-8 bg-purple-400" />
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-purple-300 sm:text-sm">
            Digital solutions for ambitious businesses
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeInUp}
          className="max-w-5xl text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Technology that helps your business{" "}
          <span
            className={`${fraunces.className} inline-block font-medium italic text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-fuchsia-300 to-purple-400`}
          >
            move forward.
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={fadeInUp}
          className="max-w-2xl text-base leading-8 text-gray-300 sm:text-lg"
        >
          {config.description}
        </motion.p>

        {/* Value points */}
        <motion.ul
          variants={fadeInUp}
          className="flex flex-col gap-3 text-sm text-gray-300 sm:flex-row sm:flex-wrap sm:gap-x-7"
        >
          {config.valuePoints.map((point) => (
            <li key={point} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
              {point}
            </li>
          ))}
        </motion.ul>

        {/* CTAs */}
        <motion.div
          variants={fadeInUp}
          className="mt-3 flex flex-wrap items-center gap-4"
        >
          <a
            href={config.ctaPrimary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-500 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-purple-900/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-purple-500/30"
          >
            {config.ctaPrimary.label}

            <ArrowLongRightIcon className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          <a
            href={config.ctaSecondary.href}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:border-purple-400/60 hover:bg-white/5"
          >
            {config.ctaSecondary.label}
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
