/**
 * STEP 30 — Budget, Cost & Expenses API
 * GET  /api/budget
 * GET  /api/budget?status=pending
 * GET  /api/budget/variance
 * POST /api/budget/expenses
 */
import { api } from '../utils/api';

export const listBudget = (params = {}) =>
  api.get('/budget', { params });

export const getBudgetVariance = (params = {}) =>
  api.get('/budget/variance', { params });

export const createBudgetExpense = (payload = {}, headers = {}) =>
  api.post('/budget/expenses', payload, { headers });

export default {
  listBudget,
  getBudgetVariance,
  createBudgetExpense,
};
