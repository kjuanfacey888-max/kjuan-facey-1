import React from 'react';

const iconProps = {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    strokeWidth: "2",
    stroke: "currentColor",
    fill: "none",
    strokeLinecap: "round" as "round",
    strokeLinejoin: "round" as "round",
};

export const DotsIcon: React.FC = () => <svg {...iconProps} className="w-5 h-5"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>;
export const BodyTextIcon: React.FC = () => <svg {...iconProps} className="w-5 h-5"><path d="M5 3h14M12 3v18"/></svg>;
export const AlignLeftIcon: React.FC = () => <svg {...iconProps} className="w-5 h-5"><path d="M4 6h16M4 12h10M4 18h16"/></svg>;
export const BoldIcon: React.FC = () => <svg {...iconProps} className="w-5 h-5"><path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6zM6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"/></svg>;
export const ItalicIcon: React.FC = () => <svg {...iconProps} className="w-5 h-5"><path d="M11 5l6 0M13 19l-6 0M14 5l-4 14"/></svg>;
export const UnderlineIcon: React.FC = () => <svg {...iconProps} className="w-5 h-5"><path d="M7 5v5a5 5 0 0 0 10 0V5M5 19h14"/></svg>;
export const StrikethroughIcon: React.FC = () => <svg {...iconProps} className="w-5 h-5"><path d="M16.5 4H7.5a4 4 0 0 0 0 8H12M5 12h14M17 20h-9.5a4 4 0 0 1 0-8H12"/></svg>;
export const LinkIcon: React.FC = () => <svg {...iconProps} className="w-5 h-5"><path d="M10 14a3.5 3.5 0 0 0 5 0l4-4a3.5 3.5 0 0 0-5-5l-.5.5M14 10a3.5 3.5 0 0 0-5 0l-4 4a3.5 3.5 0 0 0 5 5l.5-.5"/></svg>;
export const ListUnorderedIcon: React.FC = () => <svg {...iconProps} className="w-5 h-5"><path d="M9 6h11M9 12h11M9 18h11M5 6v.01M5 12v.01M5 18v.01"/></svg>;
export const QuoteIcon: React.FC = () => <svg {...iconProps} className="w-5 h-5"><path d="M10 11H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v4zm8 0h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v4z"/></svg>;
export const CodeIcon: React.FC = () => <svg {...iconProps} className="w-5 h-5"><path d="M7 8l-4 4l4 4M17 8l4 4l-4 4M14 4l-4 16"/></svg>;
export const ChevronLeftIcon: React.FC = () => <svg {...iconProps} className="w-5 h-5"><path d="m15 6-6 6 6 6" /></svg>;
export const ChevronRightIcon: React.FC = () => <svg {...iconProps} className="w-5 h-5"><path d="m9 6 6 6-6 6" /></svg>;

export const ApplyIcon: React.FC = () => <svg {...iconProps} className="w-4 h-4 text-cyan-700" strokeWidth="3"><path d="M20 6 9 17l-5-5"/></svg>;
export const KeepIcon: React.FC = () => <svg {...iconProps} className="w-4 h-4 text-gray-500"><path d="M5 12h14M12 5l7 7-7 7"/></svg>;
export const RegenerateIcon: React.FC = () => <svg {...iconProps} className="w-4 h-4 text-gray-500" strokeWidth="2.5"><path d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>;