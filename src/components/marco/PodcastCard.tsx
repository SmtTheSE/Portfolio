import { useEffect, useRef, useState } from 'react';
import { EASE, gsap, prefersReducedMotion } from '../../lib/gsap';

type PodcastSeed = {
    query: string;
    fallbackTitle: string;
    fallbackShow: string;
    badgeText: [string, string];
    fallbackUrl: string;
};

const SEEDS: PodcastSeed[] = [
    {
        query: 'Syntax Tasty Web Development Treats',
        fallbackTitle: 'Tasty Web Development Treats',
        fallbackShow: 'Syntax',
        badgeText: ['SYNTAX', 'FM'],
        fallbackUrl: 'https://podcasts.apple.com/search?term=Syntax%20Web%20Development',
    },
    {
        query: 'Software Engineering Daily',
        fallbackTitle: 'Shipping Systems That Last',
        fallbackShow: 'Software Engineering Daily',
        badgeText: ['SE', 'DAILY'],
        fallbackUrl: 'https://podcasts.apple.com/search?term=Software%20Engineering%20Daily',
    },
    {
        query: 'The Changelog Software Development',
        fallbackTitle: 'Conversations on Open Source',
        fallbackShow: 'The Changelog',
        badgeText: ['CHANGE', 'LOG'],
        fallbackUrl: 'https://podcasts.apple.com/search?term=The%20Changelog',
    },
];

type ResolvedEpisode = {
    title: string;
    show: string;
    artwork?: string;
    audioUrl?: string;
    url: string;
};

type Props = {
    isPlaying: boolean;
    onPlayChange: (playing: boolean) => void;
    className?: string;
};

