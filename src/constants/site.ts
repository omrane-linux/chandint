export const SITE_CONFIG = {
  name: 'Chandan International',
  shortTagline: 'IMPORT | EXPORT | GLOBAL TRADE',
  positioning: 'Connecting Indian Products to Global Markets.',
  founder: 'Chandan Hinge',
  location: 'Wardha, Maharashtra, India',
  coordinates: {
    lat: 20.7453,
    lng: 78.6022,
    label: '20.7453° N, 78.6022° E',
  },
  email: 'chandanhinge.international@gmail.com',
  phoneDisplay: '+91 97644 09105',
  phoneRaw: '+919764409105',
  whatsappNumber: '919764409105',
  whatsappUrl:
    'https://wa.me/919764409105?text=Hello%20Chandan%20International%2C%20I%20would%20like%20to%20discuss%20an%20export%20enquiry.',
  siteUrl: 'https://chandaninternational.com',
  sourceUrl: 'https://sites.google.com/view/chandan-international-trade',
} as const;

export interface NavItem {
  label: string;
  to: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Our Products', to: '/our-products' },
  { label: 'Export Markets', to: '/export-markets' },
  { label: 'How to Order', to: '/how-to-order' },
  { label: 'Why Choose Us', to: '/why-choose-us' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Contact Us', to: '/contact-us' },
];

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
}

export const ROUTE_META: Record<string, RouteSeoMeta> = {
  home: {
    path: '/',
    title: 'Chandan International | Import, Export & Global Trade',
    description:
      'Chandan International is an import-export business in Wardha, Maharashtra, India connecting Indian products with international buyers.',
  },
  products: {
    path: '/our-products',
    title: 'Our Products | Chandan International',
    description:
      'Product portfolio under development at Chandan International. Submit custom Indian product sourcing enquiries by WhatsApp or email.',
  },
  markets: {
    path: '/export-markets',
    title: 'Export Markets | Chandan International',
    description:
      'Target export markets including Canada, United Kingdom, UAE (Dubai), Malaysia, Sri Lanka, Bangladesh, and Vietnam from Wardha, India.',
  },
  order: {
    path: '/how-to-order',
    title: 'How to Order | Chandan International',
    description:
      'Five-step export ordering process from initial enquiry and product discussion to quotation, payment terms, and export documentation.',
  },
  why: {
    path: '/why-choose-us',
    title: 'Why Choose Us | Chandan International',
    description:
      'Work with Chandan International in Wardha, Maharashtra for direct Indian supplier sourcing, quality standards, and clear buyer communication.',
  },
  about: {
    path: '/about-us',
    title: 'About Us | Chandan International',
    description:
      'About Chandan International, founded by Chandan Hinge in Wardha, Maharashtra, India. Mission, vision, and global trade focus.',
  },
  contact: {
    path: '/contact-us',
    title: 'Contact Us | Chandan International',
    description:
      'Contact Chandan International by enquiry form, WhatsApp (+91 97644 09105), or email for Indian product sourcing and trade partnerships.',
  },
  notFound: {
    path: '/404',
    title: 'Page Not Found | Chandan International',
    description: 'The requested page could not be found on Chandan International.',
  },
};
