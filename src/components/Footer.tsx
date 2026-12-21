import astnLogo from '@/assets/image/astn/ASTN_LOGO.webp';
import { NAV_LINKS } from '@/constants/data';

/**
 * Scrolltide 스타일의 초대형 워터마크가 포함된 다크 에디토리얼 푸터를 렌더링합니다.
 */
export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative overflow-hidden border-t border-line bg-ink-2/70 text-mist">
            <div className="page-width py-16 sm:py-20">
                <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
                    <div className="max-w-sm">
                        <a href="#home" className="inline-flex items-center gap-2.5">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-[9px] bg-surface ring-1 ring-line-strong">
                                <img
                                    src={astnLogo}
                                    alt=""
                                    width={20}
                                    height={20}
                                    className="h-5 w-5 object-contain brightness-0 invert"
                                />
                            </span>
                            <span className="font-display text-lg font-bold tracking-tight text-bone">
                                Astatine <span className="font-medium text-mist">LAB</span>
                            </span>
                        </a>
                        <p className="text-keep mt-4 text-sm leading-6 text-dim">
                            혁신적인 아이디어를 견고한 코드와 아키텍처로 구현하는 기술 솔루션 팀.
                        </p>
                    </div>

                    <div className="flex gap-16">
                        <div>
                            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
                                Navigation
                            </h4>
                            <ul className="mt-4 space-y-2.5">
                                {NAV_LINKS.map((link) => (
                                    <li key={link.href}>
                                        <a
                                            href={link.href}
                                            className="group inline-flex items-center gap-1.5 text-sm text-mist transition-colors hover:text-bone"
                                        >
                                            <span className="h-px w-0 bg-silver transition-all duration-300 group-hover:w-3" />
                                            <span>{link.label}</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Signature Giant Gradient Watermark */}
            <div
                aria-hidden="true"
                className="pointer-events-none select-none overflow-hidden px-4"
            >
                <div className="page-width">
                    <div className="bg-gradient-to-b from-white/[0.06] via-white/[0.025] to-transparent bg-clip-text text-center font-display text-[17vw] font-extrabold leading-[0.82] tracking-[-0.045em] text-transparent sm:text-[15vw]">
                        ASTATINE
                    </div>
                </div>
            </div>

            <div className="border-t border-line">
                <div className="page-width flex flex-col items-center justify-between gap-2 py-6 text-xs text-dim sm:flex-row">
                    <p>&copy; {currentYear} Astatine LAB. All rights reserved.</p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em]">
                        Engineered for reliability
                    </p>
                </div>
            </div>
        </footer>
    );
}
