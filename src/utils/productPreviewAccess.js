import axios from 'axios';
import { API_BASE_URL, api } from './api';

const TOKEN_STORAGE_KEY = 'pp_preview_access_token';
const ALLOWED_RANK_STORAGE_KEY = 'pp_preview_allowed_rank';
const SESSION_STORAGE_KEY = 'pp_preview_session_id';
const publicApi = axios.create({ baseURL: API_BASE_URL, timeout: 30000 });

export const getOrCreatePreviewSessionId = () => {
  let id = sessionStorage.getItem(SESSION_STORAGE_KEY);
  if (!id) {
    id = typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `preview-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    sessionStorage.setItem(SESSION_STORAGE_KEY, id);
  }
  return id;
};

export const clearPreviewSessionId = () => {
  sessionStorage.removeItem(SESSION_STORAGE_KEY);
};

export const getStoredPreviewAccessToken = () =>
  sessionStorage.getItem(TOKEN_STORAGE_KEY) || '';

export const storePreviewAccessToken = (token) => {
  if (token) {
    sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  }
};

export const clearPreviewAccessToken = () => {
  sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  sessionStorage.removeItem(ALLOWED_RANK_STORAGE_KEY);
};

export const getStoredPreviewAllowedRank = () =>
  sessionStorage.getItem(ALLOWED_RANK_STORAGE_KEY) || '';

export const storePreviewAllowedRank = (rank) => {
  if (rank) {
    sessionStorage.setItem(ALLOWED_RANK_STORAGE_KEY, rank);
  } else {
    sessionStorage.removeItem(ALLOWED_RANK_STORAGE_KEY);
  }
};

export async function verifyPreviewPassword(password, { rank } = {}) {
  try {
    const { data } = await publicApi.post('/product-preview/access/verify', {
      password,
      rank: rank || undefined,
    });
    if (data?.accessToken) {
      storePreviewAccessToken(data.accessToken);
    }
    if (data?.scoped && data?.allowedRank) {
      storePreviewAllowedRank(data.allowedRank);
    } else {
      storePreviewAllowedRank('');
    }
    return data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      'Incorrect preview password. Please check with your DexCentral contact.';
    throw new Error(message);
  }
}

export async function trackPreviewSession({
  rank,
  viewerName,
  accessToken,
  sessionId,
  isPublic = false,
}) {
  const token = accessToken || getStoredPreviewAccessToken();
  const previewSessionId = sessionId || getOrCreatePreviewSessionId();

  if (isPublic && !token) {
    try {
      const { data } = await publicApi.post('/product-preview/access/track', {
        rank,
        viewerName,
        sessionId: previewSessionId,
      });
      return data;
    } catch (error) {
      console.warn('Preview track failed (non-blocking):', error?.message || error);
      return null;
    }
  }

  if (!token) return null;
  try {
    const { data } = await publicApi.post(
      '/product-preview/access/track',
      { rank, viewerName, accessToken: token, sessionId: previewSessionId },
      { headers: { 'X-Product-Preview-Token': token } }
    );
    return data;
  } catch (error) {
    console.warn('Preview track failed (non-blocking):', error?.message || error);
    return null;
  }
}

export async function endPreviewSession(sessionId) {
  const previewSessionId = sessionId || getOrCreatePreviewSessionId();
  const token = getStoredPreviewAccessToken();
  try {
    const headers = token ? { 'X-Product-Preview-Token': token } : {};
    await publicApi.post(
      '/product-preview/access/end',
      { sessionId: previewSessionId },
      { headers }
    );
  } catch (error) {
    console.warn('Preview end session failed (non-blocking):', error?.message || error);
  } finally {
    clearPreviewSessionId();
  }
}

export async function fetchPreviewAccessManage() {
  const { data } = await api.get('/product-preview/access/manage');
  return data;
}

export async function resetPreviewAccessPassword() {
  const { data } = await api.post('/product-preview/admin/access/reset');
  return data;
}

export async function emailPreviewAccessPassword({ to, note }) {
  const { data } = await api.post('/product-preview/admin/access/email', { to, note });
  return data;
}

export async function submitPreviewAccessRequest(payload) {
  try {
    const { data } = await publicApi.post('/product-preview/access-requests', payload);
    return data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      'Could not submit your request. Please try again.';
    throw new Error(message);
  }
}

export async function fetchPreviewAccessRequests() {
  const { data } = await api.get('/product-preview/access/manage/requests');
  return data;
}

export async function updatePreviewAccessRequest(id, payload) {
  const { data } = await api.patch(`/product-preview/admin/access-requests/${id}`, payload);
  return data;
}

export async function reEmailPreviewAccessRequest(id) {
  const { data } = await api.post(`/product-preview/access/manage/requests/${id}/re-email`);
  return data;
}

export async function submitPreviewDemoRequest(payload) {
  const { data } = await publicApi.post('/product-preview/demo-requests', payload);
  return data;
}

export async function fetchPreviewDemoRequests() {
  const { data } = await api.get('/product-preview/access/manage/demo-requests');
  return data;
}

export async function updatePreviewDemoRequest(id, payload) {
  const { data } = await api.patch(`/product-preview/access/manage/demo-requests/${id}`, payload);
  return data;
}

export async function reEmailPreviewDemoRequest(id) {
  const { data } = await api.post(`/product-preview/access/manage/demo-requests/${id}/re-email`);
  return data;
}

export async function sendPreviewDemoEmail(id, formData) {
  const { data } = await api.post(
    `/product-preview/access/manage/demo-requests/${id}/send-email`,
    formData
  );
  return data;
}

export async function deletePreviewDemoRequest(id) {
  const { data } = await api.delete(`/product-preview/access/manage/demo-requests/${id}`);
  return data;
}

export async function updatePreviewDescription(rank, description) {
  const { data } = await api.patch(
    `/product-preview/admin/${encodeURIComponent(rank)}/description`,
    { description }
  );
  return data;
}

export const formatPreviewCountdown = (msUntilReset = 0) => {
  const totalMinutes = Math.max(0, Math.floor(msUntilReset / 60000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours <= 0) return `${minutes}m`;
  return `${hours}h ${minutes}m`;
};
