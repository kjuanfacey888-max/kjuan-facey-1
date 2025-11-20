
import React from 'react';
import AnimatedSection from './AnimatedSection';
import { AmsterdamLogo, LuminousLogo, MilanoLogo, SavannahLogo, TheoLogo } from './icons/BrandLogos';

const TrustedBy: React.FC = () => {
  return (
    <section className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="flex flex-col items-center gap-8">
          <p className="text-center text-gray-600 font-medium">Powering AI Innovation for Enterprises and Forward-Thinking Startups</p>
          <div className="w-full">
            <div className="relative flex overflow-hidden">
                <div className="flex animate-marquee whitespace-nowrap">
                    <SavannahLogo className="h-7 mx-8 text-gray-500" />
                    <MilanoLogo className="h-7 mx-8 text-gray-500" />
                    <LuminousLogo className="h-7 mx-8 text-gray-500" />
                    <TheoLogo className="h-7 mx-8 text-gray-500" />
                    <AmsterdamLogo className="h-7 mx-8 text-gray-500" />
                    <TheoLogo className="h-7 mx-8 text-gray-500" />
                </div>
                 <div className="flex absolute top-0 animate-marquee2 whitespace-nowrap">
                    <SavannahLogo className="h-7 mx-8 text-gray-500" />
                    <MilanoLogo className="h-7 mx-8 text-gray-500" />
                    <LuminousLogo className="h-7 mx-8 text-gray-500" />
                    <TheoLogo className="h-7 mx-8 text-gray-500" />
                    <AmsterdamLogo className="h-7 mx-8 text-gray-500" />
                    <TheoLogo className="h-7 mx-8 text-gray-500" />
                </div>
                <style>{`
                    @keyframes marquee {
                        from { transform: translateX(0); }
                        to { transform: translateX(-100%); }
                    }
                    @keyframes marquee2 {
                        from { transform: translateX(100%); }
                        to { transform: translateX(0); }
                    }
                    .animate-marquee { animation: marquee 20s linear infinite; }
                    .animate-marquee2 { animation: marquee2 20s linear infinite; }
                `}</style>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default TrustedBy;