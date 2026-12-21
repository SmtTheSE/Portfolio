import { useRef } from 'react';
import { EASE, gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap';
import IMessageCard from './IMessageCard';
import SocialCard from './SocialCard';

export default function ContactBento() {
    const rootRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            if (!rootRef.current || prefersReducedMotion()) return;
            const tiles = gsap.utils.toArray<HTMLElement>('[data-contact-tile]', rootRef.current);
            gsap.fromTo(
                tiles,
                { autoAlpha: 0, y: 20, scale: 0.985 },
                {
                    autoAlpha: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.7,
                    stagger: 0.06,
                    ease: EASE.editorial,
                    clearProps: 'transform',
                },
            );
        },
        { scope: rootRef },
    );

    return (
        <section
            ref={rootRef}
            aria-label="Contact Sitt Min Thar"
            className="mx-auto mt-5 w-full max-w-[440px] px-4 pb-[108px] sm:max-w-[704px] sm:px-6 md:mt-[88px] md:px-4 md:pb-[120px]"
        >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Top 2x1: Interactive iMessage Card */}
                <div data-contact-tile className="sm:col-span-2">
                    <IMessageCard inputId="contact-imessage-input" />
                </div>

                {/* Bottom-Left 1x1: Email compose mockup card */}
                <article
                    data-contact-tile
                    aria-label="Email Sitt Min Thar"
                    className="bento-tile flex h-auto w-full flex-col justify-between gap-4 overflow-hidden rounded-[24px] p-5 sm:h-[328px] sm:gap-0 sm:rounded-[32px] sm:p-6"
                >
                    <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                            <p className="truncate text-[17px] font-bold leading-[1.2] text-black">
                                Sitt Min Thar
                            </p>
                            <p className="truncate text-[14px] leading-[1.4] text-[#949495]">
                                sittminthar005@gmail.com
                            </p>
                        </div>
                        <a
                            href="mailto:sittminthar005@gmail.com"
                            aria-label="Open email client"
                            className="app-badge flex shrink-0 items-center justify-center bg-[#232329] text-white"
                        >
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="#53c7f0" />
                                <path d="m4 7 8 6 8-6" stroke="#b388ff" />
                            </svg>
                        </a>
                    </div>

                    {/* Miniature compose window mockup */}
                    <div className="rounded-[14px] border border-black/[0.06] bg-white px-4 py-3 shadow-[0_6px_18px_rgba(0,0,0,0.05)] sm:-mr-6 sm:my-3 sm:rounded-r-none sm:border-r-0">
                        <p className="truncate text-[13px] text-[#707070]">
                            <span className="font-semibold text-black">To</span>{' '}
                            <span className="ml-1.5 text-black">sittminthar005@gmail.com</span>
                        </p>
                        <p className="mt-2.5 text-[13px] font-medium text-[#707070]">Let&rsquo;s Chat</p>
                        <p className="mt-2.5 text-[13px] text-[#b4b4b8]">Say hello</p>
                    </div>

                    <a
                        href="mailto:sittminthar005@gmail.com?subject=Let's%20Chat"
                        className="pill-btn flex h-[48px] w-full items-center justify-center px-4 text-[16px] font-medium leading-[22px] text-black"
                    >
                        <span>Email Me</span>
                    </a>
                </article>

                {/* Bottom-Right 1x1: Bluesky / DM card */}
                <div data-contact-tile>
                    <SocialCard variant="contact" />
                </div>
            </div>
        </section>
    );
}
