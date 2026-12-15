export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  summary: string;
  origin?: string;
  moq?: string;
  packaging?: string;
  hsCode?: string;
  specifications?: Record<string, string>;
}

/**
 * Product portfolio data structure.
 * Currently empty while Chandan International completes final product selection.
 * Adding ProductItem entries here automatically activates category filters and product cards.
 */
export const PRODUCTS: ProductItem[] = [];

export interface ReadinessStage {
  code: string;
  area: string;
  status: string;
  detail: string;
}

export const CATALOGUE_READINESS: readonly ReadinessStage[] = [
  {
    code: '01',
    area: 'Product Selection',
    status: 'In Progress',
    detail: 'Finalizing suitable Indian export lines based on buyer demand and supplier reliability.',
  },
  {
    code: '02',
    area: 'Supplier Sourcing',
    status: 'Active',
    detail: 'Establishing vetted producer relationships centered around Wardha and Maharashtra.',
  },
  {
    code: '03',
    area: 'Quality Standards',
    status: 'Defined',
    detail: 'Structuring grading, inspection, and export packaging protocols per product line.',
  },
  {
    code: '04',
    area: 'Export Documentation',
    status: 'Ready',
    detail: 'Commercial paperwork and compliance preparation aligned to destination requirements.',
  },
];