export default function PodcastCard({ isPlaying, onPlayChange, className = '' }: Props) {
    const [index, setIndex] = useState(0);
    const [muted, setMuted] = useState(false);
    const [loadingAudio, setLoadingAudio] = useState(false);
    const [episodes, setEpisodes] = useState<Record<number, ResolvedEpisode>>({});
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const floodRef = useRef<HTMLDivElement>(null);
    const coverRef = useRef<HTMLDivElement>(null);

    const seed = SEEDS[index];
    const resolved = episodes[index];
    const title = resolved?.title ?? seed.fallbackTitle;
    const show = resolved?.show ?? seed.fallbackShow;
    const href = resolved?.url ?? seed.fallbackUrl;

    // Fetch real podcast episodes (direct MP3 episodeUrl + 600x600 artwork) via iTunes Search API.
    useEffect(() => {
        let cancelled = false;
        const controller = new AbortController();

        const loadEpisodes = async () => {
            await Promise.all(
                SEEDS.map(async (item, i) => {
                    try {
                        const url = `https://itunes.apple.com/search?term=${encodeURIComponent(item.query)}&media=podcast&entity=podcastEpisode&limit=5`;
                        const res = await fetch(url, { signal: controller.signal });
                        if (!res.ok) return;
                        const data = (await res.json()) as {
                            results?: Array<{
                                trackName?: string;
                                collectionName?: string;
                                artworkUrl600?: string;
                                artworkUrl160?: string;
                                episodeUrl?: string;
                                previewUrl?: string;
                                trackViewUrl?: string;
                            }>;
                        };
                        const match =
                            (data.results ?? []).find((r) => Boolean(r.episodeUrl || r.previewUrl)) ??
                            data.results?.[0];
                        if (!match || cancelled) return;

                        setEpisodes((prev) => ({
                            ...prev,
                            [i]: {
                                title: match.trackName || item.fallbackTitle,
                                show: match.collectionName || item.fallbackShow,
                                artwork: match.artworkUrl600 || match.artworkUrl160,
                                audioUrl: match.episodeUrl || match.previewUrl,
                                url: match.trackViewUrl || item.fallbackUrl,
                            },
                        }));
                    } catch {
                        // Keep crisp fallback metadata if offline or blocked.
                    }
                }),
            );
        };

        void loadEpisodes();
        return () => {
            cancelled = true;
            controller.abort();
        };
    }, []);

    // Expand / collapse the purple Apple Podcasts gradient across the full card (covers wide mobile too).
    useEffect(() => {
        const flood = floodRef.current;
        if (!flood) return;
        gsap.to(flood, {
            scale: isPlaying ? 18 : 1,
            duration: prefersReducedMotion() ? 0 : isPlaying ? 0.55 : 0.42,
            ease: EASE.editorial,
            overwrite: 'auto',
        });
    }, [isPlaying]);

    // Sync HTMLAudioElement playback with isPlaying + current episode.
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;
        audio.muted = muted;

        if (!isPlaying) {
            audio.pause();
            setLoadingAudio(false);
            return;
        }

        const src = resolved?.audioUrl;
        if (src) {
            if (audio.src !== src) {
                audio.src = src;
                audio.currentTime = 0;
            }
            setLoadingAudio(true);
            audio
                .play()
                .then(() => setLoadingAudio(false))
                .catch(() => setLoadingAudio(false));
        } else {
            audio.pause();
            setLoadingAudio(false);
        }
    }, [isPlaying, index, resolved?.audioUrl, muted]);

    const stepEpisode = (delta: number) => {
        setIndex((prev) => (prev + delta + SEEDS.length) % SEEDS.length);
        onPlayChange(true);
        if (coverRef.current && !prefersReducedMotion()) {
            gsap.fromTo(
                coverRef.current,
                { scale: 0.92, autoAlpha: 0.5 },
                { scale: 1, autoAlpha: 1, duration: 0.42, ease: EASE.editorial },
            );
        }
    };

    return (
        <article
            aria-label="Apple Podcasts player"
            className={`bento-tile relative flex h-auto flex-col justify-between gap-4 overflow-hidden rounded-[24px] p-4 sm:h-[328px] sm:gap-0 sm:rounded-[32px] sm:p-6 ${className}`}
        >
            <audio
                ref={audioRef}
                preload="none"
                onCanPlay={() => setLoadingAudio(false)}
                onEnded={() => stepEpisode(1)}
                onError={() => setLoadingAudio(false)}
            />

            {/* Expanding Apple Podcasts purple gradient anchored at the top-right badge */}
            <div
                ref={floodRef}
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-4 h-[44px] w-[44px] rounded-[11px] sm:right-6 sm:top-6 sm:h-[56px] sm:w-[56px] sm:rounded-[12px] will-change-transform"
                style={{
                    backgroundImage: 'linear-gradient(#c460ef, #7725b3)',
                    boxShadow: isPlaying ? 'none' : '0 1px 2px rgba(0,0,0,0.25)',
                }}
            />

            {/* Mobile: compact horizontal podcast layout; sm+: square bento layout */}
            <div className="relative z-10 flex items-center gap-3.5 sm:block">
                <div className="flex shrink-0 items-start justify-between gap-3 sm:w-full">
                    <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${show} on Apple Podcasts`}
                        className="group block"
                    >
                        <div
                            ref={coverRef}
                            className="flex h-[84px] w-[84px] flex-col items-center justify-center overflow-hidden rounded-[8px] bg-[#213354] text-center shadow-[0_4px_6px_rgba(0,0,0,0.16)] transition-shadow duration-200 group-hover:shadow-[0_6px_12px_1px_rgba(0,0,0,0.2)] select-none sm:h-[150px] sm:w-[150px] sm:rounded-[4px]"
                        >
                            {resolved?.artwork ? (
                                <img
                                    src={resolved.artwork}
                                    alt={`${show} artwork`}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex flex-col items-center justify-center p-2.5 sm:p-4">
                                    <span className="text-[13px] font-semibold leading-tight tracking-[0.04em] text-[#7cc4ff] sm:text-[20px]">
                                        {seed.badgeText[0]}
                                    </span>
                                    <span className="mt-0.5 text-[13px] font-semibold leading-tight tracking-[0.04em] text-[#e87b9e] sm:text-[20px]">
                                        {seed.badgeText[1]}
                                    </span>
                                </div>
                            )}
                        </div>
                    </a>

                    <div
                        aria-hidden="true"
                        className="hidden h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[12px] text-white sm:flex"
                    >
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                            <circle cx="12" cy="11" r="2" fill="currentColor" stroke="none" />
                            <path d="M9.5 19.5c.35-2.6 1.05-4.5 2.5-4.5s2.15 1.9 2.5 4.5" fill="currentColor" stroke="none" />
                            <path d="M8.5 14.3a5 5 0 1 1 7 0" />
                            <path d="M5.7 16.9a8.5 8.5 0 1 1 12.6 0" />
                        </svg>
                    </div>
                </div>

                {/* Episode title & show */}
                <div className="min-w-0 flex-1 pr-12 sm:pr-0 sm:pt-2">
                    <p
                        title={title}
                        className={`truncate text-[15px] font-medium leading-[1.35] transition-colors duration-300 sm:text-[16px] sm:leading-[1.45] ${
                            isPlaying ? 'text-white' : 'text-black'
                        }`}
                    >
                        {title}
                    </p>
                    <p
                        title={show}
                        className={`mt-0.5 truncate text-[14px] font-normal leading-[1.35] transition-colors duration-300 sm:mt-0 sm:text-[16px] sm:leading-[1.45] ${
                            isPlaying ? 'text-white/80' : 'text-[#747474]'
                        }`}
                    >
                        {loadingAudio && isPlaying ? `Buffering · ${show}` : show}
                    </p>
                </div>

                {/* Mobile top-right podcast icon */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 top-0 flex h-[44px] w-[44px] items-center justify-center rounded-[11px] text-white sm:hidden"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
                        <circle cx="12" cy="11" r="2" fill="currentColor" stroke="none" />
                        <path d="M9.5 19.5c.35-2.6 1.05-4.5 2.5-4.5s2.15 1.9 2.5 4.5" fill="currentColor" stroke="none" />
                        <path d="M8.5 14.3a5 5 0 1 1 7 0" />
                        <path d="M5.7 16.9a8.5 8.5 0 1 1 12.6 0" />
                    </svg>
                </div>
            </div>

            {/* Bottom 48px pill player controls */}
            <div
                className={`relative z-10 flex h-[48px] items-center justify-between rounded-[56px] border-2 px-4 transition-colors duration-300 ${
                    isPlaying
                        ? 'border-white/20 bg-black/15 text-white'
                        : 'border-black/10 bg-transparent text-[#8a8a8e]'
                }`}
            >
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open podcast directory"
                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-opacity hover:opacity-100 ${
                        isPlaying ? 'opacity-90' : 'opacity-70 hover:text-black'
                    }`}
                >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <rect x="4" y="4" width="16" height="2" rx="1" />
                        <rect x="3" y="8" width="18" height="12" rx="2.5" />
                        <circle cx="12" cy="14" r="2.2" fill={isPlaying ? '#7725b3' : '#f7f7f9'} />
                    </svg>
                </a>

                <button
                    type="button"
                    onClick={() => stepEpisode(-1)}
                    aria-label="Previous episode"
                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-all active:scale-90 ${
                        isPlaying ? 'text-white hover:opacity-80' : 'text-[#9a9a9e] hover:text-black'
                    }`}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M11.6 12.8 20 18a.9.9 0 0 0 1.4-.76V6.76A.9.9 0 0 0 20 6l-8.4 5.2a.94.94 0 0 0 0 1.6ZM2.6 12.8 11 18a.9.9 0 0 0 1.4-.76V6.76A.9.9 0 0 0 11 6l-8.4 5.2a.94.94 0 0 0 0 1.6Z" />
                    </svg>
                </button>

                <button
                    type="button"
                    onClick={() => onPlayChange(!isPlaying)}
                    aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
                    className={`flex h-9 w-9 items-center justify-center rounded-full transition-all active:scale-90 ${
                        isPlaying ? 'text-white hover:opacity-80' : 'text-[#8a8a8e] hover:text-black'
                    }`}
                >
                    {isPlaying ? (
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <rect x="6" y="4.5" width="4.5" height="15" rx="1.4" />
                            <rect x="13.5" y="4.5" width="4.5" height="15" rx="1.4" />
                        </svg>
                    ) : (
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M7 5.2v13.6a1 1 0 0 0 1.54.84l10.6-6.8a1 1 0 0 0 0-1.68L8.54 4.36A1 1 0 0 0 7 5.2Z" />
                        </svg>
                    )}
                </button>

                <button
                    type="button"
                    onClick={() => stepEpisode(1)}
                    aria-label="Next episode"
                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-all active:scale-90 ${
                        isPlaying ? 'text-white hover:opacity-80' : 'text-[#9a9a9e] hover:text-black'
                    }`}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12.4 11.2 4 6a.9.9 0 0 0-1.4.76v10.48A.9.9 0 0 0 4 18l8.4-5.2a.94.94 0 0 0 0-1.6Zm9 0L13 6a.9.9 0 0 0-1.4.76v10.48A.9.9 0 0 0 13 18l8.4-5.2a.94.94 0 0 0 0-1.6Z" />
                    </svg>
                </button>

                <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? 'Unmute podcast' : 'Mute podcast'}
                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-all active:scale-90 ${
                        isPlaying ? 'text-white hover:opacity-80' : 'text-[#9a9a9e] hover:text-black'
                    }`}
                >
                    {muted ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M11 5 6 9H2v6h4l5 4V5Z" fill="currentColor" stroke="none" />
                            <line x1="22" y1="9" x2="16" y2="15" />
                            <line x1="16" y1="9" x2="22" y2="15" />
                        </svg>
                    ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M11 5 6 9H2.5A1.5 1.5 0 0 0 1 10.5v3A1.5 1.5 0 0 0 2.5 15H6l5 4V5Z" />
                            <path d="M15.54 8.46a5 5 0 0 1 0 7.07M18.36 5.64a9 9 0 0 1 0 12.73" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                    )}
                </button>
            </div>
        </article>
    );
}
