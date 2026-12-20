import React, { useEffect, useRef } from 'react';

interface ClickRipple {
  x: number;
  y: number;
  born: number;
  life: number;
}

/**
 * Clean tactile click-ripple feedback (no moving wake trail):
 * Keeps the bespoke autonomous navigation cursor spotless while gliding,
 * and draws a single restrained Ocean-Blue waypoint ring on click.
 */
export const PointerEffects: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(any-hover: hover) and (any-pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ripples: ClickRipple[] = [];
    let rafId = 0;

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = ripples.length - 1; i >= 0; i--) {
        if (now - ripples[i].born > ripples[i].life) ripples.splice(i, 1);
      }

      const isDark = document.documentElement.classList.contains('dark');

      for (const r of ripples) {
        const p = (now - r.born) / r.life;
        const ease = 1 - Math.pow(1 - p, 3);
        const alpha = (1 - p) * (isDark ? 0.56 : 0.44);

        ctx.beginPath();
        ctx.arc(r.x, r.y, 5 + ease * 22, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(147, 197, 253, ${alpha.toFixed(3)})`
          : `rgba(23, 75, 120, ${alpha.toFixed(3)})`;
        ctx.lineWidth = Math.max(0.6, 1.5 * (1 - p));
        ctx.stroke();
      }

      if (ripples.length > 0) {
        rafId = window.requestAnimationFrame(draw);
      } else {
        rafId = 0;
      }
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      ripples.push({ x: e.clientX, y: e.clientY, born: performance.now(), life: 400 });
      if (!rafId) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-[9998]"
    />
  );
};
