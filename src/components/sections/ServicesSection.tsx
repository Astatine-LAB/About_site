import AnimatedSection from '@/components/AnimatedSection';
import SectionHeader from '@/components/SectionHeader';
import { SERVICES_DATA } from '@/constants/data';

/**
 * 핵심 역량 섹션을 다크 모노크롬 글래스 카드로 렌더링합니다.
 */
export default function ServicesSection() {
    return (
        <section
            id="services"
            className="relative overflow-hidden border-b border-line bg-ink py-24 sm:py-32"
        >
            <div
                aria-hidden="true"
                className="silver-glow-subtle pointer-events-none absolute inset-x-0 top-0 h-80"
            />

            <div className="page-width relative z-10">
                <AnimatedSection duration={700} variant="fade-up" className="mb-14 sm:mb-18">
                    <SectionHeader
                        align="center"
                        eyebrow="Core Competency"
                        title="Technical Excellence"
                        description="서비스의 설계, 개발, 운영까지 이어지는 기술 문제를 구조적으로 해결합니다."
                    />
                </AnimatedSection>

                <div className="grid gap-6 md:grid-cols-3">
                    {SERVICES_DATA.map((service) => (
                        <AnimatedSection
                            key={service.title}
                            delay={service.delay}
                            duration={520}
                            variant="fade-up"
                            className="h-full"
                        >
                            <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/65 p-7 backdrop-blur-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-line-strong hover:bg-surface hover:shadow-[0_24px_64px_-24px_rgba(255,255,255,0.16)]">
                                <span className="card-glow" aria-hidden="true" />

                                <div className="relative z-10 flex items-center justify-between gap-4">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-line-strong bg-ink-2 text-bone transition-all duration-300 group-hover:border-white/30 group-hover:bg-bone group-hover:text-ink">
                                        {service.icon}
                                    </div>
                                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim transition-colors group-hover:text-silver">
                                        {service.index} · {service.tag}
                                    </span>
                                </div>

                                <div className="relative z-10 mt-7 flex-1">
                                    <h3 className="font-display text-xl font-bold tracking-tight text-bone">
                                        {service.title}
                                    </h3>
                                    <p className="text-keep mt-3 text-sm leading-7 text-mist">
                                        {service.description}
                                    </p>
                                </div>

                                <div className="relative z-10 mt-7 flex flex-wrap gap-2 border-t border-line pt-5">
                                    {service.capabilities.map((capability) => (
                                        <span
                                            key={capability}
                                            className="rounded-full border border-line bg-ink-2/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-mist/85 transition-colors duration-300 group-hover:border-line-strong group-hover:text-bone"
                                        >
                                            {capability}
                                        </span>
                                    ))}
                                </div>
                            </article>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
}
