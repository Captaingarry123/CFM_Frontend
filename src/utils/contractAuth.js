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

/**
 * Validate a crew login attempt against the contract list.
 *
 * 1. If the entered ID matches a seed contract, allow login locally.
 * 2. Otherwise, ask the backend whether the contract exists in the database.
 *
 * @param {Object} args
 * @param {string} args.userId  Value typed in the "Contract ID" field.
 * @returns {Promise<{ ok: true, contract: Object } | { ok: false, reason: string, code?: string }>}
 */
export const validateContractLogin = async ({ userId }) => {
  const contractId = String(userId || '').trim();
  if (!contractId) {
    return { ok: false, code: 'empty', reason: 'Please enter your Contract ID.' };
  }

  const seedHit = SEED_CONTRACTS.find((c) => norm(c.id) === norm(contractId));
  if (seedHit) {
    return { ok: true, contract: seedHit };
  }

  try {
    const res = await api.get(
      `/vessel/crew-contracts/lookup/${encodeURIComponent(contractId.toUpperCase())}`
    );
    if (res.data?.ok && res.data.contract) {
      return { ok: true, contract: res.data.contract };
    }
    return { ok: false, code: 'no-contract', reason: 'Invalid credentials' };
  } catch (err) {
    if (err?.response?.status === 404) {
      return { ok: false, code: 'no-contract', reason: 'Invalid credentials' };
    }
    // eslint-disable-next-line no-console
    console.error('[contractAuth] lookup failed', err?.response?.data || err.message);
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
