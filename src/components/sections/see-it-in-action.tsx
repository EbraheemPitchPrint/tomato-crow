"use client";

import { useState } from "react";

const productTypes = [
  "Stationary",
  "Photo Prints",
  "Promotional Items",
  "Large Prints",
  "Product Casings",
  "Apparel",
  "3D Views",
];

export default function SeeItInAction() {
  const [selectedType, setSelectedType] = useState(productTypes[0]);

  return (
    <section className="bg-white py-20 md:py-24">
      <div className="container mx-auto max-w-[1240px] px-4">
        <div className="mb-4 flex justify-center">
          <span className="inline-block rounded-full bg-indigo-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-700">
            See It In Action
          </span>
        </div>

        <h2 className="mx-auto mb-3 max-w-[760px] text-center text-3xl font-extrabold leading-tight text-slate-900 md:text-[2.5rem]">
          Preview the Editor for Every Product Type
        </h2>
        <p className="mx-auto mb-10 max-w-[700px] text-center text-lg text-slate-600">
          Switch product categories to see how your customers would interact
          with the editor.
        </p>

        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {productTypes.map((type) => {
            const isActive = selectedType === type;

            return (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>

        <div className="mx-auto max-w-[1060px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
          <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
            <p className="text-sm font-semibold text-slate-800">
              Dummy Editor Placeholder
            </p>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
              {selectedType}
            </span>
          </div>

          <div className="grid gap-0 md:grid-cols-[220px_1fr_220px]">
            <div className="border-b border-slate-200 bg-white p-4 md:border-b-0 md:border-r">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Tools
              </p>
              <div className="space-y-2">
                <div className="h-9 rounded-md bg-slate-100" />
                <div className="h-9 rounded-md bg-slate-100" />
                <div className="h-9 rounded-md bg-slate-100" />
                <div className="h-9 rounded-md bg-slate-100" />
              </div>
            </div>

            <div className="bg-white p-4 md:p-6">
              <div className="flex h-[340px] items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 text-center">
                <div>
                  <p className="text-base font-semibold text-slate-800">
                    {selectedType} Editor Canvas
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    Interactive editor preview will be connected here.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 bg-white p-4 md:border-l md:border-t-0">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Properties
              </p>
              <div className="space-y-3">
                <div className="h-4 w-24 rounded bg-slate-200" />
                <div className="h-9 rounded-md bg-slate-100" />
                <div className="h-4 w-28 rounded bg-slate-200" />
                <div className="h-9 rounded-md bg-slate-100" />
                <div className="h-4 w-20 rounded bg-slate-200" />
                <div className="h-9 rounded-md bg-slate-100" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
