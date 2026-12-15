import { useEffect, useRef } from 'react';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

interface DotGridProps {
  className?: string;
}

/**
 * React-Bits #2: DotGrid
 * Subtle coordinate matrix rendered on a single canvas in the Hero background.
 * Interactive pointer ripple runs only on fine pointers with reduced motion off.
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

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const x = c * gap + 16;
          const y = r * gap + 16;
          let radius = 1.05;
          let alpha = 0.22;

          if (!reduced && isFinePointer && pointer.active) {
            const dx = pointer.x - x;
            const dy = pointer.y - y;
            const dist = Math.hypot(dx, dy);
            if (dist < radiusInfluence) {
              const t = 1 - dist / radiusInfluence;
              radius = 1.05 + t * 1.65;
              alpha = 0.22 + t * 0.45;
            }
          }

          ctx.fillStyle = `rgba(47, 209, 160, ${alpha.toFixed(3)})`;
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

    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (!reduced && isFinePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full opacity-55 ${className}`}
    />
  );
}
