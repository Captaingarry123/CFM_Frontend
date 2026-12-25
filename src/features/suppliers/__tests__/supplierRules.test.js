import { changesOf, COUNTRIES, doubleIn, findCountries, isOtherCompany, newSupplier, supplierProblems } from '../supplierRules';

test('countries come with a name, without groups and former countries', () => {
  const codes = COUNTRIES.map((c) => c.code);
  expect(codes).toEqual(expect.arrayContaining(['NO', 'IN', 'SG', 'GB', 'HK']));
  ['EU', 'UN', 'SU', 'ZZ', 'UK'].forEach((code) => expect(codes).not.toContain(code));
  expect(new Set(COUNTRIES.map((c) => c.name)).size).toBe(COUNTRIES.length); // each country once
  expect(COUNTRIES.length).toBeGreaterThan(240);
  expect(COUNTRIES.length).toBeLessThan(255);
});

test('a country is found by the start of its name first', () => {
  expect(findCountries('ind')[0].name).toBe('India');
  expect(findCountries('')).toEqual([]);
});

test('a new supplier needs a name and a country, and sends only what was filled in', () => {
  expect(supplierProblems({ name: ' ' })).toEqual(['Company name', 'Country']);
  expect(newSupplier({ name: ' Alfa ', country: 'NO', phone: '', email: ' a@b.example ' })).toEqual({ name: 'Alfa', country: 'NO', email: 'a@b.example' });
});

test('a change sends only what differs, also an emptied field', () => {
  const s = { id: 's1', name: 'Alfa', country: 'NO', phone: '1', supplies: null, status: 'clear' };
  expect(changesOf(s, { ...s, phone: '', supplies: '' })).toEqual({ phone: '' });
  expect(isOtherCompany({ phone: '' })).toBe(false);
  expect(isOtherCompany(changesOf(s, { ...s, country: 'SE' }))).toBe(true);
});

test('only a double entry is a question', () => {
  const error = (code) => ({ response: { data: { error: code, details: { matches: [{ id: 's1' }] } } } });
  expect(doubleIn(error('supplier_exists'))).toEqual({ exact: true, matches: [{ id: 's1' }] });
  expect(doubleIn(error('supplier_similar')).exact).toBe(false);
  expect(doubleIn(error('bad_request'))).toBeNull();
  expect(doubleIn(new Error('x'))).toBeNull();
});
