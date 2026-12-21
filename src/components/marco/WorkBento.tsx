import { useMemo, useRef, useState } from 'react';
import { projects, type Project } from '../../data/projects';
import PreviewDialog from '../PreviewDialog';
import { EASE, gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap';

const VIDEO_SRC = '/media/headroom-presentation.mp4';
const VIDEO_POSTER = '/media/headroom-poster.jpg';

type FilterId = 'all' | 'ai-data' | 'fullstack' | 'product';

const FILTERS: { id: FilterId; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'ai-data', label: 'AI & Data' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'product', label: 'Web & Tools' },
];

const matchesFilter = (project: Project, filter: FilterId): boolean => {
    if (filter === 'all') return true;
    const kind = project.kind.toLowerCase();
    if (filter === 'ai-data') return kind.includes('ai') || kind.includes('data') || kind.includes('hackathon');
    if (filter === 'fullstack') return kind.includes('full stack');
    return kind.includes('e-commerce') || kind.includes('research') || kind.includes('plugin');
};

/** Spotlight card for the featured project — full-width 2-column split on desktop. */
const SpotlightCard = ({
    project,
    index,
    onOpen,
}: {
    project: Project;
    index: number;
    onOpen: () => void;
}) => (
    <article
        data-work-card
        className="group relative grid grid-cols-1 gap-6 overflow-hidden rounded-[32px] border border-black/[0.06] bg-[#f7f7f9] p-5 transition-shadow duration-300 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.14)] sm:p-7 lg:col-span-2 lg:grid-cols-[1.18fr_0.82fr] lg:items-center lg:gap-8"
    >
        <button
            type="button"
            onClick={onOpen}
            className="relative block w-full overflow-hidden rounded-[22px] border border-black/[0.06] bg-white text-left shadow-[0_6px_24px_rgba(0,0,0,0.06)] transition-transform duration-300 group-hover:-translate-y-0.5"
            style={{ aspectRatio: project.image ? String(project.imageRatio ?? 16 / 9) : '16 / 10' }}
        >
            {project.image && (
                <img
                    src={project.image}
                    alt={project.imageAlt ?? `${project.title}: ${project.blurb}`}
                    draggable={false}
                    className="h-full w-full object-contain"
                />
            )}
            {project.video && (
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-black shadow-[0_8px_28px_rgba(0,0,0,0.28)] transition-transform duration-200 group-hover:scale-105">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5">
                            <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z" />
                        </svg>
                    </span>
                </span>
            )}
        </button>

        <div className="flex flex-col justify-between gap-5">
            <div>
                <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-black px-2.5 py-1 font-mono text-[11px] font-medium text-white">
                        {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="rounded-full bg-black/[0.06] px-2.5 py-1 text-[12px] font-medium text-[#555555]">
                        {project.kind}
                    </span>
                    <span className="font-mono text-[12px] text-[#8e8d94]">{project.year}</span>
                </div>

                <h2 className="mt-4 text-[28px] font-medium leading-[1.15] tracking-[-0.5px] text-black sm:text-[34px]">
                    {project.title}
                </h2>
                <p className="mt-2 text-[17px] leading-[1.5] text-[#555555]">{project.blurb}</p>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#707070]">{project.desc}</p>
            </div>

            <div className="flex flex-col gap-4">
                <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
                    {project.tech.map((t) => (
                        <li
                            key={t}
                            className="rounded-full border border-black/[0.08] bg-white px-2.5 py-1 text-[12px] font-medium text-[#555555]"
                        >
                            {t}
                        </li>
                    ))}
                </ul>

                <div className="flex flex-wrap items-center gap-2.5">
                    <button
                        type="button"
                        onClick={onOpen}
                        className="rounded-full bg-black px-5 py-2.5 text-[14px] font-medium text-white transition-opacity hover:opacity-80 active:scale-95"
                    >
                        {project.video ? 'Watch the product we built' : 'Open preview'}
                    </button>
                    {project.links?.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pill-btn px-4 py-2 text-[14px] font-medium text-black"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>
        </div>
    </article>
);

const ProjectCard = ({
    project,
    index,
    onOpen,
}: {
    project: Project;
    index: number;
    onOpen: () => void;
}) => (
    <article
        data-work-card
        className="group flex flex-col justify-between overflow-hidden rounded-[32px] border border-black/[0.06] bg-[#f7f7f9] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.14)] sm:p-6"
    >
        <div>
            {/* Stage frame with uncropped preview */}
            <button
                type="button"
                onClick={onOpen}
                className="relative block w-full overflow-hidden rounded-[22px] border border-black/[0.06] p-3 text-left transition-colors sm:p-4"
                style={{
                    backgroundColor: project.image ? `${project.visual.bg}14` : project.visual.bg,
                    color: project.visual.fg,
                }}
            >
                {project.image ? (
                    <div
                        className="relative overflow-hidden rounded-[14px] border border-black/[0.06] bg-white shadow-[0_6px_20px_rgba(0,0,0,0.06)]"
                        style={{ aspectRatio: String(project.imageRatio ?? 16 / 9) }}
                    >
                        <img
                            src={project.image}
                            alt={project.imageAlt ?? `${project.title}: ${project.blurb}`}
                            loading="lazy"
                            draggable={false}
                            className="h-full w-full object-contain"
                        />
                        {project.video && (
                            <span className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
                                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-black shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-transform duration-200 group-hover:scale-105">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5">
                                        <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z" />
                                    </svg>
                                </span>
                            </span>
                        )}
                    </div>
                ) : (
                    <div className="flex aspect-[16/10] w-full flex-col justify-between p-4">
                        <span className="font-mono text-[11px] uppercase tracking-[0.08em] opacity-75">
                            {project.kind}
                        </span>
                        <div>
                            <p className="text-[28px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[32px]">
                                {project.title}
                            </p>
                            <p className="mt-1.5 text-[14px] opacity-80">
                                {project.internal ? 'Private / internal project' : project.blurb}
                            </p>
                        </div>
                    </div>
                )}
            </button>

            {/* Metadata row */}
            <div className="mt-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <span className="font-mono text-[12px] font-medium text-[#8e8d94]">
                        {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[#c4c4c6]">&middot;</span>
                    <span className="text-[12px] font-medium text-[#747474]">{project.kind}</span>
                </div>
                <span className="rounded-full bg-black/[0.05] px-2.5 py-0.5 font-mono text-[11px] text-[#707070]">
                    {project.year}
                </span>
            </div>

            <h2 className="mt-2.5 text-[22px] font-medium leading-[1.2] tracking-[-0.4px] text-black sm:text-[25px]">
                {project.title}
            </h2>
            <p className="mt-1.5 text-[15px] font-medium leading-[1.45] text-[#444444]">{project.blurb}</p>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#707070]">{project.desc}</p>
        </div>

        {/* Bottom tech chips + pill wrappers */}
        <div className="mt-5 flex flex-col gap-4 border-t border-black/[0.06] pt-4">
            <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
                {project.tech.map((t) => (
                    <li
                        key={t}
                        className="rounded-full bg-white px-2.5 py-1 text-[12px] font-medium text-[#666666] shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                    >
                        {t}
                    </li>
                ))}
            </ul>

            <div className="flex flex-wrap items-center gap-2 text-[13px] font-medium">
                <button
                    type="button"
                    onClick={onOpen}
                    className="inline-flex items-center gap-1.5 rounded-full bg-black px-4 py-1.5 text-white transition-opacity hover:opacity-80 active:scale-95"
                >
                    {project.video && (
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z" />
                        </svg>
                    )}
                    <span>{project.video ? 'Watch the product we built' : 'Preview'}</span>
                </button>
                {project.links?.map((link) => (
                    <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-black shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 hover:border-black hover:bg-black hover:text-white"
                    >
                        {link.label}
                    </a>
                ))}
                {project.internal && (
                    <span className="rounded-full bg-black/[0.05] px-3 py-1.5 text-[12px] text-[#747474]">
                        Internal
                    </span>
                )}
            </div>
        </div>
    </article>
);

export default function WorkBento() {
    const rootRef = useRef<HTMLDivElement>(null);
    const dialogRef = useRef<HTMLDialogElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [filter, setFilter] = useState<FilterId>('all');
    const [previewId, setPreviewId] = useState<string | null>(null);

    const filtered = useMemo(
        () => projects.filter((p) => matchesFilter(p, filter)),
        [filter],
    );

    useGSAP(
        () => {
            if (!rootRef.current || prefersReducedMotion()) return;
            const cards = gsap.utils.toArray<HTMLElement>('[data-work-card]', rootRef.current);
            gsap.fromTo(
                cards,
                { autoAlpha: 0, y: 20, scale: 0.985 },
                {
                    autoAlpha: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.62,
                    stagger: 0.055,
                    ease: EASE.editorial,
                    clearProps: 'transform',
                },
            );
        },
        { dependencies: [filter], scope: rootRef },
    );

    const preview = projects.find((project) => project.id === previewId && !project.video) ?? null;

    const openVideo = () => {
        dialogRef.current?.showModal();
        videoRef.current?.play().catch(() => {});
    };
    const closeVideo = () => dialogRef.current?.close();

    return (
        <section
            ref={rootRef}
            aria-label="Selected work"
            className="mx-auto mt-5 w-full max-w-[1392px] px-4 pb-[108px] sm:px-6 md:mt-[72px] md:px-4 md:pb-[120px]"
        >
            {/* Distinct header + category filter bar */}
            <div className="mb-6 flex flex-col justify-between gap-4 px-2 sm:flex-row sm:items-end">
                <div>
                    <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#747474]">
                        Selected projects &middot; {String(filtered.length).padStart(2, '0')}
                    </p>
                    <h1 className="mt-1.5 text-[28px] font-medium leading-[1.15] tracking-[-0.5px] text-black sm:text-[36px]">
                        Things I&rsquo;ve built.
                    </h1>
                </div>

                <div
                    role="tablist"
                    aria-label="Filter projects"
                    className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-black/[0.08] bg-[#f7f7f9] p-1"
                >
                    {FILTERS.map((item) => {
                        const active = item.id === filter;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => setFilter(item.id)}
                                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200 sm:px-4 sm:text-[14px] ${
                                    active
                                        ? 'bg-black text-white shadow-sm'
                                        : 'text-[#707070] hover:text-black'
                                }`}
                            >
                                {item.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Asymmetric bento layout: spotlight first item when showing All, 2-col gallery below */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {filtered.map((project, i) =>
                    filter === 'all' && i === 0 ? (
                        <SpotlightCard
                            key={project.id}
                            project={project}
                            index={i}
                            onOpen={() => (project.video ? openVideo() : setPreviewId(project.id))}
                        />
                    ) : (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            index={i}
                            onOpen={() => (project.video ? openVideo() : setPreviewId(project.id))}
                        />
                    ),
                )}
            </div>

            <PreviewDialog project={preview} onClose={() => setPreviewId(null)} />

            <dialog
                ref={dialogRef}
                aria-label="HeadRoom presentation video"
                onClose={() => videoRef.current?.pause()}
                onClick={(e) => {
                    if (e.target === dialogRef.current) closeVideo();
                }}
                className="m-auto w-[92vw] max-w-5xl overflow-visible bg-transparent p-0 backdrop:bg-black/75 backdrop:backdrop-blur-sm"
            >
                <div className="relative">
                    <button
                        type="button"
                        onClick={closeVideo}
                        aria-label="Close video"
                        className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-md hover:opacity-85 transition-opacity"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                    <video
                        ref={videoRef}
                        src={VIDEO_SRC}
                        poster={VIDEO_POSTER}
                        controls
                        playsInline
                        preload="none"
                        className="block aspect-video w-full rounded-[24px] bg-black"
                    />
                </div>
            </dialog>
        </section>
    );
}
