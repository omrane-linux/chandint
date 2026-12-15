import { Fragment } from 'react';
import { Link } from 'react-router-dom';

interface Crumb {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: readonly Crumb[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 font-mono-tech">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <Fragment key={item.label}>
              {idx > 0 && (
                <li aria-hidden="true" className="text-[var(--muted)]">
                  /
                </li>
              )}
              <li>
                {isLast || !item.to ? (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className="text-[var(--primary)]"
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    to={item.to}
                    viewTransition
                    className="text-[var(--muted)] transition-colors hover:text-[var(--ink)] hover:underline underline-offset-4"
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
