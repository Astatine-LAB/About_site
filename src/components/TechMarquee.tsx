import { TECH_MARQUEE_ITEMS } from '@/constants/data';

/**
 * 핵심 기술 키워드를 무한 가로 스크롤 리본으로 표시합니다.
 */
export default function TechMarquee() {
    const repeatedItems = [...TECH_MARQUEE_ITEMS, ...TECH_MARQUEE_ITEMS];

    return (
        <div
            aria-label="Core technologies"
            className="marquee-track relative overflow-hidden border-y border-line bg-ink-2/70 py-5"
        >
            <div
                className="flex w-max animate-marquee items-center whitespace-nowrap"
                style={{
                    maskImage:
                        'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
                    WebkitMaskImage:
                        'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
                }}
            >
                {repeatedItems.map((item, idx) => (
                    <span
                        key={`${item}-${idx}`}
                        className="inline-flex items-center font-mono text-xs uppercase tracking-[0.22em] text-mist/75 transition-colors hover:text-bone sm:text-[13px]"
                    >
                        <span>{item}</span>
                        <span
                            aria-hidden="true"
                            className="mx-9 text-[10px] text-white/25"
                        >
                            ✦
                        </span>
                    </span>
                ))}
            </div>
        </div>
    );
}
