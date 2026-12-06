"use client";
import { motion } from "framer-motion";

const CTA = () => {
  const quoteMessage = `Hi Hazael, I visited your website and would like to briefly describe a website project.`;
  const waLink = `https://wa.me/2347039404909?text=${encodeURIComponent(
    quoteMessage,
  )}`;

  const container = {
    hidden: { opacity: 0, y: 8 },
    show: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.06, when: "beforeChildren" },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 6 },
    show: { opacity: 1, y: 0, transition: { duration: 0.36, ease: "easeOut" } },
  };

  const btnHover = { scale: 1.03 };
  const btnTap = { scale: 0.98 };

  return (
    <motion.section
      className="relative bg-linear-to-b from-gray-900 via-zinc-900 to-black p-6 md:p-8 py-12 w-full overflow-hidden text-white"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={container}
    >
      <div className="flex md:flex-row flex-col justify-between items-center gap-4 mx-auto py-6 max-w-4xl">
        <motion.div className="flex-1" variants={item}>
          <motion.div
            className="bg-black/20 backdrop-blur-md p-4 md:p-6 py-16 text-center"
            variants={item}
          >
            <motion.p
              className="text-white/90 text-sm"
              variants={item}
            >
              Have a website idea or need to improve an existing one?
            </motion.p>
            <motion.h3
              className="mt-1 font-semibold text-white text-2xl"
              variants={item}
            >
              Describe your project and I’ll tell you the best next step
            </motion.h3>
            <motion.p
              className="mt-2 text-white/90 text-sm"
              variants={item}
            >
              You can send a short written summary. No calls required to get
              started.
            </motion.p>
          </motion.div>
          <motion.div
            className="flex justify-center items-center gap-3 shrink-0"
            variants={item}
          >
            <motion.a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 backdrop-blur-md px-4 py-2 border border-purple-300/30 hover:border-purple-300/50 rounded-full focus:outline-none ring-1 ring-white/10 focus-visible:ring-4 focus-visible:ring-purple-300/30 font-semibold text-purple-200/90 hover:text-white transition-all duration-300 ease-out"
              whileHover={btnHover}
              whileTap={btnTap}
              variants={item}
              transition={{ type: "spring", stiffness: 300 }}
              aria-label="Describe your project on WhatsApp"
            >
              Describe your project
            </motion.a>

            <motion.a
              href="#contact"
              className="inline-flex items-center gap-2 bg-linear-to-r from-purple-500/70 to-fuchsia-500/60 backdrop-blur-md px-4 py-2 rounded-full focus:outline-none ring-1 ring-white/20 focus-visible:ring-4 focus-visible:ring-purple-400/30 font-semibold text-white transition-all duration-300 ease-out"
              whileHover={btnHover}
              whileTap={btnTap}
              variants={item}
              transition={{ type: "spring", stiffness: 300 }}
              aria-label="Contact via form"
            >
              Contact via form
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default CTA;
