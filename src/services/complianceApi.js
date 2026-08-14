/**
 * STEP 11 — STCW / MLC / Flag / PSC Compliance API
 * GET /api/compliance  (Readiness Check + Generate Document Pack)
 * Phase 1: GET only — do not POST /api/compliance/document-pack
 */
import { api } from '../utils/api';

export const listCompliance = (params = {}) =>
  api.get('/compliance', { params });

export const fetchReadiness = (params = {}) =>
  listCompliance({ section: 'readiness', ...params });

export const fetchDocumentPack = (params = {}) =>
  listCompliance({ section: 'document-pack', ...params });

export default {
  listCompliance,
  fetchReadiness,
  fetchDocumentPack,
};
