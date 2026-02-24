import React from 'react';
import { Instagram, Twitter, Facebook, Globe, ArrowRight, Star } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0f172a] text-[#64748b] pt-[80px] pb-[40px] font-sans">
      <div className="container mx-auto px-[15px] max-w-[1240px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {/* DOWNLOAD FOR COLUMN */}
          <div className="flex flex-col">
            <h4 className="text-white text-[14px] font-bold uppercase tracking-wider mb-6">DOWNLOAD FOR</h4>
            <ul className="space-y-3">
              {['Wordpress', 'OpenCart', 'Shopify', 'Prestashop', 'Wix', 'Odoo', 'EKM', 'BigCommerce', 'Magento', 'Custom Integration'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[14px] hover:text-[#632ef1] transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* INFO COLUMN */}
          <div className="flex flex-col">
            <h4 className="text-white text-[14px] font-bold uppercase tracking-wider mb-6">INFO</h4>
            <ul className="space-y-3">
              {['Blog', 'Privacy Policy', 'Terms of Service', 'Refund Policy', 'Read our FAQs', 'Documentation & API', 'Community Forum', 'Contact Us'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[14px] hover:text-[#632ef1] transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* FOLLOW US COLUMN */}
          <div className="flex flex-col">
            <h4 className="text-white text-[14px] font-bold uppercase tracking-wider mb-6">FOLLOW US</h4>
            <div className="flex gap-2 mb-8">
              {[Instagram, Twitter, Facebook, Globe].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-[36px] h-[36px] rounded-full bg-[#1e293b] flex items-center justify-center text-[#64748b] hover:bg-[#632ef1] hover:text-white transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>

            {/* Capterra Badge */}
            <div className="bg-[#1e293b] rounded-[4px] p-3 mb-4 max-w-[180px]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-col">
                  <span className="text-[12px] font-bold text-white flex items-center gap-1">
                    <span className="text-[#ff9529]">▲</span> Capterra
                  </span>
                  <div className="flex mt-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={10} fill="#ff9529" className="text-[#ff9529]" />
                    ))}
                  </div>
                </div>
                <span className="text-white text-[20px] font-extrabold">4.6</span>
              </div>
            </div>

            {/* Google Ratings Badge */}
            <div className="bg-white rounded-[4px] p-3 max-w-[180px] shadow-sm">
              <span className="text-[10px] text-[#64748b] block mb-1">Rated 5 stars on Google</span>
              <div className="flex items-center gap-2">
                <span className="text-[24px] font-bold text-[#4285F4]">G</span>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={12} fill="#FBBC05" className="text-[#FBBC05]" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* SUBSCRIBE COLUMN */}
          <div className="flex flex-col">
            <h4 className="text-white text-[14px] font-bold uppercase tracking-wider mb-6">SUBSCRIBE</h4>
            <div className="relative mb-4">
              <input
                type="email"
                placeholder="Email address*"
                className="w-full bg-[#1e293b] border border-[#334155] rounded-[4px] py-[12px] px-[16px] text-white text-[14px] focus:outline-none focus:border-[#632ef1] transition-colors"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-[#64748b] hover:text-[#632ef1]">
                <ArrowRight size={18} />
              </button>
            </div>
            <p className="text-[11px] leading-[1.6] text-[#64748b]">
              *Subscribe to our newsletter to receive early discount offers, updates and new products info.
            </p>
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="pt-8 border-t border-[#1e293b] flex flex-col md:flex-row justify-between items-center text-[12px] text-[#475569]">
          <div className="mb-4 md:mb-0">
            <a href="#" className="hover:text-white transition-colors">
              Crafted with Devotion, in Cape Town
            </a>
          </div>
          <div>
            © PitchPrint 2026 . All rights reserved
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;