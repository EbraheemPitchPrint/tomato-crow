import React from 'react';
import { Check } from 'lucide-react';

const ThreeDPreview = () => {
  const features = [
    { title: "3D Studio Editor", id: 1 },
    { title: "Works Everywhere", id: 2 },
    { title: "Bring your own Mesh", id: 3 },
    { title: "Import from our Store", id: 4 },
    { title: "Realistic Product Renders", id: 5 },
    { title: "Custom 3D Designs", id: 6 },
  ];

  return (
    <section className="py-20 bg-[#f8fafc]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Content Side */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-[36px] font-bold text-[#1e293b] leading-tight mb-6">
              3D Product Preview
            </h2>
            <p className="text-[16px] text-[#64748b] leading-relaxed mb-6 max-w-xl">
              With PitchPrint 3D preview, your customers get to view their customization
              on the product and can pan around or zoom to any angle in 3D. This greatly
              enhances their experience and confidence to make a purchase.
            </p>
            <p className="text-[14px] text-[#64748b] mb-8">
              You can thumble the sample mug on the right or{' '}
              <a 
                href="#" 
                className="text-[#632ef1] font-semibold underline decoration-2 underline-offset-4 hover:text-[#5326c9] transition-colors"
              >
                Click here to edit a product sample
              </a>
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              {features.map((feature) => (
                <div key={feature.id} className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full border border-[#ff1764] flex items-center justify-center">
                    <Check className="w-3 h-3 text-[#ff1764] stroke-[3]" />
                  </div>
                  <span className="text-[14px] font-semibold text-[#1e293b]">
                    {feature.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Preview Side */}
          <div className="w-full lg:w-1/2">
            <div 
              className="relative w-full aspect-square md:aspect-[4/3] bg-white rounded-[12px] shadow-floating overflow-hidden"
              id="three-div"
            >
              {/* Note: The original site uses an iframe for the Three.js canvas */}
              <iframe 
                src="https://pitchprint.io/3d/index.html?vars=%7B%22scale%22%3A0.5%2C%22rotateX%22%3A270%2C%22rotateY%22%3A270%2C%22rotateZ%22%3A-20%2C%22background%22%3A%22%23ffffff%22%2C%22title%22%3A%22Coffee%20Mug%22%2C%22intensity%22%3A0.5%2C%22orbit%22%3Atrue%2C%22items%22%3A%5B%7B%22fill%22%3A16316664%2C%22url%22%3A%22https%3A%2F%2Fpitchprint.io%2F3d%2Fmeshes%2Fmug.obj%22%7D%2C%7B%22fill%22%3A16316664%2C%22url%22%3A%22https%3A%2F%2Fpitchprint.io%2F3d%2Fmeshes%2Fmug_c.obj%22%2C%22texture%22%3A%7B%22id%22%3A0%2C%22url%22%3A%22https%3A%2F%2Fpitchprint.io%2F3d%2Fassets%2Fcoffee.png%22%2C%22uscale%22%3A1.005%2C%22rotation%22%3A90%2C%22side%22%3A%22BackSide%22%7D%7D%5D%7D"
                className="w-full h-full border-0"
                title="3D Mug Preview"
              ></iframe>
              
              {/* Interaction Label Overlay */}
              <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full border border-[#e2e8f0] pointer-events-none">
                <span className="text-[12px] font-bold text-[#64748b] uppercase tracking-wider">
                  Interactive Preview
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThreeDPreview;