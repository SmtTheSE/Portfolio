import { useEffect, useId, useRef, useState } from 'react';
import { shotsFor, type Project } from '../data/projects';
import { EASE, gsap, prefersReducedMotion, useGSAP } from '../lib/gsap';

type Props = {
    project: Project | null;
    onClose: () => void;
};

const PreviewDialog = ({ project, onClose }: Props) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const shotImgRef = useRef<HTMLImageElement>(null);
    const titleId = useId();
    const [index, setIndex] = useState(0);
    const shots = project ? shotsFor(project) : [];
    const shot = shots[index];

    useEffect(() => {
        setIndex(0);
    }, [project?.id]);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (project && !dialog.open) dialog.showModal();
        if (!project && dialog.open) dialog.close();
    }, [project]);

    useGSAP(
        () => {
            if (!project || !dialogRef.current || prefersReducedMotion()) return;
            gsap.fromTo(
                dialogRef.current,
                { autoAlpha: 0, y: 24, scale: 0.97 },
                { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, ease: EASE.editorial },
            );
        },
        { dependencies: [project?.id] },
    );

    useGSAP(
        () => {
            if (!shot || !shotImgRef.current || prefersReducedMotion()) return;
            gsap.fromTo(
                shotImgRef.current,
                { autoAlpha: 0.2, scale: 1.02 },
                { autoAlpha: 1, scale: 1, duration: 0.45, ease: EASE.editorial },
            );
        },
        { dependencies: [shot?.src] },
    );

    const step = (delta: number) => {
        if (shots.length < 2) return;
        setIndex((current) => (current + delta + shots.length) % shots.length);
    };

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            onClose={onClose}
            onClick={(event) => {
                if (event.target === dialogRef.current) dialogRef.current?.close();
            }}
            onKeyDown={(event) => {
                if (event.target instanceof HTMLVideoElement) return;
                if (event.key === 'ArrowRight') {
                    event.preventDefault();
                    step(1);
                } else if (event.key === 'ArrowLeft') {
                    event.preventDefault();
                    step(-1);
                }
            }}
            className="m-auto w-[min(92vw,64rem)] max-h-[92vh] overflow-y-auto rounded-[32px] border border-black/10 bg-white p-0 text-black shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop:bg-black/60 backdrop:backdrop-blur-sm"
        >
            {project && (
                <div className="flex flex-col">
                    <div className="flex items-start justify-between gap-4 border-b border-black/[0.06] px-6 py-5 md:px-8">
                        <div className="min-w-0">
                            <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#747474]">
                                {project.year} &middot; {project.kind}
                            </p>
                            <h2 id={titleId} className="mt-1 text-[26px] font-medium leading-[1.15] tracking-[-0.4px] text-black md:text-[32px]">
                                {project.title}
                            </h2>
                        </div>
                        <button
                            type="button"
                            onClick={() => dialogRef.current?.close()}
                            aria-label="Close preview"
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-black/10 text-black transition-colors hover:border-black hover:bg-black hover:text-white"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    </div>

                    {project.board ? (
                        <div className="flex flex-col gap-4 bg-[#f7f7f9] px-5 py-5 md:px-8">
                            <ul className="grid grid-cols-2 gap-3 md:grid-cols-4" aria-label="Key figures">
                                {project.board.kpis.map((kpi) => (
                                    <li key={kpi.label} className="rounded-[20px] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                                        <p className="text-[22px] font-semibold leading-none tracking-[-0.03em] text-black md:text-[26px]">{kpi.value}</p>
                                        <p className="mt-2 text-[11px] font-medium uppercase leading-snug tracking-[0.04em] text-[#747474]">{kpi.label}</p>
                                    </li>
                                ))}
                            </ul>
                            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {project.board.cards.map((card) => (
                                    <li key={card.title} className="flex flex-col overflow-hidden rounded-[20px] bg-white shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
                                        <img src={card.src} alt={card.alt} className="block w-full bg-white object-contain" />
                                        <div className="flex flex-col gap-1 px-4 py-3.5">
                                            <h3 className="text-[15px] font-medium leading-tight text-black">{card.title}</h3>
                                            <p className="text-[13px] leading-snug text-[#707070]">{card.takeaway}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ) : shot ? (
                        <div className="relative bg-[#f7f7f9] p-4 sm:p-6">
                            <img ref={shotImgRef} src={shot.src} alt={shot.alt} className="mx-auto block max-h-[min(54vh,520px)] w-full rounded-[16px] object-contain will-change-transform" />
                            {shots.length > 1 && (
                                <div className="mt-4 flex items-center justify-center gap-4">
                                    <button
                                        type="button"
                                        onClick={() => step(-1)}
                                        aria-label="Previous screenshot"
                                        className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-black/10 bg-white text-black hover:border-black hover:bg-black hover:text-white transition-colors"
                                    >
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <path d="M15 18 9 12l6-6" />
                                        </svg>
                                    </button>
                                    <p className="text-[13px] font-medium text-[#747474]" aria-live="polite">
                                        {index + 1} / {shots.length}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => step(1)}
                                        aria-label="Next screenshot"
                                        className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-black/10 bg-white text-black hover:border-black hover:bg-black hover:text-white transition-colors"
                                    >
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <path d="m9 18 6-6-6-6" />
                                        </svg>
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div
                            className="flex min-h-[240px] flex-col items-start justify-end gap-3 px-6 py-8 md:px-8"
                            style={{ backgroundColor: project.visual.bg, color: project.visual.fg }}
                        >
                            <p className="text-[12px] font-medium uppercase tracking-[0.08em] opacity-80">No public screenshot</p>
                            <p className="max-w-[46ch] text-[26px] font-medium leading-[1.1] tracking-[-0.03em] md:text-[32px]">{project.blurb}</p>
                            <p className="max-w-[52ch] text-[15px] leading-[1.55] opacity-90">
                                There is no live deployment and no screenshot in the repository. This panel is a description of the work, not a picture of it.
                            </p>
                        </div>
                    )}

                    <div className="flex flex-col gap-4 px-6 py-6 md:px-8">
                        <div className="flex flex-wrap items-center gap-3 text-[14px]">
                            {project.links?.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="pill-btn inline-flex items-center px-4 py-2 font-medium text-black"
                                >
                                    {link.label}
                                </a>
                            ))}
                            {project.internal && (
                                <span className="inline-flex items-center gap-2 rounded-full bg-black/[0.05] px-3.5 py-2 text-[12px] font-medium uppercase tracking-[0.06em] text-[#747474]">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <rect x="4" y="11" width="16" height="10" rx="1" />
                                        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                                    </svg>
                                    Private / internal project
                                </span>
                            )}
                        </div>
                        <p className="max-w-[68ch] text-[16px] leading-[1.65] text-[#707070]">{project.desc}</p>
                        <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
                            {project.tech.map((item) => (
                                <li key={item} className="rounded-full bg-[#f7f7f9] px-3 py-1 text-[12px] font-medium text-[#707070]">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </dialog>
    );
};

export default PreviewDialog;
