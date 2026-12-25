export const COOK_USER = {
  name: 'Santos, Miguel',
  rank: 'Chief Cook',
  employeeId: 'EMP-PHL-2018-0234',
  nationality: 'Filipino',
  reportDate: '2026-06-19',
};

export const CERTIFICATES = [
  { name: "Ship's Cook Certificate", number: 'PHL-COOK-2018-3421', issued: '15-Mar-2018', expires: '—', authority: 'MARINA, Philippines', status: 'good', statusLabel: 'No Expiry', highlight: true },
  { name: 'STCW Basic Safety Training', number: 'BST-PHL-2020-8812', issued: '10-Jan-2020', expires: '10-Jan-2025', authority: 'MARINA, Philippines', status: 'danger', statusLabel: 'Expired' },
  { name: 'Food Safety & Hygiene (HACCP)', number: 'HACCP-2023-1104', issued: '20-Jun-2023', expires: '20-Jun-2028', authority: 'DNV Maritime Academy', status: 'good', statusLabel: 'Valid' },
  { name: 'Proficiency in Survival Craft', number: 'PSC-PHL-2020-4456', issued: '25-Jan-2020', expires: '25-Jan-2025', authority: 'MARINA, Philippines', status: 'danger', statusLabel: 'Expired' },
  { name: 'Advanced Fire Fighting', number: 'AFF-PHL-2020-5567', issued: '10-Feb-2020', expires: '10-Feb-2025', authority: 'MARINA, Philippines', status: 'danger', statusLabel: 'Expired' },
  { name: 'Medical First Aid', number: 'MFA-PHL-2020-6678', issued: '01-Mar-2020', expires: '01-Mar-2025', authority: 'MARINA, Philippines', status: 'danger', statusLabel: 'Expired' },
  { name: 'Security Awareness (ISPS)', number: 'ISPS-PHL-2020-7789', issued: '15-Mar-2020', expires: '15-Mar-2025', authority: 'MARINA, Philippines', status: 'danger', statusLabel: 'Expired' },
  { name: 'Panama Endorsement', number: 'PAN-R-2024-9923', issued: '01-Jul-2024', expires: '01-Jul-2029', authority: 'Panama Maritime Auth', status: 'good', statusLabel: 'Valid' },
];

export const COOK_PROFILE_CERTIFICATES = CERTIFICATES.map(({ name, number, issued, expires, statusLabel }) => ({
  name,
  number,
  issued,
  expiry: expires,
  status: statusLabel || 'Valid',
}));

