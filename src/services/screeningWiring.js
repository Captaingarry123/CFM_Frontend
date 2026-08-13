/**
 * Wire Officer Candidate Screening form (mock HTML) to Phase 2 /api/recruitment.
 * Buttons: Save Screening | Shortlist & Notify Superintendent | Reject
 */
import toast from 'react-hot-toast';
import { readFieldByLabel } from './crewChangeWiring';
import {
  listCandidates,
  saveScreening,
} from './recruitmentApi';

function selectValueOrText(selectEl) {
  if (!selectEl) return '';
  const val = String(selectEl.value || '').trim();
  if (val) return val;
  const opt = selectEl.options?.[selectEl.selectedIndex];
  return String(opt?.textContent || '').trim();
}

function findFieldControl(root, labelMatchers = []) {
  if (!root) return null;
  const matchers = (Array.isArray(labelMatchers) ? labelMatchers : [labelMatchers]).map((m) =>
    String(m || '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .replace(/[*:]/g, '')
      .trim()
  );
  const blocks = root.querySelectorAll('.fi, .fg, .form-row > div');
  for (const block of blocks) {
    const labelEl = block.querySelector('label, .fl');
    const label = String(labelEl?.textContent || '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .replace(/[*:]/g, '')
      .trim();
    if (!label || !matchers.some((m) => label.includes(m))) continue;
    return block.querySelector('input, select, textarea');
  }
  return null;
}

export function readScreeningForm(root) {
  const candidateControl = findFieldControl(root, ['candidate']);
  const candidateId = candidateControl?.value && /^[a-f\d]{24}$/i.test(candidateControl.value)
    ? candidateControl.value
    : '';
  const candidateLabel = candidateControl
    ? selectValueOrText(candidateControl)
    : readFieldByLabel(root, ['candidate']);

  return {
    candidateId,
    candidateLabel,
    positionApplied: readFieldByLabel(root, ['position applied', 'position']),
    cocValid: readFieldByLabel(root, ['coc valid', 'coc']),
    stcwCertificates: readFieldByLabel(root, ['stcw']),
    medicalCertificate: readFieldByLabel(root, ['medical']),
    flagStateEndorsement: readFieldByLabel(root, ['flag state']),
    passportValidity: readFieldByLabel(root, ['passport']),
    seaExperienceYears: readFieldByLabel(root, ['sea experience']),
    vesselTypeMatch: readFieldByLabel(root, ['vessel type']),
    rankExperience: readFieldByLabel(root, ['rank experience']),
    oilMajorEligibility: readFieldByLabel(root, ['oil major']),
    englishProficiency: readFieldByLabel(root, ['english']),
    overallRating: readFieldByLabel(root, ['overall rating']),
    screeningDecision: readFieldByLabel(root, ['screening decision']),
    coRemarks: readFieldByLabel(root, ['co remarks', 'remarks']),
  };
}

function validateRequired(fields, action = 'save') {
  if (!fields.candidateId && (!fields.candidateLabel || /^select$/i.test(fields.candidateLabel))) {
    toast.error('Select a Candidate');
    return false;
  }
  if (!fields.positionApplied || /^select$/i.test(fields.positionApplied)) {
    toast.error('Position Applied is required');
    return false;
  }
  if (!fields.overallRating || /^select$/i.test(fields.overallRating)) {
    toast.error('Overall Rating is required');
    return false;
  }
  if (action !== 'shortlist' && action !== 'reject') {
    if (!fields.screeningDecision || /^select$/i.test(fields.screeningDecision)) {
      toast.error('Screening Decision is required');
      return false;
    }
  }
  if (!fields.coRemarks) {
    toast.error('CO Remarks are required');
    return false;
  }
  return true;
}

/**
 * Save / Shortlist / Reject from Screening Form panel.
 * @param {HTMLElement} root
 * @param {'save'|'shortlist'|'reject'} action
 */
export async function submitScreeningFromForm(root, action = 'save') {
  const fields = readScreeningForm(root);
  if (!validateRequired(fields, action)) return null;

  const payload = {
    action,
    candidateId: fields.candidateId || undefined,
    candidateLabel: fields.candidateLabel,
    candidate: fields.candidateLabel,
    positionApplied: fields.positionApplied,
    cocValid: fields.cocValid,
    stcwCertificates: fields.stcwCertificates,
    medicalCertificate: fields.medicalCertificate,
    flagStateEndorsement: fields.flagStateEndorsement,
    passportValidity: fields.passportValidity,
    seaExperienceYears: fields.seaExperienceYears,
    vesselTypeMatch: fields.vesselTypeMatch,
    rankExperience: fields.rankExperience,
    oilMajorEligibility: fields.oilMajorEligibility,
    englishProficiency: fields.englishProficiency,
    overallRating: fields.overallRating,
    screeningDecision: fields.screeningDecision,
    coRemarks: fields.coRemarks,
  };

  try {
    const { data } = await saveScreening(payload);
    const msg = data?.message || 'Screening saved';
    toast.success(msg);
    return data;
  } catch (err) {
    const message =
      err?.response?.data?.message
      || err?.message
      || 'Failed to save screening';
    toast.error(message);
    throw err;
  }
}

export async function loadScreeningCandidates(params = {}) {
  // Officer can read stage filters; pending status is role-gated.
  const stages = ['screening', 'applied', 'pooled', 'interview', 'rejected', 'offer'];
  const results = await Promise.all(
    stages.map((stage) =>
      listCandidates({ stage, limit: 100, ...params }).catch(() => ({ data: { candidates: [] } }))
    )
  );

  const map = new Map();
  for (const res of results) {
    const list = res?.data?.candidates || res?.candidates || [];
    list.forEach((c) => {
      if (c?.id) map.set(String(c.id), c);
    });
  }
  return [...map.values()];
}

export function paintCandidateSelect(root, candidates = []) {
  if (!root) return;
  const select = findFieldControl(root, ['candidate']);
  if (!select || select.tagName !== 'SELECT') return;

  const previous = select.value;
  const opts = ['<option value="">Select</option>'];
  candidates.forEach((c) => {
    const id = c.id || c._id;
    const label = `${c.fullName || 'Candidate'}${c.rank ? ` — ${c.rank}` : ''}`;
    opts.push(`<option value="${id}">${label}</option>`);
  });
  // Keep mock options only if no live candidates yet (so Save can still resolve by name)
  if (!candidates.length) {
    opts.push(
      '<option value="">Dmitri Ivanov — C/O</option>',
      '<option value="">Jose Reyes — AB</option>',
      '<option value="">Chen Xiaoming — 3/E</option>'
    );
  }
  select.innerHTML = opts.join('');
  if (previous && [...select.options].some((o) => o.value === previous)) {
    select.value = previous;
  }
}

export function paintPendingScreeningTable(root, candidates = []) {
  if (!root) return;
  const table = root.querySelector('table');
  if (!table) return;
  let tbody = table.querySelector('tbody');
  if (!tbody) {
    tbody = document.createElement('tbody');
    table.appendChild(tbody);
  }

  if (!candidates.length) {
    tbody.innerHTML =
      '<tr><td colspan="8" style="text-align:center;opacity:.7">No candidates pending screening</td></tr>';
    return;
  }

  tbody.innerHTML = candidates
    .map((c) => {
      const id = c.id || c._id;
      const name = c.fullName || '—';
      const rank = c.rank || '—';
      const nationality = c.nationality || '—';
      const stage = c.stage || 'screening';
      return `<tr data-candidate-id="${id}">
        <td style="font-weight:600">${name}</td>
        <td>${rank}</td>
        <td>${nationality}</td>
        <td><span class="b b-blue">${stage}</span></td>
        <td>${c.email || '—'}</td>
        <td>${c.phone || '—'}</td>
        <td>${c.updatedAt ? new Date(c.updatedAt).toLocaleDateString() : '—'}</td>
        <td><div class="ca">
          <button type="button" class="tbtn" data-screening-open="${id}" title="Open Screening Form">Screen</button>
        </div></td>
      </tr>`;
    })
    .join('');
}

export function updateScreeningStatCards(root, candidates = []) {
  if (!root) return;
  const cards = root.querySelectorAll('.sc .sv, .kpi .kv');
  // Best-effort: first numeric card often shows pending count
  if (cards[0]) cards[0].textContent = String(candidates.length);
}
