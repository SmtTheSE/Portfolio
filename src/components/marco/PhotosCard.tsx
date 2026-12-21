import { useEffect, useRef, useState } from 'react';
import profileAvatar from '../../assets/profile-avatar.webp';
import { EASE, gsap, prefersReducedMotion } from '../../lib/gsap';

type Category = 'all' | 'me' | 'work' | 'builds';

type PhotoSlide = {
    src: string;
    alt: string;
    label: string;
    category: Exclude<Category, 'all'>;
    fullBleed?: boolean;
    bg: string;
};

const SLIDES: PhotoSlide[] = [
    {
        src: profileAvatar,
        alt: 'Cartoon portrait of Sitt Min Thar',
        label: 'Me',
        category: 'me',
        fullBleed: true,
        bg: '#C2E8FC',
    },
    {
        src: '/media/byteme.jpg',
        alt: 'Ultimate ByteMe real estate intelligence',
        label: 'Ultimate ByteMe',
        category: 'builds',
        bg: '#f2f2f5',
    },
    {
        src: '/media/dental.jpg',
        alt: 'UDMM Dental Research Workspace',
        label: 'UDMM Dental',
        category: 'builds',
        bg: '#eef4ea',
    },
    {
        src: '/media/kamisori.jpg',
        alt: 'Kamisori e-commerce campaign frame',
        label: 'Kamisori',
        category: 'work',
        bg: '#1c1c20',
    },
    {
        src: '/media/sbs-login.jpg',
        alt: 'SBS Student Serving System campus screen',
        label: 'SBS System',
        category: 'work',
        bg: '#edf2f0',
    },
    {
        src: '/media/headroom-poster.jpg',
        alt: 'HeadRoom hackathon product frame',
        label: 'HeadRoom',
        category: 'builds',
        bg: '#ebf2ee',
    },
];

const CATEGORIES: { id: Category; label: string }[] = [
    { id: 'all', label: 'All photos' },
    { id: 'me', label: 'Portrait' },
    { id: 'work', label: 'Selected products' },
    { id: 'builds', label: 'Builds & apps' },
];

export default function PhotosCard({ className = '' }: { className?: string }) {
    const [category, setCategory] = useState<Category>('all');
    const [slideIndex, setSlideIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const indicatorRef = useRef<HTMLDivElement>(null);

    const visibleSlides = category === 'all' ? SLIDES : SLIDES.filter((s) => s.category === category);
    const safeIndex = slideIndex % visibleSlides.length;
    const activeSlide = visibleSlides[safeIndex];
    const catIndex = CATEGORIES.findIndex((c) => c.id === category);

    useEffect(() => {
        if (!indicatorRef.current) return;
        gsap.to(indicatorRef.current, {
            xPercent: catIndex * 100,
            duration: prefersReducedMotion() ? 0 : 0.35,
            ease: EASE.editorial,
            overwrite: 'auto',
        });
    }, [catIndex]);

    useEffect(() => {
        if (paused || visibleSlides.length < 2 || prefersReducedMotion()) return;
        const timer = window.setInterval(() => {
            setSlideIndex((prev) => (prev + 1) % visibleSlides.length);
        }, 7000);
        return () => window.clearInterval(timer);
    }, [paused, visibleSlides.length]);

    const nextSlide = () => {
        if (visibleSlides.length < 2) return;
        setSlideIndex((prev) => (prev + 1) % visibleSlides.length);
    };

    const selectCategory = (id: Category) => {
        setCategory(id);
        setSlideIndex(0);
    };

    return (
        <article
            aria-label="Photos gallery"
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            className={`group relative h-[276px] w-full overflow-hidden rounded-[24px] border border-black/[0.05] transition-colors duration-500 sm:h-[328px] sm:rounded-[32px] ${className}`}
            style={{ backgroundColor: activeSlide.bg }}
        >
            {/* Zero-truncation slide stack: square avatar fits cleanly, landscape screens sit in a crisp window frame */}
            <button
                type="button"
                onClick={nextSlide}
                aria-label={`Next photo (${activeSlide.label})`}
                className="relative block h-full w-full cursor-pointer text-left"
            >
                {visibleSlides.map((slide, i) => {
                    const isCurrent = i === safeIndex;
                    return (
                        <div
                            key={`${category}-${slide.src}`}
                            style={{ backgroundColor: slide.bg }}
                            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
                                isCurrent ? 'opacity-100' : 'pointer-events-none opacity-0'
                            } ${slide.fullBleed ? 'p-0' : 'px-4 pt-14 pb-12'}`}
                        >
                            {slide.fullBleed ? (
                                <img
                                    src={slide.src}
                                    alt={slide.alt}
                                    draggable={false}
                                    className="h-full w-full object-contain"
                                />
                            ) : (
                                <div className="w-full overflow-hidden rounded-[14px] border border-black/[0.08] bg-white shadow-[0_10px_28px_rgba(0,0,0,0.1)]">
                                    <img
                                        src={slide.src}
                                        alt={slide.alt}
                                        draggable={false}
                                        className="block max-h-[210px] w-full object-contain"
                                    />
                                </div>
                            )}
                        </div>
                    );
                })}
            </button>

            {/* Top-left subtle caption pill for framed shots */}
            {!activeSlide.fullBleed && (
                <span className="pointer-events-none absolute left-5 top-5 rounded-full bg-white/85 px-3 py-1 text-[12px] font-medium text-black shadow-[0_2px_8px_rgba(0,0,0,0.06)] backdrop-blur-md">
                    {activeSlide.label}
                </span>
            )}

            {/* Top-right 56x56 Apple Photos rainbow flower badge */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute right-5 top-5 flex h-[48px] w-[48px] items-center justify-center rounded-[12px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.14)]"
            >
                <svg width="36" height="36" viewBox="0 0 42 42" fill="none">
                    <rect x="17.5" y="4" width="7" height="14" rx="3.5" fill="#FF9500" fillOpacity="0.88" />
                    <rect x="17.5" y="24" width="7" height="14" rx="3.5" fill="#007AFF" fillOpacity="0.88" />
                    <rect x="24" y="17.5" width="14" height="7" rx="3.5" fill="#34C759" fillOpacity="0.88" />
                    <rect x="4" y="17.5" width="14" height="7" rx="3.5" fill="#FF3B30" fillOpacity="0.88" />
                    <rect x="17.5" y="4" width="7" height="14" rx="3.5" transform="rotate(45 21 21)" fill="#FFCC00" fillOpacity="0.85" />
                    <rect x="17.5" y="24" width="7" height="14" rx="3.5" transform="rotate(45 21 21)" fill="#AF52DE" fillOpacity="0.85" />
                    <rect x="24" y="17.5" width="14" height="7" rx="3.5" transform="rotate(45 21 21)" fill="#32ADE6" fillOpacity="0.85" />
                    <rect x="4" y="17.5" width="14" height="7" rx="3.5" transform="rotate(45 21 21)" fill="#FF2D55" fillOpacity="0.85" />
                </svg>
            </div>

            {/* Frosted-glass filter pill: always accessible on touch devices, hover-reveal on desktop */}
            <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center px-5">
                <div
                    role="tablist"
                    aria-label="Filter photos"
                    className="pointer-events-auto relative grid h-[44px] w-full max-w-[264px] grid-cols-4 items-center rounded-[56px] border border-black/10 bg-white/85 p-[3px] shadow-[0_8px_24px_rgba(0,0,0,0.12)] backdrop-blur-[16px] transition-transform duration-300 ease-out translate-y-0 md:translate-y-[165%] md:group-hover:translate-y-0 md:group-focus-within:translate-y-0"
                >
                    <div
                        ref={indicatorRef}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-[3px] top-[3px] h-[36px] w-[calc((100%-6px)/4)] rounded-[230px] bg-black will-change-transform"
                    />
                    {CATEGORIES.map((cat) => {
                        const active = cat.id === category;
                        return (
                            <button
                                key={cat.id}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                aria-label={cat.label}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    selectCategory(cat.id);
                                }}
                                className={`relative z-10 flex h-[36px] items-center justify-center rounded-[230px] transition-colors ${
                                    active ? 'text-white' : 'text-black/60 hover:text-black'
                                }`}
                            >
                                {cat.id === 'all' && (
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                        <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
                                        <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
                                        <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
                                        <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
                                    </svg>
                                )}
                                {cat.id === 'me' && (
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                        <circle cx="12" cy="8" r="4" />
                                        <path d="M4 20c0-3.8 3.6-6 8-6s8 2.2 8 6" />
                                    </svg>
                                )}
                                {cat.id === 'work' && (
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <rect x="3" y="7" width="18" height="13" rx="2" />
                                        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                    </svg>
                                )}
                                {cat.id === 'builds' && (
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <polygon points="12 2 2 7 12 12 22 7 12 2" />
                                        <polyline points="2 12 12 17 22 12" />
                                        <polyline points="2 17 12 22 22 17" />
                                    </svg>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>
        </article>
    );
}
