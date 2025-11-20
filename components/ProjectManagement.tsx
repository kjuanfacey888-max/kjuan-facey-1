
import React from 'react';
import AnimatedSection from './AnimatedSection';
import ProjectManagementUI from './ProjectManagementUI';

const FeatureItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-full shadow-sm ring-1 ring-gray-200">
        {children}
    </div>
);

const ProjectManagement: React.FC = () => {
    return (
        <section className="py-20 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <AnimatedSection>
                        <div className="lg:pr-12">
                            <h3 className="text-sm font-bold uppercase tracking-wider text-blue-600">AI Project Delivery</h3>
                            <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">Transparent, Collaborative, and On-Time</h2>
                            <p className="mt-6 text-lg text-gray-600">
                                From initial concept to final deployment, we manage every step of your AI project with clear milestones, regular communication, and a commitment to excellence.
                            </p>
                            <div className="mt-8 flex justify-center lg:justify-start">
                                <a href="#" className="bg-gray-900 text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-gray-800 transition-colors shadow-md">
                                    Explore Our Process
                                </a>
                            </div>
                            <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-4 text-sm font-medium text-gray-700">
                                <FeatureItem>Discovery & Strategy</FeatureItem>
                                <FeatureItem>Model Development</FeatureItem>
                                <FeatureItem>System Integration</FeatureItem>
                                <FeatureItem>Ongoing Support</FeatureItem>
                            </div>
                        </div>
                    </AnimatedSection>
                    <AnimatedSection delay="delay-300">
                         <ProjectManagementUI />
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
};

export default ProjectManagement;