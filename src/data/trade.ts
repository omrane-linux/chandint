export interface ApproachStep {
  index: string;
  title: string;
  summary: string;
  focusTag: string;
}

export const APPROACH_STEPS: readonly ApproachStep[] = [
  {
    index: '01',
    title: 'Product Research & Selection',
    summary:
      'Evaluating Indian goods suited to international demand, specification requirements, and commercial viability before listing them.',
    focusTag: 'Market Fit',
  },
  {
    index: '02',
    title: 'Supplier Sourcing',
    summary:
      'Identifying dependable producers and domestic suppliers across Maharashtra and regional Indian trade hubs.',
    focusTag: 'Origin Network',
  },
  {
    index: '03',
    title: 'Quality Standards',
    summary:
      'Aligning product grading, packaging integrity, and inspection criteria with buyer expectations prior to dispatch.',
    focusTag: 'Verification',
  },
  {
    index: '04',
    title: 'Export Documentation',
    summary:
      'Preparing commercial invoices, packing lists, certificates, and shipping paperwork required for each destination.',
    focusTag: 'Compliance',
  },
  {
    index: '05',
    title: 'International Buyer Connections',
    summary:
      'Maintaining responsive, straightforward communication with importers, distributors, and procurement teams abroad.',
    focusTag: 'Buyer Desk',
  },
  {
    index: '06',
    title: 'Global Trade Partnerships',
    summary:
      'Building durable commercial relationships structured around repeat orders and transparent terms.',
    focusTag: 'Continuity',
  },
];

export interface OrderStep {
  step: string;
  slug: string;
  title: string;
  description: string;
  buyerInput: string;
  tradeOutput: string;
}

export const ORDER_STEPS: readonly OrderStep[] = [
  {
    step: '01',
    slug: 'send-enquiry',
    title: 'Send an Enquiry',
    description:
      'Contact us by email or WhatsApp and tell us which products you are interested in.',
    buyerInput: 'Product category or specification, destination country, estimated volume',
    tradeOutput: 'Direct response from our Wardha trade desk',
  },
  {
    step: '02',
    slug: 'product-discussion',
    title: 'Product Discussion',
    description:
      'We will discuss product details, availability and your requirements.',
    buyerInput: 'Quality grade preferences, packaging expectations, target timeline',
    tradeOutput: 'Supplier availability check and specification alignment',
  },
  {
    step: '03',
    slug: 'quotation',
    title: 'Quotation',
    description:
      'Pricing, minimum order quantity and other terms will be discussed and confirmed.',
    buyerInput: 'Confirmation of quantity, delivery terms, and commercial preferences',
    tradeOutput: 'Itemized quotation covering MOQ, unit pricing, and trade terms',
  },
  {
    step: '04',
    slug: 'payment-and-shipping',
    title: 'Payment & Shipping',
    description:
      'Payment and shipping arrangements will be agreed upon before order confirmation.',
    buyerInput: 'Agreement on payment schedule and freight routing',
    tradeOutput: 'Confirmed order terms and dispatch coordination',
  },
  {
    step: '05',
    slug: 'export-documentation',
    title: 'Export Documentation',
    description:
      'Required export documents will be prepared as applicable to the product and shipment.',
    buyerInput: 'Consignee details and destination import paperwork requirements',
    tradeOutput: 'Applicable export and customs documentation set prepared for clearance',
  },
];

export interface WhyChooseItem {
  code: string;
  title: string;
  description: string;
  basis: string;
}

