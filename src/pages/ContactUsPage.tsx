import { Mail, MapPin, MessageCircle, User } from 'lucide-react';
import { ROUTE_META, SITE_CONFIG } from '../constants/site';
import { breadcrumbListJsonLd } from '../services/seo';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SplitText } from '../components/motion/SplitText';
import { EnquiryForm } from '../components/EnquiryForm';
import { useWardhaTime } from '../hooks/useWardhaTime';

export function ContactUsPage() {
  const wardhaTime = useWardhaTime();

  return (
    <>
      <PageMeta
        title={ROUTE_META.contact.title}
        description={ROUTE_META.contact.description}
        path="/contact-us"
        schemas={[
          breadcrumbListJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Contact Us', path: '/contact-us' },
          ]),
        ]}
      />

      <section className="border-b border-[var(--line)] bg-[var(--surface-2)] pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />
          <SplitText
            as="h1"
            className="text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] font-medium tracking-[-0.035em] text-[var(--ink)] max-w-[18ch]"
            segments={[
              { text: 'Contact' },
              { text: 'Chandan International', italic: true },
            ]}
          />
          <p className="mt-6 text-lg leading-[1.6] text-[var(--muted)] max-w-[60ch]">
            For business inquiries, product sourcing, import-export opportunities, and international
            trade partnerships, contact our Wardha trade desk directly.
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg)] py-16 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="panel-hairline rounded-[24px] bg-[var(--surface)] p-7 sm:p-9">
                <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
                  <span className="font-mono-tech text-[var(--primary)]">Direct Channels</span>
                  <span className="font-mono-tech text-[var(--muted)]">
                    IST {wardhaTime}
                  </span>
                </div>

                <dl className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <User
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-[var(--primary)]"
                      strokeWidth={1.75}
                    />
                    <div>
                      <dt className="font-mono-tech text-[var(--muted)]">Founder &amp; Contact</dt>
                      <dd className="mt-1 text-base font-medium text-[var(--ink)]">
                        {SITE_CONFIG.founder} · {SITE_CONFIG.name}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MessageCircle
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-[var(--primary)]"
                      strokeWidth={1.75}
                    />
                    <div>
                      <dt className="font-mono-tech text-[var(--muted)]">WhatsApp &amp; Mobile</dt>
                      <dd className="mt-1">
                        <a
                          href={SITE_CONFIG.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-base font-medium text-[var(--ink)] tabular-nums-tech underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--primary)]"
                        >
                          {SITE_CONFIG.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-[var(--primary)]"
                      strokeWidth={1.75}
                    />
                    <div className="min-w-0">
                      <dt className="font-mono-tech text-[var(--muted)]">Email</dt>
                      <dd className="mt-1">
                        <a
                          href={`mailto:${SITE_CONFIG.email}`}
                          className="text-base font-medium text-[var(--ink)] break-all underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--primary)]"
                        >
                          {SITE_CONFIG.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-[var(--primary)]"
                      strokeWidth={1.75}
                    />
                    <div>
                      <dt className="font-mono-tech text-[var(--muted)]">Address</dt>
                      <dd className="mt-1 text-base font-medium text-[var(--ink)]">
                        {SITE_CONFIG.location}
                      </dd>
                      <dd className="font-mono-tech mt-1 text-[var(--muted)]" translate="no">
                        {SITE_CONFIG.coordinates.label}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="panel-hairline rounded-[24px] bg-[var(--surface-2)] p-7">
                <p className="font-mono-tech text-[var(--muted)]">Trade Scope</p>
                <p className="mt-2 text-base font-medium text-[var(--ink)]">
                  {SITE_CONFIG.shortTagline}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  We look forward to doing business with international buyers, importers, and
                  long-term trade partners.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
