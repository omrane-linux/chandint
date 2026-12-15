import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { ROUTE_META, SITE_CONFIG } from '../constants/site';
import { EXPORT_MARKETS } from '../data/trade';
import { useWardhaTime } from '../hooks/useWardhaTime';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { organizationJsonLd, websiteJsonLd } from '../services/seo';
import { PageMeta } from '../components/PageMeta';
import { SplitText } from '../components/motion/SplitText';
import { DotGrid } from '../components/motion/DotGrid';
import { ScrollVelocity } from '../components/motion/ScrollVelocity';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { BusinessApproachSequence } from '../components/ProcessList';
import { ProductGrid } from '../components/ProductGrid';
import { MarketMap } from '../components/MarketMap';
import { ClosingCtaBand } from '../components/ClosingCtaBand';

const HERO_CORRIDOR_ITEMS = [
  { code: '01', label: 'Sourcing from India', detail: 'Wardha, Maharashtra' },
  { code: '02', label: 'Global Exports', detail: '7 target corridors' },
  { code: '03', label: 'Quality Standards', detail: 'Pre-dispatch alignment' },
  { code: '04', label: 'Export Documentation', detail: 'Shipment paperwork' },
] as const;

const MARQUEE_ITEMS = [
  ...EXPORT_MARKETS.map((mItem) => mItem.name),
  SITE_CONFIG.location,
  SITE_CONFIG.shortTagline,
];

export function HomePage() {
  const wardhaTime = useWardhaTime();
  const reduced = useReducedMotionPreference();

  return (
    <>
      <PageMeta
        title={ROUTE_META.home.title}
        description={ROUTE_META.home.description}
        path="/"
        schemas={[organizationJsonLd(), websiteJsonLd()]}
      />

      {/* 1. Asymmetric Hero */}
      <section className="relative min-h-[100dvh] flex flex-col justify-between overflow-hidden bg-[var(--bg)] pt-28 pb-12 sm:pt-36 sm:pb-16">
        <div className="pointer-events-none absolute inset-0">
          <DotGrid />
          <div
            aria-hidden="true"
            className="absolute -top-24 left-1/4 h-[520px] w-[620px] rounded-full opacity-55 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, var(--hero-glow) 0%, transparent 72%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8">
          {/* Telemetry eyebrow */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5">
            <p className="font-mono-tech flex items-center gap-2.5 text-[var(--primary)]">
              <span className="size-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              <span>{SITE_CONFIG.shortTagline}</span>
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 font-mono-tech text-[var(--muted)]">
              <span translate="no">{SITE_CONFIG.coordinates.label}</span>
              <span>
                Wardha IST <strong className="font-medium text-[var(--ink)]">{wardhaTime}</strong>
              </span>
            </div>
          </div>

          {/* Asymmetric Headline + Subtext */}
          <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SplitText
                as="h1"
                className="text-[clamp(2.65rem,7.8vw,6.85rem)] leading-[0.96] font-medium tracking-[-0.035em] text-[var(--ink)]"
                segments={[
                  { text: 'Connecting Indian' },
                  { text: 'products', italic: true },
                  { text: 'to global markets' },
                ]}
              />
            </div>

            <m.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4 lg:pb-2"
            >
              <p className="text-[1.0625rem] leading-[1.6] text-[var(--muted)] max-w-[44ch]">
                India-based import and export partner in Wardha, Maharashtra, connecting Indian
                suppliers with international buyers.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  magnetic
                  showArrow={false}
                >
                  <MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.75} />
                  <span>Enquire on WhatsApp</span>
                </Button>
                <Button to="/our-products" variant="secondary">
                  View products
                </Button>
              </div>
            </m.div>
          </div>
        </div>

        {/* Architectural Trade Axis Bar */}
        <div className="relative z-10 mx-auto mt-14 w-full max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
            {HERO_CORRIDOR_ITEMS.map((item) => (
              <div key={item.code} className="bg-[var(--surface)]/94 p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[var(--primary)]">{item.code}</span>
                  <span className="size-1.5 rounded-full bg-[var(--line)]" aria-hidden="true" />
                </div>
                <p className="mt-4 text-base font-medium text-[var(--ink)]">{item.label}</p>
                <p className="mt-1 text-xs text-[var(--muted)]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Slim Market Velocity Band */}
      <div className="border-y border-[var(--line)] bg-[var(--surface)]">
        <ScrollVelocity items={MARQUEE_ITEMS} />
      </div>

      {/* 3. Short Intro */}
      <section className="bg-[var(--bg)] py-20 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Wardha Origin"
                title={
                  <>
                    Connecting Indian businesses to{' '}
                    <span className="font-serif-accent">international</span> trade
                  </>
                }
              />
            </div>

            <div className="lg:col-span-6 lg:pt-8">
              <p className="text-[1.125rem] leading-[1.65] text-[var(--ink)] max-w-[60ch]">
                Chandan International is an India-based import-export business located in Wardha,
                Maharashtra, India.
              </p>
              <p className="mt-4 text-base leading-[1.65] text-[var(--muted)] max-w-[60ch]">
                We are currently exploring global business opportunities and identifying suitable
                products for international markets, working directly with domestic suppliers and
                prospective importers.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button to="/about-us" variant="secondary">
                  About Chandan International
                </Button>
                <Link
                  to="/how-to-order"
                  viewTransition
                  className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--primary)] underline underline-offset-4 hover:opacity-80"
                >
                  Review the 5-step ordering process
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Business Approach: 6-step Ordered Sequence */}
      <section className="border-t border-[var(--line)] bg-[var(--surface-2)] py-20 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Our Business Approach"
                title="Six disciplines behind every trade link"
                description="Every buyer enquiry moves through structured sourcing, quality checks, and export paperwork."
              />
              <div className="mt-8">
                <Button to="/why-choose-us" variant="secondary">
                  Why Work With Us
                </Button>
              </div>
            </div>

            <div className="lg:col-span-8">
              <BusinessApproachSequence />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Product Portfolio Teaser */}
      <section className="border-t border-[var(--line)] bg-[var(--bg)] py-20 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Our Product Portfolio"
              title="Portfolio currently under selection"
              description="Our product categories and detailed catalogue will be updated after final supplier evaluation."
            />
            <Button to="/our-products" variant="secondary" className="self-start sm:self-end">
              Go to Products Page
            </Button>
          </div>

          <ProductGrid compact />
        </div>
      </section>

      {/* 6. Export Markets Teaser */}
      <section className="border-t border-[var(--line)] bg-[var(--surface-2)] py-20 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Export Markets"
              title={
                <>
                  Developing corridors across{' '}
                  <span className="font-serif-accent">seven</span> target regions
                </>
              }
              description="We are developing buyer relationships across North America, Europe, the Middle East, South Asia, and Southeast Asia while welcoming enquiries worldwide."
            />
            <Button to="/export-markets" variant="secondary" className="self-start sm:self-end">
              Explore Market Map
            </Button>
          </div>

          <MarketMap compact />
        </div>
      </section>

      {/* 7. Closing CTA Band */}
      <ClosingCtaBand tone="bg" />
    </>
  );
}
