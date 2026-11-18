jest.mock('./api', () => ({ api: { get: jest.fn() } }));

beforeEach(() => { jest.useFakeTimers(); jest.resetModules(); });
afterEach(() => { jest.clearAllTimers(); jest.useRealTimers(); localStorage.removeItem('dexcentral_portal_config'); });

function permission(portal) {
  localStorage.setItem('dexcentral_portal_config', JSON.stringify({ portals: { 'safety-asst': portal } }));
  return require('./portalConfigHelper').isSectionPermitted;
}

test('Hierarchy is available when an older Safety Assistant section list omits it', () => {
  const permitted = permission({ isEnabled: true, sections: [{ sectionId: 'dash' }] });
  expect(permitted('safety-assistant', 'hierarchy')).toBe(true);
  expect(permitted('safety-asst', 'hierarchy')).toBe(true);
  expect(permitted('safety-assistant', 'unknown-section')).toBe(false);
});

test.each([{ isHidden: true }, { isRemoved: true }, { isEnabled: false }])('explicit Hierarchy restrictions remain effective: %j', (restriction) => {
  const permitted = permission({ isEnabled: true, sections: [{ sectionId: 'hierarchy', ...restriction }] });
  expect(permitted('safety-assistant', 'hierarchy')).toBe(false);
});

test('a disabled portal still blocks Hierarchy', () => {
  const permitted = permission({ isEnabled: false, sections: [{ sectionId: 'dash' }] });
  expect(permitted('safety-assistant', 'hierarchy')).toBe(false);
});
