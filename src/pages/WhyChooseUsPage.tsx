import { ROUTE_META } from '../constants/site';
import { WHY_CHOOSE_ITEMS } from '../data/trade';
import { breadcrumbListJsonLd } from '../services/seo';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SplitText } from '../components/motion/SplitText';
import { SpotlightCard } from '../components/motion/SpotlightCard';
import { ClosingCtaBand } from '../components/ClosingCtaBand';

const SPAN_PATTERN = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
  'lg:col-span-6',
  'lg:col-span-6',
] as const;

export function WhyChooseUsPage() {
  return (
    <>
      <PageMeta
        title={ROUTE_META.why.title}
        description={ROUTE_META.why.description}
        path="/why-choose-us"
        schemas={[
          breadcrumbListJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Why Choose Us', path: '/why-choose-us' },
          ]),
        ]}
      />

      <section className="border-b border-[var(--line)] bg-[var(--surface-2)] pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Why Choose Us' }]} />
          <SplitText
            as="h1"
            className="text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] font-medium tracking-[-0.035em] text-[var(--ink)] max-w-[18ch]"
            segments={[
              { text: 'Your partner for' },
              { text: 'Indian products', italic: true },
              { text: 'and global trade' },
            ]}
          />
          <p className="mt-6 text-lg leading-[1.6] text-[var(--muted)] max-w-[60ch]">
            At Chandan International, we aim to build long-term business relationships with
            international buyers and suppliers through clear, reliable trade execution.
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg)] py-16 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
            <span className="font-mono-tech text-[var(--primary)]">Why Work With Us</span>
            <span className="font-mono-tech text-[var(--muted)]">6 Operating Commitments</span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <SpotlightCard
                key={item.code}
                className={`${SPAN_PATTERN[idx]} ${
                  idx % 3 === 0 ? 'bg-[var(--surface)]' : 'bg-[var(--surface-2)]'
                } p-7 sm:p-9`}
              >
                <div className="flex h-full flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono-tech text-[var(--primary)]">{item.code}</span>
                      <span className="font-mono-tech rounded-full border border-[var(--line)] px-3 py-1 text-[var(--muted)]">
                        {item.basis}
                      </span>
                    </div>
                    <h2 className="mt-5 text-2xl font-medium tracking-[-0.02em] text-[var(--ink)]">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-base leading-[1.6] text-[var(--muted)] max-w-[54ch]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaBand
        eyebrow="Trade Partnerships"
        heading="Build a sourcing relationship with us"
        description="We welcome enquiries from international buyers, importers, and distributors looking for dedicated India sourcing."
      />
    </>
  );
}
