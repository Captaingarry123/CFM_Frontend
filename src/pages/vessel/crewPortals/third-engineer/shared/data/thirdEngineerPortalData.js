// Sample data of the 3rd Engineer portal, for the demo login only.

export const TE_PROFILE_CERTIFICATES = [
  { name: 'CoC — MEO Class IV', number: 'IND-MEO-88420', issued: 'Mar 2022', expiry: 'Mar 2027' },
  { name: 'STCW Basic Safety', number: 'STCW-IND-2020-4421', issued: 'Jan 2020', expiry: 'Jan 2030' },
  { name: 'Advanced Fire Fighting', number: 'AFF-IND-2019-883', issued: 'Jun 2019', expiry: 'Jun 2029' },
  { name: 'Medical First Aid', number: 'MFA-IND-2021-112', issued: 'Apr 2021', expiry: 'Apr 2026' },
];

export const VIEW_PTW = {
  id: 'm-viewptw',
  icon: 'fa-solid fa-file-shield',
  iconColor: 'var(--brand)',
  title: 'Permit Details',
  ptwNumber: 'PTW-E-2026-034',
  type: 'Hot Work',
  status: 'Active',
  approvedBy: 'C/E Petrov',
  workDescription: 'Welding repair on FO purifier mounting bracket. Purifier flat area isolated and fire watch posted.',
};

export const VIEW_RA = {
  id: 'm-viewra',
  icon: 'fa-solid fa-clipboard-check',
  iconColor: 'var(--brand)',
  title: 'Risk Assessment Details',
  raNumber: 'RA-E-2026-015',
  task: 'FO Purifier Bowl OH',
  riskLevel: 'Medium',
  reviewedBy: '2/E Chen',
  hazardsAndControls: `1. Heavy lifting — chain block + safety shoes
2. Hot surfaces — wait for cooling + gloves
3. Chemical exposure — goggles + face shield
4. Pinch points — proper tool usage
5. Slippery deck — clean before work`,
};

export const VIEW_DEF = {
  id: 'm-viewdef',
  icon: 'fa-solid fa-triangle-exclamation',
  iconColor: 'var(--am)',
  title: 'Deficiency Details',
  deficiencyNo: 'DEF-E-2026-028',
  equipment: 'FO Purifier No.1',
  priority: 'High',
  status: 'Open',
  description: 'Bowl vibration exceeding acceptable limits. Disc stack worn — requires replacement. Purifier taken out of service. FO Purifier No.2 handling all purification. Spare disc stack ordered — ETA next port (Shanghai, 21-Jun).',
};

export const VIEW_INC = {
  id: 'm-viewinc',
  icon: 'fa-solid fa-burst',
  iconColor: 'var(--rd)',
  title: 'Incident Details',
  incidentNo: 'INC-E-2026-008',
  type: 'Near Miss',
  severity: 'Medium',
  status: 'Under Investigation',
  description: 'During routine purifier check, LO spray from loose connection on LO purifier discharge line. No injury. Oil contained within drip tray. Connection re-tightened immediately. Area cleaned. Root cause: vibration loosening during previous bowl cleaning.',
};

export const VIEW_SPARE = {
  id: 'm-viewspare',
  icon: 'fa-solid fa-warehouse',
  iconColor: 'var(--brand)',
  title: 'Spare Part Details',
  partNumber: 'AL-MAPX-001',
  description: 'Disc stack — complete set',
  equipment: 'FO Purifier (Alfa Laval MAPX)',
  inStock: '1 set',
  minLevel: '1 set',
  location: 'E/R Store — Shelf B-3',
};

export const VIEW_CONS = {
  id: 'm-viewcons',
  icon: 'fa-solid fa-boxes-stacked',
  iconColor: 'var(--brand)',
  title: 'Consumable Details',
  item: 'Boiler Treatment Chemical',
  type: 'Chemical',
  inStock: '45 Litres',
  monthlyUsage: '~30 Litres',
  supplier: 'Unitor / Wilhelmsen',
  msdsAvailable: 'Yes — see document library',
};

export const VIEW_MSG = {
  id: 'm-viewmsg',
  icon: 'fa-solid fa-envelope',
  iconColor: 'var(--bl)',
  title: 'Message Details',
  from: 'Tech Supt — Mr. Nakamura',
  date: '18-Jun-2026',
  subject: 'Re: FO Purifier No.1 — Spare Parts ETA',
  message: `Dear C/E Petrov / 2/E Chen,

Regarding your report on FO Purifier No.1 disc stack deterioration:

1. Replacement disc stack set (AL-MAPX-001) has been ordered from Alfa Laval Singapore.
2. ETA: Shanghai port call (21-Jun-2026). Agent will arrange delivery.
3. Please ensure FO Purifier No.2 capacity is sufficient for current consumption.
4. If vibration on No.1 worsens, do not operate — safety first.

Best regards,
Mr. Nakamura
Technical Superintendent`,
};
