
import React from 'react';
import AnimatedSection from './AnimatedSection';
import { TwitterIcon } from './icons/TwitterIcon';
import { YouTubeIcon } from './icons/YouTubeIcon';

const Community: React.FC = () => {
    return (
        <section className="py-20 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedSection className="text-center">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-blue-600">Join the Conversation</h3>
                    <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">AI in Business</h2>
                </AnimatedSection>

                <div className="mt-16 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                    <AnimatedSection delay="delay-200">
                        <div className="bg-white p-8 rounded-2xl shadow-xl h-full flex flex-col">
                           <div className="flex justify-between items-start">
                                <div className="bg-black text-white p-3 rounded-xl">
                                    <TwitterIcon className="h-7 w-7" />
                                </div>
                                <p className="font-semibold text-gray-500">15.2K FOLLOWERS</p>
                           </div>
                           <div className="flex-grow mt-6">
                            <h3 className="text-2xl font-bold text-gray-900">X/Twitter</h3>
                            <p className="mt-2 text-gray-600">For the latest AI industry news, trends, and expert analysis.</p>
                           </div>
                           <a href="#" className="mt-6 block w-full text-center font-semibold py-3 rounded-lg bg-gray-100 text-gray-800 hover:bg-gray-200 transition-colors">Follow us</a>
                        </div>
                    </AnimatedSection>
                     <AnimatedSection delay="delay-300">
                        <div className="bg-white p-8 rounded-2xl shadow-xl h-full flex flex-col">
                           <div className="flex justify-between items-start">
                                <div className="bg-red-600 text-white p-3 rounded-xl">
                                    <YouTubeIcon className="h-7 w-7" />
                                </div>
                                <p className="font-semibold text-gray-500">32K SUBSCRIBERS</p>
                           </div>
                           <div className="flex-grow mt-6">
                            <h3 className="text-2xl font-bold text-gray-900">YouTube</h3>
                            <p className="mt-2 text-gray-600">For deep dives into AI applications, case studies, and discussions with industry leaders.</p>
                           </div>
                           <a href="#" className="mt-6 block w-full text-center font-semibold py-3 rounded-lg bg-gray-100 text-gray-800 hover:bg-gray-200 transition-colors">Subscribe</a>
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
};

export default Community;