import React from 'react';

const iconProps = {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    strokeWidth: "1.5",
    stroke: "currentColor",
    fill: "none",
    strokeLinecap: "round" as "round",
    strokeLinejoin: "round" as "round",
};

export const SearchIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...iconProps} {...props}><path d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" /></svg>
);

export const FilterIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...iconProps} {...props}><path d="M3 4.5h18m-14 7h10m-6 7h2" /></svg>
);

export const ChevronUpIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...iconProps} {...props}><path d="m4.5 15.75 7.5-7.5 7.5 7.5" /></svg>
);

export const ChevronDownIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...iconProps} {...props}><path d="m19.5 8.25-7.5 7.5-7.5-7.5" /></svg>
);

export const DollarIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...iconProps} {...props}><path d="M12 1v22m-4-18h8.5a4.5 4.5 0 1 1 0 9H12m-4 9h8.5a4.5 4.5 0 1 0 0-9H8" /></svg>
);

export const ArrowUpIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...iconProps} {...props}><path d="M12 19.5v-15m0 0-6.75 6.75M12 4.5l6.75 6.75" /></svg>
);

export const CoinsIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...iconProps} {...props}><path d="M9 8.25h4.5a2.25 2.25 0 0 0 0-4.5H9v4.5Zm0 0v4.5m0-4.5H6.75a2.25 2.25 0 0 1 0-4.5H9v4.5Z" /><path d="M15 9.75a2.25 2.25 0 0 1 2.25 2.25H15V9.75Zm0 0H9.75A2.25 2.25 0 0 1 12 7.5V9.75h3Z" /><path d="M3 14.25a2.25 2.25 0 0 0 2.25 2.25h1.5a2.25 2.25 0 0 0 2.25-2.25V12H3v2.25Z" /><path d="M15 12v2.25a2.25 2.25 0 0 0 2.25 2.25h1.5a2.25 2.25 0 0 0 2.25-2.25V12H15Z" /></svg>
);

export const TargetIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...iconProps} {...props}><path d="M12 12.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v4.5m0-9v4.5m4.5 0h-9m13.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
);

export const AsanaIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <circle cx="12" cy="8" r="3" />
        <circle cx="17" cy="16" r="3" />
        <circle cx="7" cy="16" r="3" />
    </svg>
);

export const LinkedInIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 24 24" fill="#0A66C2" {...props}>
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
);
