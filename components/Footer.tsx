
import React from 'react';
import { TwitterIcon } from './icons/TwitterIcon';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-2">
                     <a href="#" className="flex items-center gap-2">
                        <span className="font-bold text-xl text-gray-900">F.A.C.E.Y CONSULTING</span>
                    </a>
                    <p className="mt-4 text-gray-600 max-w-xs">
                        F.A.C.E.Y CONSULTING delivers custom AI solutions that drive growth, efficiency, and innovation.
                    </p>
                    <div className="mt-6 flex gap-4">
                        <a href="#" className="bg-gray-200 p-2 rounded-md text-gray-700 hover:bg-gray-300">
                           <TwitterIcon className="h-5 w-5" />
                        </a>
                    </div>
                </div>
                <div>
                    <h4 className="font-bold text-gray-900">PAGES</h4>
                    <ul className="mt-4 space-y-3 text-gray-600">
                        <li><a href="#" className="hover:text-gray-900">Home</a></li>
                        <li><a href="#" className="hover:text-gray-900">Solutions</a></li>
                        <li><a href="#" className="hover:text-gray-900">Process</a></li>
                        <li><a href="#" className="hover:text-gray-900">Insights</a></li>
                    </ul>
                </div>
                 <div>
                    <h4 className="font-bold text-gray-900">INFORMATION</h4>
                    <ul className="mt-4 space-y-3 text-gray-600">
                        <li><a href="#" className="hover:text-gray-900">Contact</a></li>
                        <li><a href="#" className="hover:text-gray-900">Privacy</a></li>
                        <li><a href="#" className="hover:text-gray-900">Terms of use</a></li>
                        <li><a href="#" className="hover:text-gray-900">404</a></li>
                    </ul>
                </div>
            </div>
            <div className="mt-16 border-t pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500">
                <p>&copy; 2025 F.A.C.E.Y CONSULTING. AI Software Development and Consulting.</p>
            </div>
        </div>
    </footer>
  );
};

export default Footer;