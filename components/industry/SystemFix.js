import { industryThemes } from "@/lib/industry-theme";

export default function SystemFix({ industry }) {
  const { fixPoints, theme } = industry;
  const tokens = industryThemes[theme];

  return (
    <section
      id="how-it-works"
      className="px-6 md:px-10 py-20 md:py-28 border-t border-white/5"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl mb-12 md:mb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-purple-300/70 mb-3 font-semibold">
            The DigitalThrive approach
          </p>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-slate-50 text-balance leading-tight">
            More than a website. A better way to connect with your customers.
          </h2>

          <p className="mt-4 text-slate-400 leading-relaxed max-w-2xl">
            We combine thoughtful design, practical functionality and connected
            digital tools to help businesses improve how they attract, engage
            and manage enquiries.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {fixPoints.map((point, index) => (
            <div
              key={point.title}
              className={`${tokens.fixRadius} border border-white/10 bg-white/3 p-6 md:p-7 flex flex-col gap-4 hover:border-purple-500/30 transition-colors`}
            >
              <div className="flex items-center justify-between">
                <div className="h-10 w-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-300 text-sm font-semibold">
                  0{index + 1}
                </div>

                <span className="text-purple-300/40 text-xl">↗</span>
              </div>

              <h3 className="text-slate-100 font-semibold text-lg">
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
