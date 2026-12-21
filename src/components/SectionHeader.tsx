import { cn } from '@/lib/utils';

type SectionHeaderAlign = 'left' | 'center';

interface SectionHeaderProps {
    eyebrow: string;
    title: string;
    description?: string;
    align?: SectionHeaderAlign;
    className?: string;
}

const alignmentClassNames: Record<SectionHeaderAlign, string> = {
    left: 'text-left',
    center: 'mx-auto text-center',
};

/**
 * 다크 모노크롬 에디토리얼 톤의 섹션 헤더 블록을 렌더링합니다.
 */
export default function SectionHeader({
    eyebrow,
    title,
    description,
    align = 'left',
    className,
}: SectionHeaderProps) {
    return (
        <div
            className={cn(
                'max-w-3xl',
                alignmentClassNames[align],
                className
            )}
        >
            <div
                className={cn(
                    'mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface/65 px-3 py-1 backdrop-blur-sm',
                    align === 'center' && 'mx-auto'
                )}
            >
                <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-silver shadow-[0_0_8px_rgba(255,255,255,0.75)]"
                />
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-silver">
                    {eyebrow}
                </p>
            </div>
            <h2 className="text-keep font-display text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-bone sm:text-4xl lg:text-[2.75rem]">
                {title}
            </h2>
            {description ? (
                <p className="text-keep mt-4 text-base leading-7 text-mist sm:text-lg">
                    {description}
                </p>
            ) : null}
        </div>
    );
}
