import { ROUTE_META } from '../constants/site';
import { breadcrumbListJsonLd } from '../services/seo';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SplitText } from '../components/motion/SplitText';
import { OrderingStepper } from '../components/ProcessList';
import { ClosingCtaBand } from '../components/ClosingCtaBand';

export function HowToOrderPage() {
  return (
    <>
      <PageMeta
        title={ROUTE_META.order.title}
        description={ROUTE_META.order.description}
        path="/how-to-order"
        schemas={[
          breadcrumbListJsonLd([
            { name: 'Home', path: '/' },
            { name: 'How to Order', path: '/how-to-order' },
          ]),
        ]}
      />

      <section className="border-b border-[var(--line)] bg-[var(--surface-2)] pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'How to Order' }]} />
          <SplitText
            as="h1"
            className="text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] font-medium tracking-[-0.035em] text-[var(--ink)] max-w-[18ch]"
            segments={[
              { text: 'Ordering from Wardha,' },
              { text: 'step by step', italic: true },
            ]}
          />
          <p className="mt-6 text-lg leading-[1.6] text-[var(--muted)] max-w-[60ch]">
            We welcome enquiries from international buyers, importers, and business partners. Follow
            our five-step ordering workflow from first message to export documentation.
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg)] py-16 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <OrderingStepper />
        </div>
      </section>

      <ClosingCtaBand
        eyebrow="Begin Step 01"
        heading="Ready to discuss an order"
        description="Reach out via WhatsApp or email with the product category and specifications you need."
      />
    </>
  );
}
