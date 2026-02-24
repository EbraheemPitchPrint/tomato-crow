import React from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const Testimonials = () => {
  return (
    <section className="bg-[#f8fafc] py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16">
          
          {/* Dashboard Screenshot Preview */}
          <div className="w-full lg:w-1/2 order-2 lg:order-1">
            <div className="relative rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] bg-white">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/a442a9e4-9859-40cc-b880-88eb8011933a-pitchprint-com/assets/images/dash-27.png"
                alt="PitchPrint Admin Dashboard"
                width={800}
                height={500}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
          </div>

          {/* Testimonial Content */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2">
            <div className="flex flex-col space-y-2 mb-8">
              <span className="text-[12px] font-bold uppercase tracking-wider text-[#64748b]">
                Testimonials
              </span>
              <h2 className="text-[36px] font-bold text-[#1e293b] leading-tight">
                What they say about us
              </h2>
            </div>

            <div className="relative">
              {/* Header with Logo and Pagination */}
              <div className="flex items-center justify-between mb-8">
                <div className="h-12 flex items-center">
                  <Image 
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/a442a9e4-9859-40cc-b880-88eb8011933a-pitchprint-com/assets/images/homeschool-buyers-club-11.webp"
                    alt="Homeschool Buyers Club Logo"
                    width={180}
                    height={48}
                    className="h-full w-auto object-contain"
                  />
                </div>
                <div className="flex space-x-4">
                  <button className="p-2 rounded-full border border-border text-muted-foreground hover:bg-white hover:text-primary transition-colors focus:outline-none">
                    <ArrowLeft size={18} />
                  </button>
                  <button className="p-2 rounded-full border border-border text-muted-foreground hover:bg-white hover:text-primary transition-colors focus:outline-none">
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>

              {/* Review Text */}
              <div className="space-y-6 text-[#64748b] text-[16px] leading-[1.6]">
                <p>
                  Here at The Homeschool Buyers Club, we use PitchPrint for our Shopify store to create our Homeschool Teacher and Student ID cards, and we couldn’t be happier with the results!
                  The cards are not only extremely durable and high quality, but the design studio is also incredibly intuitive, making it easy for our members to create personalized ID cards with ease.
                  Our homeschool ID cards have continued to be our #1 best-rated product. To top it off, their customer service is second to none—always responsive and helpful.
                  If you’re looking for a seamless and high-quality web-to-print platform, PitchPrint is the way to go!
                </p>
                
                <div className="pt-4 border-t border-slate-200">
                  <p className="italic mb-4">
                    Here are a just a few of MANY reviews for our Homeschool ID Cards (Thanks to PitchPrint!):
                  </p>
                  
                  <blockquote className="border-l-4 border-primary/20 pl-4 py-1 italic text-slate-500 mb-4">
                    "These come out beautiful! I order one every year. They look very professional and just like you'd get from a public or private school."
                  </blockquote>

                  <blockquote className="border-l-4 border-primary/20 pl-4 py-1 italic text-slate-500 mb-4">
                    "Loved how quick and easy making the ID was. It's nice to have an official looking card as well."
                  </blockquote>

                  <blockquote className="border-l-4 border-primary/20 pl-4 py-1 italic text-slate-500">
                    "My kids were thrilled when they saw their school IDs. They loved them! This had all the information I wanted on a School ID so I am happy with them."
                  </blockquote>
                </div>

                <div className="mt-8">
                  <h4 className="font-bold text-[#1e293b] text-[18px]">Julia</h4>
                  <p className="text-[14px] text-[#64748b]">Homeschool Buyers Club</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;