export const WHY_CHOOSE_ITEMS: readonly WhyChooseItem[] = [
  {
    code: '01',
    title: 'India-Based Business',
    description: 'Located in Wardha, Maharashtra, India, operating directly within Indian agricultural and manufacturing supply corridors.',
    basis: 'Direct Ground Presence',
  },
  {
    code: '02',
    title: 'Product Sourcing',
    description: 'Focused on sourcing suitable Indian products matched to real importer specifications rather than generic stock lists.',
    basis: 'Targeted Selection',
  },
  {
    code: '03',
    title: 'Quality Focus',
    description: 'Dedicated to maintaining consistent quality standards across supplier vetting, packaging, and pre-dispatch checks.',
    basis: 'Standard Alignment',
  },
  {
    code: '04',
    title: 'Global Business Vision',
    description: 'Connecting Indian suppliers with international markets across North America, Europe, the Middle East, and Asia.',
    basis: 'Export Orientation',
  },
  {
    code: '05',
    title: 'Business Communication',
    description: 'Clear and professional communication from initial WhatsApp or email enquiry through quotation and paperwork.',
    basis: 'Single Point of Contact',
  },
  {
    code: '06',
    title: 'Long-Term Partnerships',
    description: 'Focused on building trusted business relationships with international buyers and suppliers for repeat trade.',
    basis: 'Relationship Continuity',
  },
];

export interface ExportMarket {
  id: string;
  name: string;
  hub: string;
  region: 'North America' | 'Europe' | 'Middle East' | 'Southeast Asia' | 'South Asia';
  coordsLabel: string;
  /** SVG coordinates inside viewBox="0 0 1000 500" */
  x: number;
  y: number;
  status: 'Target Market';
}

export const WARDHA_MAP_POINT = {
  name: 'Wardha, Maharashtra, India',
  coordsLabel: '20.7453° N, 78.6022° E',
  x: 696,
  y: 238,
} as const;

export const EXPORT_MARKETS: readonly ExportMarket[] = [
  {
    id: 'canada',
    name: 'Canada',
    hub: 'North America Corridor',
    region: 'North America',
    coordsLabel: '43.65° N, 79.38° W',
    x: 245,
    y: 148,
    status: 'Target Market',
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    hub: 'European Gateway',
    region: 'Europe',
    coordsLabel: '51.51° N, 0.13° W',
    x: 472,
    y: 138,
    status: 'Target Market',
  },
  {
    id: 'uae',
    name: 'United Arab Emirates (Dubai)',
    hub: 'GCC & Middle East Hub',
    region: 'Middle East',
    coordsLabel: '25.20° N, 55.27° E',
    x: 632,
    y: 222,
    status: 'Target Market',
  },
  {
    id: 'bangladesh',
    name: 'Bangladesh',
    hub: 'Bay of Bengal Corridor',
    region: 'South Asia',
    coordsLabel: '23.81° N, 90.41° E',
    x: 730,
    y: 226,
    status: 'Target Market',
  },
  {
    id: 'sri-lanka',
    name: 'Sri Lanka',
    hub: 'Indian Ocean Maritime Link',
    region: 'South Asia',
    coordsLabel: '6.93° N, 79.86° E',
    x: 702,
    y: 282,
    status: 'Target Market',
  },
  {
    id: 'malaysia',
    name: 'Malaysia',
    hub: 'Malacca Strait Hub',
    region: 'Southeast Asia',
    coordsLabel: '3.14° N, 101.69° E',
    x: 765,
    y: 294,
    status: 'Target Market',
  },
  {
    id: 'vietnam',
    name: 'Vietnam',
    hub: 'ASEAN Pacific Corridor',
    region: 'Southeast Asia',
    coordsLabel: '10.82° N, 106.63° E',
    x: 782,
    y: 266,
    status: 'Target Market',
  },
];

export const ABOUT_CONTENT = {
  title: 'About Chandan International',
  subtitle: 'Connecting Indian Products to Global Markets',
  paragraphs: [
    'Chandan International is an India-based import-export business located in Wardha, Maharashtra, India.',
    'We aim to connect Indian products with international markets and build strong business relationships with buyers and suppliers across the world.',
    'Our focus is on global trade, product sourcing, export opportunities and reliable business communication.',
  ],
  mission:
    'To promote Indian products in international markets and create long-term global trade partnerships.',
  vision: 'To become a trusted name in international import and export trade.',
} as const;
