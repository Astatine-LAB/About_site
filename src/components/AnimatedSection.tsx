import type { ReactNode } from 'react';
import useIntersectionObserver from '@/hooks/useIntersectionObserver';
import { cn } from '@/lib/utils';

type AnimatedSectionVariant =
    | 'fade-up'
    | 'slide-left'
    | 'slide-right'
    | 'zoom'
    | 'block';

interface AnimatedSectionProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    duration?: number;
    rootMargin?: string;
    threshold?: number;
    variant?: AnimatedSectionVariant;
}

const animationClassNames: Record<
    AnimatedSectionVariant,
    {
        hidden: string;
        visible: string;
    }
> = {
    'fade-up': {
        hidden: 'translate-y-6 opacity-0',
        visible: 'translate-y-0 opacity-100',
    },
    'slide-left': {
        hidden: 'translate-x-8 opacity-0',
        visible: 'translate-x-0 opacity-100',
    },
    'slide-right': {
        hidden: '-translate-x-8 opacity-0',
        visible: 'translate-x-0 opacity-100',
    },
    zoom: {
        hidden: 'translate-y-5 scale-[0.97] opacity-0',
        visible: 'translate-y-0 scale-100 opacity-100',
    },
    block: {
        hidden: 'translate-y-6 scale-[0.98] opacity-0',
        visible: 'translate-y-0 scale-100 opacity-100',
    },
};

/**
 * 뷰포트에 진입한 콘텐츠를 부드러운 스크롤 애니메이션으로 노출합니다.
 */
export default function AnimatedSection({
    children,
    className,
    delay = 0,
    duration = 520,
    rootMargin = '0px 0px -4% 0px',
    threshold = 0.05,
    variant = 'fade-up',
}: AnimatedSectionProps) {
    const [ref, isVisible] = useIntersectionObserver({ threshold, rootMargin });
    const animationClasses = animationClassNames[variant];

    return (
        <div
            ref={ref}
            className={cn(
                'transform-gpu transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none',
                isVisible ? animationClasses.visible : animationClasses.hidden,
                className
            )}
            style={{
                transitionDelay: `${delay}ms`,
                transitionDuration: `${duration}ms`,
            }}
        >
            {children}
        </div>
    );
}
