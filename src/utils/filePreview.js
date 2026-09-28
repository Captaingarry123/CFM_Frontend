import toast from 'react-hot-toast';
import { api, getFullApiUrl } from './api';

const DEFAULT_ERROR = 'Could not open this file right now. Please try again.';

async function readBlobErrorMessage(blob) {
  try {
    const text = await blob.text();
    const json = JSON.parse(text);
    return json.message || json.error || null;
  } catch {
    return null;
  }
}

async function openBlobInNewTab(blob, contentType) {
  const typedBlob =
    blob instanceof Blob && blob.type
      ? blob
      : new Blob([blob], { type: contentType || 'application/octet-stream' });
  const objectUrl = URL.createObjectURL(typedBlob);
  const popup = window.open(objectUrl, '_blank', 'noopener,noreferrer');
  if (!popup) {
    URL.revokeObjectURL(objectUrl);
    throw new Error('Pop-up blocked — allow pop-ups to view the file.');
  }
  setTimeout(() => URL.revokeObjectURL(objectUrl), 120000);
  return true;
}

/**
 * Open a file served by the backend (private S3 proxy). Never uses raw S3 URLs.
 */
export async function openPublicProtectedFile(
  path,
  { errorMessage = DEFAULT_ERROR } = {}
) {
  const url = getFullApiUrl(path);
  const response = await fetch(url);

  const contentType = response.headers.get('content-type') || '';
  if (!response.ok || contentType.includes('application/json')) {
    let message = errorMessage;
    try {
      const json = await response.json();
      message = json.message || json.error || message;
    } catch {
      /* ignore */
    }
    throw new Error(message);
  }

  const blob = await response.blob();
  return openBlobInNewTab(blob, contentType);
}

/**
 * Same as openPublicProtectedFile but sends the admin auth token when available.
 */
export async function openAuthenticatedProtectedFile(
  path,
  { errorMessage = DEFAULT_ERROR, silent = false } = {}
) {
  try {
    const response = await api.get(path, { responseType: 'blob' });
    const contentType = response.headers['content-type'] || 'application/octet-stream';

    if (contentType.includes('application/json')) {
      const message =
        (await readBlobErrorMessage(response.data)) || errorMessage;
      throw new Error(message);
    }

    return await openBlobInNewTab(response.data, contentType);
  } catch (error) {
    const apiMessage = error?.response?.data
      ? await readBlobErrorMessage(error.response.data)
      : null;
    const message =
      apiMessage ||
      error?.message ||
      errorMessage;

    if (!silent) {
      toast.error(message, { duration: 6000 });
    }
    throw new Error(message);
  }
}

export function isDirectS3Url(url = '') {
  return /amazonaws\.com/i.test(String(url));
}

export function warnIfDirectS3Url(url, context = 'This file') {
  if (isDirectS3Url(url)) {
    toast.error(
      `${context} cannot be opened directly. Please use the preview button or contact support.`,
      { duration: 6000 }
    );
    return true;
  }
  return false;
}
