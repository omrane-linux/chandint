import { ROUTE_META } from '../constants/site';
import { EXPORT_MARKETS } from '../data/trade';
import { breadcrumbListJsonLd } from '../services/seo';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SplitText } from '../components/motion/SplitText';
import { MarketMap } from '../components/MarketMap';
import { ClosingCtaBand } from '../components/ClosingCtaBand';
import { SectionHeading } from '../components/ui/SectionHeading';

export function ExportMarketsPage() {
  return (
    <>
      <PageMeta
        title={ROUTE_META.markets.title}
        description={ROUTE_META.markets.description}
        path="/export-markets"
        schemas={[
          breadcrumbListJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Export Markets', path: '/export-markets' },
          ]),
        ]}
      />

      <section className="border-b border-[var(--line)] bg-[var(--surface-2)] pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Export Markets' }]} />
          <SplitText
            as="h1"
            className="text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] font-medium tracking-[-0.035em] text-[var(--ink)] max-w-[18ch]"
            segments={[
              { text: 'Our' },
              { text: 'global', italic: true },
              { text: 'export corridors' },
            ]}
          />
          <p className="mt-6 text-lg leading-[1.6] text-[var(--muted)] max-w-[60ch]">
            Chandan International aims to develop business relationships with buyers and importers
            across priority international markets while remaining open to enquiries worldwide.
          </p>

          <div className="mt-14">
            <MarketMap />
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg)] py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="Network Status"
            title="Open to enquiries worldwide"
            description="We are currently exploring international business opportunities and developing our export network across priority regions."
          />

          <div className="mt-12 overflow-x-auto rounded-[20px] border border-[var(--line)] bg-[var(--surface)]">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--line)] bg-[var(--surface-2)]">
                  <th scope="col" className="px-5 py-4 font-mono-tech text-[var(--muted)]">
                    Code
                  </th>
                  <th scope="col" className="px-5 py-4 font-mono-tech text-[var(--muted)]">
                    Market
                  </th>
                  <th scope="col" className="px-5 py-4 font-mono-tech text-[var(--muted)]">
                    Region
                  </th>
                  <th scope="col" className="px-5 py-4 font-mono-tech text-[var(--muted)]">
                    Corridor
                  </th>
                  <th scope="col" className="px-5 py-4 font-mono-tech text-[var(--muted)]">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)] text-sm">
                {EXPORT_MARKETS.map((market, idx) => (
                  <tr key={market.id} className="transition-colors hover:bg-[var(--bg)]">
                    <td className="px-5 py-4 font-mono-tech text-[var(--primary)]">
                      {String(idx + 1).padStart(2, '0')}
                    </td>
                    <td className="px-5 py-4 font-medium text-[var(--ink)]">{market.name}</td>
                    <td className="px-5 py-4 text-[var(--muted)]">{market.region}</td>
                    <td className="px-5 py-4 text-[var(--muted)]">{market.hub}</td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-1 font-mono-tech text-[var(--ink)]">
                        <span className="size-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                        {market.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ClosingCtaBand
        eyebrow="Importing From India"
        heading="Interested in importing from India"
        description="Contact us for product sourcing discussions, availability checks, and long-term trade partnerships."
      />
    </>
  );
}
