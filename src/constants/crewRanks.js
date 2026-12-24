/**
 * Single source of truth for crew ranks / positions across the app.
 *
 * Used by:
 *   - Vessel Portal "Login as Crew" tier dropdown (DailyCrewList.js)
 *   - Crewing Officer portal "Generate New Contract" rank dropdown
 *     (injected at render time via [data-rank-source] markers)
 *
 * To add or rename a rank, edit ONLY this file.
 */

export const CREW_TIERS = [
  {
    id: 1,
    name: 'Tier 1',
    title: 'Senior Command',
    iconName: 'Crown',
    accent: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.10)',
    accentBorder: 'rgba(245, 158, 11, 0.25)',
    ranks: ['Master', 'Chief Engineer']
  },
  {
    id: 2,
    name: 'Tier 2',
    title: 'Heads of Department',
    iconName: 'Shield',
    accent: '#3b82f6',
    accentSoft: 'rgba(59, 130, 246, 0.10)',
    accentBorder: 'rgba(59, 130, 246, 0.25)',
    ranks: ['Chief Officer', '2nd Engineer', 'ETO']
  },
  {
    id: 3,
    name: 'Tier 3',
    title: 'Officers & Bosun',
    iconName: 'Anchor',
    accent: '#10b981',
    accentSoft: 'rgba(16, 185, 129, 0.10)',
    accentBorder: 'rgba(16, 185, 129, 0.25)',
    ranks: ['2nd Officer', '3rd Engineer', '3rd Officer', 'Bosun', 'Safety Officer', "Ship's Medic"]
  },
  {
    id: 4,
    name: 'Tier 4',
    title: 'Ratings & Catering',
    iconName: 'Wrench',
    accent: '#64748b',
    accentSoft: 'rgba(100, 116, 139, 0.10)',
    accentBorder: 'rgba(100, 116, 139, 0.25)',
    ranks: ['Fitter', 'Welder', 'AB/OS', 'Oiler/Wiper', 'Cook/Steward']
  }
];

/** Flat ordered list of every rank/position. */
export const ALL_CREW_RANKS = CREW_TIERS.flatMap((tier) => tier.ranks);

/**
 * Map of `data-rank-source` value -> the rank list to render.
 * Add new keys here when other dropdowns need different subsets.
 */
export const RANK_SOURCES = {
  all: ALL_CREW_RANKS,
  tier1: CREW_TIERS[0].ranks,
  tier2: CREW_TIERS[1].ranks,
  tier3: CREW_TIERS[2].ranks,
  tier4: CREW_TIERS[3].ranks
};

/**
 * Walks an HTML container and populates any
 *   <select data-rank-source="all">
 * with <option> tags built from the shared rank list. Any existing
 * placeholder option (typically the empty "Select" option) is preserved
 * as the first option.
 */
export const populateRankSelects = (root) => {
  if (!root || typeof root.querySelectorAll !== 'function') return;
  const selects = root.querySelectorAll('select[data-rank-source]');
  selects.forEach((select) => {
    if (select.dataset.rankHydrated === '1') return;

    const sourceKey = select.getAttribute('data-rank-source') || 'all';
    const ranks = RANK_SOURCES[sourceKey] || RANK_SOURCES.all;

    const placeholder = select.querySelector('option[value=""]');
    select.innerHTML = '';
    if (placeholder) select.appendChild(placeholder);

    ranks.forEach((rank) => {
      const opt = document.createElement('option');
      opt.value = rank;
      opt.textContent = rank;
      select.appendChild(opt);
    });

    select.dataset.rankHydrated = '1';
  });
};
