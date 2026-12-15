import { useRef } from 'react';
import {
  m,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

interface ScrollVelocityProps {
  items: readonly string[];
  baseVelocity?: number;
}

function wrapPercent(min: number, max: number, v: number): number {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

/**
 * React-Bits #3: ScrollVelocity
 * Slim trade-corridor band whose horizontal drift accelerates gently with scroll velocity.
 * Pauses on hover/focus and renders statically under prefers-reduced-motion.
 */
export function ScrollVelocity({ items, baseVelocity = -1.6 }: ScrollVelocityProps) {
  const reduced = useReducedMotionPreference();
  const baseX = useMotionValue(0);
  const pausedRef = useRef(false);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3.5], {
    clamp: false,
  });
  const x = useTransform(baseX, (v) => `${wrapPercent(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduced || pausedRef.current) return;
    const clampedDelta = Math.min(delta, 50);
    const moveBy = baseVelocity * (clampedDelta / 1000);
    const boost = Math.min(Math.abs(velocityFactor.get()), 4);
    const direction = baseVelocity < 0 ? -1 : 1;
    baseX.set(baseX.get() + moveBy + direction * boost * (clampedDelta / 1000));
  });

  if (reduced) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-3.5 px-4">
        {items.map((item) => (
          <span
            key={item}
            className="font-mono-tech text-[var(--muted)] whitespace-nowrap"
          >
            {item}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      className="relative overflow-hidden py-3.5 select-none"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
    >
      <m.div
        style={{ x }}
        className="flex w-max items-center will-change-transform"
      >
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1 ? 'true' : undefined}
            className="flex shrink-0 items-center gap-8 pr-8"
          >
            {items.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex items-center gap-8 font-mono-tech text-[var(--muted)] whitespace-nowrap"
              >
                <span>{item}</span>
                <span
                  aria-hidden="true"
                  className="inline-block size-1.5 rounded-full bg-[var(--accent)]"
                />
              </span>
            ))}
          </div>
        ))}
      </m.div>
    </div>
  );
}
