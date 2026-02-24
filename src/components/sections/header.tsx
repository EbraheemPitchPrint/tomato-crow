"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    {
      title: "Use Cases",
      dropdown: true,
      items: [
        { label: "Stationery", href: "/stationeries" },
        { label: "Photo Prints", href: "/photo-prints" },
        { label: "Promotional Items", href: "/promotionals" },
        { label: "Large Prints / Canvas", href: "/large-prints" },
        { label: "Product Casings", href: "/casings" },
        { label: "Apparel", href: "/apparels" },
        { label: "3D Views", href: "/3d" },
      ],
    },
    { title: "Features", href: "/features" },
    { title: "Clients", href: "/clients" },
    { title: "Pricing", href: "/pricing" },
    { title: "Dashboard", href: "https://admin.pitchprint.com/login" },
    {
      title: "Resources",
      dropdown: true,
      items: [
        { label: "Documentation & API", href: "https://docs.pitchprint.com/" },
        { label: "Blog", href: "https://blog.pitchprint.com" },
        { label: "Community Forum", href: "https://www.facebook.com/groups/267392805495926" },
        { label: "Terms of Services", href: "/terms" },
        { label: "Refund Policy", href: "/refund" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "FAQs", href: "https://docs.pitchprint.com/article/25-faq" },
      ],
    },
    {
      title: "Demos",
      dropdown: true,
      items: [
        { label: "Shopify", href: "https://pitchprint.myshopify.com/" },
        { label: "Wordpress", href: "https://wp.demo.pitchprint.io" },
        { label: "Wix", href: "https://www.wix.pitchprint.com/" },
        { label: "BigCommerce", href: "https://pitchprint-demo.mybigcommerce.com/" },
        { label: "PrestaShop", href: "https://ps.demo.pitchprint.io" },
        { label: "OpenCart", href: "https://oc.demo.pitchprint.io" },
        { label: "EKM", href: "https://ekm.pitchprint.io/" },
      ],
    },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto max-w-[1240px] px-[15px] flex items-center justify-between">
        <div className="flex items-center gap-10">
          <a href="/" className="shrink-0">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/a442a9e4-9859-40cc-b880-88eb8011933a-pitchprint-com/assets/svgs/dark-1.svg"
              alt="PitchPrint Logo"
              width={160}
              height={32}
              className="h-8 w-auto"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <ul className="flex items-center gap-6">
              {navLinks.map((link, idx) => (
                <li key={idx} className="relative group">
                  {link.dropdown ? (
                    <div className="flex items-center cursor-pointer py-2">
                      <span className="text-[15px] font-semibold text-[#1e293b] hover:text-[#632ef1] transition-colors">
                        {link.title}
                      </span>
                      <ChevronDown className="w-4 h-4 ml-1 text-[#1e293b] group-hover:text-[#632ef1] transition-transform duration-200 group-hover:rotate-180" />
                      
                      {/* Dropdown Menu */}
                      <div className="absolute top-full left-0 mt-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                        <ul className="bg-white shadow-[0_10px_30px_rgba(0,0,0,0.1)] rounded-lg min-w-[220px] py-3 border border-[#e2e8f0]">
                          {link.items?.map((item, i) => (
                            <li key={i}>
                              <a
                                href={item.href}
                                className="block px-6 py-2 text-[14px] text-[#1e293b] hover:bg-[#f8fafc] hover:text-[#632ef1] transition-colors"
                              >
                                {item.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <a
                      href={link.href}
                      className="text-[15px] font-semibold text-[#1e293b] hover:text-[#632ef1] transition-colors py-2 block"
                    >
                      {link.title}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex items-center">
          <button className="hidden sm:block px-[24px] py-[10px] bg-[#632ef1] text-white text-[14px] font-bold rounded-full hover:shadow-lg hover:bg-[#5225d1] transition-all transform hover:-translate-y-0.5 active:translate-y-0">
            Request A Demo
          </button>
          
          <button 
            className="md:hidden ml-4 p-2 text-[#1e293b]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-0 top-[72px] bg-white transition-all duration-300 transform ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 h-full overflow-y-auto">
          <ul className="space-y-4">
            {navLinks.map((link, idx) => (
              <li key={idx} className="border-b border-[#e2e8f0] pb-4 last:border-0">
                {link.dropdown ? (
                  <details className="group">
                    <summary className="flex items-center justify-between cursor-pointer list-none list-item">
                      <span className="text-[16px] font-semibold text-[#1e293b]">{link.title}</span>
                      <ChevronDown className="w-5 h-5 transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <ul className="mt-4 ml-4 space-y-3">
                      {link.items?.map((item, i) => (
                        <li key={i}>
                          <a
                            href={item.href}
                            className="text-[15px] text-[#64748b] hover:text-[#632ef1] block"
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <a
                    href={link.href}
                    className="text-[16px] font-semibold text-[#1e293b] block"
                  >
                    {link.title}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <button className="w-full px-8 py-4 bg-[#632ef1] text-white text-[16px] font-bold rounded-full">
              Request A Demo
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;