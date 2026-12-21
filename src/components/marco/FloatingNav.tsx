import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { EASE, gsap, prefersReducedMotion } from '../../lib/gsap';

export type NavTab = {
    label: string;
    to: string;
    match: (pathname: string) => boolean;
    dot?: boolean;
};

const TABS: NavTab[] = [
    { label: 'About', to: '/', match: (p) => p === '/' || p === '/about' },
    { label: 'Work', to: '/work', match: (p) => p === '/work', dot: true },
    { label: 'Lab', to: '/lab', match: (p) => p === '/lab' },
    { label: 'Contact', to: '/contact', match: (p) => p === '/contact' },
];

export default function FloatingNav() {
    const { pathname } = useLocation();
    const indicatorRef = useRef<HTMLDivElement>(null);
    const activeIndex = Math.max(
        0,
        TABS.findIndex((t) => t.match(pathname)),
    );
    const didMount = useRef(false);

    useEffect(() => {
        const el = indicatorRef.current;
        if (!el) return;
        const targetXPercent = activeIndex * 100;
        if (!didMount.current || prefersReducedMotion()) {
            gsap.set(el, { xPercent: targetXPercent });
            didMount.current = true;
            return;
        }
        gsap.to(el, {
            xPercent: targetXPercent,
            duration: 0.45,
            ease: EASE.editorial,
            overwrite: 'auto',
        });
    }, [activeIndex]);

    return (
        <header className="fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[4444] flex justify-center px-3 pointer-events-none md:sticky md:top-[40px] md:bottom-auto md:px-0">
            <nav
                aria-label="Primary navigation"
                className="pointer-events-auto relative flex w-full max-w-[352px] items-center rounded-[56px] border border-black/10 bg-white/85 p-[5px] backdrop-blur-[16px] shadow-[0_10px_20px_-5px_rgba(0,0,0,0.12)] sm:w-auto sm:max-w-none"
            >
                <div className="relative grid w-full grid-cols-4 items-center sm:w-auto">
                    <div
                        ref={indicatorRef}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-0 top-0 -z-10 h-[40px] w-1/4 rounded-[230px] bg-[#f2f2f2] sm:h-[44px] sm:w-[112px] will-change-transform"
                    />
                    {TABS.map((tab, i) => {
                        const isActive = i === activeIndex;
                        return (
                            <Link
                                key={tab.to}
                                to={tab.to}
                                aria-current={isActive ? 'page' : undefined}
                                className={`flex h-[40px] w-full items-center justify-center rounded-[230px] text-[13.5px] font-medium leading-[20px] transition-colors sm:h-[44px] sm:w-[112px] sm:text-[16px] ${
                                    isActive ? 'text-black' : 'text-[#999999] hover:text-black'
                                }`}
                            >
                                {tab.dot && (
                                    <span
                                        aria-hidden="true"
                                        className="mr-1.5 inline-block h-[6px] w-[6px] shrink-0 rounded-full bg-[#ff4141] sm:mr-2 sm:h-[7px] sm:w-[7px]"
                                    />
                                )}
                                <span>{tab.label}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </header>
    );
}
