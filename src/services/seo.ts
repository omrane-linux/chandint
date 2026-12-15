import { SITE_CONFIG } from '../constants/site';

export function canonicalUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized === '/') return `${SITE_CONFIG.siteUrl}/`;
  const withoutTrailing = normalized.endsWith('/')
    ? normalized.slice(0, -1)
    : normalized;
  return `${SITE_CONFIG.siteUrl}${withoutTrailing}`;
}

export function organizationJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.siteUrl}/#organization`,
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.siteUrl}/`,
    description: `${SITE_CONFIG.shortTagline}. ${SITE_CONFIG.positioning}`,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phoneRaw,
    founder: {
      '@type': 'Person',
      name: SITE_CONFIG.founder,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Wardha',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: SITE_CONFIG.phoneRaw,
      email: SITE_CONFIG.email,
      availableLanguage: ['English', 'Hindi', 'Marathi'],
    },
  };
}

export function websiteJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.siteUrl}/#website`,
    url: `${SITE_CONFIG.siteUrl}/`,
    name: SITE_CONFIG.name,
    publisher: {
      '@id': `${SITE_CONFIG.siteUrl}/#organization`,
    },
  };
}

export function breadcrumbListJsonLd(
  items: ReadonlyArray<{ name: string; path: string }>,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}
