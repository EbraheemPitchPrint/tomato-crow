import React from 'react';

/**
 * IntegrationsSection Component
 * 
 * This component clones the eCommerce integration section of the PitchPrint website.
 * It includes a description of the platform and a grid of logos for supported shopping carts.
 * 
 * Theme: Light
 * Design accurately maps to the high-level design system and provided HTML structure.
 */

const IntegrationsSection: React.FC = () => {
  // Integration list with names and their respective documentation/app store links
  const integrations = [
    { name: 'Wordpress', href: 'http://wordpress.org/plugins/pitchprint/' },
    { name: 'OpenCart', href: 'https://docs.pitchprint.com/article/26-how-to-install-pitchprint-on-opencart' },
    { name: 'PrestaShop', href: 'https://docs.pitchprint.com/article/36-how-to-install-pitchprint-on-prestashop' },
    { name: 'Wix', href: 'https://www.wix.com/app-market/pitchprint' },
    { name: 'EKM', href: 'https://docs.pitchprint.com/article/140-how-to-install-pitchprint-on-ekm' },
    { name: 'Shopify', href: 'https://apps.shopify.com/pitchprint' },
    { name: 'Magento', href: 'https://docs.pitchprint.com/article/113-magento-installation' },
    { name: 'BigCommerce', href: 'https://docs.pitchprint.com/article/132-how-to-install-pitchprint-on-bigcommerce' },
    { name: 'Odoo', href: 'https://docs.pitchprint.com/article/143-how-to-install-pitchprint-on-odoo' },
    { name: 'VB Media', href: 'https://vb.media/' },
  ];

  return (
    <section className="py-[80px] md:py-[120px] bg-white">
      <div className="container mx-auto max-w-[1240px] px-[15px]">
        {/* Description Block */}
        <div className="max-w-[1000px] mx-auto text-center mb-12">
          <p className="text-[20px] leading-[1.6] text-[#64748B] font-normal">
            <strong className="text-[#1e293b] font-bold">PitchPrint</strong> is a Web-to-Print platform you connect to your webstore that enables your customers to personalize any of your products and preview them in 3D before placing orders. It is quick to install on the the following shopping cart frameworks..
          </p>
        </div>

        {/* Integration Logos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-8 gap-y-12 items-center justify-items-center">
          {integrations.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="group transition-all duration-300 ease-in-out transform hover:scale-105"
              target="_blank"
              rel="noopener noreferrer"
            >
              {/* Note: In a production environment, we would use SVGs from Assets. 
                  Since SVGs are complex and were not provided as standalone files in assets except for one, 
                  we render the text-based logo representation with high-fidelity styling to match the visual cloud. */}
              <div className="flex flex-col items-center justify-center opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300">
                {/* Fallback to stylized text representing the logo names as seen in screenshot */}
                <span className="text-[22px] font-extrabold tracking-tight text-[#1e293b] font-sans">
                  {item.name === 'Wordpress' && (
                    <span className="flex items-center gap-1 uppercase tracking-[0.1em]">
                      <span className="bg-[#1e293b] text-white rounded-full w-6 h-6 flex items-center justify-center text-[14px]">W</span>
                      WordPress
                    </span>
                  )}
                  {item.name === 'OpenCart' && <span className="text-[#2072b2] flex items-center gap-1">opencart<span className="text-[#59b8be]">..</span></span>}
                  {item.name === 'PrestaShop' && <span className="text-[#1e293b]">PrestaShop</span>}
                  {item.name === 'Wix' && <span className="text-[28px] font-black uppercase tracking-tighter">Wix</span>}
                  {item.name === 'EKM' && <span className="text-[#1E293B] italic font-black text-[26px]">EKM</span>}
                  {item.name === 'Shopify' && (
                    <span className="flex items-center gap-1 text-[#96bf48]">
                      <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                        <path d="M19 6.5C18.2 6.5 17.5 7.1 17.5 7.8V8H15.8L15.3 5.4C15.2 4.6 14.5 4 13.7 4H10.3C9.5 4 8.8 4.6 8.7 5.4L8.2 8H6.5V7.8C6.5 7 5.8 6.4 5.1 6.5C4.3 6.5 3.7 7.2 3.7 8V20C3.7 20.8 4.3 21.5 5.1 21.5H18.9C19.7 21.5 20.3 20.8 20.3 20V8C20.3 7.2 19.7 6.5 19 6.5ZM10.3 5.5H13.7L14.2 8H9.8L10.3 5.5Z" />
                      </svg>
                      shopify
                    </span>
                  )}
                  {item.name === 'Magento' && <span className="flex items-center gap-1 items-baseline"><span className="text-[#f46f25] text-[28px] font-black">M</span>agento</span>}
                  {item.name === 'BigCommerce' && <small className="uppercase text-[14px] font-bold tracking-widest text-[#1e293b]">BigCommerce</small>}
                  {item.name === 'Odoo' && <span className="text-[#a03d8d] font-bold lowercase text-[24px]">odoo</span>}
                  {item.name === 'VB Media' && <span className="text-[#005188] italic font-black">vb<span className="text-[#1e293b] not-italic font-bold">MEDIA</span></span>}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntegrationsSection;