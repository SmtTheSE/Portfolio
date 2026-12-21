import { useRef, useState } from 'react';
import profileAvatar from '../../assets/profile-avatar.webp';
import { EASE, gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap';
import SocialCard from './SocialCard';
import MusicCard from './MusicCard';
import PhotosCard from './PhotosCard';
import PodcastCard from './PodcastCard';
import IMessageCard from './IMessageCard';
import TechStackIcons from './TechStackIcons';

type ActivePlayer = 'music' | 'podcast' | null;

type ExperienceItem = {
    company: string;
    href?: string;
    role: string;
    mode: string;
    period: string;
    current?: boolean;
    summary?: string;
};

const EXPERIENCE: ExperienceItem[] = [
    {
        company: 'BeeKrowd',
        href: 'https://beekrowd.com/en',
        role: 'Software Engineer',
        mode: 'Onsite',
        period: 'Present',
        current: true,
    },
    {
        company: 'Ad Venture Studio',
        role: 'Software Engineer',
        mode: 'Remote',
        period: 'Present',
        current: true,
        summary: 'Building and shipping mobile apps for the App Store and Google Play: product engineering, store releases, and app infrastructure.',
    },
    {
        company: 'Bravestep',
        href: 'https://bravestep.ai/',
        role: 'Founding Engineer',
        mode: 'Remote',
        period: 'Present',
        current: true,
        summary: 'Founding engineering role covering systems direction and product infrastructure.',
    },
    {
        company: 'Malibu',
        href: 'https://malibu.tech/',
        role: 'Release-Acceptance Engineer, independent',
        mode: 'Remote',
        period: 'Present',
        current: true,
        summary: 'The physical-hardware validation gate between CI-green and fleet rollout for a macOS distributed-compute marketplace.',
    },
    {
        company: 'AIOT Inc',
        href: 'https://www.facebook.com/aiot.global.inc',
        role: 'Software Development Intern',
        mode: 'Onsite',
        period: 'Internship',
        summary: 'Backend integration, application structure, and production-minded software practices.',
    },
];

const InlineLink = ({ href, children, download }: { href: string; children: string; download?: boolean }) => (
    <a
        href={href}
        {...(download ? { download: true } : { target: '_blank', rel: 'noopener noreferrer' })}
        className="inline-flex items-center rounded-full border border-black/10 bg-white px-2.5 py-[1px] align-baseline font-medium text-black shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 hover:border-black hover:bg-black hover:text-white"
    >
        {children}
    </a>
);

export default function AboutBento() {
    const rootRef = useRef<HTMLDivElement>(null);
    const [activePlayer, setActivePlayer] = useState<ActivePlayer>(null);

    useGSAP(
        () => {
            if (!rootRef.current || prefersReducedMotion()) return;
            const tiles = gsap.utils.toArray<HTMLElement>('[data-bento-tile]', rootRef.current);
            gsap.fromTo(
                tiles,
                { autoAlpha: 0, y: 20, scale: 0.985 },
                {
                    autoAlpha: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.72,
                    stagger: 0.055,
                    ease: EASE.editorial,
                    clearProps: 'transform',
                },
            );
        },
        { scope: rootRef },
    );

    const focusIMessage = () => {
        const input = document.getElementById('about-imessage-input');
        if (input) {
            input.scrollIntoView({ behavior: 'smooth', block: 'center' });
            window.setTimeout(() => input.focus(), 350);
        }
    };

    return (
        <section
            ref={rootRef}
            aria-label="About Sitt Min Thar"
            className="mx-auto mt-4 w-full max-w-[1400px] px-3.5 pb-[108px] sm:mt-6 sm:px-6 md:mt-[88px] md:px-4 md:pb-[120px]"
        >
            {/* Subtle top caption on desktop */}
            <div className="mx-8 mb-2 hidden items-center justify-end gap-1.5 text-[13px] leading-none tracking-[0.02em] text-[#949494] lg:flex">
                <span>Interactive cards &middot; tap to explore</span>
            </div>

            {/* Two balanced columns on desktop so the right bento cards ALWAYS keep exact 16px gaps */}
            <div className="mx-auto grid max-w-[460px] grid-cols-1 gap-3.5 sm:max-w-[672px] sm:gap-4 lg:max-w-none lg:grid-cols-2 lg:items-start">
                {/* Left column: XL Bio + Obvious Work Experience + Icon Tech Stack */}
                <article
                    data-bento-tile
                    className="bento-tile flex flex-col justify-between rounded-[24px] p-5 sm:rounded-[32px] sm:p-8 lg:min-h-[1016px]"
                >
                    <div>
                        {/* Mobile-first compact identity header with cartoon avatar */}
                        <div className="flex items-center gap-3.5 sm:block">
                            <img
                                src={profileAvatar}
                                alt="Cartoon portrait of Sitt Min Thar"
                                className="h-14 w-14 shrink-0 rounded-[18px] bg-[#C2E8FC] object-cover shadow-sm sm:hidden"
                            />
                            <div className="min-w-0">
                                <h1 className="text-[22px] font-medium leading-[1.2] tracking-[-0.4px] text-black sm:text-[31px]">
                                    Sitt Min Thar.
                                </h1>
                                <p className="mt-0.5 text-[13px] text-[#747474] sm:hidden">
                                    Software Engineer &middot; Ho Chi Minh City
                                </p>
                            </div>
                        </div>

                        <hr className="my-5 h-[1.4px] border-0 bg-black/[0.06] sm:my-6" />

                        {/* Preserved exact intro sentences */}
                        <div className="mb-6 space-y-3 text-[15px] leading-[1.75] text-[#707070] sm:text-[17px]">
                            <p>
                                Hello, I&rsquo;m <span className="font-medium text-black">Sitt Min Thar</span>. A
                                software engineer based in Ho Chi Minh City. Currently working as a{' '}
                                <span className="font-medium text-black">Software Engineer</span> at{' '}
                                <span className="whitespace-nowrap">
                                    <InlineLink href="https://beekrowd.com/en">BeeKrowd</InlineLink>,
                                </span>{' '}
                                also shipping mobile apps at{' '}
                                <span className="whitespace-nowrap">
                                    <span className="inline-flex items-center rounded-full border border-black/10 bg-white px-2.5 py-[1px] align-baseline font-medium text-black shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                                        Ad Venture Studio
                                    </span>
                                    ,
                                </span>{' '}
                                building as <span className="font-medium text-black">Founding Engineer</span> at{' '}
                                <span className="whitespace-nowrap">
                                    <InlineLink href="https://bravestep.ai/">Bravestep</InlineLink>,
                                </span>{' '}
                                and validating macOS hardware releases at{' '}
                                <span className="whitespace-nowrap">
                                    <InlineLink href="https://malibu.tech/">Malibu</InlineLink>,
                                </span>{' '}
                                with a love for backend systems, data, and AI that ships.
                            </p>
                            <p>
                                I care most about systems that have to be right: data you can trust, releases you can
                                ship, and AI that earns its place. This is a curation of what I&rsquo;ve built &#10023;
                                and where.
                            </p>
                        </div>

                        {/* Obvious, clearly structured Work Experience section */}
                        <div className="mb-6">
                            <h2 className="mb-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-black">
                                Work Experience
                            </h2>

                            <div className="flex flex-col gap-2.5">
                                {EXPERIENCE.map((item) => (
                                    <div
                                        key={item.company}
                                        className="rounded-[18px] border border-black/[0.06] bg-white px-4 py-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            {item.href ? (
                                                <a
                                                    href={item.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="truncate text-[15px] font-semibold text-black underline decoration-black/20 underline-offset-4 transition-colors hover:decoration-black sm:text-[16px]"
                                                >
                                                    {item.company}
                                                </a>
                                            ) : (
                                                <span className="truncate text-[15px] font-semibold text-black sm:text-[16px]">
                                                    {item.company}
                                                </span>
                                            )}

                                            <span
                                                className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 font-mono text-[11px] font-medium ${
                                                    item.current
                                                        ? 'border border-black/15 bg-white text-black shadow-[0_1px_2px_rgba(0,0,0,0.04)]'
                                                        : 'bg-[#f2f2f5] text-[#747474]'
                                                }`}
                                            >
                                                {item.period}
                                            </span>
                                        </div>

                                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                                            <p className="text-[13.5px] font-medium text-[#444444] sm:text-[14px]">
                                                {item.role}
                                            </p>
                                            <span className="rounded-full bg-[#f2f2f5] px-2 py-0.5 text-[11px] font-medium text-[#666666]">
                                                {item.mode}
                                            </span>
                                        </div>

                                        {item.summary && (
                                            <p className="mt-2 text-[13.5px] leading-[1.55] text-[#707070]">
                                                {item.summary}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Compact Education cards */}
                        <div className="mb-6">
                            <h2 className="mb-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-black">
                                Education
                            </h2>
                            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                <div className="rounded-[16px] border border-black/[0.06] bg-white px-4 py-3 sm:col-span-2">
                                    <p className="text-[14px] font-semibold text-black">University of Sunderland, UK</p>
                                    <p className="mt-0.5 text-[13px] text-[#707070]">
                                        BSc (Hons) Computer Systems Engineering &middot; Expected Jan 2028
                                    </p>
                                </div>
                                <div className="rounded-[16px] border border-black/[0.06] bg-white px-4 py-3">
                                    <p className="text-[14px] font-semibold text-black">Saigon Business School</p>
                                    <p className="mt-0.5 text-[13px] text-[#707070]">
                                        Higher National Diploma (HND) in Computing (Data Analytics) &middot; 2025–2026
                                    </p>
                                </div>
                                <div className="rounded-[16px] border border-black/[0.06] bg-white px-4 py-3">
                                    <p className="text-[14px] font-semibold text-black">UCSY, Yangon</p>
                                    <p className="mt-0.5 text-[13px] text-[#707070]">BS Software Engineering &middot; 2022–2024</p>
                                </div>
                            </div>
                        </div>

                        {/* Visual Tech Stack icon grid (replaces text wall) */}
                        <div className="mb-5">
                            <div className="mb-3 flex items-center justify-between">
                                <h2 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-black">
                                    Tech Stack
                                </h2>
                                <span className="hidden text-[11px] text-[#8e8d94] sm:inline">hover for name</span>
                            </div>
                            <TechStackIcons />
                        </div>
                    </div>

                    {/* Bottom quick-action icons */}
                    <div className="flex items-center justify-between border-t border-black/[0.06] pt-4 text-[#8e8d94]">
                        <div className="flex items-center gap-2.5">
                            <button
                                type="button"
                                onClick={focusIMessage}
                                aria-label="Send me a message"
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#666666] shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-colors hover:bg-black hover:text-white"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M12 3C6.5 3 2 6.8 2 11.5c0 2.5 1.3 4.8 3.4 6.3-.2 1.2-.8 2.4-1.5 3.1 1.7-.1 3.5-.7 4.7-1.6 1.1.3 2.2.5 3.4.5 5.5 0 10-3.8 10-8.3S17.5 3 12 3Z" />
                                </svg>
                            </button>
                            <a
                                href="mailto:sittminthar005@gmail.com"
                                aria-label="Email Sitt Min Thar"
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#666666] shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-colors hover:bg-black hover:text-white"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M3.5 5.5h17A1.5 1.5 0 0 1 22 7v10a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 17V7a1.5 1.5 0 0 1 1.5-1.5Zm0 2v.4l8.5 5.3 8.5-5.3V7.5L12 12.8 3.5 7.5Z" />
                                </svg>
                            </a>
                            <a
                                href="https://github.com/SmtTheSE"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub profile"
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#666666] shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-colors hover:bg-black hover:text-white"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.56 9.56 0 0 1 12 6.84c.85 0 1.71.11 2.51.33 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
                                </svg>
                            </a>
                        </div>

                        <a
                            href="/Sitt_Min_Thar_Resume.pdf"
                            download
                            className="pill-btn inline-flex items-center px-4 py-1.5 text-[13px] font-medium text-black"
                        >
                            Resume PDF
                        </a>
                    </div>
                </article>

                {/* Right column: tight 2x3 bento grid (always exact 16px vertical & horizontal gaps) */}
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                    {/* 2. Top-Left: Bluesky / Social Card */}
                    <div data-bento-tile>
                        <SocialCard variant="about" />
                    </div>

                    {/* 3. Top-Right: Apple Music Card ("cherry flavoured love inside your heart" by Wave to Earth) */}
                    <div data-bento-tile>
                        <MusicCard
                            isPlaying={activePlayer === 'music'}
                            onPlayChange={(playing) => setActivePlayer(playing ? 'music' : null)}
                        />
                    </div>

                    {/* 4. Middle-Left: Photos Carousel Card */}
                    <div data-bento-tile>
                        <PhotosCard />
                    </div>

                    {/* 5. Middle-Right: Apple Podcasts Card */}
                    <div data-bento-tile>
                        <PodcastCard
                            isPlaying={activePlayer === 'podcast'}
                            onPlayChange={(playing) => setActivePlayer(playing ? 'podcast' : null)}
                        />
                    </div>

                    {/* 6. Bottom 2x1: Interactive iMessage Card */}
                    <div data-bento-tile className="sm:col-span-2">
                        <IMessageCard inputId="about-imessage-input" />
                    </div>
                </div>
            </div>
        </section>
    );
}
