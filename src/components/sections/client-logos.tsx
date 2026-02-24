import React from 'react';
import Image from 'next/image';

const ClientLogos = () => {
  const logos = [
    {
      name: 'Agent Store',
      src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/a442a9e4-9859-40cc-b880-88eb8011933a-pitchprint-com/assets/images/agentstore-4.svg',
      width: 140,
      height: 40,
    },
    {
      name: 'Devine',
      src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/a442a9e4-9859-40cc-b880-88eb8011933a-pitchprint-com/assets/images/devine-4.png',
      width: 140,
      height: 60,
    },
    {
      name: 'Prindustry',
      src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/a442a9e4-9859-40cc-b880-88eb8011933a-pitchprint-com/assets/images/prindustry-5.png',
      width: 140,
      height: 35,
    },
    {
      name: 'Envelopes.com',
      src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/a442a9e4-9859-40cc-b880-88eb8011933a-pitchprint-com/assets/images/envelopes-6.png',
      width: 150,
      height: 45,
    },
    {
      name: 'LifePress',
      src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/a442a9e4-9859-40cc-b880-88eb8011933a-pitchprint-com/assets/images/lifepress-7.png',
      width: 130,
      height: 35,
    },
    {
      name: 'Magnascan',
      src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/a442a9e4-9859-40cc-b880-88eb8011933a-pitchprint-com/assets/images/magnascan-8.png',
      width: 140,
      height: 50,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-[1.25rem] font-bold text-[#1e293b] mb-4">
            Used by print companies around the world
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8 md:gap-x-16 lg:gap-x-20">
          {logos.map((logo, index) => (
            <div 
              key={index} 
              className="flex items-center justify-center transition-all duration-300 ease-in-out hover:scale-105"
              style={{ minWidth: '120px' }}
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                className="max-w-full h-auto object-contain"
                priority={index < 4}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;