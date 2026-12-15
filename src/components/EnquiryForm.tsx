import { useRef, useState } from 'react';
import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../constants/site';
import { Button } from './ui/Button';

interface FormValues {
  name: string;
  email: string;
  company: string;
  country: string;
  productInterest: string;
  message: string;
  botcheck: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface EnquiryFormProps {
  defaultProduct?: string;
  heading?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  company: '',
  country: '',
  productInterest: '',
  message: '',
  botcheck: '',
};

export function EnquiryForm({
  defaultProduct = '',
  heading = 'Send an Export Enquiry',
}: EnquiryFormProps) {
  const [values, setValues] = useState<FormValues>({
    ...INITIAL_VALUES,
    productInterest: defaultProduct,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'fallback'>('idle');
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const countryRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim()) {
      next.name = 'Enter your full name so we can address our reply.';
    }
    if (!data.email.trim()) {
      next.email = 'Enter a business email address for quotation follow-up.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Enter a valid email address, such as buyer@company.com.';
    }
    if (!data.country.trim()) {
      next.country = 'Enter your destination country to check export requirements.';
    }
    if (data.message.trim().length < 12) {
      next.message = 'Add brief details on product interest, quantity, or specifications.';
    }
    return next;
  };

  const formatPlainSummary = (data: FormValues) =>
    [
      `Trade Enquiry for ${SITE_CONFIG.name}`,
      `Name: ${data.name.trim()}`,
      `Email: ${data.email.trim()}`,
      `Company: ${data.company.trim() || 'Not specified'}`,
      `Destination Country: ${data.country.trim()}`,
      `Product of Interest: ${data.productInterest.trim() || 'General sourcing enquiry'}`,
      `Message: ${data.message.trim()}`,
    ].join('\n');

  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `Export Enquiry: ${values.productInterest.trim() || values.country.trim() || 'Chandan International'}`,
  )}&body=${encodeURIComponent(formatPlainSummary(values))}`;

  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    formatPlainSummary(values),
  )}`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (values.botcheck) return; // Honeypot trap

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.name) nameRef.current?.focus();
      else if (validationErrors.email) emailRef.current?.focus();
      else if (validationErrors.country) countryRef.current?.focus();
      else if (validationErrors.message) messageRef.current?.focus();
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;
    if (!accessKey) {
      setStatus('fallback');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Chandan International Enquiry: ${values.country.trim()}`,
          from_name: values.name.trim(),
          email: values.email.trim(),
          company: values.company.trim(),
          country: values.country.trim(),
          product_of_interest: values.productInterest.trim(),
          message: values.message.trim(),
        }),
      });
      const result = (await response.json()) as { success?: boolean };
      if (response.ok && result.success) {
        setStatus('sent');
      } else {
        setStatus('fallback');
      }
    } catch {
      setStatus('fallback');
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatPlainSummary(values));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable in restricted browser contexts
    }
  };

  const resetForm = () => {
    setValues({ ...INITIAL_VALUES, productInterest: defaultProduct });
    setErrors({});
    setStatus('idle');
  };

  if (status === 'sent' || status === 'fallback') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="panel-hairline rounded-[24px] bg-[var(--surface)] p-7 sm:p-10"
      >
        <p className="font-mono-tech text-[var(--primary)]">
          {status === 'sent' ? 'Enquiry Sent' : 'Enquiry Prepared'}
        </p>
        <h3 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-[var(--ink)]">
          {status === 'sent'
            ? 'Your message has been submitted to Chandan International.'
            : 'Choose your preferred dispatch channel to send this enquiry.'}
        </h3>
        <p className="mt-3 text-base text-[var(--muted)] max-w-[54ch]">
          {status === 'sent'
            ? `Thank you, ${values.name.trim()}. You can also send a direct WhatsApp ping to ${SITE_CONFIG.phoneDisplay} for faster coordination.`
            : 'Your details are formatted and ready below. Launch your email client or WhatsApp directly so your specifications reach Chandan Hinge without delay.'}
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-[11px] bg-[var(--primary)] px-5 py-3 text-sm font-medium text-[var(--primary-ink)] transition-[filter] hover:brightness-110"
          >
            <MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.75} />
            <span>Send via WhatsApp</span>
          </a>
          <a
            href={mailtoHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-[11px] border border-[var(--line)] bg-[var(--bg)] px-5 py-3 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--primary)]"
          >
            <Mail aria-hidden="true" className="size-4" strokeWidth={1.75} />
            <span>Open Email Client</span>
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-11 items-center gap-2 rounded-[11px] border border-[var(--line)] px-4 py-3 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
          >
            {copied ? (
              <Check aria-hidden="true" className="size-4 text-[var(--primary)]" />
            ) : (
              <Copy aria-hidden="true" className="size-4" />
            )}
            <span>{copied ? 'Copied Summary' : 'Copy Details'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={resetForm}
          className="mt-6 text-sm font-medium text-[var(--primary)] underline underline-offset-4"
        >
          Prepare another enquiry
        </button>
      </div>
    );
  }

  const inputBase =
    'w-full min-h-11 rounded-[11px] border bg-[var(--bg)] px-4 py-3 text-[0.9375rem] text-[var(--ink)] placeholder:text-[var(--muted)]/75 transition-[border-color,background-color] duration-150';

  const fieldBorder = (hasErr: boolean) =>
    hasErr ? 'border-red-600 dark:border-red-400' : 'border-[var(--line)] focus:border-[var(--primary)]';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="panel-hairline rounded-[24px] bg-[var(--surface)] p-6 sm:p-9"
    >
      <div className="mb-7 border-b border-[var(--line)] pb-4">
        <p className="font-mono-tech text-[var(--primary)]">Trade Enquiry Desk</p>
        <h3 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[var(--ink)]">
          {heading}
        </h3>
      </div>

      {/* Honeypot field hidden from human visitors */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="enquiry-botcheck">Leave blank</label>
        <input
          id="enquiry-botcheck"
          name="botcheck"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.botcheck}
          onChange={(e) => setValues((v) => ({ ...v, botcheck: e.target.value }))}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="enquiry-name" className="text-sm font-medium text-[var(--ink)]">
            Full Name <span className="text-[var(--primary)]">*</span>
          </label>
          <input
            ref={nameRef}
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your full name…"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
            value={values.name}
            onChange={(e) => {
              setValues((v) => ({ ...v, name: e.target.value }));
              if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
            }}
            className={`${inputBase} ${fieldBorder(Boolean(errors.name))}`}
          />
          {errors.name && (
            <p id="enquiry-name-error" className="text-xs text-red-600 dark:text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="enquiry-email" className="text-sm font-medium text-[var(--ink)]">
            Business Email <span className="text-[var(--primary)]">*</span>
          </label>
          <input
            ref={emailRef}
            id="enquiry-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            required
            placeholder="e.g. procurement@company.com…"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
            value={values.email}
            onChange={(e) => {
              setValues((v) => ({ ...v, email: e.target.value }));
              if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
            }}
            className={`${inputBase} ${fieldBorder(Boolean(errors.email))}`}
          />
          {errors.email && (
            <p id="enquiry-email-error" className="text-xs text-red-600 dark:text-red-400">
              {errors.email}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="enquiry-company" className="text-sm font-medium text-[var(--ink)]">
            Company Name
          </label>
          <input
            id="enquiry-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Company or trading firm…"
            value={values.company}
            onChange={(e) => setValues((v) => ({ ...v, company: e.target.value }))}
            className={`${inputBase} ${fieldBorder(false)}`}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="enquiry-country" className="text-sm font-medium text-[var(--ink)]">
            Destination Country <span className="text-[var(--primary)]">*</span>
          </label>
          <input
            ref={countryRef}
            id="enquiry-country"
            name="country"
            type="text"
            autoComplete="country-name"
            required
            placeholder="e.g. United Arab Emirates…"
            aria-invalid={Boolean(errors.country)}
            aria-describedby={errors.country ? 'enquiry-country-error' : undefined}
            value={values.country}
            onChange={(e) => {
              setValues((v) => ({ ...v, country: e.target.value }));
              if (errors.country) setErrors((err) => ({ ...err, country: undefined }));
            }}
            className={`${inputBase} ${fieldBorder(Boolean(errors.country))}`}
          />
          {errors.country && (
            <p id="enquiry-country-error" className="text-xs text-red-600 dark:text-red-400">
              {errors.country}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2">
        <label htmlFor="enquiry-product" className="text-sm font-medium text-[var(--ink)]">
          Product of Interest
        </label>
        <input
          id="enquiry-product"
          name="productInterest"
          type="text"
          autoComplete="off"
          placeholder="e.g. Indian agricultural commodities, packaged goods, or sourcing request…"
          value={values.productInterest}
          onChange={(e) => setValues((v) => ({ ...v, productInterest: e.target.value }))}
          className={`${inputBase} ${fieldBorder(false)}`}
        />
      </div>

      <div className="mt-5 flex flex-col gap-2">
        <label htmlFor="enquiry-message" className="text-sm font-medium text-[var(--ink)]">
          Enquiry Details <span className="text-[var(--primary)]">*</span>
        </label>
        <textarea
          ref={messageRef}
          id="enquiry-message"
          name="message"
          rows={4}
          required
          placeholder="Share target product specifications, estimated volume, packaging, or delivery destination…"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'enquiry-message-error' : 'enquiry-message-help'}
          value={values.message}
          onChange={(e) => {
            setValues((v) => ({ ...v, message: e.target.value }));
            if (errors.message) setErrors((err) => ({ ...err, message: undefined }));
          }}
          className={`${inputBase} min-h-[120px] resize-y ${fieldBorder(Boolean(errors.message))}`}
        />
        {errors.message ? (
          <p id="enquiry-message-error" className="text-xs text-red-600 dark:text-red-400">
            {errors.message}
          </p>
        ) : (
          <p id="enquiry-message-help" className="text-xs text-[var(--muted)]">
            Enquiries are handled directly by our trade desk in Wardha, Maharashtra.
          </p>
        )}
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <Button type="submit" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending Enquiry…' : 'Send Trade Enquiry'}
        </Button>

        <a
          href={SITE_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--primary)] hover:underline underline-offset-4"
        >
          <MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.75} />
          <span>Or message directly on WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
