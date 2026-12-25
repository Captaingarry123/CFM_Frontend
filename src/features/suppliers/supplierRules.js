/** Pure rules of the supplier list: countries, what a form still needs, and what to send. The server checks everything again. */

const names = new Intl.DisplayNames(['en'], { type: 'region', fallback: 'none' });
const LETTERS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
/** Codes the browser has a name for that are groups of countries, tests or former countries. */
const NOT_COUNTRIES = new Set(['AN', 'BU', 'CS', 'CT', 'DD', 'DG', 'DY', 'EA', 'EU', 'EZ', 'FQ', 'FX', 'HV', 'IC', 'JT', 'MI', 'NH', 'NQ', 'NT', 'PC', 'PU', 'PZ', 'QO',
  'QU', 'RH', 'SU', 'TP', 'UK', 'UN', 'VD', 'WK', 'XA', 'XB', 'YD', 'YU', 'ZR', 'ZZ']);

/** [{ code, name }] by name. Taken from the browser, so that no list has to be kept here. */
export const COUNTRIES = LETTERS.flatMap((a) => LETTERS.map((b) => a + b))
  .filter((code) => !NOT_COUNTRIES.has(code))
  .map((code) => ({ code, name: names.of(code) }))
  .filter((c) => c.name)
  .sort((a, b) => a.name.localeCompare(b.name));

/** Names that start with the typed text first: "ind" is India before British Indian Ocean Territory. */
export function findCountries(typed, count = 6) {
  const q = typed.trim().toLowerCase();
  if (!q) return [];
  const at = (c) => c.name.toLowerCase().indexOf(q);
  return COUNTRIES.filter((c) => at(c) >= 0).sort((a, b) => (at(a) > 0) - (at(b) > 0)).slice(0, count);
}

export const STATUSES = [
  { value: 'new', label: 'Not screened yet' },
  { value: 'clear', label: 'Screened' },
  { value: 'overdue', label: 'Screening overdue' },
  { value: 'suspended', label: 'Suspended' },
  { value: 'blacklisted', label: 'Blacklisted' },
];

export const FIELDS = [
  { key: 'supplies', label: 'Supplies (optional)', hint: 'For example engine spares, paint, rope', maxLength: 200 },
  { key: 'registrationNo', label: 'Company registration number (optional)', maxLength: 60 },
  { key: 'contactName', label: 'Contact person (optional)', maxLength: 200 },
  { key: 'email', label: 'Email (optional)', type: 'email', maxLength: 254 },
  { key: 'phone', label: 'Phone (optional)', maxLength: 40 },
];
const KEYS = ['name', 'country', ...FIELDS.map((f) => f.key)];
const textOf = (v) => String(v ?? '').trim();

export const supplierProblems = (v) => [textOf(v.name).length < 2 && 'Company name', !v.country && 'Country'].filter(Boolean);

/** A new entry: only what was filled in. */
export const newSupplier = (v) => Object.fromEntries(KEYS.map((k) => [k, textOf(v[k])]).filter(([, s]) => s));

/** Only the fields that differ from the entry; an emptied field is sent empty. */
export const changesOf = (supplier, v) => Object.fromEntries(KEYS.map((k) => [k, textOf(v[k])]).filter(([k, s]) => s !== textOf(supplier[k])));

/** Another name, country or number can be another company, so it is screened again. */
export const isOtherCompany = (changes) => ['name', 'country', 'registrationNo'].some((k) => k in changes);

/** The server found entries that may be the same company: { exact, matches }, or null for any other error. */
export function doubleIn(error) {
  const body = error?.response?.data;
  if (body?.error !== 'supplier_exists' && body?.error !== 'supplier_similar') return null;
  return { exact: body.error === 'supplier_exists', matches: body.details?.matches || [] };
}

export const summaryOf = (s) => [s.name, s.countryName, s.supplies, s.statusText].filter(Boolean).join(' · ');
