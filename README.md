# Chandan International Website

Multi-page web application for **Chandan International** (`Wardha, Maharashtra, India`), built with Vite, React, TypeScript, and Tailwind CSS to replace the Google Site at `https://sites.google.com/view/chandan-international-trade`.

## Stack & Architecture

- **Framework**: React 19, TypeScript, Vite, React Router v7
- **Styling & Typography**: Tailwind CSS v4 with self-hosted `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, and `@fontsource/instrument-serif`
- **Motion**: `framer-motion` (`LazyMotion` + `domAnimation`, honoring `prefers-reduced-motion`) and `lenis` smooth scroll on fine-pointer desktop devices
- **Source Content & Open Questions**:
  - Extracted legacy site copy: [content/source-content.md](content/source-content.md)
  - Client confirmation checklist: [content/open-questions.md](content/open-questions.md)
- **Product Portfolio Data**: Typed in [src/data/products.ts](src/data/products.ts) (`PRODUCTS` is currently empty while portfolio selection is finalized; adding items renders category filters and specification cards automatically).

## Routes

- `/` (`/home` redirects to `/` with canonical URL pointing to `/`)
- `/our-products`
- `/export-markets`
- `/how-to-order`
- `/why-choose-us`
- `/about-us`
- `/contact-us`
- `*` (404 fallback page)

## Local Development

```bash
npm install
npm run dev
```

Production build and local preview:

```bash
npm run build
npm run preview
```

## Enquiry Form Configuration

The enquiry form in `src/components/EnquiryForm.tsx` supports Web3Forms submission. Set an access key in `.env` (or in your hosting provider environment variables):

```bash
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

When `VITE_WEB3FORMS_ACCESS_KEY` is not set, submitting the form prepares the formatted enquiry and offers one-click dispatch via WhatsApp (`+91 97644 09105`), `mailto:chandanhinge.international@gmail.com`, or clipboard copy.

## Static Deployment

Build command: `npm run build`
Output directory: `dist`

### Vercel / Netlify / Cloudflare Pages

Ensure SPA fallback rewrites are configured so direct visits to `/our-products`, `/export-markets`, etc. serve `index.html`:

- **Vercel**: Add `vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }` (included).
- **Netlify**: `public/_redirects` with `/* /index.html 200` (included).
- **Cloudflare Pages**: Handles SPA fallback automatically when no `404.html` overrides root, or uses `_redirects`.

Update `SITE_CONFIG.siteUrl` in `src/constants/site.ts`, `public/sitemap.xml`, and `public/robots.txt` once the production custom domain is finalized.
