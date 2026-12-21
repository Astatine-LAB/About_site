import { ArrowDown, ArrowRight } from 'lucide-react';
import TideCanvas from '@/components/TideCanvas';

/**
 * Scrolltide 스타일의 다크 모노크롬 + 실버 글로우 히어로 섹션을 렌더링합니다.
 */
export default function HeroSection() {
    return (
        <section
            id="home"
            className="relative isolate flex min-h-[min(84svh,800px)] items-center justify-center overflow-hidden bg-ink pt-20"
        >
            {/* Ambient obsidian layers, silver radial aura & animated wave contour */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="silver-glow absolute inset-0" />
                <div className="hero-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(65%_58%_at_50%_40%,black,transparent_80%)]" />
                <TideCanvas />
                <div className="absolute inset-0 bg-[radial-gradient(48%_40%_at_50%_44%,rgba(7,8,10,0.42),transparent_72%)]" />
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
            </div>

            <div className="page-width relative z-10 flex flex-col items-center py-20 text-center sm:py-24">
                <div className="animate-hero-in" style={{ animationDelay: '0ms' }}>
                    <a
                        href="#showcase"
                        className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/75 px-4 py-1.5 text-xs text-mist backdrop-blur-md transition-all duration-300 hover:border-line-strong hover:text-bone hover:shadow-[0_0_24px_rgba(255,255,255,0.1)]"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-silver opacity-65" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-bone" />
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                            Astatine LAB · Engineering Studio
                        </span>
                        <ArrowRight
                            size={13}
                            aria-hidden="true"
                            className="text-dim transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-bone"
                        />
                    </a>
                </div>

                <div
                    className="animate-hero-in mt-7 max-w-4xl"
                    style={{ animationDelay: '60ms' }}
                >
                    <h1 className="font-display text-[clamp(2.75rem,8vw,5.6rem)] font-extrabold leading-[0.96] tracking-[-0.04em] text-bone">
                        <span className="block">Engineering systems</span>
                        <span className="mt-1 block">
                            built to{' '}
                            <span className="text-silver-gradient">endure.</span>
                        </span>
                    </h1>
                </div>

                <div
                    className="animate-hero-in mt-7 max-w-2xl"
                    style={{ animationDelay: '110ms' }}
                >
                    <p className="text-keep text-base leading-relaxed text-mist sm:text-lg sm:leading-8">
                        아이디어를 견고한 아키텍처와 운영 가능한 코드로 구현합니다.
                        <br className="hidden sm:inline" />
                        고성능 애플리케이션 설계부터 인프라 최적화까지, 본질적인 기술 문제를 해결합니다.
                    </p>
                </div>

                <div
                    className="animate-hero-in mt-10 flex flex-col items-center gap-3 sm:flex-row"
                    style={{ animationDelay: '160ms' }}
                >
                    <a
                        href="#showcase"
                        className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-bone px-7 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:bg-white hover:shadow-[0_0_32px_rgba(255,255,255,0.28)]"
                    >
                        <span
                            aria-hidden="true"
                            className="absolute inset-0 bg-white opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-30"
                        />
                        <span className="relative">프로젝트 아카이브 보기</span>
                        <ArrowRight
                            size={16}
                            aria-hidden="true"
                            className="relative transition-transform duration-300 group-hover:translate-x-0.5"
                        />
                    </a>
                    <a
                        href="#services"
                        className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/60 px-7 py-3.5 text-sm font-medium text-bone backdrop-blur-md transition-all duration-300 hover:border-white/30 hover:bg-surface-2"
                    >
                        핵심 역량 살펴보기
                    </a>
                </div>

                <div
                    className="animate-hero-in mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-dim"
                    style={{ animationDelay: '210ms' }}
                >
                    <span>01 Architecture</span>
                    <span aria-hidden="true" className="text-white/15">
                        /
                    </span>
                    <span>02 Performance</span>
                    <span aria-hidden="true" className="text-white/15">
                        /
                    </span>
                    <span>03 Infrastructure</span>
                </div>
            </div>

            <a
                href="#services"
                aria-label="핵심 역량 섹션으로 이동"
                className="animate-float-slow absolute bottom-7 left-1/2 z-10 -translate-x-1/2 rounded-full border border-line bg-surface/60 p-2.5 text-mist backdrop-blur-md transition-colors hover:border-line-strong hover:text-bone"
            >
                <ArrowDown size={15} aria-hidden="true" />
            </a>
        </section>
    );
}
