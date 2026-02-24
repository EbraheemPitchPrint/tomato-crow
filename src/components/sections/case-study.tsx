import React from "react";

const metrics = [
  { value: "120+", label: "Hours Saved Monthly", color: "#632ef1" },
  { value: "30%", label: "Increase in Orders", color: "#10b981" },
  { value: "85%", label: "Fewer Artwork Revisions", color: "#f59e0b" },
  { value: "4.8×", label: "Faster Order Fulfillment", color: "#3b82f6" },
];

const CaseStudy: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#0f172a] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-[#632ef1] blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-[#3b82f6] blur-[120px]" />
      </div>

      <div className="container mx-auto max-w-[1240px] px-4 relative z-10">
        {/* Label */}
        <div className="flex justify-center mb-4">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-[#a78bfa] uppercase bg-[#632ef1]/15 rounded-full border border-[#632ef1]/20">
            Case Study
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-center text-3xl md:text-[2.75rem] font-extrabold leading-tight text-white mb-4 max-w-[700px] mx-auto">
          Real Results from{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a78bfa] to-[#60a5fa]">
            Real Print Businesses
          </span>
        </h2>
        <p className="text-center text-slate-400 text-lg mb-16 max-w-[560px] mx-auto">
          See how print companies are transforming their operations with PitchPrint.
        </p>

        {/* Case Study Card */}
        <div className="relative rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-8 md:p-12 max-w-[960px] mx-auto">
          {/* Quote mark */}
          <div className="absolute -top-5 left-8 md:left-12 text-[#632ef1]/30 text-8xl font-serif leading-none select-none">
            &ldquo;
          </div>

          <div className="grid md:grid-cols-[1fr_auto] gap-10 items-start">
            {/* Left: Story */}
            <div>
              <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-6 italic">
                PitchPrint completely transformed how we handle custom orders. Before, our designers spent 
                hours going back and forth with customers on artwork revisions. Now, customers design their 
                own products and we receive print-ready files automatically. It&apos;s saved us over 120 hours 
                a month and we&apos;ve seen our order volume increase by more than 30%.
              </p>

              <p className="text-slate-400 leading-relaxed mb-8">
                We integrated PitchPrint into our Shopify store in under a day. The quality of the 
                auto-generated PDFs is exceptional — correct bleeds, CMYK color profiles, and trim marks. 
                Our production team couldn&apos;t be happier. What used to take 2–3 days from order to 
                print now happens in under 4 hours.
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#632ef1] to-[#3b82f6] flex items-center justify-center text-white font-bold text-lg">
                  M
                </div>
                <div>
                  <p className="text-white font-semibold text-base">Marcus Reynolds</p>
                  <p className="text-slate-400 text-sm">Operations Director, PrintFlow Studio</p>
                </div>
              </div>
            </div>

            {/* Right: Company info badge */}
            <div className="hidden md:flex flex-col items-center gap-3 min-w-[160px] pt-2">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#632ef1]/20 to-[#3b82f6]/20 border border-white/10 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-[#a78bfa]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18.75 12h.008v.008h-.008V12zm-2.25 0h.008v.008h-.008V12z" />
                </svg>
              </div>
              <p className="text-white/80 text-sm font-medium text-center">PrintFlow Studio</p>
              <p className="text-slate-500 text-xs text-center">Custom packaging &<br />promotional prints</p>
            </div>
          </div>

          {/* Divider */}
          <div className="mt-10 mb-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((m, i) => (
              <div key={i} className="text-center group">
                <div
                  className="text-3xl md:text-4xl font-extrabold mb-1 transition-transform group-hover:scale-105"
                  style={{ color: m.color }}
                >
                  {m.value}
                </div>
                <p className="text-slate-400 text-sm">{m.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom highlight strip */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 md:gap-10">
          {[
            { icon: "clock", text: "Setup in under a day" },
            { icon: "check", text: "No developer required" },
            { icon: "chart", text: "ROI from week one" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2.5 text-slate-400">
              <div className="w-8 h-8 rounded-lg bg-[#632ef1]/15 flex items-center justify-center text-[#a78bfa]">
                {item.icon === "clock" && (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
                {item.icon === "check" && (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                )}
                {item.icon === "chart" && (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
                  </svg>
                )}
              </div>
              <span className="text-sm font-medium">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;
