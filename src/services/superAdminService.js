import { api } from '../utils/api';

export const superAdminService = {
  // Stats & KPIs
  getStats: async () => {
    const res = await api.get('/superadmin/stats');
    return res.data;
  },

  // Portals
  getPortals: async () => {
    const res = await api.get('/superadmin/portals');
    return res.data;
  },

  createPortal: async (portalData) => {
    const res = await api.post('/superadmin/portals', portalData);
    return res.data;
  },

  updatePortal: async (portalId, updateData) => {
    const res = await api.put(`/superadmin/portals/${portalId}`, updateData);
    return res.data;
  },

  togglePortalStatus: async (portalId) => {
    const res = await api.patch(`/superadmin/portals/${portalId}/toggle`);
    return res.data;
  },

  deletePortal: async (portalId) => {
    const res = await api.delete(`/superadmin/portals/${portalId}`);
    return res.data;
  },

  // Sections
  getAllSections: async () => {
    const res = await api.get('/superadmin/sections');
    return res.data;
  },

  getPortalSections: async (portalId) => {
    const res = await api.get(`/superadmin/portals/${portalId}/sections`);
    return res.data;
  },

  addSection: async (portalId, sectionData) => {
    const res = await api.post(`/superadmin/portals/${portalId}/sections`, sectionData);
    return res.data;
  },

  updateSection: async (portalId, sectionId, sectionData) => {
    const res = await api.put(`/superadmin/portals/${portalId}/sections/${sectionId}`, sectionData);
    return res.data;
  },

  changeSectionStatus: async (portalId, sectionId, action) => {
    const res = await api.patch(`/superadmin/portals/${portalId}/sections/${sectionId}/status`, { action });
    return res.data;
  },

  deleteSection: async (portalId, sectionId) => {
    const res = await api.delete(`/superadmin/portals/${portalId}/sections/${sectionId}`);
    return res.data;
  },

  toggleFeature: async (portalId, sectionId, featureKey, isEnabled) => {
    const res = await api.patch(`/superadmin/portals/${portalId}/sections/${sectionId}/features/${featureKey}`, { isEnabled });
    return res.data;
  },

  // Users & Roles
  getUsers: async (params = {}) => {
    const res = await api.get('/superadmin/users', { params });
    return res.data;
  },

  createUser: async (userData) => {
    const res = await api.post('/superadmin/users', userData);
    return res.data;
  },

  updateUser: async (userId, userData) => {
    const res = await api.put(`/superadmin/users/${userId}`, userData);
    return res.data;
  },

  toggleUserStatus: async (userId, userType) => {
    const res = await api.patch(`/superadmin/users/${userId}/toggle-status`, { userType });
    return res.data;
  },

  resetPassword: async (userId, newPassword, userType) => {
    const res = await api.post(`/superadmin/users/${userId}/reset-password`, { newPassword, userType });
    return res.data;
  },

  getRoles: async () => {
    const res = await api.get('/superadmin/roles');
    return res.data;
  },

  // Audit Logs
  getAuditLogs: async (params = {}) => {
    const res = await api.get('/superadmin/audit-logs', { params });
    return res.data;
  },

  // System Settings
  getSettings: async () => {
    const res = await api.get('/superadmin/settings');
    return res.data;
  },

  updateSettings: async (settingsData) => {
    const res = await api.put('/superadmin/settings', settingsData);
    return res.data;
  },

  // Global Website Status & Control
  getWebsiteStatus: async () => {
    const res = await api.get('/superadmin/website-status');
    return res.data;
  },

  setWebsiteStatus: async (statusData) => {
    const res = await api.post('/superadmin/website-status', statusData);
    return res.data;
  },

  // Public Configuration
  getPublicConfig: async () => {
    const res = await api.get('/superadmin/public-config');
    return res.data;
  },
};

