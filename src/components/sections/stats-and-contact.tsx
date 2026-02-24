import React from 'react';

/**
 * StatsAndContact component clones the final call-to-action section
 * featuring "ASK US ANYTHING" text, stats badges, and a pink demo button.
 * 
 * Based on the design tokens and screenshots provided:
 * - Theme: Light
 * - Secondary Color: #ff1764 (Pink)
 * - Text Dark: #1e293b
 * - Container Max-Width: 1240px
 */

const StatsAndContact: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container px-[15px] mx-auto max-w-[1240px]">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 md:gap-8">
          
          {/* Left Column: Ask Us Anything */}
          <div className="flex-1 max-w-[640px]">
            <h6 className="text-[12px] font-extrabold tracking-widest text-slate-800 uppercase mb-6">
              ASK US ANYTHING
            </h6>
            <p className="text-[16px] leading-[1.6] text-[#1e293b] font-bold mb-6">
              Do you print Wedding Invitations, Greeting Cards, Tshirts, Banners, Phone Casings, Envelopes, Loyalty Cards, Restaurant Menus, Burial Programmes, Wine Labels, Wall Murals, Vehicle Decals, Sport Jerseys etc?
            </p>
            <p className="text-[16px] leading-[1.6] text-[#1e293b] font-bold mb-10">
              We hold periodic webinars. You can sign up for one or schedule a one on one tour of the application.
            </p>
            
            <a 
              href="#" 
              className="inline-block bg-[#ff1764] text-white text-[14px] font-bold py-3.5 px-8 rounded-full shadow-lg hover:scale-105 transition-transform duration-200 uppercase tracking-wide"
            >
              REQUEST A FREE DEMO
            </a>
          </div>

          {/* Right Column: Stats Badges */}
          <div className="flex flex-wrap gap-4 md:gap-6 justify-start md:justify-end min-w-fit pt-2">
            
            {/* Automation Badge */}
            <div className="flex flex-col items-center">
              <div className="bg-[#632ef1] text-white text-[10px] font-extrabold px-3 py-1 rounded-[4px] uppercase tracking-wider mb-4 min-w-[80px] text-center">
                AUTOMATION
              </div>
              <span className="text-[32px] font-extrabold text-[#cbd5e1]">100%</span>
            </div>

            {/* Support Badge */}
            <div className="flex flex-col items-center">
              <div className="bg-[#f59e0b] text-white text-[10px] font-extrabold px-3 py-1 rounded-[4px] uppercase tracking-wider mb-4 min-w-[80px] text-center">
                SUPPORT
              </div>
              <span className="text-[32px] font-extrabold text-[#cbd5e1]">24/7</span>
            </div>

              {/* Live Stores Badge */}
              <div className="flex flex-col items-center">
                <div className="bg-[#06b6d4] text-white text-[10px] font-extrabold px-3 py-1 rounded-[4px] uppercase tracking-wider mb-4 min-w-[80px] text-center">
                  LIVE STORES
                </div>
                <span className="text-[32px] font-extrabold text-[#cbd5e1]">2,000+</span>
              </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsAndContact;