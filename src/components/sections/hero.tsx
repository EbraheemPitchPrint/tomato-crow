import React from "react";
import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="relative flex flex-col items-center justify-start min-h-screen bg-white pt-[120px] pb-20 overflow-hidden">
      {/* Decorative Background Shape */}
      <div className="absolute top-0 left-0 -translate-x-1/4 -translate-y-1/4 w-full h-full pointer-events-none opacity-5">
        <svg
          viewBox="0 0 800 800"
          fill="currentColor"
          className="text-slate-900 w-full h-full"
        >
          <path d="M400,100 Q500,50 600,100 T800,200 T700,400 T600,600 T400,700 T200,600 T100,400 T200,200 T400,100" />
        </svg>
      </div>

      <div className="container relative z-10 px-4 mx-auto text-center max-w-[1240px]">
        {/* Trust Badge Pill */}
        <div className="mb-6 inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-full shadow-sm">
          <svg
            className="w-4 h-4 text-purple-600"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M10 3.5a1.5 1.5 0 013 0V4a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-.5a1.5 1.5 0 000 3h.5a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-.5a1.5 1.5 0 00-3 0v.5a1 1 0 01-1 1H6a1 1 0 01-1-1v-3a1 1 0 00-1-1h-.5a1.5 1.5 0 010-3H4a1 1 0 001-1V6a1 1 0 011-1h3a1 1 0 001-1v-.5z" />
          </svg>
          <span className="text-sm font-bold text-purple-700">
            Trusted by 2,000+ Print Companies Worldwide
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="mb-6 text-[3.5rem] font-extrabold leading-[1.1] tracking-tight text-[#1e293b] max-w-[900px] mx-auto">
          Sell Personalized Products the Smarter Way
        </h1>

        {/* Sub-headline */}
        <p className="mb-8 text-xl leading-relaxed text-[#64748b] max-w-[700px] mx-auto">
          Grow your online store with a powerful product customizer that helps
          customers create unique designs, automates custom orders, and turns
          more visits into sales.
        </p>

        {/* Rating Anchors */}
        <div className="flex flex-wrap justify-center items-center gap-6 mb-8">
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-slate-200">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-4 h-4 text-yellow-400 fill-current"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
              ))}
            </div>
            <span className="text-sm font-semibold text-slate-700">
              4.6 on Capterra
            </span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-slate-200">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-4 h-4 text-yellow-400 fill-current"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
              ))}
            </div>
            <span className="text-sm font-semibold text-slate-700">
              5.0 on Google
            </span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href="https://admin.pitchprint.com/register"
            className="px-8 py-3.5 text-sm font-bold tracking-wider text-white uppercase bg-[#632ef1] rounded-full shadow-lg hover:bg-[#5225c9] transition-all transform hover:scale-105 no-underline"
          >
            Start Free Trial
          </a>
          <button className="px-8 py-3.5 text-sm font-bold tracking-wider uppercase border-2 border-[#1e293b] text-[#1e293b] rounded-full hover:bg-neutral-50 transition-all">
            Watch Demo
          </button>
        </div>

        {/* Editor Preview Image with Shadow/Frame */}
        <div className="group relative w-full max-w-[1000px] mx-auto mt-8">
          <div className="relative p-2 md:p-4 bg-white rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden border border-slate-100">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/a442a9e4-9859-40cc-b880-88eb8011933a-pitchprint-com/assets/images/hero-1.png"
                alt="Editor Preview"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Main CTA */}
        <div className="mt-16">
          <a
            href="https://admin.pitchprint.com/register"
            className="inline-block px-10 py-4 text-sm font-bold tracking-wider text-white uppercase bg-[#632ef1] rounded-full shadow-xl hover:bg-[#5225c9] transition-all transform hover:scale-105 no-underline"
          >
            Start Free Trial
          </a>
        </div>
      </div>

      {/* Floating Chat Icon (as seen in bottom right of screenshot) */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="flex items-center justify-center w-14 h-14 bg-[#632ef1] rounded-full shadow-2xl hover:scale-110 transition-transform">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-message-circle"
          >
            <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
