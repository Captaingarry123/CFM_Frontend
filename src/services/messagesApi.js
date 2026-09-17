/**
 * F05 — Communications & Inbox API
 * GET   /api/messages
 * POST  /api/messages
 * PATCH /api/messages/:id/read
 */
import { api } from '../utils/api';

export const listMessages = (params = {}) =>
  api.get('/messages', { params });

export const getMessage = (messageId) =>
  api.get(`/messages/${encodeURIComponent(messageId)}`);

export const createMessage = (payload = {}) =>
  api.post('/messages', payload);

export const uploadMessageAttachment = (file) => {
  const fd = new FormData();
  fd.append('file', file);
  return api.post('/messages/attachments', fd, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const markMessageRead = (messageId) =>
  api.patch(`/messages/${encodeURIComponent(messageId)}/read`);

export const deleteMessage = (messageId) =>
  api.delete(`/messages/${encodeURIComponent(messageId)}`);

const messagesApi = {
  listMessages,
  getMessage,
  createMessage,
  uploadMessageAttachment,
  markMessageRead,
  deleteMessage,
};

export default messagesApi;
