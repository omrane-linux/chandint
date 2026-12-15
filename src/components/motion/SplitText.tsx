import { Fragment } from 'react';
import { m } from 'framer-motion';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

interface Segment {
  text: string;
  italic?: boolean;
}

interface SplitTextProps {
  segments: readonly Segment[];
  className?: string;
  as?: 'h1' | 'h2' | 'p';
  delay?: number;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

/**
 * React-Bits #1: SplitText
 * Staggered editorial word-by-word reveal anchored on transform + opacity.
 * Degrades cleanly to immediate static text under prefers-reduced-motion.
 */
export function SplitText({
  segments,
  className = '',
  as: Tag = 'h1',
  delay = 0.05,
}: SplitTextProps) {
  const reduced = useReducedMotionPreference();

  const words = segments.flatMap((segment) =>
    segment.text.split(' ').map((word) => ({
      word,
      italic: Boolean(segment.italic),
    })),
  );

  if (reduced) {
    return (
      <Tag className={className}>
        {words.map((item, idx) => (
          <Fragment key={idx}>
            {idx > 0 ? ' ' : ''}
            {item.italic ? (
              <span className="font-serif-accent">{item.word}</span>
            ) : (
              item.word
            )}
          </Fragment>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {words.map((item, idx) => (
        <Fragment key={`${item.word}-${idx}`}>
          {idx > 0 ? ' ' : ''}
          <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
            <m.span
              className={`inline-block ${item.italic ? 'font-serif-accent pr-[0.04em]' : ''}`}
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{
                duration: 0.72,
                delay: delay + idx * 0.045,
                ease: EASE_EDITORIAL,
              }}
            >
              {item.word}
            </m.span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
