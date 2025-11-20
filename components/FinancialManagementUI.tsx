import React from 'react';
import { DollarIcon, ArrowUpIcon, CoinsIcon, TargetIcon } from './icons/FeatureIcons';

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string; }> = ({ icon, label, value }) => (
    <div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
            {icon}
            {label}
        </div>
        <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
    </div>
);

const FinancialManagementUI: React.FC = () => {
    return (
        <div className="bg-gradient-to-br from-blue-200 to-indigo-300 p-1 rounded-3xl shadow-2xl">
            <div className="bg-white p-6 sm:p-8 rounded-[22px]">
                <h3 className="font-bold text-gray-900">Project budget</h3>
                <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8">
                    <StatCard icon={<DollarIcon className="w-5 h-5" />} label="Billable total" value="$18,090" />
                    <StatCard icon={<ArrowUpIcon className="w-5 h-5" />} label="Expected profit" value="$22,090" />
                    <StatCard icon={<CoinsIcon className="w-5 h-5" />} label="Project costs" value="$2,325" />
                    <StatCard icon={<TargetIcon className="w-5 h-5" />} label="Margin" value="89.3" />
                </div>
                <div className="mt-8">
                    <h4 className="font-bold text-gray-900">Analytics</h4>
                    <div className="mt-4">
                        <div className="flex items-center gap-6 text-sm">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                                <span className="text-gray-600">Budget used</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 border-2 border-green-400 rounded-full"></div>
                                <span className="text-gray-600">Forecast</span>
                            </div>
                        </div>
                        <div className="mt-4 h-40 relative">
                            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                                <path d="M 0 120 C 40 80, 80 100, 120 80 L 160 110" stroke="#3B82F6" strokeWidth="2.5" fill="none" />
                                <path d="M 120 80 L 160 60 C 200 40, 240 70, 280 60" stroke="#4ADE80" strokeWidth="2.5" fill="none" strokeDasharray="5 5" />
                                <line x1="120" y1="80" x2="120" y2="160" stroke="#9CA3AF" strokeWidth="1" strokeDasharray="3 3" />
                            </svg>
                            <div className="absolute -bottom-6 inset-x-0 flex justify-between text-xs text-gray-400">
                                <span>Jan</span>
                                <span>Feb</span>
                                <span>Mar</span>
                                <span>Apr</span>
                                <span>May</span>
                                <span>Jun</span>
                                <span>Jul</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FinancialManagementUI;
