"use client";

import { useState } from "react";

export default function ROICalculator() {
  const [revisions, setRevisions] = useState(20);

  // Calculations
  const hoursPerRevision = 0.5; // 30 minutes average
  const hoursSaved = revisions * hoursPerRevision;
  const hourlyCost = 25; // Average designer hourly rate
  const timeSaved = hoursSaved * hourlyCost;
  const revenueGained = revisions * 15; // Average order value impact

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-300 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-300 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold mb-4">
            💰 ROI Calculator
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Calculate Your Savings
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See how much time and money PitchPrint can save your business
          </p>
        </div>

        {/* Calculator Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-purple-100">
          {/* Question */}
          <div className="mb-8">
            <label className="block text-xl md:text-2xl font-semibold text-gray-800 mb-6">
              How many artwork revisions do you process per week?
            </label>

            {/* Slider */}
            <div className="relative">
              <input
                type="range"
                min="5"
                max="100"
                step="5"
                value={revisions}
                onChange={(e) => setRevisions(Number(e.target.value))}
                className="w-full h-3 bg-gradient-to-r from-purple-200 to-indigo-200 rounded-lg appearance-none cursor-pointer slider"
                style={{
                  background: `linear-gradient(to right, #8b5cf6 0%, #6366f1 ${((revisions - 5) / 95) * 100}%, #e9d5ff ${((revisions - 5) / 95) * 100}%, #e9d5ff 100%)`
                }}
              />
              <div className="flex justify-between text-sm text-gray-500 mt-2">
                <span>5</span>
                <span>50</span>
                <span>100</span>
              </div>
            </div>

            {/* Current Value Display */}
            <div className="mt-6 text-center">
              <div className="inline-flex items-center justify-center bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl px-8 py-4 text-5xl font-bold shadow-lg">
                {revisions}
              </div>
              <p className="text-gray-600 mt-2">revisions per week</p>
            </div>
          </div>

          {/* Results */}
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {/* Time Saved */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-2xl">
                  ⏱️
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Time Saved</h3>
              </div>
              <div className="text-4xl font-bold text-green-600 mb-1">
                {hoursSaved.toFixed(1)} hrs
              </div>
              <p className="text-gray-600 text-sm">per week</p>
              <div className="mt-4 pt-4 border-t border-green-200">
                <p className="text-2xl font-bold text-green-700">
                  ${timeSaved.toFixed(0)}
                </p>
                <p className="text-gray-600 text-sm">labor cost saved</p>
              </div>
            </div>

            {/* Revenue Gained */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-2xl">
                  📈
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Revenue Gained</h3>
              </div>
              <div className="text-4xl font-bold text-blue-600 mb-1">
                ${revenueGained.toFixed(0)}
              </div>
              <p className="text-gray-600 text-sm">per week</p>
              <div className="mt-4 pt-4 border-t border-blue-200">
                <p className="text-2xl font-bold text-blue-700">
                  ${(revenueGained * 52).toLocaleString()}
                </p>
                <p className="text-gray-600 text-sm">annual revenue impact</p>
              </div>
            </div>
          </div>

          {/* Total Impact */}
          <div className="mt-8 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-6 text-white text-center">
            <p className="text-lg mb-2 opacity-90">Total Annual Impact</p>
            <p className="text-5xl font-bold mb-1">
              ${((timeSaved + revenueGained) * 52).toLocaleString()}
            </p>
            <p className="text-sm opacity-80">in time saved and revenue gained</p>
          </div>

          {/* CTA */}
          <div className="mt-8 text-center">
            <button className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-purple-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl hover:scale-105">
              Start Saving Today →
            </button>
            <p className="text-gray-500 text-sm mt-4">
              No credit card required • 14-day free trial
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: linear-gradient(135deg, #8b5cf6, #6366f1);
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.4);
          transition: all 0.2s ease;
        }

        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 6px 16px rgba(139, 92, 246, 0.6);
        }

        .slider::-moz-range-thumb {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: linear-gradient(135deg, #8b5cf6, #6366f1);
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.4);
          border: none;
          transition: all 0.2s ease;
        }

        .slider::-moz-range-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 6px 16px rgba(139, 92, 246, 0.6);
        }
      `}</style>
    </section>
  );
}
