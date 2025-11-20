
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 p-4">
        <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between bg-white/30 backdrop-blur-md rounded-xl shadow-lg ring-1 ring-white/20 px-6 py-3">
                <a href="#" className="flex items-center gap-2">
                    <span className="font-bold text-xl text-gray-900">F.A.C.E.Y</span>
                </a>
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
                    <a href="#" className="hover:text-gray-900 transition-colors">Solutions</a>
                    <a href="#" className="hover:text-gray-900 transition-colors">Industries</a>
                    <a href="#" className="hover:text-gray-900 transition-colors">Process</a>
                    <a href="#" className="hover:text-gray-900 transition-colors">Insights</a>
                </nav>
                <a href="#" className="bg-white text-gray-800 text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-gray-100 transition-colors shadow-sm">
                    Book a Consultation
                </a>
            </div>
        </div>
    </header>
  );
};

export default Header;