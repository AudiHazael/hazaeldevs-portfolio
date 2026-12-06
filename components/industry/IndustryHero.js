import { Fraunces } from "next/font/google";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["500"],
  variable: "--font-accent",
});

export default function IndustryHero({ industry }) {
  const { theme, eyebrow, heroHeadline, heroSubhead, heroStat } = industry;

  return (
    <section className="relative px-6 md:px-10 pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative mx-auto max-w-7xl">
        <p className="text-xs md:text-sm uppercase tracking-[0.2em] text-purple-300/70 mb-6 font-semibold">
          {eyebrow}
        </p>

        <h1 className="max-w-5xl text-3xl md:text-5xl lg:text-6xl font-semibold leading-[1.12] text-slate-50 text-balance">
          {heroHeadline.map((part, i) =>
            part.accent ? (
              <span
                key={i}
                className={
                  theme === "law"
                    ? `${fraunces.className} italic bg-linear-to-r from-purple-300 to-fuchsia-300 bg-clip-text text-transparent`
                    : "bg-linear-to-r from-purple-300 to-fuchsia-400 bg-clip-text text-transparent"
                }
              >
                {part.text}
              </span>
            ) : (
              <span key={i}>{part.text}</span>
            ),
          )}
        </h1>

        <p className="mt-6 md:mt-8 text-base md:text-lg text-slate-400 max-w-3xl leading-relaxed">
          {heroSubhead}
        </p>

        {theme === "contractor" && heroStat && (
          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/3 px-4 py-2 text-sm text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fuchsia-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-fuchsia-400" />
            </span>
            {heroStat.label}:{" "}
            <span className="font-medium text-slate-100">{heroStat.value}</span>
          </div>
        )}

        <div className="mt-10 flex flex-col sm:flex-row items-start gap-4">
          <a
            href="#discovery"
            className="rounded-full bg-linear-to-r from-purple-500 to-fuchsia-500 hover:opacity-90 transition-opacity px-7 py-3 text-sm md:text-base font-semibold text-white"
          >
            Discuss your project
          </a>

          <a
            href="#how-it-works"
            className="rounded-full border border-white/15 hover:border-purple-400/50 transition-colors px-7 py-3 text-sm md:text-base font-medium text-slate-200"
          >
            Explore our approach
          </a>
        </div>
      </div>
    </section>
  );
}
