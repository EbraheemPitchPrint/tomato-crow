import React from 'react';
import Image from 'next/image';

const SparkAPI: React.FC = () => {
  return (
    <section className="bg-[#f8fafc] py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">
          {/* Left Side: Business Cards Image */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <div className="relative max-w-[450px] w-full bg-white p-2 rounded-[12px] shadow-floating">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px]">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/a442a9e4-9859-40cc-b880-88eb8011933a-pitchprint-com/assets/images/spark-2.png"
                  alt="Business cards stack illustration"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="w-full md:w-1/2">
            <div className="max-w-xl">
              <span className="text-[#64748b] font-bold text-xs tracking-widest uppercase mb-2 block">
                SPARK
              </span>
              <h2 className="text-[#1e293b] text-[32px] md:text-[45px] font-extrabold leading-[1.1] mb-6">
                Powerful Print API
              </h2>
              
              <div className="space-y-6">
                <p className="text-[#64748b] text-[16px] leading-[1.6]">
                  An API that allows you to programmatically create multiple print-ready PDF files without launching the design editor.
                </p>
                
                <p className="text-[#64748b] text-[16px] leading-[1.6]">
                  Spark is designed for creating print files on the fly, replacing texts and images per copy.
                </p>

                <p className="text-[#64748b] text-[16px] leading-[1.6]">
                  Consider scenarios where busy clients like Estate Agents who periodically need business cards, 
                  Party Planners who need to get those banners with no fuss or Direct Mail markers who need to automate their processes, 
                  Corporate gift items with personalizable prints. 
                  You simply send their details to the API and it will reply with crisp PDF files ready for print
                </p>

                <p className="text-[#1e293b] font-semibold text-[16px]">
                  In just 3 steps, you can have the Print-ready PDF delivered automatically to your printer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SparkAPI;