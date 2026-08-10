/**
 * Upload certificate from Officer STCW form panel.
 */
import toast from 'react-hot-toast';
import { uploadCertificate } from './certificatesApi';
import { readFieldByLabel } from './crewChangeWiring';
import { loadClientCrewList } from './clientCrewWiring';

function mapCertificateType(raw = '') {
  const s = String(raw || '').toLowerCase();
  if (s.includes('gmdss')) return 'gmdss';
  if (s.includes('medical') || s.includes('mfa')) return 'medicalFitness';
  if (s.includes('coc') || s.includes('competency')) return 'coc';
  if (s.includes('flag') || s.includes('endors')) return 'flagStateEndorsement';
  if (s.includes('tanker')) return 'tankerEndorsement';
  return 'stcwTraining';
}

export async function populateCertificateCrewSelect(root) {
  if (!root) return [];
  const { crews } = await loadClientCrewList();
  const select = Array.from(root.querySelectorAll('select')).find((el) => {
    const label = el.closest('.fi, .fg, .form-row > div')?.querySelector('label')?.textContent || '';
    return /crew/i.test(label);
  });
  if (!select) return crews;
  const previous = select.value;
  select.innerHTML = `<option value="">Select crew…</option>${crews
    .map((c) => `<option value="${c.id || c._id}">${c.fullName || 'Crew'} — ${c.rank || '—'}</option>`)
    .join('')}`;
  if (previous && [...select.options].some((o) => o.value === previous)) {
    select.value = previous;
  }
  return crews;
}

export async function uploadCertificateFromForm(root) {
  if (!root) throw new Error('Form root missing');

  const crewSelect = Array.from(root.querySelectorAll('select')).find((el) => {
    const label = el.closest('.fi, .fg, .form-row > div')?.querySelector('label')?.textContent || '';
    return /crew/i.test(label);
  });
  const typeSelect = Array.from(root.querySelectorAll('select')).find((el) => {
    const label = el.closest('.fi, .fg, .form-row > div')?.querySelector('label')?.textContent || '';
    return /certificate type|type/i.test(label);
  });

  const crewId = String(crewSelect?.value || '').trim();
  const typeLabel = String(typeSelect?.value || typeSelect?.selectedOptions?.[0]?.text || '').trim();
  const certificateNumber = readFieldByLabel(root, ['certificate number', 'number']);
  const issuingAuthority = readFieldByLabel(root, ['issued by', 'issuing', 'authority']);
  const issueDate = readFieldByLabel(root, ['issue date']);
  const expiryDate = readFieldByLabel(root, ['expiry date', 'expiry']);
  const fileInput = root.querySelector('input[type="file"]');
  const file = fileInput?.files?.[0] || null;

  if (!crewId || crewId.toLowerCase().includes('select')) {
    toast.error('Select a crew member');
    throw new Error('crew required');
  }
  if (!typeLabel || /^select/i.test(typeLabel)) {
    toast.error('Select certificate type');
    throw new Error('type required');
  }
  if (!certificateNumber) {
    toast.error('Certificate number is required');
    throw new Error('number required');
  }
  if (!issuingAuthority) {
    toast.error('Issuing authority is required');
    throw new Error('authority required');
  }
  if (!issueDate || !expiryDate) {
    toast.error('Issue and expiry dates are required');
    throw new Error('dates required');
  }
  if (!file) {
    toast.error('Upload a certificate scan (PDF/JPG/PNG)');
    throw new Error('file required');
  }

  const fd = new FormData();
  fd.append('crewId', crewId);
  fd.append('certificateFor', 'Crew Member');
  fd.append('crewMemberOrVessel', crewSelect?.selectedOptions?.[0]?.text || '');
  fd.append('certificateType', mapCertificateType(typeLabel));
  fd.append('certificateNumber', certificateNumber);
  fd.append('issuingAuthority', issuingAuthority);
  fd.append('issueDate', issueDate);
  fd.append('expiryDate', expiryDate);
  fd.append('stcwRegulation', typeLabel);
  fd.append('scan', file);

  try {
    const res = await uploadCertificate(crewId, fd);
    toast.success(res?.data?.message || 'Certificate uploaded');
    return res?.data;
  } catch (err) {
    const msg = err?.response?.data?.message || 'Certificate upload failed';
    toast.error(msg);
    throw err;
  }
}
