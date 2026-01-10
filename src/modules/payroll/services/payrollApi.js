import api from '../../../utils/api';

/**
 * Payroll API Service
 */

// Employee Profiles
export const getPayrollProfiles = (params) => {
  return api.get('/payroll/profiles', { params });
};

export const getPayrollProfile = (id) => {
  return api.get(`/payroll/profiles/${id}`);
};

export const getPayrollProfileByCrew = (crewId, payrollCountry) => {
  return api.get(`/payroll/profiles/crew/${crewId}`, {
    params: { payrollCountry }
  });
};

export const createPayrollProfile = (data) => {
  return api.post('/payroll/profiles', data);
};

export const updatePayrollProfile = (id, data) => {
  return api.put(`/payroll/profiles/${id}`, data);
};

export const deletePayrollProfile = (id) => {
  return api.delete(`/payroll/profiles/${id}`);
};

// Allowances
export const getAllowances = (params) => {
  return api.get('/payroll/allowances', { params });
};

export const createAllowance = (data) => {
  return api.post('/payroll/allowances', data);
};

export const updateAllowance = (id, data) => {
  return api.put(`/payroll/allowances/${id}`, data);
};

// Salary Structures
export const getSalaryStructures = (params) => {
  return api.get('/payroll/salary-structures', { params });
};

export const createSalaryStructure = (data) => {
  return api.post('/payroll/salary-structures', data);
};

export const updateSalaryStructure = (id, data) => {
  return api.put(`/payroll/salary-structures/${id}`, data);
};

export const deleteSalaryStructure = (id) => {
  return api.delete(`/payroll/salary-structures/${id}`);
};

// Payroll Runs
export const getPayrollRuns = (params) => {
  return api.get('/payroll/runs', { params });
};

export const getPayrollRun = (id) => {
  return api.get(`/payroll/runs/${id}`);
};

export const createPayrollRun = (data) => {
  return api.post('/payroll/runs', data);
};

export const validatePayrollRun = (id) => {
  return api.get(`/payroll/runs/${id}/validate`);
};

export const calculatePayrollRun = (id) => {
  return api.post(`/payroll/runs/${id}/calculate`);
};

export const approvePayrollRun = (id) => {
  return api.post(`/payroll/runs/${id}/approve`);
};

export const lockPayrollRun = (id) => {
  return api.post(`/payroll/runs/${id}/lock`);
};

export const getPayrollRunEmployees = (id, params) => {
  return api.get(`/payroll/runs/${id}/employees`, { params });
};

export const updateEmployeeWaitingDays = (runId, employeeId, data) => {
  return api.put(`/payroll/runs/${runId}/employees/${employeeId}/waiting-days`, data);
};

export const updateEmployeeDaysCut = (runId, employeeId, data) => {
  return api.put(`/payroll/runs/${runId}/employees/${employeeId}/days-cut`, data);
};

// Payslips
export const generatePayslips = (runId) => {
  return api.post(`/payroll/payslips/generate/${runId}`);
};

export const getPayslip = (id) => {
  return api.get(`/payroll/payslips/${id}`);
};

export const downloadPayslip = (id) => {
  return api.get(`/payroll/payslips/${id}/download`, {
    responseType: 'blob'
  });
};

export const getEmployeePayslipsByProfile = (employeeId, params) => {
  return api.get(`/payroll/payslips/employee/${employeeId}`, { params });
};

export const getAllPayslips = (params) => {
  return api.get('/payroll/payslips', { params });
};

// GOSI
export const getGOSIRates = (params) => {
  return api.get('/payroll/gosi/rates', { params });
};

export const updateGOSIRates = (data) => {
  return api.put('/payroll/gosi/rates', data);
};

export const getGOSIHistory = (params) => {
  return api.get('/payroll/gosi/history', { params });
};

// WPS
export const validateWPSExport = (runId) => {
  return api.post(`/payroll/wps/validate/${runId}`);
};

export const exportWPS = (runId, data) => {
  return api.post(`/payroll/wps/export/${runId}`, data, {
    responseType: 'blob'
  });
};

export const downloadWPS = (runId, format = 'csv') => {
  return api.get(`/payroll/wps/export/${runId}/download`, {
    params: { format },
    responseType: 'blob'
  });
};

// EOS
export const getEOSBalance = (employeeId) => {
  return api.get(`/payroll/eos/balance/${employeeId}`);
};

export const getEOSAccruals = (employeeId, params) => {
  return api.get(`/payroll/eos/accruals/${employeeId}`, { params });
};

export const getEOSReport = (params) => {
  return api.get('/payroll/eos/report', { params });
};

// Reports
export const getPayrollSummary = (params) => {
  return api.get('/payroll/reports/summary', { params });
};

export const getGOSIReport = (params) => {
  return api.get('/payroll/reports/gosi', { params });
};

export const getEOSProvisionReport = (params) => {
  return api.get('/payroll/reports/eos', { params });
};

export const getNetSalaryReport = (params) => {
  return api.get('/payroll/reports/netsalary', { params });
};

export const exportReport = (params) => {
  return api.get('/payroll/reports/export', {
    params,
    responseType: 'blob'
  });
};

// Configuration
export const getPayrollConfig = (params) => {
  return api.get('/payroll/config', { params });
};

export const updateGOSIConfig = (data) => {
  return api.put('/payroll/config/gosi', data);
};

export const updateCutoffConfig = (data) => {
  return api.put('/payroll/config/cutoff', data);
};

export const updateWPSConfig = (data) => {
  return api.put('/payroll/config/wps', data);
};

export const updateEOSConfig = (data) => {
  return api.put('/payroll/config/eos', data);
};

export const updateWaitingDaysConfig = (data) => {
  return api.put('/payroll/config/waiting-days', data);
};

export const getConfigHistory = (params) => {
  return api.get('/payroll/config/history', { params });
};

// Payroll Countries
export const getPayrollCountries = () => {
  return api.get('/payroll/countries');
};

export const createPayrollCountry = (data) => {
  return api.post('/payroll/countries', data);
};

// Client-specific endpoints
export const getClientPayrollProfiles = (params) => {
  return api.get('/payroll/client/profiles', { params });
};

export const createClientPayrollProfile = (data) => {
  return api.post('/payroll/client/profiles', data);
};

export const bulkCreatePayrollProfiles = (profiles) => {
  return api.post('/payroll/profiles/bulk', { profiles });
};

export const bulkUpdatePayrollProfiles = (updates) => {
  return api.post('/payroll/profiles/bulk-update', { updates });
};

export const getClientPayrollRuns = (params) => {
  return api.get('/payroll/client/runs', { params });
};

export const getClientPayrollSummary = () => {
  return api.get('/payroll/client/summary');
};

// Employee self-service endpoints
export const getEmployeePayslips = (crewId, params) => {
  return api.get('/payroll/employee/payslips', {
    params: { crewId, ...params }
  });
};

export const downloadEmployeePayslip = (id, crewId) => {
  return api.get(`/payroll/employee/payslips/${id}/download`, {
    params: { crewId },
    responseType: 'blob'
  });
};

export const getEmployeeEOSBalance = (crewId) => {
  return api.get('/payroll/employee/eos-balance', {
    params: { crewId }
  });
};

export const getEmployeeProfile = (crewId, payrollCountry) => {
  return api.get('/payroll/employee/profile', {
    params: { crewId, payrollCountry }
  });
};

