import { api } from '../utils/api';

/**
 * Get staff list with filters and pagination
 * @param {String} clientId - Client ID
 * @param {Object} filters - Filter object
 * @param {Object} pagination - Pagination object { page, per_page }
 * @returns {Promise}
 */
export const getStaffList = async (clientId, filters = {}, pagination = {}) => {
  const params = {
    page: pagination.page || 1,
    per_page: pagination.per_page || 20,
    ...filters
  };

  const response = await api.get(`/v1/clients/${clientId}/staff`, { params });
  return response.data;
};

/**
 * Get single staff detail
 * @param {String} staffId - Staff ID
 * @returns {Promise}
 */
export const getStaffDetail = async (staffId) => {
  const response = await api.get(`/v1/staff/${staffId}`);
  return response.data;
};

/**
 * Create a new task
 * @param {Object} taskData - Task data
 * @returns {Promise}
 */
export const createTask = async (taskData) => {
  const response = await api.post('/v1/tasks', taskData);
  return response.data;
};

/**
 * Get tasks list for client
 * @param {String} clientId - Client ID
 * @param {Object} filters - Filter object
 * @param {Object} pagination - Pagination object
 * @returns {Promise}
 */
export const getTasks = async (clientId, filters = {}, pagination = {}) => {
  const params = {
    page: pagination.page || 1,
    per_page: pagination.per_page || 20,
    ...filters
  };

  const response = await api.get(`/v1/clients/${clientId}/tasks`, { params });
  return response.data;
};

/**
 * Get KPIs for client
 * @param {String} clientId - Client ID
 * @param {Object} dateRange - Date range { date_from, date_to }
 * @returns {Promise}
 */
export const getKPIs = async (clientId, dateRange = {}) => {
  const params = { ...dateRange };
  const response = await api.get(`/v1/clients/${clientId}/kpis`, { params });
  return response.data;
};

/**
 * Get activity log for client
 * @param {String} clientId - Client ID
 * @param {Number} limit - Limit number of entries
 * @param {String} since - ISO date string
 * @returns {Promise}
 */
export const getActivityLog = async (clientId, limit = 50, since = null) => {
  const params = { limit };
  if (since) params.since = since;

  const response = await api.get(`/v1/clients/${clientId}/activity`, { params });
  return response.data;
};

/**
 * Export staff list as CSV
 * @param {String} clientId - Client ID
 * @param {Object} filters - Filter object
 * @returns {Promise}
 */
export const exportStaffCSV = async (clientId, filters = {}, format = 'csv') => {
  const params = { ...filters, format };
  const response = await api.get(`/v1/clients/${clientId}/staff/export`, {
    params,
    responseType: 'blob'
  });
  
  // Create download link
  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  const extension = format === 'excel' || format === 'xlsx' ? 'xlsx' : 'csv';
  link.setAttribute('download', `staff-export-${Date.now()}.${extension}`);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
  
  return response.data;
};

/**
 * Update task status
 * @param {String} taskId - Task ID
 * @param {Object} updateData - Update data { status, priority, meta }
 * @returns {Promise}
 */
export const updateTask = async (taskId, updateData) => {
  const response = await api.patch(`/v1/tasks/${taskId}`, updateData);
  return response.data;
};

/**
 * Create bulk tasks
 * @param {Object} taskData - Task data with staff_ids array
 * @returns {Promise}
 */
export const createBulkTasks = async (taskData) => {
  const response = await api.post('/v1/tasks/bulk', taskData);
  return response.data;
};

/**
 * Escalate a task
 * @param {String} taskId - Task ID
 * @param {Object} escalationData - Escalation data { reason, escalated_to }
 * @returns {Promise}
 */
export const escalateTask = async (taskId, escalationData) => {
  const response = await api.post(`/v1/tasks/${taskId}/escalate`, escalationData);
  return response.data;
};

/**
 * Get escalations for client
 * @param {String} clientId - Client ID
 * @param {Number} limit - Limit number of entries
 * @returns {Promise}
 */
export const getEscalations = async (clientId, limit = 10) => {
  const params = { limit };
  const response = await api.get(`/v1/clients/${clientId}/escalations`, { params });
  return response.data;
};

/**
 * Bulk export selected staff
 * @param {String} clientId - Client ID
 * @param {Array} staffIds - Array of staff IDs
 * @param {String} format - Export format ('csv' or 'excel')
 * @returns {Promise}
 */
export const bulkExportStaff = async (clientId, staffIds = [], format = 'csv') => {
  const response = await api.post(`/v1/clients/${clientId}/staff/bulk-export`, {
    staff_ids: staffIds,
    format: format
  }, {
    responseType: 'blob'
  });
  
  // Create download link
  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  const extension = format === 'excel' || format === 'xlsx' ? 'xlsx' : 'csv';
  link.setAttribute('download', `staff-export-${Date.now()}.${extension}`);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
  
  return response.data;
};

/**
 * Get saved views for client
 * @param {String} clientId - Client ID
 * @returns {Promise}
 */
export const getSavedViews = async (clientId) => {
  const response = await api.get(`/v1/clients/${clientId}/saved-views`);
  return response.data;
};

/**
 * Create a saved view
 * @param {String} clientId - Client ID
 * @param {Object} viewData - View data { name, filters, column_prefs, sort }
 * @returns {Promise}
 */
export const createSavedView = async (clientId, viewData) => {
  const response = await api.post(`/v1/clients/${clientId}/saved-views`, viewData);
  return response.data;
};

/**
 * Update a saved view
 * @param {String} clientId - Client ID
 * @param {String} viewId - View ID
 * @param {Object} viewData - View data { name?, filters?, column_prefs?, sort? }
 * @returns {Promise}
 */
export const updateSavedView = async (clientId, viewId, viewData) => {
  const response = await api.patch(`/v1/clients/${clientId}/saved-views/${viewId}`, viewData);
  return response.data;
};

/**
 * Delete a saved view
 * @param {String} clientId - Client ID
 * @param {String} viewId - View ID
 * @returns {Promise}
 */
export const deleteSavedView = async (clientId, viewId) => {
  const response = await api.delete(`/v1/clients/${clientId}/saved-views/${viewId}`);
  return response.data;
};

/**
 * Get crew statistics for My Fleet
 * @param {String} clientId - Client ID
 * @returns {Promise}
 */
export const getCrewStats = async (clientId) => {
  const response = await api.get(`/client/my-fleet/crew-stats`);
  return response.data;
};
