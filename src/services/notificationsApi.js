import { api } from '../utils/api';

export const listNotifications = (params = {}) =>
  api.get('/notifications', { params }).then((res) => res.data);

export const createEscalation = (payload) =>
  api.post('/notifications', payload).then((res) => res.data);

export const markNotificationRead = (notificationId) =>
  api.patch(`/notifications/${encodeURIComponent(notificationId)}/read`).then((res) => res.data);

export const acknowledgeNotification = (notificationId) =>
  api.post(`/notifications/${encodeURIComponent(notificationId)}/acknowledge`).then((res) => res.data);
