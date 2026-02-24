"use client";

import React, { useState } from "react";
import { Plus, Minus, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  isOpen?: boolean;
  onToggle?: () => void;
}

const AccordionItem = ({
  title,
  children,
  isOpen,
  onToggle,
}: AccordionItemProps) => {
  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-start py-5 text-left transition-all group"
      >
        <span className="mr-4 flex-shrink-0 text-primary">
          {isOpen ? (
            <Minus className="h-5 w-5 stroke-[2.5]" />
          ) : (
            <Plus className="h-5 w-5 stroke-[2.5]" />
          )}
        </span>
        <h3 className="text-[1.125rem] font-bold text-brand-slate tracking-tight">
          {title}
        </h3>
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-300 ease-in-out",
          isOpen ? "max-h-[1000px] mb-6" : "max-h-0",
        )}
      >
        <div className="pl-9 pr-4 text-[15px] leading-[1.6] text-[#64748B]">
          {children}
        </div>
      </div>
    </div>
  );
};

const FAQAndSignup = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(1);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-[80px] md:py-[100px]">
      <div className="container px-4">
        <div className="flex flex-col lg:flex-row lg:gap-16 items-start">
          {/* FAQ Column */}
          <div className="w-full lg:w-7/12">
            <div className="mb-8">
              <h6 className="text-[12px] font-bold tracking-widest text-brand-slate uppercase mb-6">
                FREQUENTLY ASKED QUESTIONS
              </h6>
            </div>

            <div className="space-y-0">
              <AccordionItem
                title="What do I need to set up my store?"
                isOpen={openIndex === 0}
                onToggle={() => toggleAccordion(0)}
              >
                <p>
                  To set up your store with PitchPrint, you typically need a
                  supported e-commerce platform like Shopify, WordPress
                  (WooCommerce), or PrestaShop. Once you have your store, you
                  simply install the PitchPrint plugin, connect your designs,
                  and you're ready to start offering personalized products to
                  your customers.
                </p>
              </AccordionItem>

              <AccordionItem
                title="Can I upload my own fonts and pictures?"
                isOpen={openIndex === 1}
                onToggle={() => toggleAccordion(1)}
              >
                <div className="space-y-4">
                  <p>
                    Absolutely YES. You can upload your own fonts, images and
                    SVG shapes as well as create your own custom designs based
                    on your unique product offerings.
                  </p>
                  <p>
                    In addition, the service comes with design templates,
                    images, fonts and cliparts you can easily import from our
                    assets store. You can even import and use Google Fonts
                    directly in the design editor.
                  </p>
                </div>
              </AccordionItem>

              <AccordionItem
                title="What do I get when a client makes an order?"
                isOpen={openIndex === 2}
                onToggle={() => toggleAccordion(2)}
              >
                <p>
                  When a client places an order, you receive a high-resolution,
                  print-ready PDF file containing their exact design. This file
                  is generated automatically on our servers and can be
                  downloaded directly from your store's admin panel or via the
                  PitchPrint dashboard.
                </p>
              </AccordionItem>

              <AccordionItem
                title="Does it support my language?"
                isOpen={openIndex === 3}
                onToggle={() => toggleAccordion(3)}
              >
                <p>
                  Yes, PitchPrint is fully internationalized. You can translate
                  the entire customer-facing interface into any language of your
                  choice. We also offer pre-built translations for many common
                  languages.
                </p>
              </AccordionItem>

              <AccordionItem
                title="Can I integrate PitchPrint with Shopify or WooCommerce?"
                isOpen={openIndex === 4}
                onToggle={() => toggleAccordion(4)}
              >
                <p>
                  Yes. PitchPrint supports popular e-commerce platforms
                  including Shopify and WooCommerce, making it easy to add
                  personalized product design to your existing storefront
                  without rebuilding your checkout flow.
                </p>
              </AccordionItem>

              <AccordionItem
                title="Is there a free trial before I subscribe?"
                isOpen={openIndex === 5}
                onToggle={() => toggleAccordion(5)}
              >
                <p>
                  Yes, you can start with a free trial to test editor setup,
                  product templates, and order flow. This lets your team
                  validate the workflow before committing to a paid plan.
                </p>
              </AccordionItem>

              <AccordionItem
                title="Can my customers use AI tools inside the editor?"
                isOpen={openIndex === 6}
                onToggle={() => toggleAccordion(6)}
              >
                <p>
                  Yes. With AI Imaginate, customers can generate images directly
                  in the editor and use tools like upscaling, background
                  removal, and find-and-replace to refine artwork faster.
                </p>
              </AccordionItem>

              <AccordionItem
                title="What is AI Studio in admin used for?"
                isOpen={openIndex === 7}
                onToggle={() => toggleAccordion(7)}
              >
                <p>
                  AI Studio helps your admin team generate and organize AI
                  assets for templates, campaigns, and product lines, so you can
                  publish fresh design options quickly across your catalog.
                </p>
              </AccordionItem>

              <AccordionItem
                title="How secure are customer files and generated print assets?"
                isOpen={openIndex === 8}
                onToggle={() => toggleAccordion(8)}
              >
                <p>
                  Customer design files are processed and stored in managed
                  cloud infrastructure with controlled access. Your team can
                  retrieve approved print assets from the admin workflow when
                  needed for production.
                </p>
              </AccordionItem>
            </div>
          </div>

          {/* Signup Form Card Column */}
          <div className="w-full lg:w-5/12 mt-16 lg:mt-0 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[460px]">
              {/* Subtle background blob seen in design */}
              <div className="absolute -top-10 -right-10 w-full h-full bg-[#f1f5f9] rounded-full opacity-50 -z-10 blur-3xl" />

              <div className="bg-white rounded-[12px] p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-[#e2e8f0]">
                <div className="text-center mb-10">
                  <h2 className="text-[28px] md:text-[32px] font-bold leading-[1.2] text-[#1e293b] mb-4">
                    Easy start, No credit card required!
                  </h2>
                </div>

                <form
                  className="space-y-6"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <div className="space-y-2">
                    <label className="text-[13px] font-semibold text-[#1e293b]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-[8px] border border-[#e2e8f0] bg-[#f8fafc] text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="Your name"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[13px] font-semibold text-[#1e293b]">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-[8px] border border-[#e2e8f0] bg-[#f8fafc] text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="Your email"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[13px] font-semibold text-[#1e293b]">
                      Product Category
                    </label>
                    <div className="relative">
                      <select className="w-full appearance-none px-4 py-3 rounded-[8px] border border-[#e2e8f0] bg-[#f8fafc] text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer">
                        <option>Stationeries</option>
                        <option>Photo Prints</option>
                        <option>Promotional Items</option>
                        <option>Apparels / Clothings</option>
                      </select>
                      <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                        <svg
                          className="w-4 h-4 text-[#64748b]"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button className="w-full bg-primary hover:bg-primary/95 text-white font-bold py-4 rounded-[8px] text-[13px] uppercase tracking-wider transition-all shadow-lg hover:shadow-xl active:scale-[0.98]">
                      START YOUR FREE PREMIUM TRIAL
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQAndSignup;
