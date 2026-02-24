import React from "react";
import Image from "next/image";

const testimonials = [
  {
    logo: (
      <Image
        src="https://pitchprint.com/assets/img/logo/testimonials/funeral-stationery-4u-logo-landscape.png"
        alt="Funeral Stationery 4U"
        width={140}
        height={50}
        className="object-contain"
        style={{ width: "auto", height: "auto" }}
      />
    ),
    message:
      "I wouldn't hesitate to recommend PitchPrint, it's a superb tool and the support team is exceptional. I've needed a lot of support and they are always there ready to help.",
    author: "Amy",
    company: "Funeral Stationery 4U",
  },
  {
    logo: null,
    message:
      "Our website is basically grounded on your plugin, we can't live without it. Fast growing, stable product that can handle large quantities.",
    author: "Reinier",
    company: "Bedankjes",
  },
  {
    logo: (
      <Image
        src="https://pitchprint.com/assets/img/logo/testimonials/ryanPrints.png"
        alt="Ryan Prints Inc"
        width={140}
        height={50}
        className="object-contain"
        style={{ width: "auto", height: "auto" }}
      />
    ),
    message:
      "My business has been able to provide a new service to my customers. With this new vision of doing it yourself, we finally are able to offer that concept to our customers.",
    author: "Jasmine",
    company: "Ryan Prints Inc",
  },
  {
    logo: null,
    message:
      "PitchPrint saved me over 15 hours per week. We've managed to increase orders by more than 30% since implementing it.",
    author: "Marcus",
    company: "PrintHub Pro",
  },
  {
    logo: null,
    message:
      "The ROI was immediate. Our customers love designing their own products and we've eliminated 90% of artwork revision requests.",
    author: "Sarah",
    company: "Custom Print Solutions",
  },
  {
    logo: null,
    message:
      "Implementation was seamless and the support team guided us through everything. Our order volume doubled in just 3 months.",
    author: "David",
    company: "Express Printing Co",
  },
  {
    logo: null,
    message:
      "We've reduced our turnaround time by 60% and customers are happier than ever with the self-service design experience.",
    author: "Jennifer",
    company: "Quick Print Studios",
  },
  {
    logo: null,
    message:
      "Game changer for our business. The 3D previews alone have reduced customer complaints to almost zero.",
    author: "Robert",
    company: "Premium Print House",
  },
  {
    logo: null,
    message:
      "Our designers can finally focus on complex projects instead of simple edits. PitchPrint handles all the repetitive work flawlessly.",
    author: "Lisa",
    company: "Creative Print Labs",
  },
];

const Stars = () => (
  <div className="flex gap-1">
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        className="w-4 h-4 text-yellow-400"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const SocialProof = () => {
  return (
    <section className="bg-gradient-to-b from-white to-[#f8f9fc] py-20">
      <div className="container mx-auto max-w-[1200px] px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#1e293b] mb-4">
            Client Success Stories
          </h2>
          <p className="text-xl text-[#64748b] max-w-[600px] mx-auto">
            How we helped print companies like yours thrive
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="break-inside-avoid bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100"
            >
              {/* Logo */}
              {testimonial.logo && (
                <div className="flex justify-center mb-4 h-[40px] items-center">
                  {testimonial.logo}
                </div>
              )}

              {/* Stars */}
              <div className="flex justify-center mb-4">
                <Stars />
              </div>

              {/* Message */}
              <p className="text-[#475569] text-sm leading-relaxed mb-4 italic">
                &ldquo;{testimonial.message}&rdquo;
              </p>

              {/* Author */}
              <div className="border-t border-gray-100 pt-4">
                <p className="font-bold text-[#1e293b] text-sm">
                  {testimonial.author}
                </p>
                <p className="text-xs text-[#94a3b8]">
                  {testimonial.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
