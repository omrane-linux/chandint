import { type ReactNode, useRef } from 'react';
import { Link } from 'react-router-dom';
import { m, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

interface BaseProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'dark-outline';
  magnetic?: boolean;
  showArrow?: boolean;
  className?: string;
}

type ButtonAsLink = BaseProps & {
  to: string;
  href?: never;
  onClick?: () => void;
  type?: never;
  disabled?: never;
};

type ButtonAsExternal = BaseProps & {
  href: string;
  target?: string;
  rel?: string;
  to?: never;
  onClick?: () => void;
  type?: never;
  disabled?: never;
};

type ButtonAsButton = BaseProps & {
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: () => void;
  to?: never;
  href?: never;
};

export type ButtonProps = ButtonAsLink | ButtonAsExternal | ButtonAsButton;

export function Button({
  children,
  variant = 'primary',
  magnetic = false,
  showArrow = true,
  className = '',
  ...rest
}: ButtonProps) {
  const reduced = useReducedMotionPreference();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 20 });
  const sy = useSpring(my, { stiffness: 220, damping: 20 });

  const enableMagnetic = magnetic && !reduced;

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enableMagnetic || e.pointerType !== 'mouse' || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    mx.set(offsetX * 0.14);
    my.set(offsetY * 0.18);
  };

  const onPointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const baseStyles =
    'group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-[11px] px-5 py-3 text-[0.9375rem] font-medium tracking-[-0.01em] transition-[background-color,color,border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed';

  const variantStyles = {
    primary:
      'bg-[var(--primary)] text-[var(--primary-ink)] hover:brightness-110',
    secondary:
      'border border-[var(--line)] bg-[var(--surface)]/80 text-[var(--ink)] hover:border-[var(--primary)] hover:text-[var(--primary)]',
    'dark-outline':
      'border border-[var(--line)] bg-[var(--surface)]/80 text-[var(--ink)] hover:border-[var(--primary)] hover:text-[var(--primary)]',
  }[variant];

  const innerContent = (
    <>
      <span className="inline-flex items-center gap-2.5">{children}</span>
      {showArrow && (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.75}
        />
      )}
    </>
  );

  const classes = `${baseStyles} ${variantStyles} ${className}`;

  const control =
    'to' in rest && rest.to ? (
      <Link to={rest.to} viewTransition onClick={rest.onClick} className={classes}>
        {innerContent}
      </Link>
    ) : 'href' in rest && rest.href ? (
      <a
        href={rest.href}
        target={rest.target}
        rel={rest.rel}
        onClick={rest.onClick}
        className={classes}
      >
        {innerContent}
      </a>
    ) : (
      <button
        type={rest.type ?? 'button'}
        disabled={rest.disabled}
        onClick={rest.onClick}
        className={classes}
      >
        {innerContent}
      </button>
    );

  if (!enableMagnetic) {
    return control;
  }

  return (
    <m.div
      ref={wrapperRef}
      style={{ x: sx, y: sy }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="inline-block"
    >
      {control}
    </m.div>
  );
}
