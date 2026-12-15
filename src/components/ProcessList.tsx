import { useEffect, useRef, useState } from 'react';
import { m } from 'framer-motion';
import { APPROACH_STEPS, ORDER_STEPS } from '../data/trade';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { Button } from './ui/Button';
import { SITE_CONFIG } from '../constants/site';

/**
 * Six-step ordered sequence used on Home (never a generic 3-card row).
 */
export function BusinessApproachSequence() {
  const reduced = useReducedMotionPreference();

  return (
    <ol className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
      {APPROACH_STEPS.map((item, idx) => (
        <m.li
          key={item.index}
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.48,
            delay: reduced ? 0 : idx * 0.04,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="group grid grid-cols-1 gap-3 py-6 sm:grid-cols-[72px_1fr_auto] sm:items-baseline sm:gap-6 sm:py-7"
        >
          <span className="font-mono-tech text-[var(--primary)]">{item.index}</span>
          <div>
            <h3 className="text-[1.25rem] sm:text-[1.375rem] font-medium tracking-[-0.02em] text-[var(--ink)]">
              {item.title}
            </h3>
            <p className="mt-1.5 text-[0.96875rem] leading-[1.6] text-[var(--muted)] max-w-[58ch]">
              {item.summary}
            </p>
          </div>
          <span className="font-mono-tech self-start rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-[var(--muted)] sm:self-center">
            {item.focusTag}
          </span>
        </m.li>
      ))}
    </ol>
  );
}

/**
 * Scroll-pinned stepper on desktop (>= 1024px) for /how-to-order.
 * Degrades cleanly to a stacked timeline on mobile and under prefers-reduced-motion.
 */
export function OrderingStepper() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);
  const reduced = useReducedMotionPreference();

  useEffect(() => {
    if (reduced) return;

    const elements = stepRefs.current.filter((el): el is HTMLLIElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const idxAttr = visible[0].target.getAttribute('data-step-index');
          if (idxAttr !== null) {
            setActiveIndex(Number(idxAttr));
          }
        }
      },
      {
        rootMargin: '-28% 0px -42% 0px',
        threshold: [0.1, 0.4, 0.7],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [reduced]);

  const activeStep = ORDER_STEPS[activeIndex] ?? ORDER_STEPS[0];
  const progressPercent = ((activeIndex + 1) / ORDER_STEPS.length) * 100;

  const scrollToStep = (idx: number) => {
    setActiveIndex(idx);
    const target = stepRefs.current[idx];
    if (target) {
      target.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-14">
      {/* Sticky left progress stage on desktop */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="panel-hairline rounded-[24px] bg-[var(--surface)] p-7 sm:p-9">
          <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
            <span className="font-mono-tech text-[var(--primary)]">
              Ordering Sequence
            </span>
            <span className="font-mono-tech text-[var(--muted)]">
              Step {activeStep.step} / 0{ORDER_STEPS.length}
            </span>
          </div>

          <div
            aria-hidden="true"
            className="mt-5 h-1 w-full overflow-hidden rounded-full bg-[var(--surface-2)]"
          >
            <div
              className="h-full rounded-full bg-[var(--primary)] transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <p
            aria-hidden="true"
            className="mt-6 text-[4.5rem] leading-none font-medium tracking-[-0.05em] text-[var(--primary)] tabular-nums-tech"
          >
            {activeStep.step}
          </p>

          <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-[var(--ink)]">
            {activeStep.title}
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-[var(--muted)]">
            {activeStep.description}
          </p>

          {/* Step quick selector */}
          <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Jump to order step">
            {ORDER_STEPS.map((step, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => scrollToStep(idx)}
                  aria-pressed={selected}
                  className={`min-h-11 rounded-[10px] border px-3.5 py-2 font-mono-tech transition-colors ${
                    selected
                      ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-ink)]'
                      : 'border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:border-[var(--primary)] hover:text-[var(--ink)]'
                  }`}
                >
                  {step.step}
                </button>
              );
            })}
          </div>

          <div className="mt-8 border-t border-[var(--line)] pt-6">
            <Button
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full"
            >
              Start Step 01 on WhatsApp
            </Button>
          </div>
        </div>
      </div>

      {/* Scrollable step stack */}
      <ol className="space-y-6">
        {ORDER_STEPS.map((step, idx) => {
          const isActive = idx === activeIndex;
          return (
            <li
              key={step.step}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              data-step-index={idx}
              className={`panel-hairline rounded-[24px] p-7 sm:p-9 transition-[background-color,border-color] duration-300 ${
                isActive
                  ? 'border-[var(--primary)] bg-[var(--surface)]'
                  : 'bg-[var(--surface)]/75'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[var(--primary)]">
                  Step {step.step}
                </span>
                <span className="font-mono-tech text-[var(--muted)]">
                  {step.slug.replace(/-/g, ' ')}
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-[var(--ink)]">
                {step.title}
              </h3>

              <p className="mt-3 text-base leading-[1.6] text-[var(--muted)]">
                {step.description}
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[var(--line)] pt-5 sm:grid-cols-2">
                <div>
                  <dt className="font-mono-tech text-[var(--muted)]">Buyer Shares</dt>
                  <dd className="mt-1 text-sm text-[var(--ink)]">{step.buyerInput}</dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[var(--muted)]">Trade Desk Action</dt>
                  <dd className="mt-1 text-sm text-[var(--ink)]">{step.tradeOutput}</dd>
                </div>
              </dl>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
