import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';

const OurProductsPage = lazy(() =>
  import('./pages/OurProductsPage').then((m) => ({ default: m.OurProductsPage })),
);
const ExportMarketsPage = lazy(() =>
  import('./pages/ExportMarketsPage').then((m) => ({ default: m.ExportMarketsPage })),
);
const HowToOrderPage = lazy(() =>
  import('./pages/HowToOrderPage').then((m) => ({ default: m.HowToOrderPage })),
);
const WhyChooseUsPage = lazy(() =>
  import('./pages/WhyChooseUsPage').then((m) => ({ default: m.WhyChooseUsPage })),
);
const AboutUsPage = lazy(() =>
  import('./pages/AboutUsPage').then((m) => ({ default: m.AboutUsPage })),
);
const ContactUsPage = lazy(() =>
  import('./pages/ContactUsPage').then((m) => ({ default: m.ContactUsPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

function PageFallback() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page…"
      className="min-h-[72dvh] bg-[var(--bg)] pt-36 pb-20"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 space-y-6">
        <div className="h-4 w-36 rounded bg-[var(--surface-2)]" />
        <div className="h-14 w-3/4 max-w-2xl rounded-xl bg-[var(--surface-2)]" />
        <div className="h-5 w-1/2 max-w-lg rounded bg-[var(--surface-2)]" />
      </div>
    </div>
  );
}

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <Layout theme={theme} onToggleTheme={toggleTheme}>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/home" element={<Navigate to="/" replace />} />
              <Route path="/our-products" element={<OurProductsPage />} />
              <Route path="/export-markets" element={<ExportMarketsPage />} />
              <Route path="/how-to-order" element={<HowToOrderPage />} />
              <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
              <Route path="/about-us" element={<AboutUsPage />} />
              <Route path="/contact-us" element={<ContactUsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </Layout>
      </LazyMotion>
    </MotionConfig>
  );
}

export default App;
