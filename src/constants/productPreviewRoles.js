/**
 * All DexCentral portal roles for Product Preview (landing popup + admin uploads).
 * Grouped by department — matches the Role Impact Matrix on the home page.
 */

export const PRODUCT_PREVIEW_TIERS = [
  {
    id: 'hr',
    name: 'HR & Crewing',
    title: 'Shore · Crewing & HR',
    accent: '#3b82f6',
    accentSoft: 'rgba(59, 130, 246, 0.10)',
    accentBorder: 'rgba(59, 130, 246, 0.25)',
    ranks: [
      'MD Director',
      'Fleet Director',
      'HR Director',
      'Crewing Manager',
      'Crewing Superintendent',
      'Senior Crewing Officer',
      'Crewing Officer',
      'Crewing Coordinator',
    ],
  },
  {
    id: 'vessel',
    name: 'Vessel',
    title: 'On board · Command to ratings',
    accent: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.10)',
    accentBorder: 'rgba(245, 158, 11, 0.25)',
    ranks: [
      'Master',
      'Chief Officer',
      'Chief Engineer',
      'Second Engineer',
      '2nd Officer',
      '3rd Engineer',
      '3rd Officer',
      'ETO',
      'Bosun',
      'Oiler / Wiper',
      'AB / OS',
      'Chief Cook',
    ],
  },
  {
    id: 'ops',
    name: 'Operations',
    title: 'Technical & marine operations',
    accent: '#10b981',
    accentSoft: 'rgba(16, 185, 129, 0.10)',
    accentBorder: 'rgba(16, 185, 129, 0.25)',
    ranks: [
      'Tech Director',
      'Ops Manager',
      'Tech Superintendent',
      'Port Captain',
      'Port Engineer',
      'Assist Technical Manager',
      'Marine Superintendent',
    ],
  },
  {
    id: 'finance',
    name: 'Finance',
    title: 'Fleet finance & payroll',
    accent: '#8b5cf6',
    accentSoft: 'rgba(139, 92, 246, 0.10)',
    accentBorder: 'rgba(139, 92, 246, 0.25)',
    ranks: [
      'Finance Director',
      'Accounts Payable Manager',
      'DA Officer',
      'Payroll Manager',
      'Auditor (Read-Only)',
    ],
  },
  {
    id: 'qhse',
    name: 'QHSE',
    title: 'Safety, compliance & environment',
    accent: '#ef4444',
    accentSoft: 'rgba(239, 68, 68, 0.10)',
    accentBorder: 'rgba(239, 68, 68, 0.25)',
    ranks: [
      'DPA',
      'Fleet Safety Officer',
      'QHSE Manager',
      'PSC Coordinator',
      'Environmental Officer',
    ],
  },
  {
    id: 'warehouse',
    name: 'Warehouse',
    title: 'Inventory & dispatch',
    accent: '#64748b',
    accentSoft: 'rgba(100, 116, 139, 0.10)',
    accentBorder: 'rgba(100, 116, 139, 0.25)',
    ranks: [
      'Warehouse Manager',
      'Store Keeper',
      'Inventory Controller',
      'Dispatch Coordinator',
    ],
  },
  {
    id: 'purchasing',
    name: 'Purchasing',
    title: 'Procurement & vendors',
    accent: '#0ea5e9',
    accentSoft: 'rgba(14, 165, 233, 0.10)',
    accentBorder: 'rgba(14, 165, 233, 0.25)',
    ranks: [
      'Purchasing Manager',
      'Senior Buyer',
      'Buyer',
      'Approval Authority',
      'Vendor Manager',
    ],
  },
  {
    id: 'partners',
    name: 'Partner',
    title: 'External portals',
    accent: '#a8701a',
    accentSoft: 'rgba(168, 112, 26, 0.10)',
    accentBorder: 'rgba(168, 112, 26, 0.25)',
    ranks: ['Manning Agent', 'Port Agent', 'Seafarer'],
  },
];

export const ALL_PRODUCT_PREVIEW_RANKS = PRODUCT_PREVIEW_TIERS.flatMap((tier) => tier.ranks);

/** Always open to the public — no preview password required. */
export const PUBLIC_PRODUCT_PREVIEW_RANKS = [
  'Crewing Officer',
  'DPA',
  'Ops Manager',
  'Chief Engineer',
];

export const isPublicPreviewRank = (rank) =>
  PUBLIC_PRODUCT_PREVIEW_RANKS.includes(String(rank || '').trim());

export const PRODUCT_PREVIEW_INTRO =
  'Explore role-specific DexCentral previews tailored to your position. Four previews are open to everyone; additional roles are available on request or with an access code from our team.';
