import { type ReactNode, useRef } from 'react';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * React-Bits #4: SpotlightCard
 * Hairline bento container with a subtle pointer-tracking radial sheen (no React re-renders).
 */
export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotionPreference();

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
    cardRef.current.style.setProperty('--spot-opacity', '1');
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--spot-opacity', '0');
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`panel-hairline relative overflow-hidden rounded-[24px] transition-colors duration-300 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: 'var(--spot-opacity, 0)',
          background:
            'radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), var(--spot-glow), transparent 72%)',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
