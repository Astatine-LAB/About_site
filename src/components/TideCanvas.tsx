import { useEffect, useRef } from 'react';

interface WaveLayer {
    amplitude: number;
    frequency: number;
    speed: number;
    yRatio: number;
    opacity: number;
    lineWidth: number;
    phase: number;
}

const WAVE_LAYERS: WaveLayer[] = [
    { amplitude: 32, frequency: 0.0022, speed: 0.00045, yRatio: 0.68, opacity: 0.24, lineWidth: 1.4, phase: 0.2 },
    { amplitude: 26, frequency: 0.0028, speed: 0.00062, yRatio: 0.74, opacity: 0.18, lineWidth: 1.15, phase: 1.4 },
    { amplitude: 38, frequency: 0.0017, speed: 0.00035, yRatio: 0.80, opacity: 0.13, lineWidth: 1.05, phase: 2.7 },
    { amplitude: 20, frequency: 0.0034, speed: 0.00075, yRatio: 0.86, opacity: 0.1, lineWidth: 0.95, phase: 4.1 },
    { amplitude: 44, frequency: 0.0014, speed: 0.00028, yRatio: 0.92, opacity: 0.07, lineWidth: 0.9, phase: 5.2 },
];

/**
 * 히어로 배경에 은은한 다크 모노크롬 실버 웨이브 흐름을 렌더링합니다.
 */
export default function TideCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) {
            return;
        }

        const context = canvas.getContext('2d');
        if (!context) {
            return;
        }

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        let width = 0;
        let height = 0;
        let frameId = 0;
        let pointerX = 0.5;
        let pointerY = 0.5;
        let smoothX = 0.5;
        let smoothY = 0.5;

        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width;
            height = rect.height;
            canvas.width = Math.max(1, Math.floor(width * dpr));
            canvas.height = Math.max(1, Math.floor(height * dpr));
            context.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const handlePointerMove = (event: PointerEvent) => {
            if (!width || !height) {
                return;
            }
            pointerX = event.clientX / window.innerWidth;
            pointerY = event.clientY / window.innerHeight;
        };

        const drawFrame = (time: number) => {
            context.clearRect(0, 0, width, height);

            smoothX += (pointerX - smoothX) * 0.04;
            smoothY += (pointerY - smoothY) * 0.04;

            const parallaxY = (smoothY - 0.5) * 28;
            const parallaxPhase = (smoothX - 0.5) * 1.1;

            for (const layer of WAVE_LAYERS) {
                const baseY = height * layer.yRatio + parallaxY * (layer.yRatio - 0.4);
                const gradient = context.createLinearGradient(0, baseY, width, baseY);
                gradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
                gradient.addColorStop(0.22, `rgba(214, 220, 230, ${layer.opacity})`);
                gradient.addColorStop(0.5, `rgba(255, 255, 255, ${layer.opacity * 1.5})`);
                gradient.addColorStop(0.78, `rgba(214, 220, 230, ${layer.opacity})`);
                gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

                context.beginPath();
                context.strokeStyle = gradient;
                context.lineWidth = layer.lineWidth;

                const step = width > 900 ? 14 : 10;
                for (let x = 0; x <= width + step; x += step) {
                    const wave1 = Math.sin(
                        x * layer.frequency + time * layer.speed + layer.phase + parallaxPhase
                    );
                    const wave2 = Math.cos(
                        x * layer.frequency * 0.52 - time * layer.speed * 0.7 + layer.phase
                    );
                    const y = baseY + (wave1 * 0.72 + wave2 * 0.28) * layer.amplitude;

                    if (x === 0) {
                        context.moveTo(x, y);
                    } else {
                        context.lineTo(x, y);
                    }
                }

                context.stroke();
            }

            if (!reducedMotion.matches) {
                frameId = window.requestAnimationFrame(drawFrame);
            }
        };

        resize();
        drawFrame(0);

        window.addEventListener('resize', resize);
        window.addEventListener('pointermove', handlePointerMove, { passive: true });

        const handleMotionChange = () => {
            window.cancelAnimationFrame(frameId);
            drawFrame(performance.now());
        };
        reducedMotion.addEventListener('change', handleMotionChange);

        return () => {
            window.cancelAnimationFrame(frameId);
            window.removeEventListener('resize', resize);
            window.removeEventListener('pointermove', handlePointerMove);
            reducedMotion.removeEventListener('change', handleMotionChange);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
        />
    );
}
