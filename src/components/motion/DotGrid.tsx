import { useEffect, useRef } from 'react';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

interface DotGridProps {
  className?: string;
}

/**
 * React-Bits #2: DotGrid
 * Subtle coordinate matrix rendered on a single canvas in the Hero background.
 * Reacts cleanly to light/dark theme switches and fine-pointer proximity.
 */
export function DotGrid({ className = '' }: DotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotionPreference();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const gap = 32;
    const pointer = { x: -9999, y: -9999, active: false };
    let rafId = 0;
    let width = 0;
    let height = 0;
    let isDark = document.documentElement.classList.contains('dark');

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const cols = Math.ceil(width / gap);
      const rows = Math.ceil(height / gap);
      const radiusInfluence = 140;
      const rgb = isDark ? '47, 209, 160' : '14, 92, 74';
      const baseAlpha = isDark ? 0.22 : 0.16;

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const x = c * gap + 16;
          const y = r * gap + 16;
          let radius = 1.05;
          let alpha = baseAlpha;

          if (!reduced && isFinePointer && pointer.active) {
            const dx = pointer.x - x;
            const dy = pointer.y - y;
            const dist = Math.hypot(dx, dy);
            if (dist < radiusInfluence) {
              const t = 1 - dist / radiusInfluence;
              radius = 1.05 + t * 1.65;
              alpha = baseAlpha + t * (isDark ? 0.45 : 0.35);
            }
          }

          ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const scheduleDraw = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        draw();
      });
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      scheduleDraw();
    };

    const onPointerLeave = () => {
      pointer.active = false;
      scheduleDraw();
    };

    const themeObserver = new MutationObserver(() => {
      const nextDark = document.documentElement.classList.contains('dark');
      if (nextDark !== isDark) {
        isDark = nextDark;
        scheduleDraw();
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (!reduced && isFinePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full opacity-60 ${className}`}
    />
  );
}
