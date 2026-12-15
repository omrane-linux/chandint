import { useMemo, useState } from 'react';
import { m } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  CATALOGUE_READINESS,
  PRODUCTS,
  type ProductItem,
} from '../data/products';
import { SITE_CONFIG } from '../constants/site';
import { SpotlightCard } from './motion/SpotlightCard';
import { Button } from './ui/Button';

interface ProductGridProps {
  compact?: boolean;
}

function PopulatedProductGrid({ items }: { items: readonly ProductItem[] }) {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(items.map((p) => p.category)))],
    [items],
  );
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered = useMemo(
    () =>
      selectedCategory === 'All'
        ? items
        : items.filter((item) => item.category === selectedCategory),
    [items, selectedCategory],
  );

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter products by category">
        {categories.map((cat) => {
          const active = cat === selectedCategory;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={active}
              className={`min-h-11 rounded-[10px] border px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-ink)]'
                  : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <m.article key={product.id} layout>
            <SpotlightCard className="h-full bg-[var(--surface)] p-7">
              <span className="font-mono-tech text-[var(--primary)]">
                {product.category}
              </span>
              <h3 className="mt-2 text-xl font-medium tracking-[-0.02em] text-[var(--ink)]">
                {product.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                {product.summary}
              </p>

              <dl className="mt-6 space-y-2 border-t border-[var(--line)] pt-4 text-xs">
                {product.moq && (
                  <div className="flex justify-between gap-3">
                    <dt className="font-mono-tech text-[var(--muted)]">MOQ</dt>
                    <dd className="text-[var(--ink)] tabular-nums-tech">{product.moq}</dd>
                  </div>
                )}
                {product.packaging && (
                  <div className="flex justify-between gap-3">
                    <dt className="font-mono-tech text-[var(--muted)]">Packaging</dt>
                    <dd className="text-[var(--ink)]">{product.packaging}</dd>
                  </div>
                )}
                {product.hsCode && (
                  <div className="flex justify-between gap-3">
                    <dt className="font-mono-tech text-[var(--muted)]">HS Code</dt>
                    <dd className="font-mono-tech text-[var(--ink)]">{product.hsCode}</dd>
                  </div>
                )}
              </dl>
            </SpotlightCard>
          </m.article>
        ))}
      </div>
    </div>
  );
}

/**
 * Displays the live catalogue when populated or an honest, structured
 * "Catalogue in preparation" bento layout while selection is underway.
 */
export function ProductGrid({ compact = false }: ProductGridProps) {
  if (PRODUCTS.length > 0) {
    return <PopulatedProductGrid items={PRODUCTS} />;
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Primary honest status cell */}
      <SpotlightCard className="bg-[var(--surface)] p-7 sm:p-10 lg:col-span-7">
        <div className="flex h-full flex-col justify-between gap-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
              <span className="font-mono-tech text-[var(--primary)]">
                Portfolio Status
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface-2)] px-3 py-1 font-mono-tech text-[var(--ink)]">
                <span className="size-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                In Preparation
              </span>
            </div>

            <h3 className="mt-6 text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.12] font-medium tracking-[-0.03em] text-[var(--ink)]">
              Catalogue in preparation for international markets
            </h3>

            <p className="mt-4 text-base leading-[1.6] text-[var(--muted)] max-w-[58ch]">
              Chandan International is currently developing its product portfolio. Categories,
              technical specifications, minimum order quantities, and HS references will be
              published after final supplier selection and quality checks.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button to="/contact-us">Request Sourcing Enquiry</Button>
            {!compact && (
              <Button
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                Message on WhatsApp
              </Button>
            )}
          </div>
        </div>
      </SpotlightCard>

      {/* Secondary asymmetric readiness panel */}
      <SpotlightCard className="bg-[var(--surface-2)] p-7 sm:p-9 lg:col-span-5">
        <div className="flex h-full flex-col justify-between gap-6">
          <div>
            <p className="font-mono-tech text-[var(--muted)]">Pre-Launch Checklist</p>
            <ul className="mt-5 divide-y divide-[var(--line)]">
              {CATALOGUE_READINESS.map((stage) => (
                <li key={stage.code} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-[var(--ink)]">
                      <span className="font-mono-tech mr-2.5 text-[var(--primary)]">
                        {stage.code}
                      </span>
                      {stage.area}
                    </span>
                    <span className="font-mono-tech text-[var(--muted)]">
                      {stage.status}
                    </span>
                  </div>
                  {!compact && (
                    <p className="mt-1 pl-7 text-xs leading-relaxed text-[var(--muted)]">
                      {stage.detail}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[var(--line)] pt-4">
            <p className="text-xs leading-relaxed text-[var(--muted)]">
              Looking for a specific Indian commodity or manufactured item now? Share your target
              specs via our{' '}
              <Link
                to="/contact-us"
                className="font-medium text-[var(--primary)] underline underline-offset-4"
              >
                enquiry desk
              </Link>
              .
            </p>
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
}
