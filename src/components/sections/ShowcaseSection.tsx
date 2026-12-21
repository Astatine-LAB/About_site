import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';
import ProjectModal from '@/components/ProjectModal';
import SectionHeader from '@/components/SectionHeader';
import { PROJECTS_DATA } from '@/constants/data';
import { cn } from '@/lib/utils';
import type { ProjectItem } from '@/types';

const ALL_CATEGORY = 'All';

export default function ShowcaseSection() {
    const [activeCategory, setActiveCategory] = useState<string>(ALL_CATEGORY);
    const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

    const categories = useMemo(() => {
        const unique = Array.from(new Set(PROJECTS_DATA.map((project) => project.category)));
        return [ALL_CATEGORY, ...unique];
    }, []);

    const filteredProjects = useMemo(() => {
        if (activeCategory === ALL_CATEGORY) {
            return PROJECTS_DATA;
        }
        return PROJECTS_DATA.filter((project) => project.category === activeCategory);
    }, [activeCategory]);

    const gridColsClass =
        filteredProjects.length >= 3
            ? 'grid gap-6 md:grid-cols-2 lg:grid-cols-3'
            : 'grid gap-7 md:grid-cols-2';

    return (
        <section
            id="showcase"
            className="relative overflow-hidden bg-ink py-24 sm:py-32"
        >
            <div
                aria-hidden="true"
                className="silver-glow-subtle pointer-events-none absolute inset-x-0 top-0 h-96"
            />

            <div className="page-width relative z-10">
                <AnimatedSection duration={700} variant="fade-up">
                    <div className="mb-12 flex flex-col gap-8 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
                        <SectionHeader
                            eyebrow={`Selected Works · 0${PROJECTS_DATA.length} Archives`}
                            title="임팩트를 만들어낸 주요 프로젝트 사례입니다."
                            description="각 카드를 선택해 아키텍처 핵심 포인트와 기술 문서를 확인할 수 있습니다."
                        />

                        {/* Scrolltide-inspired pill filter bar */}
                        <div
                            role="tablist"
                            aria-label="프로젝트 카테고리 필터"
                            className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-full border border-line bg-surface/60 p-1 backdrop-blur-md"
                        >
                            {categories.map((category) => {
                                const isActive = activeCategory === category;
                                return (
                                    <button
                                        key={category}
                                        type="button"
                                        role="tab"
                                        aria-selected={isActive}
                                        onClick={() => setActiveCategory(category)}
                                        className={cn(
                                            'cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 sm:text-sm',
                                            isActive
                                                ? 'bg-bone text-ink shadow-sm'
                                                : 'text-mist hover:text-bone'
                                        )}
                                    >
                                        {category}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </AnimatedSection>

                <div className={gridColsClass}>
                    {filteredProjects.map((project) => (
                        <AnimatedSection
                            key={project.id}
                            delay={project.delay}
                            duration={520}
                            variant="fade-up"
                            className="h-full"
                        >
                            <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-line-strong hover:shadow-[0_24px_70px_-20px_rgba(255,255,255,0.18)]">
                                <span className="card-glow z-20" aria-hidden="true" />

                                {/* Stage Preview */}
                                <button
                                    type="button"
                                    onClick={() => setSelectedProject(project)}
                                    aria-label={`${project.title} 상세 보기`}
                                    className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-line bg-ink text-left focus-visible:outline-none"
                                >
                                    {project.imageStyle === 'banner' ? (
                                        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-ink">
                                            <img
                                                src={project.imgSrc}
                                                alt=""
                                                aria-hidden="true"
                                                decoding="async"
                                                className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl saturate-50 transition-opacity duration-500 group-hover:opacity-50"
                                            />
                                            <img
                                                src={project.imgSrc}
                                                alt={project.alt}
                                                decoding="async"
                                                className="relative z-[1] max-h-[82%] w-[92%] rounded-xl object-contain shadow-[0_18px_50px_rgba(0,0,0,0.65)] ring-1 ring-white/10 saturate-[0.88] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] group-hover:saturate-100"
                                            />
                                            <div
                                                aria-hidden="true"
                                                className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-ink-2/90 via-transparent to-black/25"
                                            />
                                        </div>
                                    ) : (
                                        <div className="stage-grid relative flex h-full w-full items-center justify-center bg-ink">
                                            <div
                                                aria-hidden="true"
                                                className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.13),transparent_64%)] transition-opacity duration-500 group-hover:opacity-100"
                                            />
                                            <div className="relative flex h-32 w-32 items-center justify-center rounded-2xl bg-bone p-5 shadow-[0_20px_50px_rgba(0,0,0,0.75)] ring-1 ring-white/20 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] sm:h-36 sm:w-36">
                                                <img
                                                    src={project.imgSrc}
                                                    alt={project.alt}
                                                    decoding="async"
                                                    className="h-full w-full object-contain"
                                                />
                                            </div>
                                            <div
                                                aria-hidden="true"
                                                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink-2/90 to-transparent"
                                            />
                                        </div>
                                    )}

                                    {/* Floating Top Metadata */}
                                    <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 p-4">
                                        <span className="rounded-full border border-white/12 bg-ink/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-silver backdrop-blur-md">
                                            {project.index} · {project.category}
                                        </span>
                                        <span className="rounded-full border border-white/15 bg-surface/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-bone backdrop-blur-md">
                                            {project.status}
                                        </span>
                                    </div>

                                    {/* Scrolltide-style Hover Preview Pill */}
                                    <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-4">
                                        <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-full border border-white/15 bg-ink/80 px-3.5 py-1.5 text-xs font-medium text-bone opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                            <span>자세히 보기</span>
                                            <ArrowRight size={13} aria-hidden="true" />
                                        </span>
                                    </div>
                                </button>

                                {/* Editorial Content */}
                                <div className="relative z-10 flex flex-1 flex-col p-6 sm:p-7">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h3 className="font-display text-2xl font-bold tracking-tight text-bone transition-colors group-hover:text-white">
                                                {project.title}
                                            </h3>
                                            <p className="text-keep mt-2.5 text-sm leading-7 text-mist">
                                                {project.summary}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Tech Stack Chips */}
                                    <div className="mt-5 flex flex-wrap gap-1.5">
                                        {project.techStack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="rounded-full border border-line bg-surface/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-mist/85 transition-colors duration-300 group-hover:border-line-strong group-hover:text-bone"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Actions */}
                                    <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
                                        <button
                                            type="button"
                                            onClick={() => setSelectedProject(project)}
                                            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-surface/80 px-4 py-2 text-xs font-medium text-bone transition-all duration-200 hover:border-white/35 hover:bg-surface-2"
                                        >
                                            <Layers size={14} aria-hidden="true" />
                                            <span>Overview</span>
                                        </button>

                                        {project.buttons.map((button) => (
                                            <a
                                                key={button.url}
                                                href={button.url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-2 rounded-full bg-bone px-4 py-2 text-xs font-semibold text-ink transition-all duration-300 hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.22)]"
                                            >
                                                {button.icon}
                                                <span>{button.text}</span>
                                                <ArrowUpRight size={14} aria-hidden="true" />
                                                <span className="sr-only"> (새 탭)</span>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </article>
                        </AnimatedSection>
                    ))}
                </div>
            </div>

            <ProjectModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </section>
    );
}
