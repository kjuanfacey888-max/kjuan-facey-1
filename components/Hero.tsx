
import React from 'react';
import HeroUICard from './HeroUICard';

const Bird: React.FC<{className?: string}> = ({ className }) => (
    <svg viewBox="0 0 50 20" className={`absolute w-10 h-auto text-gray-800/80 ${className}`}>
        <path fill="currentColor" d="M49.5,9.2c-1.7-1.4-3.4-2.8-5.1-4.2C39,1.2,33.4-1,27.5,0.5C21.6,2,15.7,3.5,9.8,5C6,6.1,2.1,7.2,0.5,10.9 c-0.8,1.8,1,3.7,2.5,4.6c1.5,0.9,3.3,0.9,5-0.1c1.7-1,3.4-2,5.1-3c2.6-1.5,5.1-3,7.7-4.5c2.6-1.5,5.1-3,7.7-4.5 c1.7-1,3.4-2,5.1-3C45.3,9.5,47.4,8.6,49.5,9.2z" />
    </svg>
);

const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-sky-300 to-sky-500 flex items-center justify-center pt-20">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
          {/* Rainbow */}
          <div 
            className="absolute -bottom-1/4 left-1/2 -translate-x-1/2 w-[150%] h-[150%] rounded-[50%] opacity-30"
            style={{
                background: 'radial-gradient(circle, transparent 50%, #fef08a 51%, #fdbf6f 53%, #fdba74 55%, #a5b4fc 60%, transparent 61%)'
            }}
          ></div>

          {/* Clouds */}
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-white/80 rounded-full blur-2xl opacity-50 -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-white/80 rounded-full blur-2xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-1/2 w-3/4 h-64 bg-white/90 rounded-t-[50%] blur-xl -translate-x-1/2"></div>
          
          {/* Birds with animation */}
          <style>{`
            @keyframes fly-left {
                0% { transform: translateX(100vw) scaleX(-1); }
                100% { transform: translateX(-100px) scaleX(-1); }
            }
             @keyframes fly-right {
                0% { transform: translateX(-100px); }
                100% { transform: translateX(100vw); }
            }
          `}</style>
          <Bird className="top-[20%] animate-[fly-left_20s_linear_infinite]" style={{ animationDelay: '0s' }}/>
          <Bird className="top-[40%] right-0 animate-[fly-right_25s_linear_infinite]" style={{ animationDelay: '5s' }}/>
          <Bird className="top-[45%] right-0 animate-[fly-right_18s_linear_infinite]" style={{ animationDelay: '8s' }}/>
      </div>

      {/* Foreground content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <div className="transition-all duration-1000 ease-out opacity-0 translate-y-10 animate-fade-in-up" style={{ animationFillMode: 'forwards' }}>
          <span className="inline-block bg-white/40 text-blue-900 text-sm font-semibold px-4 py-2 rounded-full backdrop-blur-sm">
            AI Software & Consulting
          </span>
          <h1 className="mt-6 text-5xl sm:text-6xl lg:text-8xl font-extrabold tracking-tighter text-white text-shadow-lg"
              style={{ textShadow: '0 4px 10px rgba(0,0,0,0.2)' }}>
            Unlock Your Business<br/>Potential with AI
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg lg:text-xl text-white/90 text-shadow"
             style={{ textShadow: '0 2px 5px rgba(0,0,0,0.2)' }}>
            We build custom AI solutions that drive growth, efficiency, and innovation. Let's transform your business, together.
          </p>
        </div>
        
        <div className="mt-10 transition-all duration-1000 ease-out opacity-0 translate-y-10 animate-fade-in-up" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
            <a href="#" className="bg-gray-900 text-white font-semibold px-8 py-4 rounded-lg hover:bg-gray-800 transition-colors shadow-2xl">
              Schedule a Free Discovery Call
            </a>
        </div>
        
        <div className="mt-16 w-full max-w-4xl transition-all duration-1000 ease-out opacity-0 translate-y-10 animate-fade-in-up" style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}>
            <HeroUICard />
        </div>
      </div>
       <style>{`
          @keyframes fade-in-up {
              from { opacity: 0; transform: translateY(2.5rem); }
              to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in-up { animation: fade-in-up 1s ease-out; }
        `}</style>
    </section>
  );
};

export default Hero;