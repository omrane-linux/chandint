import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`max-w-[66ch] ${className}`}>
      <p
        className={`font-mono-tech mb-4 flex items-center gap-2.5 ${
          dark ? 'text-[#2FD1A0]' : 'text-[var(--primary)]'
        }`}
      >
        <span
          aria-hidden="true"
          className={`inline-block size-1.5 rounded-full ${
            dark ? 'bg-[#F2B552]' : 'bg-[var(--accent)]'
          }`}
        />
        <span>{eyebrow}</span>
      </p>
      <h2
        className={`text-[clamp(2.15rem,4.4vw,3.85rem)] leading-[1.06] tracking-[-0.03em] font-medium ${
          dark ? 'text-[#F2F4F1]' : 'text-[var(--ink)]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-[1.0625rem] leading-[1.6] max-w-[62ch] ${
            dark ? 'text-[#8E9A96]' : 'text-[var(--muted)]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
