import { Fragment } from 'react';
import { Link } from 'react-router-dom';

interface Crumb {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: readonly Crumb[];
  dark?: boolean;
}

export function Breadcrumbs({ items, dark = false }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 font-mono-tech">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <Fragment key={item.label}>
              {idx > 0 && (
                <li
                  aria-hidden="true"
                  className={dark ? 'text-[#5A6663]' : 'text-[var(--muted)]'}
                >
                  /
                </li>
              )}
              <li>
                {isLast || !item.to ? (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className={dark ? 'text-[#2FD1A0]' : 'text-[var(--primary)]'}
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    to={item.to}
                    className={`transition-colors hover:underline underline-offset-4 ${
                      dark
                        ? 'text-[#8E9A96] hover:text-[#F2F4F1]'
                        : 'text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
