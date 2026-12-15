import { type ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import type { ThemeMode } from '../hooks/useTheme';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { Header } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  children: ReactNode;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Layout({ children, theme, onToggleTheme }: LayoutProps) {
  const { pathname } = useLocation();
  const reduced = useReducedMotionPreference();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (reduced) return;
    // Enable Lenis smooth scroll on desktop/fine-pointer devices only
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (!isFine) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reduced]);

  return (
    <div className="relative min-h-dvh flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <div className="noise-overlay" aria-hidden="true" />
      <Header theme={theme} onToggleTheme={onToggleTheme} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
