/**
 * Upload certificate from Officer STCW form panel.
 */
import toast from 'react-hot-toast';
import { uploadCertificate } from './certificatesApi';
import { readFieldByLabel } from './crewChangeWiring';
import { loadClientCrewList } from './clientCrewWiring';

function mapCertificateType(raw = '') {
  const s = String(raw || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  if (['bst', 'aff', 'mfa', 'pssr', 'psc', 'sso', 'coc', 'gmdss'].includes(s)) return s;
  if (s === 'stcwtraining') return 'stcwTraining';
  if (s === 'medicalfitness') return 'medicalFitness';
  if (s === 'flagstateendorsement') return 'flagStateEndorsement';
  if (s === 'tankerendorsement') return 'tankerEndorsement';
  const label = String(raw || '').toLowerCase();
  if (label.includes('gmdss')) return 'gmdss';
  if (/\bmfa\b/.test(label) || label.includes('medical first aid')) return 'mfa';
  if (label.includes('medical')) return 'medicalFitness';
  if (label.includes('coc') || label.includes('competency')) return 'coc';
  if (label.includes('flag') || label.includes('endors')) return 'flagStateEndorsement';
  if (label.includes('tanker')) return 'tankerEndorsement';
  if (/\bbst\b/.test(label) || label.includes('basic safety')) return 'bst';
  if (/\baff\b/.test(label) || label.includes('advanced fire')) return 'aff';
  if (/\bpssr\b/.test(label) || label.includes('personal safety')) return 'pssr';
  if (/\bpsc\b/.test(label) || label.includes('survival craft')) return 'psc';
  if (/\bsso\b/.test(label) || label.includes('ship security')) return 'sso';
  return 'stcwTraining';
}

function findCrewSelect(root) {
  if (!root) return null;
  const byAttr = root.querySelector('select[data-cert-crew-select]');
  if (byAttr) return byAttr;
  return (
    Array.from(root.querySelectorAll('select')).find((el) => {
      const label =
        el.closest('.fi, .fg, .form-row > div, .co-custom-select')
          ?.closest('.fi, .fg, .form-row > div')
          ?.querySelector('label')
          ?.textContent
        || el.closest('.fi, .fg')?.querySelector('label')?.textContent
        || '';
      return /crew/i.test(label);
    }) || null
  );
}

function findVesselSelect(root) {
  if (!root) return null;
  const byAttr = root.querySelector('select[data-cert-vessel-select]');
  if (byAttr) return byAttr;
  return (
    Array.from(root.querySelectorAll('select')).find((el) => {
      const label = fieldLabel(el);
      return /^vessel/i.test(String(label).trim());
    }) || null
  );
}

function fieldLabel(el) {
  return (
    el.closest('.ca-fi, .fi, .fg, .form-row > div, .co-custom-select')
      ?.querySelector('label')
      ?.textContent
    || ''
  );
}

function visibleSelectText(select) {
  if (!select) return '';
  const shell = select.nextElementSibling;
  const label = shell?.querySelector?.('.portal-select-trigger-label, .co-custom-select-value');
  return String(label?.textContent || '').trim();
}

function findTypeField(root) {
  if (!root) return null;
  const byInput = root.querySelector('input[data-cert-type-input]');
  if (byInput) return byInput;
  const byAttr = root.querySelector('select[data-cert-type-select]');
  if (byAttr) return byAttr;
  const byInputLabel = Array.from(root.querySelectorAll('input[type="text"], input:not([type])')).find((el) => {
    const label = fieldLabel(el);
    return /certificate type/i.test(label);
  });
  if (byInputLabel) return byInputLabel;
  return (
    Array.from(root.querySelectorAll('select')).find((el) => {
      const label = fieldLabel(el);
      return /certificate type|type/i.test(label) && !/crew/i.test(label);
    }) || null
  );
}

/** Rebuild co-custom-select menu after native <option>s change (same pattern as vessels). */
function rebuildCustomSelectMenu(select) {
  if (!select) return;
  const wrapper = select.closest('.co-custom-select');
  const menu = wrapper?._coMenu || wrapper?.querySelector('.co-custom-select-menu');
  if (!wrapper || !menu) return;

  menu.innerHTML = '';
  Array.from(select.options).forEach((option, index) => {
    const optionBtn = document.createElement('button');
    optionBtn.type = 'button';
    optionBtn.className = 'co-custom-select-option';
    optionBtn.setAttribute('role', 'option');
    optionBtn.textContent = option.text;
    if (index === select.selectedIndex) optionBtn.classList.add('selected');
    optionBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      select.selectedIndex = index;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      const valueEl = wrapper.querySelector('.co-custom-select-value');
      if (valueEl) valueEl.textContent = option.text;
      menu.querySelectorAll('.co-custom-select-option').forEach((btn, i) => {
        btn.classList.toggle('selected', i === index);
      });
      menu.hidden = true;
      wrapper.classList.remove('open');
    });
    menu.appendChild(optionBtn);
  });

  const valueEl = wrapper.querySelector('.co-custom-select-value');
  if (valueEl) {
    const sel = select.options[select.selectedIndex];
    valueEl.textContent = sel?.text || 'Select crew…';
  }
}

