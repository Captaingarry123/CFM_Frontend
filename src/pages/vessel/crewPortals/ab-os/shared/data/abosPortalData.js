export const ABOS_USER = {
  name: 'AB Lee, Jun-seo',
  displayName: 'AB Lee',
  rank: 'Able Seaman (AB)',
  employeeId: 'EMP-KOR-2020-0456',
  nationality: 'Korean',
  bosun: 'Bosun Kim, Dong-hyun',
  reportDate: '2026-06-19',
};

export const CERTIFICATES = [
  { name: 'Able Seaman Certificate', number: 'KOR-AB-2020-6614', issued: '15-May-2020', expires: '—', authority: 'KMA, Korea', status: 'good', statusLabel: 'No Expiry' },
  { name: 'STCW Basic Safety Training', number: 'BST-2022-9920', issued: '10-Feb-2022', expires: '10-Feb-2027', authority: 'KMA, Korea', status: 'good', statusLabel: 'Valid' },
  { name: 'Proficiency in Survival Craft', number: 'PSC-2022-4412', issued: '25-Feb-2022', expires: '25-Feb-2027', authority: 'KMA, Korea', status: 'good', statusLabel: 'Valid' },
  { name: 'Advanced Fire Fighting', number: 'AFF-2022-5523', issued: '15-Mar-2022', expires: '15-Mar-2027', authority: 'KMA, Korea', status: 'good', statusLabel: 'Valid' },
  { name: 'Medical First Aid', number: 'MFA-2022-6634', issued: '01-Apr-2022', expires: '01-Apr-2027', authority: 'KMA, Korea', status: 'good', statusLabel: 'Valid' },
  { name: 'Security Awareness (ISPS)', number: 'ISPS-2022-7745', issued: '15-Apr-2022', expires: '15-Apr-2027', authority: 'KMA, Korea', status: 'good', statusLabel: 'Valid' },
  { name: 'Panama Endorsement', number: 'PAN-R-2024-8812', issued: '15-Jun-2024', expires: '15-Jun-2029', authority: 'Panama Maritime Auth', status: 'good', statusLabel: 'Valid' },
];

export const ABOS_PROFILE_CERTIFICATES = CERTIFICATES.map(({ name, number, issued, expires, statusLabel }) => ({
  name,
  number,
  issued,
  expiry: expires,
  status: statusLabel || 'Valid',
}));

