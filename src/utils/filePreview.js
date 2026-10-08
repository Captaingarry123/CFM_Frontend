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

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function writePreviewLoadingPage(previewWindow) {
  if (!previewWindow || previewWindow.closed) return;
  try {
    previewWindow.document.open();
    previewWindow.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Opening preview…</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #f8fafc; color: #0f172a; margin: 0; }
    .wrap { max-width: 420px; margin: 12vh auto; padding: 32px; text-align: center; }
    h1 { font-size: 1.25rem; margin: 0 0 8px; }
    p { margin: 0; color: #64748b; line-height: 1.5; }
  </style>
</head>
<body>
  <div class="wrap">
    <h1>Opening preview…</h1>
    <p>Please wait while your PDF loads.</p>
  </div>
</body>
</html>`);
    previewWindow.document.close();
  } catch {
    /* ignore if the preview window is not writable yet */
  }
}

function writePreviewErrorPage(previewWindow, message) {
  if (!previewWindow || previewWindow.closed) return;
  try {
    previewWindow.document.open();
    previewWindow.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Preview failed</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #fff; color: #0f172a; margin: 0; }
    .wrap { max-width: 480px; margin: 12vh auto; padding: 32px; text-align: center; }
    h1 { font-size: 1.15rem; margin: 0 0 8px; color: #b91c1c; }
    p { margin: 0; color: #64748b; line-height: 1.5; }
  </style>
</head>
<body>
  <div class="wrap">
    <h1>Could not open file</h1>
    <p>${escapeHtml(message || DEFAULT_ERROR)}</p>
  </div>
</body>
</html>`);
    previewWindow.document.close();
  } catch {
    // ignore
  }
}

function renderBlobInPreviewWindow(previewWindow, objectUrl, contentType) {
  if (!previewWindow || previewWindow.closed) return false;
  const type = escapeHtml(contentType || 'application/pdf');
  const src = escapeHtml(objectUrl);
  try {
    previewWindow.document.open();
    previewWindow.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Document preview</title>
  <style>
    html, body { margin: 0; width: 100%; height: 100%; background: #525659; }
    embed, iframe, object { display: block; width: 100%; height: 100%; border: 0; }
  </style>
</head>
<body>
  <embed src="${src}" type="${type}" />
</body>
</html>`);
    previewWindow.document.close();
    return true;
  } catch {
    try {
      previewWindow.location.href = objectUrl;
      return true;
    } catch {
      return false;
    }
  }
}

/** Open blank tab immediately on user click (must NOT use noopener — we need to write the PDF into it). */
export function openPreviewWindow() {
  try {
    const popup = window.open('about:blank', '_blank');
    if (popup) {
      writePreviewLoadingPage(popup);
      return popup;
    }
  } catch {
    // fall through
  }
  return null;
}

function openBlobViaAnchor(objectUrl, target = '_blank') {
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.target = target;
  anchor.rel = 'noopener noreferrer';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

async function openBlobInNewTab(blob, contentType, previewWindow = null) {
  const mime = contentType || blob?.type || 'application/pdf';
  const typedBlob =
    blob instanceof Blob && blob.type
      ? blob
      : new Blob([blob], { type: mime });
  const objectUrl = URL.createObjectURL(typedBlob);

  if (previewWindow && !previewWindow.closed) {
    if (renderBlobInPreviewWindow(previewWindow, objectUrl, mime)) {
      setTimeout(() => URL.revokeObjectURL(objectUrl), 300000);
      return true;
    }
  }

  try {
    const popup = window.open(objectUrl, '_blank');
    if (popup) {
      setTimeout(() => URL.revokeObjectURL(objectUrl), 300000);
      return true;
    }
  } catch {
    // fall through
  }

  openBlobViaAnchor(objectUrl, '_blank');
  setTimeout(() => URL.revokeObjectURL(objectUrl), 300000);
  return true;
}

/**
 * Fetch a protected file as Blob (no browser PDF toolbar / download UI).
 */
export async function fetchPublicProtectedBlob(
  path,
  {
    errorMessage = DEFAULT_ERROR,
    accessToken = '',
    viewerName = '',
  } = {}
) {
  const url = getFullApiUrl(path);
  const headers = {};
  if (accessToken) headers['X-Product-Preview-Token'] = accessToken;
  if (viewerName) headers['X-Preview-Viewer-Name'] = viewerName;

  const response = await fetch(url, { headers });
  const contentType = response.headers.get('content-type') || '';

  if (!response.ok || contentType.includes('application/json')) {
    let message = errorMessage;
    try {
      const json = await response.json();
      message = json.message || json.error || message;
    } catch {
      /* ignore */
    }
    if (response.status === 401) {
      throw new Error(message || 'Preview password required or expired. Please enter the current password.');
    }
    throw new Error(message);
  }

  const blob = await response.blob();
  return { blob, contentType };
}

export async function fetchAuthenticatedProtectedBlob(
  path,
  { errorMessage = DEFAULT_ERROR, silent = false } = {}
) {
  try {
    const response = await api.get(path, { responseType: 'blob' });
    const contentType = response.headers['content-type'] || 'application/octet-stream';

    if (contentType.includes('application/json')) {
      const message = (await readBlobErrorMessage(response.data)) || errorMessage;
      throw new Error(message);
    }

    return { blob: response.data, contentType };
  } catch (error) {
    const apiMessage = error?.response?.data
      ? await readBlobErrorMessage(error.response.data)
      : null;
    const message = apiMessage || error?.message || errorMessage;
    if (!silent) toast.error(message, { duration: 6000 });
    throw new Error(message);
  }
}

/**
 * Open a file served by the backend (private S3 proxy). Never uses raw S3 URLs.
 */
export async function openPublicProtectedFile(
  path,
  {
    errorMessage = DEFAULT_ERROR,
    accessToken = '',
    viewerName = '',
    previewWindow = null,
  } = {}
) {
  const { blob, contentType } = await fetchPublicProtectedBlob(path, {
    errorMessage,
    accessToken,
    viewerName,
  });
  return openBlobInNewTab(blob, contentType, previewWindow);
}

/**
 * Same as openPublicProtectedFile but sends the admin auth token when available.
 */
export async function openAuthenticatedProtectedFile(
  path,
  {
    errorMessage = DEFAULT_ERROR,
    silent = false,
    previewWindow: previewWindowInput = null,
  } = {}
) {
  const previewWindow = previewWindowInput || openPreviewWindow();
  try {
    const { blob, contentType } = await fetchAuthenticatedProtectedBlob(path, {
      errorMessage,
      silent: true,
    });
    return await openBlobInNewTab(blob, contentType, previewWindow);
  } catch (error) {
    const message = error?.message || errorMessage;
    if (previewWindow && !previewWindow.closed) {
      writePreviewErrorPage(previewWindow, message);
    }
    if (!silent) toast.error(message, { duration: 5000 });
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
