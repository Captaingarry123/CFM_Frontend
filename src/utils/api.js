import axios from 'axios';
import { REQUEST_ID_HEADER, newRequestId } from '../observability/requestId';
import { reportApiError } from '../observability/sentry';
import { clearTabSession, getAuthToken, getStaffValue, setAuthToken } from './authStorage';

const trimTrailingSlash = (value = '') => value.replace(/\/+$/, '');
const stripApiSuffix = (value = '') => value.replace(/\/api\/?$/, '');

const getBaseUrl = () => {
    if (process.env.REACT_APP_API_URL) {
        const envUrl = trimTrailingSlash(process.env.REACT_APP_API_URL);
        return stripApiSuffix(envUrl);
    }

    const isBrowserLocalhost =
        typeof window !== 'undefined' &&
        (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

    if (process.env.NODE_ENV !== 'production' && isBrowserLocalhost) {
        return 'http://localhost:5000';
    }

    return process.env.NODE_ENV === 'production'
        ? ''
        : 'http://localhost:5000';
};

const backendBaseUrl = getBaseUrl();
const sanitizedBackendHost = trimTrailingSlash(backendBaseUrl);
export const API_BASE_URL = sanitizedBackendHost ? `${sanitizedBackendHost}/api` : '/api';
export const BACKEND_HOST_URL = sanitizedBackendHost || 'relative host (same origin)';

let refreshPromise = null;
let authBootstrapDepth = 0;

export function setAuthBootstrap(active) {
    authBootstrapDepth += active ? 1 : -1;
    if (authBootstrapDepth < 0) authBootstrapDepth = 0;
}

function isAuthBootstrap() {
    return authBootstrapDepth > 0;
}

export async function refreshAccessToken() {
    if (!refreshPromise) {
        refreshPromise = api.post('/auth/refresh')
            .then((response) => {
                const token = response?.data?.token;
                if (token) {
                    setAuthToken(token);
                    api.defaults.headers.common.Authorization = `Bearer ${token}`;
                }
                return token || null;
            })
            .finally(() => {
                refreshPromise = null;
            });
    }
    return refreshPromise;
}

export const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 120000, // 2 minutes timeout for file uploads
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getFullApiUrl = (path = '') => {
    if (!path) {
        return API_BASE_URL;
    }

    const normalizedBase = API_BASE_URL.replace(/\/+$/, '');
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return `${normalizedBase}${normalizedPath}`;
};

// Request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        // One ID per request so a frontend error can be matched to the backend log line.
        config.headers[REQUEST_ID_HEADER] = newRequestId();
        const token = getAuthToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        const staffActiveVesselId = getStaffValue('staffActiveVesselId');
        const reqUrl = String(config.url || '');
        const isAuthRequest = reqUrl.includes('/auth/');
        const isAccommodationsApi = reqUrl.includes('/accommodations');
        if (!isAuthRequest && staffActiveVesselId && !isAccommodationsApi) {
            config.headers['x-staff-vessel-id'] = staffActiveVesselId;
        } else if (config.headers['x-staff-vessel-id']) {
            delete config.headers['x-staff-vessel-id'];
        }

        // Don't set Content-Type for FormData, let the browser set it with boundary
        if (config.data instanceof FormData) {
            delete config.headers['Content-Type'];
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // Report server and network failures (not 4xx) with their request ID.
        reportApiError(error);

        // Broadcast global maintenance mode on HTTP 503 (Service Unavailable) or 502/504 (Server Offline/Gateway)
        if (
            (error.response?.status === 503) ||
            (error.response?.status === 502) ||
            (error.response?.status === 504)
        ) {
            if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/superadmin')) {
                const detail = (error.response?.data && typeof error.response.data === 'object' && error.response.data.message)
                    ? error.response.data
                    : { message: 'The DexCentral platform is currently undergoing authorized maintenance and scheduled system upgrades. Normal client and portal operations are temporarily unavailable.' };
                window.dispatchEvent(new CustomEvent('dexcentral_maintenance_mode', { detail }));
            }
        }

        // Only handle 401 errors and avoid infinite loops
        if (error.response?.status === 401 && !originalRequest._retry) {
            console.error('Authentication failed:', error.response?.data?.message || 'Unauthorized');
            console.error('Request URL:', originalRequest.url);
            console.error('Current path:', window.location.pathname);

            // Mark this request as retried to prevent infinite loops
            originalRequest._retry = true;

            // /auth/me and keep-alive are handled by AuthContext so a refresh
            // does not clear the portal session before the token can be renewed.
            const requestUrl = String(originalRequest.url || '');
            const isSessionProbe = requestUrl.includes('/auth/refresh')
                || requestUrl.includes('/auth/me')
                || requestUrl.includes('/auth/keep-alive');

            const hasToken = getAuthToken();

            // Page refresh restores the HR portal from the saved session.
            // Do not clear that session while /auth/me is still checking it.
            if (isSessionProbe || isAuthBootstrap()) {
                return Promise.reject(error);
            }

            if (hasToken) {
                try {
                    const token = await refreshAccessToken();
                    if (token) {
                        originalRequest.headers.Authorization = `Bearer ${token}`;
                        return api(originalRequest);
                    }
                } catch (refreshError) {
                    console.error('Token refresh failed:', refreshError);
                    if (refreshError?.response?.status === 401) {
                        clearTabSession();
                        delete api.defaults.headers.common.Authorization;
                    }
                }
            }

            // A failed request must not sign the portal out.
            // The session stays until the user clicks Logout.
        }

        // For network errors, don't logout - just reject the promise
        return Promise.reject(error);
    }
);

export default api;


