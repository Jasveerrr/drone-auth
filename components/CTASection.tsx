import Link from "next/link";

export default function CTASection() {
  return (
    <section
      id="cta"
      className="relative overflow-hidden bg-[#0D0D0D] py-32"
      aria-labelledby="cta-heading"
    >
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(249,115,22,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        aria-hidden
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 80px)," +
            "repeating-linear-gradient(90deg, #fff 0px, #fff 1px, transparent 1px, transparent 80px)",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        {/* Pill label */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#F97316]/30 bg-[#F97316]/8 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
          <span className="text-[#F97316] text-xs font-semibold uppercase tracking-[0.2em]">
            Deploy today
          </span>
        </div>

        {/* Heading */}
        <h2
          id="cta-heading"
          className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6"
        >
          Ready to automate
          <br />
          <span className="text-gradient-orange">your fields?</span>
        </h2>

        {/* Subtitle */}
        <p className="text-[#A3A3A3] text-lg leading-relaxed max-w-xl mx-auto mb-12">
          Join 800+ farms worldwide already using the DHMR-3200 to reduce
          agrochemical consumption by up to 40% while increasing yield accuracy.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/controller"
            id="cta-demo-btn"
            className="
              inline-flex items-center gap-2.5
              px-8 py-4 rounded-full font-semibold text-[15px]
              bg-[#F97316] text-white
              hover:bg-[#EA6A00] active:scale-95
              transition-all duration-200
              shadow-[0_4px_24px_rgba(249,115,22,0.4)]
              hover:shadow-[0_6px_32px_rgba(249,115,22,0.55)]
            "
          >
            <span>Request a Demo</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>

          <a
            href="#specs"
            id="cta-spec-btn"
            className="
              inline-flex items-center gap-2.5
              px-8 py-4 rounded-full font-semibold text-[15px]
              border border-[#2A2A2A] text-[#A3A3A3]
              hover:border-[#F97316]/50 hover:text-white
              active:scale-95 transition-all duration-200
            "
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M2 4h12M2 8h8M2 12h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span>Download Spec Sheet</span>
          </a>
        </div>

        {/* Trust row */}
        <div className="flex flex-wrap items-center justify-center gap-8 mt-16 pt-12 border-t border-[#2A2A2A]">
          {[
            { label: "800+", sub: "Farms deployed" },
            { label: "40%",  sub: "Chemical reduction" },
            { label: "99.4%",sub: "Mission success rate" },
            { label: "5-yr", sub: "Frame warranty" },
          ].map(({ label, sub }) => (
            <div key={label} className="text-center">
              <div className="text-2xl font-bold text-white">{label}</div>
              <div className="text-[12px] text-[#A3A3A3] mt-0.5">{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
