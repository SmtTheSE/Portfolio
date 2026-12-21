import { useEffect, useRef, useState } from 'react';
import { EASE, gsap, prefersReducedMotion } from '../../lib/gsap';

export type TrackItem = {
    title: string;
    artist: string;
    album: string;
    query: string;
    appleMusicUrl: string;
    fallbackPalette: [string, string, string];
    explicit?: boolean;
};

const TRACKS: TrackItem[] = [
    {
        title: 'cherry flavoured love inside your heart',
        artist: 'wave to earth',
        album: 'bad pieces',
        query: 'wave to earth cherry flavoured love inside your heart',
        appleMusicUrl: 'https://music.apple.com/search?term=wave%20to%20earth%20cherry%20flavoured%20love%20inside%20your%20heart',
        fallbackPalette: ['#2b1a1c', '#9e3242', '#f7d9d7'],
    },
    {
        title: 'seasons',
        artist: 'wave to earth',
        album: '0.1 flaws and all.',
        query: 'wave to earth seasons',
        appleMusicUrl: 'https://music.apple.com/search?term=wave%20to%20earth%20seasons',
        fallbackPalette: ['#1c2826', '#4c736b', '#dce8e3'],
    },
    {
        title: 'bad',
        artist: 'wave to earth',
        album: '0.1 flaws and all.',
        query: 'wave to earth bad',
        appleMusicUrl: 'https://music.apple.com/search?term=wave%20to%20earth%20bad',
        fallbackPalette: ['#20232b', '#56647a', '#e3e8f0'],
    },
    {
        title: 'love.',
        artist: 'wave to earth',
        album: '0.1 flaws and all.',
        query: 'wave to earth love',
        appleMusicUrl: 'https://music.apple.com/search?term=wave%20to%20earth%20love',
        fallbackPalette: ['#262321', '#7d6e63', '#f2ebe4'],
    },
];

type ResolvedMedia = {
    artwork?: string;
    previewUrl?: string;
    trackUrl?: string;
};

type Props = {
    isPlaying: boolean;
    onPlayChange: (playing: boolean) => void;
    className?: string;
};

