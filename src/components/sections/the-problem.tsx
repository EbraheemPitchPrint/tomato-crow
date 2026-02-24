import React from "react";

const problems = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: "Endless artwork revisions",
    description:
      "Back-and-forth emails with customers drain your team's time and patience.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: "Customers sending wrong file formats",
    description:
      "JPEG instead of PDF, RGB instead of CMYK — every order needs fixing.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Designers wasting time fixing simple mistakes",
    description:
      "Skilled designers stuck on low-value corrections instead of creating.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
      </svg>
    ),
    title: "Delayed order fulfillment",
    description:
      "Every manual step adds hours — or days — before a job hits the press.",
  },
];

const TheProblem: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#0f172a]">
      <div className="container mx-auto max-w-[1240px] px-4">
        {/* Label */}
        <div className="flex justify-center mb-4">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-red-400 uppercase bg-red-400/10 rounded-full">
            The Problem
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-center text-3xl md:text-[2.75rem] font-extrabold leading-tight text-white mb-4 max-w-[700px] mx-auto">
          Manual Print Workflows Are{" "}
          <span className="text-red-400">Killing Your Margins</span>
        </h2>
        <p className="text-center text-slate-400 text-lg mb-14 max-w-[560px] mx-auto">
          Sound familiar? You&apos;re not alone — these problems cost print businesses thousands every month.
        </p>

        {/* Problem Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((problem, i) => (
            <div
              key={i}
              className="group relative rounded-2xl border border-slate-700/60 bg-slate-800/50 p-6 transition-all hover:border-red-400/40 hover:bg-slate-800"
            >
              {/* Icon */}
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-400/10 text-red-400">
                {problem.icon}
              </div>
              {/* Title */}
              <h3 className="mb-2 text-lg font-bold text-white">
                {problem.title}
              </h3>
              {/* Description */}
              <p className="text-sm leading-relaxed text-slate-400">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TheProblem;
