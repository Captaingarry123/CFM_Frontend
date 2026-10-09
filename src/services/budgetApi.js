/**
 * STEP 30 / F26 — Budget, Cost & Expenses API
 * GET  /api/budget
 * GET  /api/budget/variance
 * POST /api/budget
 * POST /api/budget/:id/submit
 * POST /api/budget/expenses
 */
import { api } from '../utils/api';

export const listBudget = (params = {}) =>
  api.get('/budget', { params });

export const getBudgetVariance = (params = {}) =>
  api.get('/budget/variance', { params });

export const createBudgetRequest = (payload = {}, headers = {}) =>
  api.post('/budget', payload, { headers });

export const submitBudgetRequest = (expenseId) =>
  api.post(`/budget/${encodeURIComponent(expenseId)}/submit`);

export const createBudgetExpense = (payload = {}, headers = {}) =>
  api.post('/budget/expenses', payload, { headers });

export default {
  listBudget,
  getBudgetVariance,
  createBudgetRequest,
  submitBudgetRequest,
  createBudgetExpense,
};
