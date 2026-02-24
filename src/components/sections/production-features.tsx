import React from 'react';

const ProductionFeatures = () => {
  const features = [
    {
      number: '01',
      title: 'Print-Ready Vector PDF',
      description: 'You get high resolution print-ready PDF with crisp, clean vector elements in either CMYK or RGB format. In addition, you can download as JPEG or PNG'
    },
    {
      number: '02',
      title: 'Global Scale',
      description: 'PitchPrint is built on AWS Serverless Cloud, which vastly scales to accommodate billion of requests. Anytime, seamlessly.'
    },
    {
      number: '03',
      title: 'Completely Customizable',
      description: "From the theme, fonts, images to layouts, you can undress every pixel and fully customize the app to blend into your website's look + feel."
    },
    {
      number: '04',
      title: 'Continous Updates',
      description: "We innovate everyday and with the help of our customers, have built and keep building the product to be the best. We don't settle!"
    }
  ];

  return (
    <section className="py-[80px] md:py-[120px] bg-white">
      <div className="container px-[15px] mx-auto max-w-[1240px]">
        {/* Section Heading */}
        <div className="mb-[60px]">
          <h2 className="text-[28px] md:text-[36px] font-bold text-[#1e293b] leading-[1.2] mb-4">
            Production grade Web-to-print platform
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 relative">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col relative">
              {/* Number and Connector */}
              <div className="flex items-center mb-6">
                <span className="text-[48px] md:text-[56px] font-extrabold text-[#e2e8f0] leading-none select-none">
                  {feature.number}
                </span>
                
                {/* Dotted horizontal line connecting the numbers (except for the last one on large screens) */}
                {index < features.length - 1 && (
                  <div className="hidden lg:block flex-grow ml-4 border-t-2 border-dotted border-[#e2e8f0] h-[1px]"></div>
                )}
              </div>

              {/* Content */}
              <div className="space-y-3">
                <h3 className="text-[18px] font-bold text-[#1e293b] leading-[1.3]">
                  {feature.title}
                </h3>
                <p className="text-[14px] md:text-[15px] text-[#64748b] leading-[1.6]">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductionFeatures;