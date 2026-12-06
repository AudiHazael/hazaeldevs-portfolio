export default function IndustryFAQ({ industry }) {
  const { faq } = industry;

  return (
    <section className="px-6 md:px-10 py-20 md:py-28 border-t border-white/5">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-purple-300/70 mb-3 font-semibold">
            Frequently asked questions
          </p>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-slate-50 leading-tight">
            What you may want to know before getting started.
          </h2>

          <p className="mt-5 text-slate-400 text-sm md:text-base leading-relaxed">
            Here are answers to common questions about our website development
            and digital solutions.
          </p>
        </div>

        <div className="divide-y divide-white/10 border-t border-white/10">
          {faq.map((item, index) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-slate-100 font-medium marker:content-none">
                <span className="flex gap-4">
                  <span className="text-xs text-purple-300/60 mt-1">
                    0{index + 1}
                  </span>
                  <span>{item.q}</span>
                </span>

                <span className="shrink-0 text-purple-300 text-xl leading-none transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>

              <p className="mt-4 ml-8 text-slate-400 text-sm leading-relaxed max-w-2xl">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
