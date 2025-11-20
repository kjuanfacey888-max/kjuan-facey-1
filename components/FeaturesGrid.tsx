
import React from 'react';
import AnimatedSection from './AnimatedSection';

const FeatureCard: React.FC<{ title: string; description: string; className?: string, children?: React.ReactNode }> = ({ title, description, className, children }) => (
  <div className={`bg-white/70 p-8 rounded-2xl shadow-lg ring-1 ring-black ring-opacity-5 h-full flex flex-col ${className}`}>
    <h3 className="text-xl font-bold text-gray-900">{title}</h3>
    <p className="mt-2 text-gray-600 flex-grow">{description}</p>
    {children}
  </div>
);

const FeaturesGrid: React.FC = () => {
  return (
    <section className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <h3 className="text-sm font-bold uppercase tracking-wider text-blue-600">Our Core Services</h3>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">End-to-End AI Development & Strategy</h2>
        </AnimatedSection>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
            <AnimatedSection className="lg:col-span-6">
                <FeatureCard 
                    title="Custom AI Model Development" 
                    description="We design and build bespoke AI and machine learning models tailored to your unique data and business challenges." 
                />
            </AnimatedSection>
            <AnimatedSection className="lg:col-span-6" delay="delay-200">
                <FeatureCard 
                    title="Seamless System Integration" 
                    description="We ensure your new AI capabilities integrate perfectly with your existing software, databases, and operational workflows." 
                />
            </AnimatedSection>
            <AnimatedSection className="lg:col-span-4" delay="delay-300">
                <FeatureCard 
                    title="AI Strategy Consulting" 
                    description="Leverage our expertise to create a strategic AI roadmap that aligns with your long-term business objectives."
                />
            </AnimatedSection>
            <AnimatedSection className="lg:col-span-4" delay="delay-400">
                <FeatureCard 
                    title="Data Science & Analytics" 
                    description="Unlock the hidden potential in your data with our advanced analytics, predictive modeling, and data visualization services."
                />
            </AnimatedSection>
            <AnimatedSection className="lg:col-span-4" delay="delay-500">
                <FeatureCard 
                    title="Generative AI & LLM Solutions" 
                    description="From advanced chatbots to content generation, we implement cutting-edge Large Language Models to automate and enhance your business."
                />
            </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;