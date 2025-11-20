import React from 'react';
import { SearchIcon, FilterIcon, ChevronUpIcon, ChevronDownIcon, AsanaIcon, LinkedInIcon } from './icons/FeatureIcons';

const PriorityTag: React.FC<{ color: string; children: React.ReactNode }> = ({ color, children }) => {
    const colors = {
        green: 'bg-green-100 text-green-700',
        yellow: 'bg-yellow-100 text-yellow-700',
        red: 'bg-red-100 text-red-700',
    };
    return (
        <div className={`flex items-center gap-2 text-sm font-medium px-2 py-0.5 rounded-full ${colors[color as keyof typeof colors]}`}>
            <div className={`w-2 h-2 rounded-full bg-current`} />
            {children}
        </div>
    );
};

const Avatar: React.FC<{ src: string; alt: string; className?: string }> = ({ src, alt, className }) => (
    <img src={src} alt={alt} className={`w-7 h-7 rounded-full ring-2 ring-white ${className}`} />
);

const ServiceIcon: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
    <div className={`w-7 h-7 rounded-full ring-2 ring-white flex items-center justify-center ${className}`}>
        {children}
    </div>
);


const ProjectRow: React.FC<{ name: string; priority: 'High' | 'Medium' | 'Low'; avatars: string[]; service?: React.ReactNode }> = ({ name, priority, avatars, service }) => {
    const priorityConfig = {
        High: { color: 'green', text: 'High' },
        Medium: { color: 'yellow', text: 'Medium' },
        Low: { color: 'red', text: 'Low' },
    };
    return (
        <div className="grid grid-cols-12 gap-4 py-3 items-center border-b">
            <div className="col-span-6 font-medium text-gray-800">{name}</div>
            <div className="col-span-3">
                <PriorityTag color={priorityConfig[priority].color}>{priorityConfig[priority].text}</PriorityTag>
            </div>
            <div className="col-span-3 flex items-center -space-x-2">
                {service}
                {avatars.map((avatar, i) => (
                    <Avatar key={i} src={avatar} alt={`Avatar ${i+1}`} />
                ))}
            </div>
        </div>
    );
}

const ProjectManagementUI: React.FC = () => {
    return (
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-2xl ring-1 ring-gray-900/5 text-sm">
            <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg text-gray-900">Projects</h3>
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input type="text" placeholder="Find a project..." className="pl-9 pr-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none w-40" />
                    </div>
                    <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 font-medium hover:bg-gray-50">
                        <FilterIcon className="w-4 h-4 text-gray-500" />
                        <span>Filter</span>
                    </button>
                </div>
            </div>

            <div className="mt-4">
                {/* Ongoing Section */}
                <div>
                    <div className="flex justify-between items-center py-2 cursor-pointer">
                        <div className="font-bold text-gray-800">Ongoing <span className="text-gray-400 font-medium">5</span></div>
                        <ChevronUpIcon className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="pl-2">
                        <div className="grid grid-cols-12 gap-4 py-2 text-xs font-bold text-gray-400 uppercase">
                            <div className="col-span-6">Project</div>
                            <div className="col-span-3">Priority</div>
                            <div className="col-span-3">Assigned</div>
                        </div>
                        <ProjectRow name="Asana website audit" priority="High" service={<ServiceIcon className="bg-pink-100"><AsanaIcon className="w-4 h-4 text-pink-500"/></ServiceIcon>} avatars={['https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=40&h=40&auto=format&fit=crop', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=40&h=40&auto=format&fit=crop']} />
                        <ProjectRow name="Marketing workshop" priority="Medium" service={<ServiceIcon className="bg-blue-100"><LinkedInIcon className="w-5 h-5"/></ServiceIcon>} avatars={['https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=40&h=40&auto=format&fit=crop', 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=40&h=40&auto=format&fit=crop']} />
                        <ProjectRow name="KYC verification app" priority="Low" service={<ServiceIcon className="bg-indigo-100 text-indigo-500 font-bold">D</ServiceIcon>} avatars={['https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=40&h=40&auto=format&fit=crop', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=40&h=40&auto=format&fit=crop']} />
                        <ProjectRow name="Summer sales strategy" priority="Medium" service={<ServiceIcon className="bg-red-100 text-red-500 font-bold">S</ServiceIcon>} avatars={['https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=40&h=40&auto=format&fit=crop']} />
                         <ProjectRow name="Setup A/B testing for..." priority="High" service={<ServiceIcon className="bg-gray-200 text-gray-800 font-bold">N</ServiceIcon>} avatars={['https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=40&h=40&auto=format&fit=crop', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=40&h=40&auto=format&fit=crop']} />
                    </div>
                </div>
                
                 {/* Other Sections */}
                 <div className="flex justify-between items-center py-2 cursor-pointer border-t mt-2">
                    <div className="font-bold text-gray-800">In Review <span className="text-gray-400 font-medium">8</span></div>
                    <ChevronDownIcon className="w-5 h-5 text-gray-400" />
                </div>
                 <div className="flex justify-between items-center py-2 cursor-pointer border-t mt-2">
                    <div className="font-bold text-gray-800">Completed <span className="text-gray-400 font-medium">12</span></div>
                    <ChevronDownIcon className="w-5 h-5 text-gray-400" />
                </div>
            </div>
        </div>
    );
};

export default ProjectManagementUI;
