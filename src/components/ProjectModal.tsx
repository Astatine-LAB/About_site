import { useEffect, useRef } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import type { ProjectItem } from '@/types';

interface ProjectModalProps {
    project: ProjectItem | null;
    onClose: () => void;
}

/**
 * 선택한 프로젝트의 상세 아키텍처 개요와 문서 링크를 표시하는 모달입니다.
 */
export default function ProjectModal({ project, onClose }: ProjectModalProps) {
    const closeButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!project) {
            return;
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeButtonRef.current?.focus();

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [project, onClose]);

    if (!project) {
        return null;
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
            <div
                aria-hidden="true"
                onClick={onClose}
                className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            <div className="animate-modal-in relative z-10 max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line-strong bg-ink-2 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.9)]">
                {/* Visual Stage */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-line bg-ink">
                    {project.imageStyle === 'banner' ? (
                        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-ink">
                            <img
                                src={project.imgSrc}
                                alt=""
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl saturate-50"
                            />
                            <img
                                src={project.imgSrc}
                                alt={project.alt}
                                className="relative z-[1] max-h-[80%] w-[90%] rounded-xl object-contain shadow-[0_20px_50px_rgba(0,0,0,0.7)] ring-1 ring-white/15"
                            />
                            <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-ink-2 via-transparent to-black/25" />
                        </div>
                    ) : (
                        <div className="stage-grid relative flex h-full w-full items-center justify-center bg-ink">
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_65%)]"
                            />
                            <div className="relative flex h-32 w-32 items-center justify-center rounded-2xl bg-bone p-5 shadow-[0_24px_60px_rgba(0,0,0,0.75)] ring-1 ring-white/25 sm:h-40 sm:w-40">
                                <img
                                    src={project.imgSrc}
                                    alt={project.alt}
                                    className="h-full w-full object-contain"
                                />
                            </div>
                        </div>
                    )}

                    <button
                        ref={closeButtonRef}
                        type="button"
                        onClick={onClose}
                        aria-label="프로젝트 상세 닫기"
                        className="absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-ink/80 text-bone backdrop-blur-md transition-colors hover:border-white/35 hover:bg-surface"
                    >
                        <X size={18} />
                    </button>

                    <div className="absolute bottom-4 left-5 flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-white/15 bg-ink/80 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-silver backdrop-blur-md">
                            {project.index} · {project.category}
                        </span>
                        <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-bone backdrop-blur-md">
                            {project.status}
                        </span>
                    </div>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-8">
                    <h3
                        id="project-modal-title"
                        className="font-display text-2xl font-bold tracking-tight text-bone sm:text-3xl"
                    >
                        {project.title}
                    </h3>
                    <p className="text-keep mt-3 text-sm leading-7 text-mist sm:text-base sm:leading-7">
                        {project.description}
                    </p>

                    <div className="mt-7 border-t border-line pt-6">
                        <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
                            Key Highlights
                        </h4>
                        <ul className="mt-4 space-y-3">
                            {project.highlights.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-start gap-3 text-sm leading-6 text-silver"
                                >
                                    <CheckCircle2
                                        size={16}
                                        aria-hidden="true"
                                        className="mt-1 shrink-0 text-mist"
                                    />
                                    <span className="text-keep">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="mt-7 border-t border-line pt-6">
                        <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
                            Tech &amp; Focus
                        </h4>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {project.techStack.map((tech) => (
                                <span
                                    key={tech}
                                    className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] text-silver"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
                        <div className="flex flex-wrap gap-2.5">
                            {project.buttons.map((button) => (
                                <a
                                    key={button.url}
                                    href={button.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 rounded-full bg-bone px-5 py-2.5 text-sm font-semibold text-ink transition-all duration-300 hover:bg-white hover:shadow-[0_0_24px_rgba(255,255,255,0.25)]"
                                >
                                    {button.icon}
                                    <span>{button.text}</span>
                                    <ArrowUpRight size={15} aria-hidden="true" />
                                    <span className="sr-only"> (새 탭)</span>
                                </a>
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={onClose}
                            className="cursor-pointer rounded-full border border-line-strong px-4 py-2 text-xs font-medium text-mist transition-colors hover:border-white/30 hover:text-bone"
                        >
                            닫기
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
