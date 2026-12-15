import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../constants/site';
import { Button } from './ui/Button';

interface ClosingCtaBandProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  tone?: 'surface-2' | 'bg';
}

export function ClosingCtaBand({
  eyebrow = 'Global Business Enquiries',
  heading = 'Start a direct trade conversation',
  description = 'We welcome enquiries from international buyers, importers, and business partners looking to source Indian products.',
  tone = 'surface-2',
}: ClosingCtaBandProps) {
  return (
    <section
      className={`relative overflow-hidden border-t border-[var(--line)] py-20 sm:py-28 ${
        tone === 'bg' ? 'bg-[var(--bg)]' : 'bg-[var(--surface-2)]'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-[-10%] h-[420px] w-[520px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, var(--hero-glow) 0%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tech mb-4 flex items-center gap-2.5 text-[var(--primary)]">
              <span className="size-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>
            <h2 className="text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[var(--ink)]">
              {heading}
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-[var(--muted)] max-w-[56ch]">
              {description}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <Button
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              showArrow={false}
            >
              <MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.75} />
              <span>Enquire on WhatsApp</span>
            </Button>
            <Button to="/contact-us" variant="secondary">
              Open Enquiry Form
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
