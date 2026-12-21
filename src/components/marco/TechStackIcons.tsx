import type { ReactNode } from 'react';

type TechItem = {
    name: string;
    bg: string;
    icon: ReactNode;
};

const TECH_STACK: TechItem[] = [
    {
        name: 'Python',
        bg: '#3776AB14',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#3776AB" d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.4v.6H6s-3-.3-3 4.3 2.6 4.4 2.6 4.4h1.5v-2.1s-.1-2.6 2.5-2.6h4.4s2.5 0 2.5-2.4V4.5S16.9 2 11.9 2Zm-2.4 1.5a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z" />
                <path fill="#FFD43B" d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2h-4.4v-.6H18s3 .3 3-4.3-2.6-4.4-2.6-4.4h-1.5v2.1s.1 2.6-2.5 2.6H10s-2.5 0-2.5 2.4v3.6S7.1 22 12.1 22Zm2.4-1.5a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z" />
            </svg>
        ),
    },
    {
        name: 'Java',
        bg: '#EA2D2E14',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9.5 16.5c-2.5.7 1.5 2.2 5.2 1.1M8.5 14c-2.1.6 1.2 1.8 4.4 1" stroke="#5382A1" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M12.8 4c1.3 2.1-3.1 3.6-1.5 5.8.7 1 2.1 1.5 1.3 3.2" stroke="#EA2D2E" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M15.4 5.5c.8 1.5-2 2.4-.9 4" stroke="#EA2D2E" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M6.5 18.8c3.3 1.2 8.7 1.1 11.2-.3" stroke="#5382A1" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        name: 'Go',
        bg: '#00ADD814',
        icon: (
            <svg width="24" height="22" viewBox="0 0 28 24" aria-hidden="true">
                <text x="2" y="17" fill="#00ADD8" fontFamily="system-ui,sans-serif" fontWeight="800" fontSize="14" letterSpacing="-0.5">
                    Go
                </text>
            </svg>
        ),
    },
    {
        name: 'Spring Boot',
        bg: '#6DB33F14',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#6DB33F" d="M20.2 3.8c-1.3 1.7-3.4 2.2-6.2 2.2-4.8 0-9 3.6-9 8.5 0 2.1.8 4 2.1 5.4l1.1-1.1c2.2 1.3 4.8 1.6 7.4.6 3.5-1.4 5.7-4.9 5.4-9.1-.1-2.5-.5-4.7-.8-6.5Z" />
                <path d="M7.5 18.5c2.2-3 5.5-5.6 9.5-7.2" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        name: 'TypeScript',
        bg: '#3178C614',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
                <text x="7.5" y="17.5" fill="#fff" fontFamily="system-ui,sans-serif" fontWeight="700" fontSize="10.5">
                    TS
                </text>
            </svg>
        ),
    },
    {
        name: 'React',
        bg: '#00B4D814',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="2.1" fill="#00A8CC" />
                <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#00A8CC" strokeWidth="1.5" />
                <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="#00A8CC" strokeWidth="1.5" />
                <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="#00A8CC" strokeWidth="1.5" />
            </svg>
        ),
    },
    {
        name: 'PHP',
        bg: '#777BB414',
        icon: (
            <svg width="24" height="22" viewBox="0 0 28 24" aria-hidden="true">
                <ellipse cx="14" cy="12" rx="12.5" ry="7.5" fill="#777BB4" />
                <text x="5.2" y="15.2" fill="#fff" fontFamily="system-ui,sans-serif" fontWeight="700" fontSize="8.8">
                    php
                </text>
            </svg>
        ),
    },
    {
        name: 'iOS / App Store',
        bg: '#0000000D',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#111111" aria-hidden="true">
                <path d="M16.4 12.6c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.6-1.3-.1-2.5.8-3.1.8-.6 0-1.6-.7-2.7-.7-1.4 0-2.7.8-3.4 2-1.5 2.5-.4 6.2 1 8.2.7 1 1.5 2.1 2.6 2 1 0 1.4-.7 2.7-.7 1.3 0 1.6.7 2.7.6 1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3-.1 0-2.2-.8-2.2-3.1ZM14.4 6.4c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 2-.5 2.5-1.2Z" />
            </svg>
        ),
    },
    {
        name: 'Android / Google Play',
        bg: '#3DDC8418',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#2BB669" aria-hidden="true">
                <path d="M17.5 10.2c-.3-2.1-1.7-3.8-3.6-4.6l1.1-1.9a.5.5 0 1 0-.9-.5l-1.2 2c-.6-.2-1.2-.2-1.9-.2-.7 0-1.3.1-1.9.2l-1.2-2a.5.5 0 0 0-.9.5l1.1 1.9c-1.9.8-3.3 2.5-3.6 4.6h13ZM9 8.3a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Zm6 0a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM5.5 11.3h13v6.2a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-6.2Z" />
            </svg>
        ),
    },
    {
        name: 'PostgreSQL',
        bg: '#33679114',
        icon: (
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#336791" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <ellipse cx="12" cy="6" rx="7.5" ry="3" />
                <path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6" />
                <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
            </svg>
        ),
    },
    {
        name: 'MySQL',
        bg: '#00758F14',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#00758F" d="M4 16.5c2-5.2 6.8-9.5 12.2-9.5 1.8 0 3.1.8 3.8 2-.9-.1-1.9.2-2.7.9 1.1.4 1.9 1.2 2.2 2.3-1.4-.4-2.8-.1-4 .8-1.9 1.4-4 3.5-6.7 3.5H4Z" />
                <circle cx="15.2" cy="9.5" r="1" fill="#F29111" />
            </svg>
        ),
    },
    {
        name: 'Pandas / NumPy / Data',
        bg: '#15045812',
        icon: (
            <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="4.5" y="11" width="3.5" height="9" rx="1" fill="#150458" />
                <rect x="10.25" y="6" width="3.5" height="14" rx="1" fill="#E70488" />
                <rect x="16" y="3" width="3.5" height="17" rx="1" fill="#150458" />
            </svg>
        ),
    },
    {
        name: 'Docker',
        bg: '#2496ED14',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#2496ED" aria-hidden="true">
                <rect x="5" y="9" width="2.7" height="2.4" rx="0.4" />
                <rect x="8.5" y="9" width="2.7" height="2.4" rx="0.4" />
                <rect x="12" y="9" width="2.7" height="2.4" rx="0.4" />
                <rect x="8.5" y="5.8" width="2.7" height="2.4" rx="0.4" />
                <rect x="12" y="5.8" width="2.7" height="2.4" rx="0.4" />
                <path d="M21 12.2c-.8-.5-1.8-.6-2.7-.3-.2-1-.9-1.8-1.7-2.3-.5.7-.7 1.7-.4 2.6-.6.3-1.3.4-2 .4H3.2c-.3 3.4 1.8 6.4 6.1 6.4 4.8 0 8.5-2.3 10.2-6 .6 0 1.2-.2 1.5-.8Z" />
            </svg>
        ),
    },
    {
        name: 'AWS S3',
        bg: '#FF990016',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 16.5c4 2.6 10 2.6 14 0" stroke="#FF9900" strokeWidth="2.1" strokeLinecap="round" />
                <path d="M17.5 15.2l2.1.7-.6 2.1" stroke="#FF9900" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                <text x="4.5" y="13.2" fill="#232F3E" fontFamily="system-ui,sans-serif" fontWeight="800" fontSize="8.8">
                    aws
                </text>
            </svg>
        ),
    },
    {
        name: 'Nginx',
        bg: '#00963914',
        icon: (
            <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
                <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#009639" />
                <path d="M8.5 16V8l7 8V8" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
        ),
    },
    {
        name: 'Git',
        bg: '#F0503214',
        icon: (
            <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
                <circle cx="12" cy="8.5" r="1.5" fill="#fff" />
                <circle cx="12" cy="15.5" r="1.5" fill="#fff" />
                <circle cx="15.5" cy="12" r="1.5" fill="#fff" />
                <path d="M12 8.5v7M12 10.5l3.5 1.5" stroke="#fff" strokeWidth="1.5" />
            </svg>
        ),
    },
];

export default function TechStackIcons() {
    return (
        <ul className="grid grid-cols-4 gap-2 sm:grid-cols-8" aria-label="Tech stack">
            {TECH_STACK.map((tech) => (
                <li key={tech.name} className="group relative">
                    <div
                        title={tech.name}
                        aria-label={tech.name}
                        style={{ backgroundColor: tech.bg }}
                        className="flex h-11 w-full items-center justify-center rounded-[14px] border border-black/[0.06] bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
                    >
                        {tech.icon}
                    </div>
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-8 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-black px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100"
                    >
                        {tech.name}
                    </span>
                </li>
            ))}
        </ul>
    );
}