function rebuildPortalSelectShell(select) {
  if (!select) return;
  const shell = select.nextElementSibling;
  if (!shell?.classList?.contains('portal-select-shell')) return;
  const menu = shell.querySelector('.portal-select-menu');
  const triggerLabel = shell.querySelector('.portal-select-trigger-label');
  if (!menu) return;

  menu.innerHTML = '';
  Array.from(select.options).forEach((option) => {
    const optionButton = document.createElement('button');
    optionButton.type = 'button';
    optionButton.className = `portal-select-option${option.selected ? ' selected' : ''}`;
    optionButton.textContent = option.text;
    optionButton.addEventListener('click', () => {
      select.value = option.value;
      Array.from(select.options).forEach((nativeOption) => {
        nativeOption.selected = nativeOption === option;
      });
      if (triggerLabel) triggerLabel.textContent = option.text;
      menu.querySelectorAll('.portal-select-option').forEach((item) => item.classList.remove('selected'));
      optionButton.classList.add('selected');
      shell.classList.remove('open');
      select.dispatchEvent(new Event('change', { bubbles: true }));
      select.dispatchEvent(new Event('input', { bubbles: true }));
    });
    menu.appendChild(optionButton);
  });

  if (triggerLabel) {
    triggerLabel.textContent = select.options[select.selectedIndex]?.text || 'Select crew…';
  }
}

export async function populateCertificateCrewSelect(root) {
  if (!root) return [];
  const { crews } = await loadClientCrewList();
  const scopes = [
    root.querySelector?.('.tp.active'),
    root,
  ].filter(Boolean);

  let select = null;
  for (const scope of scopes) {
    select = findCrewSelect(scope);
    if (select) break;
  }
  if (!select) return crews;

  const previous = select.value;
  select.innerHTML = `<option value="">Select crew…</option>${crews
    .map((c) => {
      const id = c.id || c._id || '';
      const name = c.fullName || 'Crew';
      const rank = c.rank || '—';
      return `<option value="${id}">${name} — ${rank}</option>`;
    })
    .join('')}`;

  if (previous && [...select.options].some((o) => o.value === previous)) {
    select.value = previous;
  }

  // Pre-select crew when coming from Crew Profile → Add Certificate
  try {
    const preselect = sessionStorage.getItem('co-cert-preselect-crew');
    if (preselect && [...select.options].some((o) => o.value === preselect)) {
      select.value = preselect;
      sessionStorage.removeItem('co-cert-preselect-crew');
    }
  } catch {
    // ignore
  }

  select.setAttribute('data-cert-crew-select', '1');
  select.dataset.crewHydrated = '1';
  rebuildCustomSelectMenu(select);
  rebuildPortalSelectShell(select);
  window.requestAnimationFrame(() => rebuildPortalSelectShell(select));
  return crews;
}

function readCertField(root, attr, labelMatchers = [], nameAttr = '') {
  if (!root) return '';

  // 1) Explicit data-* / name input (prefer filled value from active panel, then whole root)
  const scopes = [];
  if (root.querySelector?.('.tp.active')) scopes.push(root.querySelector('.tp.active'));
  scopes.push(root);

  for (const scope of scopes) {
    const byAttr =
      scope.querySelector(`input[${attr}], textarea[${attr}], select[${attr}]`)
      || (nameAttr ? scope.querySelector(`[name="${nameAttr}"]`) : null);
    if (byAttr) {
      const v = String(byAttr.value || '').trim();
      if (v) return v;
    }
  }

  // 2) Label matchers (Issued By / Issuing Authority / etc.)
  for (const scope of scopes) {
    const fromLabel = readFieldByLabel(scope, labelMatchers);
    if (fromLabel) return fromLabel;
  }

  // 3) Last resort: find label text then read sibling/descendant input
  const matchers = (Array.isArray(labelMatchers) ? labelMatchers : [labelMatchers])
    .map((m) => String(m || '').toLowerCase());
  for (const scope of scopes) {
    const labels = Array.from(scope.querySelectorAll('label, .fl'));
    for (const labelEl of labels) {
      const text = String(labelEl.textContent || '').toLowerCase().replace(/[*:]/g, ' ').replace(/\s+/g, ' ').trim();
      if (!matchers.some((m) => text.includes(m))) continue;
      const block = labelEl.closest('.fi, .fg, .form-row > div') || labelEl.parentElement;
      const input = block?.querySelector('input, textarea, select');
      const v = String(input?.value || '').trim();
      if (v) return v;
    }
  }

  return '';
}

