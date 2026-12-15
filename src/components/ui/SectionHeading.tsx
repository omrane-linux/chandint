import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`max-w-[66ch] ${className}`}>
      <p className="font-mono-tech mb-4 flex items-center gap-2.5 text-[var(--primary)]">
        <span
          aria-hidden="true"
          className="inline-block size-1.5 rounded-full bg-[var(--accent)]"
        />
        <span>{eyebrow}</span>
      </p>
      <h2 className="text-[clamp(2.15rem,4.4vw,3.85rem)] leading-[1.06] tracking-[-0.03em] font-medium text-[var(--ink)]">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-[1.0625rem] leading-[1.6] max-w-[62ch] text-[var(--muted)]">
          {description}
        </p>
      )}
    </div>
  );
}
