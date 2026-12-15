import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { EXPORT_MARKETS } from '../data/trade';
import { NAV_ITEMS, SITE_CONFIG } from '../constants/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface)] pt-20 pb-12 sm:pt-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Oversized contact email & direct trade desk */}
        <div className="border-b border-[var(--line)] pb-14">
          <p className="font-mono-tech mb-4 text-[var(--primary)]">
            Direct Buyer Desk · {SITE_CONFIG.shortTagline}
          </p>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="group inline-flex max-w-full flex-wrap items-center gap-3 text-[clamp(1.05rem,3.1vw,2.6rem)] font-medium tracking-[-0.03em] text-[var(--ink)] transition-colors hover:text-[var(--primary)] break-all sm:break-normal"
          >
            <span>{SITE_CONFIG.email}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-6 shrink-0 text-[var(--accent-text)] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
              strokeWidth={1.75}
            />
          </a>
        </div>

        {/* Hairline Columns */}
        <div className="grid grid-cols-1 gap-10 border-b border-[var(--line)] py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <p className="font-mono-tech text-[var(--muted)]">Headquarters</p>
            <p className="text-base text-[var(--ink)]">{SITE_CONFIG.location}</p>
            <p className="font-mono-tech text-[var(--muted)]" translate="no">
              {SITE_CONFIG.coordinates.label}
            </p>
            <p className="text-sm text-[var(--muted)]">
              Founder: <span className="text-[var(--ink)]">{SITE_CONFIG.founder}</span>
            </p>
          </div>

          <div>
            <p className="font-mono-tech mb-4 text-[var(--muted)]">Navigation</p>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    viewTransition
                    className="inline-flex min-h-9 items-center text-sm text-[var(--muted)] transition-colors hover:text-[var(--primary)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono-tech mb-4 text-[var(--muted)]">Target Markets</p>
            <ul className="space-y-2 text-sm text-[var(--muted)]">
              {EXPORT_MARKETS.map((market) => (
                <li key={market.id}>{market.name}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <p className="font-mono-tech text-[var(--muted)]">Direct Channels</p>
            <div className="space-y-2">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center justify-between gap-3 rounded-[11px] border border-[var(--line)] bg-[var(--bg)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--primary)]"
              >
                <span className="whitespace-nowrap">WhatsApp</span>
                <span className="tabular-nums-tech whitespace-nowrap text-[var(--primary)]">
                  {SITE_CONFIG.phoneDisplay}
                </span>
              </a>
              <Link
                to="/contact-us"
                viewTransition
                className="flex min-h-11 items-center justify-between rounded-[11px] border border-[var(--line)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                <span>Send Trade Enquiry</span>
                <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </div>

        {/* Large Wordmark & Copyright */}
        <div className="pt-10">
          <p
            translate="no"
            className="text-[clamp(1.85rem,6.8vw,6rem)] leading-[0.95] font-medium tracking-[-0.04em] text-[var(--ink)]/90 select-none"
          >
            CHANDAN INTERNATIONAL
          </p>
          <div className="mt-6 flex flex-col gap-3 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
            <p>© {year} Chandan International. All Rights Reserved.</p>
            <p className="font-mono-tech text-[var(--muted)]">{SITE_CONFIG.positioning}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