export default function MusicCard({ isPlaying, onPlayChange, className = '' }: Props) {
    const [index, setIndex] = useState(0);
    const [muted, setMuted] = useState(false);
    const [mediaMap, setMediaMap] = useState<Record<number, ResolvedMedia>>({});
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const floodRef = useRef<HTMLDivElement>(null);
    const coverRef = useRef<HTMLDivElement>(null);
    const track = TRACKS[index];
    const resolved = mediaMap[index];

    // Fetch real album artwork and 30s preview audio from iTunes Search API.
    useEffect(() => {
        let cancelled = false;
        const controller = new AbortController();

        const fetchAll = async () => {
            await Promise.all(
                TRACKS.map(async (item, i) => {
                    try {
                        const url = `https://itunes.apple.com/search?term=${encodeURIComponent(item.query)}&entity=song&limit=5`;
                        const res = await fetch(url, { signal: controller.signal });
                        if (!res.ok) return;
                        const data = (await res.json()) as {
                            results?: Array<{
                                trackName?: string;
                                artistName?: string;
                                artworkUrl100?: string;
                                previewUrl?: string;
                                trackViewUrl?: string;
                            }>;
                        };
                        const results = data.results ?? [];
                        const match =
                            results.find(
                                (r) =>
                                    r.artistName?.toLowerCase().includes('wave to earth') &&
                                    r.trackName?.toLowerCase().includes(item.title.slice(0, 6).toLowerCase()),
                            ) ??
                            results.find((r) => r.artistName?.toLowerCase().includes('wave to earth')) ??
                            results[0];

                        if (!match || cancelled) return;
                        setMediaMap((prev) => ({
                            ...prev,
                            [i]: {
                                artwork: match.artworkUrl100?.replace('100x100bb', '600x600bb'),
                                previewUrl: match.previewUrl,
                                trackUrl: match.trackViewUrl,
                            },
                        }));
                    } catch {
                        // Graceful fallback cover stays visible when offline or blocked.
                    }
                }),
            );
        };

        void fetchAll();
        return () => {
            cancelled = true;
            controller.abort();
        };
    }, []);

    // Expand / collapse the Apple Music red gradient flood across the entire tile.
    useEffect(() => {
        const flood = floodRef.current;
        if (!flood) return;
        const duration = prefersReducedMotion() ? 0 : 0.55;
        if (isPlaying) {
            gsap.to(flood, {
                scale: 18,
                duration,
                ease: EASE.editorial,
                overwrite: 'auto',
            });
        } else {
            gsap.to(flood, {
                scale: 1,
                duration: prefersReducedMotion() ? 0 : 0.42,
                ease: EASE.editorial,
                overwrite: 'auto',
            });
        }
    }, [isPlaying]);

    // Sync HTMLAudioElement playback with isPlaying + current track.
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;
        audio.muted = muted;

        if (!isPlaying) {
            audio.pause();
            return;
        }

        const src = resolved?.previewUrl;
        if (src) {
            if (audio.src !== src) {
                audio.src = src;
                audio.currentTime = 0;
            }
            audio.play().catch(() => {
                // Keep visual playing state even if browser blocks autoplay preview.
            });
        } else {
            audio.pause();
        }
    }, [isPlaying, index, resolved?.previewUrl, muted]);

    const stepTrack = (delta: number) => {
        const nextIdx = (index + delta + TRACKS.length) % TRACKS.length;
        setIndex(nextIdx);
        onPlayChange(true);
        if (coverRef.current && !prefersReducedMotion()) {
            gsap.fromTo(
                coverRef.current,
                { scale: 0.92, autoAlpha: 0.5 },
                { scale: 1, autoAlpha: 1, duration: 0.42, ease: EASE.editorial },
            );
        }
    };

    const togglePlay = () => onPlayChange(!isPlaying);
    const playlistHref = resolved?.trackUrl ?? track.appleMusicUrl;

    return (
        <article
            aria-label="Apple Music player"
            className={`bento-tile relative flex h-auto flex-col justify-between gap-4 overflow-hidden rounded-[24px] p-4 sm:h-[328px] sm:gap-0 sm:rounded-[32px] sm:p-6 ${className}`}
        >
            <audio
                ref={audioRef}
                preload="none"
                onEnded={() => stepTrack(1)}
            />

            {/* Signature expanding Apple Music red gradient anchored at the top-right badge */}
            <div
                ref={floodRef}
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-4 h-[44px] w-[44px] rounded-[11px] sm:right-6 sm:top-6 sm:h-[56px] sm:w-[56px] sm:rounded-[12px] will-change-transform"
                style={{
                    backgroundImage: 'linear-gradient(#f95d73, #fa263d)',
                    boxShadow: isPlaying ? 'none' : '0 1px 2px rgba(0,0,0,0.25)',
                }}
            />

            {/* Mobile: compact horizontal Now Playing header; sm+: classic square bento layout */}
            <div className="relative z-10 flex items-center gap-3.5 sm:block">
                <div className="flex shrink-0 items-start justify-between gap-3 sm:w-full">
                    <a
                        href={playlistHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${track.title} by ${track.artist} on Apple Music`}
                        className="group block"
                    >
                        <div
                            ref={coverRef}
                            className="relative h-[84px] w-[84px] overflow-hidden rounded-[8px] shadow-[0_4px_6px_rgba(0,0,0,0.16)] transition-shadow duration-200 group-hover:shadow-[0_6px_12px_1px_rgba(0,0,0,0.2)] sm:h-[150px] sm:w-[150px] sm:rounded-[4px]"
                            style={{
                                background: `linear-gradient(145deg, ${track.fallbackPalette[0]}, ${track.fallbackPalette[1]})`,
                            }}
                        >
                            {resolved?.artwork ? (
                                <img
                                    src={resolved.artwork}
                                    alt={`${track.album} by ${track.artist}`}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full w-full flex-col justify-between p-2.5 text-left select-none sm:p-3.5">
                                    <span
                                        className="text-[8px] font-medium uppercase tracking-[0.12em] opacity-75 sm:text-[10px]"
                                        style={{ color: track.fallbackPalette[2] }}
                                    >
                                        wave to earth
                                    </span>
                                    <div className="flex flex-col gap-0.5">
                                        <span
                                            className="text-[13px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[18px]"
                                            style={{ color: track.fallbackPalette[2] }}
                                        >
                                            {track.album}
                                        </span>
                                        <span
                                            className="text-[9px] opacity-70 sm:text-[10px]"
                                            style={{ color: track.fallbackPalette[2] }}
                                        >
                                            2026
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </a>

                    <div
                        aria-hidden="true"
                        className="hidden h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[12px] text-white sm:flex"
                    >
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19.5 3.25a.75.75 0 0 0-.89-.73l-9 1.8a.75.75 0 0 0-.61.74v10.1a3.25 3.25 0 1 0 1.5 2.74V9.68l7.5-1.5v5.48a3.25 3.25 0 1 0 1.5 2.74V3.25Z" />
                        </svg>
                    </div>
                </div>

                {/* Track title & artist (beside cover on mobile, below cover on sm+) */}
                <div className="min-w-0 flex-1 pr-12 sm:pr-0 sm:pt-2">
                    <p
                        title={track.title}
                        className={`truncate text-[15px] font-medium leading-[1.35] transition-colors duration-300 sm:text-[16px] sm:leading-[1.45] ${
                            isPlaying ? 'text-white' : 'text-black'
                        }`}
                    >
                        {track.title}
                    </p>
                    <p
                        title={`${track.artist} — ${track.album}`}
                        className={`mt-0.5 truncate text-[14px] font-normal leading-[1.35] transition-colors duration-300 sm:mt-0 sm:text-[16px] sm:leading-[1.45] ${
                            isPlaying ? 'text-white/80' : 'text-[#747474]'
                        }`}
                    >
                        {track.artist} &mdash; {track.album}
                    </p>
                </div>

                {/* Mobile top-right music icon */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 top-0 flex h-[44px] w-[44px] items-center justify-center rounded-[11px] text-white sm:hidden"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19.5 3.25a.75.75 0 0 0-.89-.73l-9 1.8a.75.75 0 0 0-.61.74v10.1a3.25 3.25 0 1 0 1.5 2.74V9.68l7.5-1.5v5.48a3.25 3.25 0 1 0 1.5 2.74V3.25Z" />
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
                    href={playlistHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open track in Apple Music"
                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-opacity hover:opacity-100 ${
                        isPlaying ? 'opacity-90' : 'opacity-70 hover:text-black'
                    }`}
                >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <rect x="4" y="4" width="16" height="2" rx="1" />
                        <rect x="3" y="8" width="18" height="12" rx="2.5" />
                        <circle cx="12" cy="14" r="2.2" fill={isPlaying ? '#fa263d' : '#f7f7f9'} />
                    </svg>
                </a>

                <button
                    type="button"
                    onClick={() => stepTrack(-1)}
                    aria-label="Previous track"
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
                    onClick={togglePlay}
                    aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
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
                    onClick={() => stepTrack(1)}
                    aria-label="Next track"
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
                    aria-label={muted ? 'Unmute audio' : 'Mute audio'}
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