export async function uploadCertificateFromForm(root) {
  if (!root) throw new Error('Form root missing');

  const formRoot = root.querySelector?.('.tp.active') || root;
  const crewSelect = findCrewSelect(formRoot) || findCrewSelect(root);
  const typeField = findTypeField(formRoot) || findTypeField(root);
  const vesselSelect = findVesselSelect(formRoot) || findVesselSelect(root);

  const crewId = String(crewSelect?.value || '').trim();
  const isTypeInput = typeField?.tagName === 'INPUT';
  const shownType = isTypeInput ? '' : visibleSelectText(typeField);
  const typeValue = String(typeField?.value || '').trim();
  const typeLabel = String(
    isTypeInput
      ? typeValue
      : (typeValue && typeField?.selectedOptions?.[0]?.text)
        || (shownType && !/^select$/i.test(shownType) ? shownType : '')
        || typeValue
        || ''
  ).trim();
  const vesselLabel = String(
    vesselSelect?.selectedOptions?.[0]?.text || vesselSelect?.value || ''
  ).trim();

  // Search full screen root so fields are found even if tab/panel markup shifts
  const certificateNumber = readCertField(
    root,
    'data-cert-number',
    ['certificate number', 'cert number', 'cert no'],
    'certificateNumber'
  );
  const issuingAuthority = readCertField(
    root,
    'data-cert-authority',
    ['issuing authority', 'issued by', 'issuing'],
    'issuingAuthority'
  );
  const issueDate = readCertField(root, 'data-cert-issue', ['issue date'], 'issueDate');
  const expiryDate = readCertField(root, 'data-cert-expiry', ['expiry date', 'expiry'], 'expiryDate');
  const fileInput =
    formRoot.querySelector('input[data-cert-scan]')
    || formRoot.querySelector('input[name="scan"]')
    || formRoot.querySelector('input[type="file"]')
    || root.querySelector('input[data-cert-scan]')
    || root.querySelector('input[type="file"]');
  const file = fileInput?.files?.[0] || null;

  if (!crewId || crewId.toLowerCase().includes('select')) {
    toast.error('Select a crew member');
    throw new Error('crew required');
  }
  if (!typeLabel || /^select$/i.test(typeLabel)) {
    toast.error('Enter certificate type');
    throw new Error('type required');
  }
  if (vesselSelect && (!vesselLabel || /^select/i.test(vesselLabel))) {
    toast.error('Select a vessel');
    throw new Error('vessel required');
  }
  if (!certificateNumber) {
    toast.error('Certificate number is required');
    throw new Error('number required');
  }
  if (!issuingAuthority) {
    toast.error('Issuing authority is required — fill the Issuing Authority field');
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
  const mappedType = mapCertificateType(typeValue || typeLabel);
  fd.append('crewId', crewId);
  fd.append('crewMemberId', crewId);
  fd.append(
    'category',
    mappedType === 'medicalFitness'
      ? 'medical'
      : /flag|endorse/.test(mappedType)
        ? 'flag'
        : /vessel|smc|iopp|safety/.test(mappedType)
          ? 'vessel_statutory'
          : 'stcw'
  );
  fd.append('certificateName', typeLabel || mappedType || 'Certificate');
  fd.append('certificateFor', 'Crew Member');
  fd.append('crewMemberOrVessel', crewSelect?.selectedOptions?.[0]?.text || '');
  fd.append('vessel', vesselLabel);
  fd.append('vesselName', vesselLabel);
  fd.append('certificateType', mappedType);
  fd.append('certificateTypeLabel', typeLabel);
  fd.append('certificateNumber', certificateNumber);
  fd.append('issuingAuthority', issuingAuthority);
  fd.append('issueDate', issueDate);
  fd.append('expiryDate', expiryDate);
  fd.append('stcwRegulation', typeLabel);
  fd.append('scan', file);

  try {
    const res = await uploadCertificate(crewId, fd);
    toast.success(res?.data?.data?.message || res?.data?.message || 'Certificate uploaded');
    return res?.data?.data || res?.data;
  } catch (err) {
    const msg = err?.response?.data?.error || err?.response?.data?.message || 'Certificate upload failed';
    toast.error(msg);
    throw err;
  }
}
