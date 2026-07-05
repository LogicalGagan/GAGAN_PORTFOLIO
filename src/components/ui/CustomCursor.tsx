import { useEffect, useRef } from 'react';

export function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let animationFrameId: number;
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let currentX = mouseX;
        let currentY = mouseY;

        const updateMousePosition = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            const target = e.target as HTMLElement;
            const isHover = !!target.closest('a, button, input, textarea, [role="button"]');

            if (ringRef.current) {
                if (isHover) {
                    ringRef.current.style.transform = 'scale(1.5) rotate(45deg)';
                    ringRef.current.style.color = 'var(--color-primary)';
                } else {
                    ringRef.current.style.transform = 'scale(1) rotate(0deg)';
                    ringRef.current.style.color = '#ffffff';
                }
            }
        };

        const render = () => {
            // Apply linear interpolation (lerp) for smooth trailing effect
            currentX += (mouseX - currentX) * 0.15;
            currentY += (mouseY - currentY) * 0.15;

            if (cursorRef.current) {
                cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
            }
            animationFrameId = requestAnimationFrame(render);
        };

        window.addEventListener('mousemove', updateMousePosition);
        render();

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <div
            ref={cursorRef}
            className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-screen flex items-center justify-center will-change-transform"
        >
            {/* Space Targeting Reticle */}
            <div 
                ref={ringRef}
                className="relative flex items-center justify-center text-white transition-all duration-300 ease-out"
                style={{ transformStyle: 'preserve-3d' }}
            >
                {/* Center dot */}
                <div className="absolute w-1 h-1 bg-current rounded-full" />

                {/* Outer targeting ring */}
                <div className="absolute w-8 h-8 border border-current opacity-40 rounded-full" />

                {/* Crosshairs */}
                <div className="absolute w-12 h-px bg-current opacity-40" />
                <div className="absolute h-12 w-px bg-current opacity-40" />
            </div>
        </div>
    );
}
