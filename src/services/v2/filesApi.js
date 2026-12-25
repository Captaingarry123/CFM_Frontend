/**
 * Uploading and opening documents (new backend, /api/v2/files).
 *
 * A file is uploaded as soon as it is chosen and belongs to nobody until the form
 * is saved with its id. The server checks what it is, who may open it, and that the
 * virus scan found it clean; the rules below only save a long upload that would be refused.
 */
import { apiV2 } from './apiV2Client';

export const MAX_FILES = 20;
export const MAX_MB = 10;
const ENDINGS = ['.pdf', '.jpg', '.jpeg', '.png', '.docx', '.xlsx'];
export const ACCEPT = ENDINGS.join(',');
export const RULES_TEXT = `PDF, JPG, PNG, Word or Excel, up to ${MAX_MB} MB each`;

/** Why this file would be refused, or '' when it can be sent. */
export function problemWith(file) {
  if (!ENDINGS.some((ending) => file.name.toLowerCase().endsWith(ending))) return 'this kind of file cannot be uploaded';
  if (!file.size) return 'the file is empty';
  return file.size > MAX_MB * 1024 * 1024 ? `larger than ${MAX_MB} MB` : '';
}

/** Returns { id, name }. No time limit: a ship's connection can need minutes. `signal` stops it. */
export async function uploadFile(file, { onProgress, signal } = {}) {
  const { data } = await apiV2.post('/files', file, {
    timeout: 0,
    signal,
    headers: { 'Content-Type': 'application/octet-stream', 'X-File-Name': encodeURIComponent(file.name) },
    onUploadProgress: ({ loaded, total }) => total && onProgress?.(Math.round((loaded / total) * 100)),
  });
  return { id: data.id, name: data.name };
}

/** Saves the file to the person's downloads. */
export async function downloadFile(id, name) {
  let blob;
  try {
    ({ data: blob } = await apiV2.get(`/files/${id}`, { responseType: 'blob', timeout: 0 }));
  } catch (error) {
    // The answer was asked for as a file, so the reason for a refusal has to be read out of one.
    if (error.response?.data instanceof Blob) {
      error.response.data = await new Response(error.response.data).json().catch(() => null);
    }
    throw error;
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

/** How a request names its files. */
export const evidenceOf = (files) => (files?.length ? files.map(({ id }) => ({ fileId: id })) : undefined);
