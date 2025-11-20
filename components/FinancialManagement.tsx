
import React from 'react';
import AnimatedSection from './AnimatedSection';
import FinancialManagementUI from './FinancialManagementUI';

const FeatureItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-full shadow-sm ring-1 ring-gray-200">
        {children}
    </div>
);

const FinancialManagement: React.FC = () => {
    return (
        <section className="py-20 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <AnimatedSection delay="delay-300" className="lg:order-last">
                        <div className="lg:pl-12">
                            <h3 className="text-sm font-bold uppercase tracking-wider text-blue-600">Measurable ROI</h3>
                            <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">AI Solutions That Drive Your Bottom Line</h2>
                            <p className="mt-6 text-lg text-gray-600">
                                We focus on outcomes. Our AI solutions are designed to increase revenue, optimize operational costs, and provide a clear, quantifiable return on investment.
                            </p>
                            <div className="mt-8 flex justify-center lg:justify-start">
                                <a href="#" className="bg-gray-900 text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-gray-800 transition-colors shadow-md">
                                    See Case Studies
                                </a>
                            </div>
                            <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-4 text-sm font-medium text-gray-700">
                                <FeatureItem>Revenue Growth</FeatureItem>
                                <FeatureItem>Cost Optimization</FeatureItem>
                                <FeatureItem>Performance Analytics</FeatureItem>
                                <FeatureItem>Market Expansion</FeatureItem>
                            </div>
                        </div>
                    </AnimatedSection>
                    <AnimatedSection>
                        <FinancialManagementUI />
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
};

export default FinancialManagement;