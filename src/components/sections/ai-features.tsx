import React from "react";

const features = [
  {
    title: "AI Imaginate",
    description:
      "Generate custom visuals from text prompts directly inside the editor to speed up design creation.",
    badge: "AI",
  },
  {
    title: "Remove Background",
    description:
      "Automatically isolate subjects for cleaner, professional product mockups and print-ready artwork.",
    badge: "AI",
  },
  {
    title: "Data Form Module",
    description:
      "Let customers fill simple fields for text-heavy products, reducing friction and checkout drop-offs.",
    badge: "Speed",
  },
  {
    title: "Template Color",
    description:
      "Show instant color variations for t-shirts, casings, and more without leaving the editor.",
    badge: "Conversion",
  },
  {
    title: "Canvas Adjuster",
    description:
      "Allow custom sizes during design and update product pricing dynamically as dimensions change.",
    badge: "Large Format",
  },
  {
    title: "Smart Sizes",
    description:
      "Create landscape, portrait, and square versions from one design to expand product offerings quickly.",
    badge: "Scale",
  },
  {
    title: "Print-Ready Vector PDF",
    description:
      "Export crisp, high-resolution files with vector text and shapes in CMYK, SPOT, or RGB workflows.",
    badge: "Output",
  },
  {
    title: "Variable Data API",
    description:
      "Generate personalized print files in bulk without launching the editor for high-volume automation.",
    badge: "Automation",
  },
];

const AIFeatures: React.FC = () => {
  return (
    <section className="bg-slate-50 py-20 md:py-24">
      <div className="container mx-auto max-w-[1240px] px-4">
        <div className="mb-4 flex justify-center">
          <span className="inline-block rounded-full bg-[#632ef1]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#632ef1]">
            Top Features
          </span>
        </div>

        <h2 className="mx-auto mb-3 max-w-[860px] text-center text-3xl font-extrabold leading-tight text-[#1e293b] md:text-[2.5rem]">
          Built to Convert More Custom Orders
        </h2>
        <p className="mx-auto mb-12 max-w-[760px] text-center text-lg text-slate-600">
          These are the features that most directly increase order volume,
          reduce manual work, and improve print quality across your store.
        </p>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="mb-3 inline-block rounded-full bg-[#632ef1]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#632ef1]">
                {feature.badge}
              </span>
              <h3 className="mb-2 text-lg font-bold leading-snug text-[#1e293b]">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {feature.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-slate-500">
            Plus advanced resources like Google Fonts, Pixabay search, custom
            layouts, and display modes.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AIFeatures;
