"use client";

export default function PricingAnchor() {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 via-white to-blue-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-purple-600/10 border border-purple-600/20 rounded-full px-4 py-2 mb-6">
            <span className="text-purple-600 font-semibold text-sm">💰 PRICING</span>
          </div>

          {/* Headline */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Professional Tools,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
              Unbeatable Price
            </span>
          </h2>

          {/* Comparison */}
          <div className="grid md:grid-cols-2 gap-6 mb-12 mt-12">
            {/* Competitors */}
            <div className="bg-white/50 backdrop-blur border border-gray-200 rounded-2xl p-8 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gray-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                COMPETITORS
              </div>
              <div className="text-5xl font-bold text-gray-400 mb-2 line-through decoration-red-500 decoration-4">
                $250–$500
              </div>
              <div className="text-gray-500 font-medium">per month</div>
            </div>

            {/* PitchPrint */}
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-8 relative shadow-2xl transform md:scale-105">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                ⚡ PITCHPRINT
              </div>
              <div className="text-5xl font-bold text-white mb-2">
                $39
              </div>
              <div className="text-purple-100 font-medium">per month</div>
              <div className="mt-4 text-white/90 text-sm font-semibold">
                Same features. Better support.
              </div>
            </div>
          </div>

          {/* CTA */}
          <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold px-10 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
            View All Our Plans →
          </button>

          {/* Subtext */}
          <p className="text-gray-600 mt-6 text-sm">
            No setup fees • Cancel anytime • 14-day free trial
          </p>
        </div>
      </div>
    </section>
  );
}
