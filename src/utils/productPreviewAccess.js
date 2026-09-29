import axios from 'axios';
import { API_BASE_URL, api } from './api';

const TOKEN_STORAGE_KEY = 'pp_preview_access_token';
const publicApi = axios.create({ baseURL: API_BASE_URL, timeout: 30000 });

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
};

export async function verifyPreviewPassword(password) {
  try {
    const { data } = await publicApi.post('/product-preview/access/verify', { password });
    if (data?.accessToken) {
      storePreviewAccessToken(data.accessToken);
    }
    return data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      'Incorrect preview password. Please check with your DexCentral contact.';
    throw new Error(message);
  }
}

export async function trackPreviewSession({ rank, viewerName, accessToken }) {
  const token = accessToken || getStoredPreviewAccessToken();
  if (!token) return null;
  try {
    const { data } = await publicApi.post(
      '/product-preview/access/track',
      { rank, viewerName, accessToken: token },
      { headers: { 'X-Product-Preview-Token': token } }
    );
    return data;
  } catch (error) {
    console.warn('Preview track failed (non-blocking):', error?.message || error);
    return null;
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

export const formatPreviewCountdown = (msUntilReset = 0) => {
  const totalMinutes = Math.max(0, Math.floor(msUntilReset / 60000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours <= 0) return `${minutes}m`;
  return `${hours}h ${minutes}m`;
};
