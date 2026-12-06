import { industryThemes } from "@/lib/industry-theme";

export default function IndustryCTA({ industry }) {
  const { ctaHeadline, ctaSubtext, theme, name } = industry;
  const tokens = industryThemes[theme];

  const message = encodeURIComponent(
    `Hello DigitalThrive, I'd like to discuss a website or digital solution for my ${name.toLowerCase()}.`,
  );

  return (
    <section
      id="discovery"
      className={`px-6 md:px-10 ${tokens.ctaSpacing} border-t border-white/5`}
    >
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-purple-500/5 bg-linear-to-br from-purple-950/40 via-zinc-900/80 to-zinc-950 px-7 py-12 md:px-14 md:py-20 text-center">
        <div className="relative mx-auto max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-purple-300/70 mb-4 font-semibold">
            Let&apos;s discuss your project.
          </p>

          <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-slate-50 mb-5 text-balance leading-tight">
            {ctaHeadline}
          </h2>

          <p className="text-slate-400 mb-9 leading-relaxed text-sm md:text-base max-w-2xl mx-auto">
            {ctaSubtext}
          </p>

          <a
            href={`https://wa.me/2347039404909?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-purple-500 to-fuchsia-500 hover:opacity-90 transition-opacity px-8 py-3.5 text-sm md:text-base font-semibold text-white"
          >
            Discuss your project
          </a>

          <p className="mt-5 text-xs text-slate-500">
            No obligation. Just a conversation about what your business needs.
          </p>
        </div>
      </div>
    </section>
  );
}
