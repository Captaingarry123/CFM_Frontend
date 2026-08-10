/**
 * Live Crew Contracts API — MongoDB only (no local/seed storage).
 * GET/POST/DELETE /api/client/crewing/crew-contracts
 */
import { api } from '../utils/api';

export const listCrewContracts = () =>
  api.get('/client/crewing/crew-contracts');

export const createCrewContract = (payload) =>
  api.post('/client/crewing/crew-contracts', payload);

export const deleteCrewContract = (contractId) =>
  api.delete(`/client/crewing/crew-contracts/${encodeURIComponent(contractId)}`);

const crewContractsApi = {
  listCrewContracts,
  createCrewContract,
  deleteCrewContract,
};

export default crewContractsApi;
