import React from "react";

const problemItems = [
  {
    title: "Endless artwork revisions",
    description:
      "Back-and-forth emails with customers drain your team's time and patience.",
  },
  {
    title: "Wrong file formats",
    description:
      "JPEG instead of PDF, RGB instead of CMYK — every order needs fixing.",
  },
  {
    title: "Designer time wasted",
    description:
      "Skilled designers get pulled into repetitive correction work.",
  },
  {
    title: "Delayed fulfillment",
    description:
      "Manual prepress checks add hours or days before production starts.",
  },
];

const solutionItems = [
  {
    title: "Customer designs online",
    description:
      "Customers create artwork in an intuitive browser editor with guided controls.",
  },
  {
    title: "Instant visual approval",
    description:
      "Realistic previews help customers approve confidently without long email threads.",
  },
  {
    title: "Auto-generated print files",
    description:
      "Print-ready outputs are generated with the correct setup for production.",
  },
  {
    title: "Straight to production",
    description:
      "Approved jobs move quickly into fulfillment with far less manual intervention.",
  },
];

const ProblemSolutionComparison: React.FC = () => {
  return (
    <section className="bg-slate-950 py-20 md:py-28">
      <div className="container mx-auto max-w-[1240px] px-4">
        <div className="mb-4 flex justify-center">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white">
            Problem vs Solution
          </span>
        </div>

        <h2 className="mx-auto mb-4 max-w-[860px] text-center text-3xl font-extrabold leading-tight text-white md:text-[2.75rem]">
          See the Gap Between{" "}
          <span className="text-red-400">Manual Workflows</span> and{" "}
          <span className="text-[#8b6bff]">Automated Production</span>
        </h2>
        <p className="mx-auto mb-14 max-w-[700px] text-center text-lg text-slate-300">
          One side shows what slows print teams down. The other shows how
          PitchPrint removes those bottlenecks.
        </p>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-red-400/30 bg-red-500/5 p-6 md:p-7">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-400/20 text-red-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white">The Problem</h3>
            </div>

            <div className="space-y-4">
              {problemItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-white/5 p-4"
                >
                  <p className="mb-1 text-base font-semibold text-white">
                    {item.title}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#8b6bff]/40 bg-[#8b6bff]/10 p-6 md:p-7">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8b6bff]/25 text-[#d9d0ff]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white">The Solution</h3>
            </div>

            <div className="space-y-4">
              {solutionItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-white/5 p-4"
                >
                  <p className="mb-1 text-base font-semibold text-white">
                    {item.title}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-200">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionComparison;
