import { ROUTE_META } from '../constants/site';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title={ROUTE_META.notFound.title}
        description={ROUTE_META.notFound.description}
        path="/404"
      />

      <section className="min-h-[76dvh] flex items-center bg-[var(--bg)] pt-32 pb-20">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: '404' }]} />
          <p className="font-mono-tech text-[var(--accent-text)]">Error 404</p>
          <h1 className="mt-4 text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.04] font-medium tracking-[-0.035em] text-[var(--ink)]">
            This page route could not be found
          </h1>
          <p className="mt-5 text-base leading-[1.6] text-[var(--muted)] max-w-[52ch]">
            The address you requested does not match an active page on Chandan International. Return
            to the home page or open the trade enquiry desk.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/">Return Home</Button>
            <Button to="/our-products" variant="secondary">
              Our Products
            </Button>
            <Button to="/contact-us" variant="secondary">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
