/**
 * Reference data for the "Hierarchy & Connections" screen: who reports to whom
 * in Procurement and the Warehouse, and what flows between departments.
 *
 * WHY here and not from the API: this is an explanation of the company set-up,
 * not live data. It changes when the organisation changes.
 */
export const ORGANISATION = [
  {
    name: 'Procurement',
    levels: [
      [{ title: 'CEO', reference: 'Company' }],
      [{ title: 'Procurement Director (Head of Procurement)', reference: 'P1 · L5' }],
      [
        { title: 'Procurement Manager', reference: 'P2 · L4' },
        { title: 'Category Manager (incl. Contracts)', reference: 'P3 · L4' },
        { title: 'Vendor / Supplier Manager', reference: 'P6 · L3' },
        { title: 'Logistics Manager', reference: 'P7 · L4' },
        { title: 'Invoice / P2P Controller', reference: 'P9 · L2' },
        { title: 'Procurement Analyst (incl. Catalogue)', reference: 'P10 · L2–L3' },
      ],
      [
        { title: 'Buyer / Purchase Officer', reference: 'P4 · L2–L3' },
        { title: 'Logistics Coordinator', reference: 'P8 · L2' },
      ],
      [{ title: 'Purchase Assistant', reference: 'P5 · L1' }],
    ],
  },
  {
    name: 'Warehouse',
    levels: [
      [{ title: 'Warehouse Manager', reference: 'W1 · L4' }],
      [{ title: 'Hub Supervisor', reference: 'W2 · L3' }],
      [
        { title: 'Receiving & QC Inspector', reference: 'W3 · L2' },
        { title: 'Storekeeper (incl. Dispatch)', reference: 'W4 · L1–L2' },
        { title: 'Inventory Controller', reference: 'W5 · L2' },
      ],
    ],
  },
];

export const CONNECTIONS = [
  {
    id: 'pms',
    department: 'Vessel PMS portal (CrewDex PMS v12)',
    flow: 'Requisitions (job spares / services with job & SFI, stores & provisions), Master approval, receipt on board; status, PO and budget back to the vessel',
    direction: 'PMS ⇄ Procurement',
  },
  {
    id: 'technical',
    department: 'Technical portals (Tech Superintendent, Tech Director, Tech Officer)',
    flow: 'Technical approval of requisitions (Supt below the company limit, Director from it); own the vessel OPEX budget and approve over-budget POs; see POs, delivery and invoices read-only',
    direction: 'Technical ⇄ Procurement',
  },
  {
    id: 'operations',
    department: 'Operations portals (Ops Manager, Ops Officer, Port Captain, Marine Superintendent)',
    flow: 'Vessel schedule / ETA, port agents and boarding for delivery planning',
    direction: 'Operations → Logistics',
  },
  {
    id: 'qhse',
    department: 'QHSE',
    flow: 'LSA/FFA & medical items, vendor HSE, NCR for defective supply',
    direction: 'Both ways',
  },
  {
    id: 'finance',
    department: 'Finance',
    flow: 'OPEX budget codes, invoice match, supplier payment',
    direction: 'Procurement → Finance',
  },
  {
    id: 'warehouse',
    department: 'Warehouse (Manager, Hub Supervisor, Receiving & QC, Storekeeper, Inventory Controller)',
    flow: 'GRN and inspection, discrepancies back to the buyer and vendor manager, hub stock, surplus to vessels',
    direction: 'Procurement ⇄ Warehouse',
  },
];
