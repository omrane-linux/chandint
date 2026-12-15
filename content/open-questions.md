# Open Questions for Client (Chandan International)

Items below are flagged because they are either not yet published on the existing Google Site (`https://sites.google.com/view/chandan-international-trade`) or require client confirmation before finalizing production copy and integrations.

---

## 1. Product Portfolio & Catalogue
- **TODO: confirm with client** — Which product categories and specific SKUs will Chandan International prioritize first? (Currently, the site states the product portfolio is under development.)
- **TODO: confirm with client** — Once products are selected, please provide specifications, minimum order quantities (MOQ), packaging formats, and HS codes so `src/data/products.ts` can be populated.
- **TODO: confirm with client** — Are there existing sample packs or product photography from Wardha/Maharashtra suppliers that should replace placeholder/geometric graphics?

## 2. Export Markets & Target Regions
- **TODO: confirm with client** — The current Export Markets page lists 7 target markets: Canada, United Kingdom, United Arab Emirates (Dubai), Malaysia, Sri Lanka, Bangladesh, and Vietnam. Are there active shipments or buyers in these countries yet, or should they remain labeled as "Target Markets" / "Open to enquiries worldwide"?
- **TODO: confirm with client** — Which specific Indian departure ports (e.g., JNPT / Nhava Sheva, Mumbai, Nagpur ICD / MIHAN) should be displayed on trade-route visuals if any? (Not mentioned on source site; currently kept strictly centered on Wardha, Maharashtra.)

## 3. Ordering Process Steps
- **TODO: confirm with client** — The source site lists 5 ordering steps:
  1. Send an Enquiry
  2. Product Discussion
  3. Quotation
  4. Payment & Shipping
  5. Export Documentation
  The site blueprint also mentions dedicated steps for **Quality Check**, **Shipment Execution**, and **Delivery Follow-up**. Should those 3 additional steps be added to the `/how-to-order` workflow once operational details are finalized?
- **TODO: confirm with client** — Which Incoterms (e.g., FOB, CIF, EXW) and payment methods (e.g., L/C, T/T) are accepted for international orders? (Not disclosed on the source site.)

## 4. Company Registration, Compliance & Credentials
- **TODO: confirm with client** — Does Chandan International wish to publish IEC (Importer Exporter Code), GSTIN, APEDA, FIEO, or FSSAI/ISO registrations on the About / Why Choose Us / Footer sections?
- **TODO: confirm with client** — Is there a specific street/office address in Wardha, Maharashtra, India, or should the address remain `Wardha, Maharashtra, India`?
- **TODO: confirm with client** — Please confirm founder bio details for Chandan Hinge beyond name and role as Founder.
- **TODO: confirm with client** — Please confirm business operating hours (IST) for buyer communication expectations.

## 5. Technical & Form Integration
- **TODO: confirm with client** — Custom domain name (for canonical tags, `sitemap.xml`, `robots.txt`, and structured data `url` fields — currently configured via `SITE_URL` config with sensible placeholder/relative fallback).
- **TODO: confirm with client** — Form submission backend key: Web3Forms access key or Formspree form ID for `chandanhinge.international@gmail.com`. Currently the form supports a configurable Web3Forms endpoint via `VITE_WEB3FORMS_ACCESS_KEY` with an automatic `mailto:` fallback and copy-enquiry helper so enquiries always work cleanly even without an external API key configured.
- **TODO: confirm with client** — Official social profiles (LinkedIn, WhatsApp Business Catalog link) if any exist for `sameAs` in JSON-LD `Organization` schema.
