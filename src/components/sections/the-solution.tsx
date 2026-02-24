import React from "react";

const steps = [
  {
    number: "01",
    label: "Customer Designs",
    description: "Your customer creates their artwork using an intuitive browser-based editor.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
  },
  {
    number: "02",
    label: "Approves",
    description: "They preview the design in realistic 3D and confirm — no back-and-forth needed.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    number: "03",
    label: "PDF Auto-Generated",
    description: "A print-ready PDF with correct bleeds and color profiles is created instantly.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
  {
    number: "04",
    label: "Print-Ready",
    description: "The file goes straight to production — no designer intervention required.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18.75 12h.008v.008h-.008V12zm-2.25 0h.008v.008h-.008V12z" />
      </svg>
    ),
  },
];

const TheSolution: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto max-w-[1240px] px-4">
        {/* Label */}
        <div className="flex justify-center mb-4">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-[#632ef1] uppercase bg-[#632ef1]/10 rounded-full">
            The Solution
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-center text-3xl md:text-[2.75rem] font-extrabold leading-tight text-[#1e293b] mb-4 max-w-[700px] mx-auto">
          PitchPrint Automates Your{" "}
          <span className="text-[#632ef1]">Print Workflow</span>
        </h2>
        <p className="text-center text-slate-500 text-lg mb-16 max-w-[520px] mx-auto">
          Simple. Clear. Outcome-driven.
        </p>

        {/* Flow Diagram */}
        <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Connector line (desktop only) */}
          <div className="absolute top-16 left-[12.5%] right-[12.5%] hidden lg:block">
            <div className="h-0.5 w-full bg-gradient-to-r from-[#632ef1]/20 via-[#632ef1]/50 to-[#632ef1]/20" />
          </div>

          {steps.map((step, i) => (
            <div key={i} className="relative flex flex-col items-center text-center">
              {/* Step circle */}
              <div className="relative z-10 mb-5 flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-[#632ef1]/10 text-[#632ef1] ring-4 ring-white">
                {step.icon}
              </div>

              {/* Arrow between steps (desktop) */}
              {i < steps.length - 1 && (
                <div className="absolute top-8 -right-4 hidden lg:block text-[#632ef1]/40">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              )}

              {/* Step number */}
              <span className="mb-2 text-xs font-bold tracking-widest text-[#632ef1]/60 uppercase">
                Step {step.number}
              </span>

              {/* Label */}
              <h3 className="mb-2 text-lg font-bold text-[#1e293b]">
                {step.label}
              </h3>

              {/* Description */}
              <p className="text-sm leading-relaxed text-slate-500 max-w-[240px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TheSolution;
