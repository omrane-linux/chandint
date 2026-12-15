import { ROUTE_META, SITE_CONFIG } from '../constants/site';
import { ABOUT_CONTENT } from '../data/trade';
import { useWardhaTime } from '../hooks/useWardhaTime';
import { breadcrumbListJsonLd } from '../services/seo';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SplitText } from '../components/motion/SplitText';
import { SpotlightCard } from '../components/motion/SpotlightCard';
import { ClosingCtaBand } from '../components/ClosingCtaBand';
import { Button } from '../components/ui/Button';

export function AboutUsPage() {
  const wardhaTime = useWardhaTime();

  return (
    <>
      <PageMeta
        title={ROUTE_META.about.title}
        description={ROUTE_META.about.description}
        path="/about-us"
        schemas={[
          breadcrumbListJsonLd([
            { name: 'Home', path: '/' },
            { name: 'About Us', path: '/about-us' },
          ]),
        ]}
      />

      <section className="border-b border-[var(--line)] bg-[var(--surface-2)] pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />
          <SplitText
            as="h1"
            className="text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] font-medium tracking-[-0.035em] text-[var(--ink)] max-w-[18ch]"
            segments={[
              { text: 'About' },
              { text: 'Chandan International', italic: true },
            ]}
          />
          <p className="mt-6 text-lg leading-[1.6] text-[var(--muted)] max-w-[60ch]">
            {ABOUT_CONTENT.subtitle}
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg)] py-16 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Company Ledger */}
            <aside className="lg:col-span-4">
              <div className="panel-hairline rounded-[24px] bg-[var(--surface)] p-7 sm:p-8">
                <p className="font-mono-tech text-[var(--primary)]">Company Ledger</p>
                <dl className="mt-6 divide-y divide-[var(--line)] text-sm">
                  <div className="py-3.5 first:pt-0">
                    <dt className="font-mono-tech text-[var(--muted)]">Business Name</dt>
                    <dd className="mt-1 font-medium text-[var(--ink)]">{SITE_CONFIG.name}</dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="font-mono-tech text-[var(--muted)]">Founder</dt>
                    <dd className="mt-1 font-medium text-[var(--ink)]">{SITE_CONFIG.founder}</dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="font-mono-tech text-[var(--muted)]">Location</dt>
                    <dd className="mt-1 font-medium text-[var(--ink)]">{SITE_CONFIG.location}</dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="font-mono-tech text-[var(--muted)]">Coordinates</dt>
                    <dd className="mt-1 font-mono-tech text-[var(--ink)]" translate="no">
                      {SITE_CONFIG.coordinates.label}
                    </dd>
                  </div>
                  <div className="py-3.5 last:pb-0">
                    <dt className="font-mono-tech text-[var(--muted)]">Local Time (IST)</dt>
                    <dd className="mt-1 font-mono-tech text-[var(--ink)]">{wardhaTime}</dd>
                  </div>
                </dl>

                <div className="mt-7 border-t border-[var(--line)] pt-6">
                  <Button to="/contact-us" className="w-full">
                    Contact Trade Desk
                  </Button>
                </div>
              </div>
            </aside>

            {/* Company Narrative & Mission / Vision */}
            <div className="lg:col-span-8 space-y-10">
              <div className="space-y-5">
                <p className="font-mono-tech text-[var(--primary)]">Who We Are</p>
                <h2 className="text-[clamp(1.85rem,3.6vw,2.85rem)] leading-[1.1] font-medium tracking-[-0.03em] text-[var(--ink)]">
                  Rooted in Wardha, focused on international buyer reliability
                </h2>
                <div className="space-y-4 pt-2">
                  {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-[1.0625rem] leading-[1.65] text-[var(--muted)] max-w-[64ch]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <SpotlightCard className="bg-[var(--surface)] p-7 sm:p-8">
                  <span className="font-mono-tech text-[var(--primary)]">01 / Our Mission</span>
                  <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-[var(--ink)]">
                    Promoting Indian Goods Abroad
                  </h3>
                  <p className="mt-3 text-base leading-[1.6] text-[var(--muted)]">
                    {ABOUT_CONTENT.mission}
                  </p>
                </SpotlightCard>

                <SpotlightCard className="bg-[var(--surface-2)] p-7 sm:p-8">
                  <span className="font-mono-tech text-[var(--primary)]">02 / Our Vision</span>
                  <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-[var(--ink)]">
                    Long-Term Trade Trust
                  </h3>
                  <p className="mt-3 text-base leading-[1.6] text-[var(--muted)]">
                    {ABOUT_CONTENT.vision}
                  </p>
                </SpotlightCard>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
