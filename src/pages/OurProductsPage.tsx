import { ROUTE_META } from '../constants/site';
import { breadcrumbListJsonLd } from '../services/seo';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SplitText } from '../components/motion/SplitText';
import { ProductGrid } from '../components/ProductGrid';
import { EnquiryForm } from '../components/EnquiryForm';
import { SectionHeading } from '../components/ui/SectionHeading';

export function OurProductsPage() {
  return (
    <>
      <PageMeta
        title={ROUTE_META.products.title}
        description={ROUTE_META.products.description}
        path="/our-products"
        schemas={[
          breadcrumbListJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Our Products', path: '/our-products' },
          ]),
        ]}
      />

      <section className="border-b border-[var(--line)] bg-[var(--surface-2)] pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Our Products' }]} />
          <SplitText
            as="h1"
            className="text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] font-medium tracking-[-0.035em] text-[var(--ink)] max-w-[18ch]"
            segments={[
              { text: 'Connecting quality' },
              { text: 'Indian', italic: true },
              { text: 'products to global markets' },
            ]}
          />
          <p className="mt-6 text-lg leading-[1.6] text-[var(--muted)] max-w-[60ch]">
            Chandan International is currently developing its product portfolio for international
            markets, focusing on product selection, supplier sourcing, quality standards, and export
            documentation.
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg)] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <ProductGrid />
        </div>
      </section>

      <section className="border-t border-[var(--line)] bg-[var(--surface-2)] py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Custom Sourcing"
                title="Share your product requirements early"
                description="While our published catalogue is finalized, buyers and importers can submit target product specifications directly to our Wardha sourcing desk."
              />
            </div>
            <div className="lg:col-span-7">
              <EnquiryForm
                heading="Request Product Sourcing Availability"
                defaultProduct="Custom Indian product sourcing"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
