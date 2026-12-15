import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { Menu, MessageCircle, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '../constants/site';
import type { ThemeMode } from '../hooks/useTheme';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();
  const reduced = useReducedMotionPreference();
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (drawerOpen) {
      wasOpenRef.current = true;
      closeButtonRef.current?.focus();
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setDrawerOpen(false);
          return;
        }
        if (e.key === 'Tab' && drawerRef.current) {
          const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          );
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
      return () => {
        document.removeEventListener('keydown', onKeyDown);
        document.body.style.overflow = '';
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
  }, [drawerOpen]);

  const ThemeIcon = theme === 'dark' ? Sun : Moon;
  const themeLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-[10px] focus:bg-[var(--accent)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[#0B1412]"
      >
        Skip to main content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto flex max-w-[1220px] items-center justify-between gap-2 rounded-full border border-[var(--line)] px-3 py-1.5 text-[var(--ink)] transition-[background-color,border-color,box-shadow] duration-300 ${
            scrolled
              ? 'bg-[var(--surface)]/95 backdrop-blur-md shadow-[0_8px_30px_rgba(11,20,18,0.10)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.28)]'
              : 'bg-[var(--surface)]/85 backdrop-blur-sm shadow-[0_2px_12px_rgba(11,20,18,0.04)]'
          }`}
        >
          {/* Wordmark */}
          <Link
            to="/"
            viewTransition
            className="inline-flex min-h-11 items-center gap-2.5 rounded-full px-2.5 text-sm font-medium tracking-[-0.02em] text-[var(--ink)] whitespace-nowrap"
          >
            <span
              aria-hidden="true"
              className="grid size-6 shrink-0 place-items-center rounded-full border border-[var(--primary)]/40 bg-[var(--surface-2)]"
            >
              <span className="size-2 rounded-full bg-[var(--primary)]" />
            </span>
            <span translate="no">Chandan International</span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5">
            {NAV_ITEMS.filter((item) => item.to !== '/').map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                viewTransition
                className={({ isActive }) =>
                  `inline-flex min-h-11 items-center rounded-full px-3 text-[0.8125rem] font-medium whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'bg-[var(--surface-2)] text-[var(--primary)]'
                      : 'text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-2)]/70'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="inline-flex size-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)]/60 text-[var(--muted)] transition-colors hover:border-[var(--primary)] hover:text-[var(--ink)]"
            >
              <ThemeIcon aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </button>

            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--primary)] px-4 text-[0.8125rem] font-medium text-[var(--primary-ink)] whitespace-nowrap transition-[filter,transform] duration-200 hover:brightness-110 active:scale-[0.98]"
            >
              <MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.75} />
              <span>WhatsApp</span>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex size-11 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] lg:hidden hover:border-[var(--primary)]"
            >
              <Menu aria-hidden="true" className="size-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <m.div
            ref={drawerRef}
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] flex flex-col justify-between overflow-y-auto overscroll-contain bg-[var(--bg)] px-6 py-6 text-[var(--ink)] lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
              <Link
                to="/"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex min-h-11 items-center gap-2.5 text-base font-medium"
              >
                <span className="size-2.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                <span translate="no">Chandan International</span>
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex size-11 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)]"
              >
                <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="my-8 flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setDrawerOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-12 items-center justify-between border-b border-[var(--line)] py-3 text-xl font-medium tracking-[-0.02em] transition-colors ${
                      isActive ? 'text-[var(--primary)]' : 'text-[var(--ink)] hover:text-[var(--primary)]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tech text-[var(--muted)]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </NavLink>
              ))}
            </nav>

            <div className="space-y-4 border-t border-[var(--line)] pt-6">
              <p className="font-mono-tech text-[var(--muted)]">
                {SITE_CONFIG.location} · {SITE_CONFIG.coordinates.label}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[11px] bg-[var(--primary)] px-5 py-3 text-sm font-medium text-[var(--primary-ink)]"
                >
                  <MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.75} />
                  <span>WhatsApp {SITE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex min-h-12 flex-1 items-center justify-center rounded-[11px] border border-[var(--line)] px-5 py-3 text-sm font-medium text-[var(--ink)]"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Mobile-only floating WhatsApp action (< 640px where top bar hides WhatsApp pill) */}
      <div className="fixed right-4 bottom-4 z-40 sm:hidden pb-[env(safe-area-inset-bottom)]">
        <a
          href={SITE_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire on WhatsApp"
          className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--primary)] px-4 py-3 text-sm font-medium text-[var(--primary-ink)] shadow-[0_10px_28px_rgba(0,0,0,0.22)] transition-transform active:scale-[0.97]"
        >
          <MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.75} />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
