
import { industryThemes } from "@/lib/industry-theme";

export default function LeadLeak({ industry }) {
  const { painPoints, theme } = industry;
  const tokens = industryThemes[theme];

  return (
    <section className="px-6 md:px-10 py-20 md:py-28 border-t border-white/5">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl mb-12 md:mb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-purple-300/70 mb-3 font-semibold">
            Understanding the challenge
          </p>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-slate-50 text-balance leading-tight">
            Where your website may be making business harder than it needs to be.
          </h2>

          <p className="mt-4 text-slate-400 leading-relaxed max-w-2xl">
            A website should help people find information, understand your
            services and take the next step. These are some of the common
            problems that can get in the way.
          </p>
        </div>

        <div className={`grid sm:grid-cols-2 ${tokens.painGrid}`}>
          {painPoints.map((point, index) => (
            <div key={point.title} className={tokens.painCard}>
              <span className="text-xs font-semibold tracking-widest text-purple-300/60">
                0{index + 1}
              </span>

              <h3 className="mt-4 text-slate-100 font-semibold text-lg mb-2">
                {point.title}
              </h3>

              <p className="text-slate-400 text-sm leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
