/**
 * Contract-based crew login.
 *
 * Crew Contracts are persisted on the backend (CrewContract collection) by the
 * Crewing Officer portal. The contract ID is the only credential needed to
 * sign in on the vessel side: the entered ID is looked up via the API, and
 * if a matching contract exists, the login is allowed and the contract record
 * is returned so the caller can use the stored crew name / rank / vessel for
 * the session. Any other ID is rejected with "Invalid credentials".
 */

import { api } from './api';

/**
 * Seed contracts hard-coded into the Active Contracts tab of the CO portal.
 * These exist so the mock data shown on a fresh portal session can also be
 * used to log in even before the backend has any real records.
 * Must stay in sync with `SEED_ACTIVE_CONTRACTS` in CrewContractsScreen.js.
 */
const SEED_CONTRACTS = [
  {
    id: 'SEA-2026-0451',
    crewMember: 'Capt. J. Smith',
    rank: 'Master',
    vessel: 'MV Nordic Spirit',
    seed: true,
  },
  {
    id: 'SEA-2026-0503',
    crewMember: 'Wei Chen',
    rank: '3rd Engineer',
    vessel: 'MV Gulf Pioneer',
    seed: true,
  },
  {
    id: 'SEA-2026-0521',
    crewMember: 'C. Mendez',
    rank: 'Bosun',
    vessel: 'MV Nordic Spirit',
    seed: true,
  },
];

const norm = (v) => String(v || '').trim().toLowerCase();

const RANK_ALIASES = {
  master: 'master',
  captain: 'master',
  'master (captain)': 'master',
  'chief engineer': 'chief engineer',
  'c/e': 'chief engineer',
  'chief officer': 'chief officer',
  'c/o': 'chief officer',
  'chief mate': 'chief officer',
  '2nd engineer': '2nd engineer',
  'second engineer': '2nd engineer',
  '2/e': '2nd engineer',
  '3rd engineer': '3rd engineer',
  'third engineer': '3rd engineer',
  '3/e': '3rd engineer',
  '2nd officer': '2nd officer',
  'second officer': '2nd officer',
  '2/o': '2nd officer',
  '2nd mate': '2nd officer',
  '3rd officer': '3rd officer',
  'third officer': '3rd officer',
  '3/o': '3rd officer',
  '3rd mate': '3rd officer',
  eto: 'eto',
  bosun: 'bosun',
  'ab/os': 'ab/os',
  ab: 'ab/os',
  os: 'ab/os',
  'able seaman': 'ab/os',
  'oiler/wiper': 'oiler/wiper',
  oiler: 'oiler/wiper',
  wiper: 'oiler/wiper',
  'cook/steward': 'cook/steward',
  cook: 'cook/steward',
  steward: 'cook/steward',
};

export const normalizeCrewRank = (rank) => {
  const key = norm(rank).replace(/[_-]/g, ' ').replace(/\s+/g, ' ');
  return RANK_ALIASES[key] || key;
};

export const ranksMatch = (a, b) => normalizeCrewRank(a) === normalizeCrewRank(b);

export const vesselsMatch = (a, b) => {
  const left = norm(a).replace(/\s+/g, ' ');
  const right = norm(b).replace(/\s+/g, ' ');
  if (!left || !right) return true;
  return left === right;
};

const validateContractAccess = (contract, { selectedRank, vesselName }) => {
  if (selectedRank && contract.rank && !ranksMatch(contract.rank, selectedRank)) {
    return {
      ok: false,
      code: 'rank-mismatch',
      reason: `This Contract ID is assigned to "${contract.rank}" on ${contract.vessel || 'this vessel'}. You selected "${selectedRank}". Please choose the correct rank and try again.`,
    };
  }

  if (vesselName && contract.vessel && !vesselsMatch(contract.vessel, vesselName)) {
    return {
      ok: false,
      code: 'vessel-mismatch',
      reason: `This Contract ID belongs to vessel "${contract.vessel}", not "${vesselName}". Please sign in from the correct vessel portal.`,
    };
  }

  return null;
};

/**
 * Validate a crew login attempt against the contract list.
 *
 * 1. If the entered ID matches a seed contract, allow login locally.
 * 2. Otherwise, ask the backend whether the contract exists in the database.
 * 3. The selected rank and current vessel must match the contract record.
 *
 * @param {Object} args
 * @param {string} args.userId  Value typed in the "Contract ID" field.
 * @param {string} [args.selectedRank] Rank chosen in the "Login as Crew" dropdown.
 * @param {string} [args.vesselName] Current vessel portal name.
 * @returns {Promise<{ ok: true, contract: Object } | { ok: false, reason: string, code?: string }>}
 */
export const validateContractLogin = async ({ userId, selectedRank, vesselName }) => {
  const contractId = String(userId || '').trim();
  if (!contractId) {
    return { ok: false, code: 'empty', reason: 'Please enter your Contract ID.' };
  }

  const seedHit = SEED_CONTRACTS.find((c) => norm(c.id) === norm(contractId));
  if (seedHit) {
    const accessError = validateContractAccess(seedHit, { selectedRank, vesselName });
    if (accessError) return accessError;
    return { ok: true, contract: seedHit };
  }

  try {
    const params = new URLSearchParams();
    if (selectedRank) params.set('rank', selectedRank);
    if (vesselName) params.set('vessel', vesselName);
    const query = params.toString();
    const res = await api.get(
      `/vessel/crew-contracts/lookup/${encodeURIComponent(contractId.toUpperCase())}${query ? `?${query}` : ''}`
    );
    if (res.data?.ok && res.data.contract) {
      const accessError = validateContractAccess(res.data.contract, { selectedRank, vesselName });
      if (accessError) return accessError;
      return { ok: true, contract: res.data.contract };
    }
    return { ok: false, code: 'no-contract', reason: 'Invalid credentials' };
  } catch (err) {
    const data = err?.response?.data;
    if (data?.code === 'rank-mismatch' || data?.code === 'vessel-mismatch') {
      return { ok: false, code: data.code, reason: data.message || data.reason || 'Access denied.' };
    }
    if (err?.response?.status === 404) {
      return { ok: false, code: 'no-contract', reason: 'Invalid credentials' };
    }
    if (err?.response?.status === 403) {
      return {
        ok: false,
        code: data?.code || 'access-denied',
        reason: data?.message || 'You are not authorized to sign in with this Contract ID.',
      };
    }
    // eslint-disable-next-line no-console
    console.error('[contractAuth] lookup failed', data || err.message);
    return {
      ok: false,
      code: 'network',
      reason: 'Unable to verify contract right now. Please try again.',
    };
  }
};

if (typeof window !== 'undefined') {
  window.__contractAuth = {
    seed: () => SEED_CONTRACTS,
    lookup: (id) => validateContractLogin({ userId: id }),
  };
}
