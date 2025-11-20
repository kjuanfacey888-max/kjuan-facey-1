import React from 'react';
import AnimatedSection from './AnimatedSection';

const CallToAction: React.FC = () => {
    return (
        <section className="relative py-20 sm:py-32 overflow-hidden">
            {/* Cloud background */}
            <div className="absolute inset-x-0 top-0 z-0 opacity-40">
                <div className="absolute -top-32 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2"></div>
                <div className="absolute -top-48 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <AnimatedSection>
                    <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">Ready to Transform Your Business?</h2>
                    <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-700">
                        Let's discuss how our custom AI solutions can help you achieve your goals. Schedule a free, no-obligation consultation today.
                    </p>
                    <div className="mt-10">
                        <a href="#" className="bg-gray-900 text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-gray-800 transition-colors shadow-lg">
                            Book a Free Consultation
                        </a>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
};

export default CallToAction;