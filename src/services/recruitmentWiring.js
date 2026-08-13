/**
 * Phase 2 recruitment wiring helpers — Officer / HR / CM portals.
 */
import toast from 'react-hot-toast';
import { readFieldByLabel } from './crewChangeWiring';
import {
  listCandidates,
  createCandidate,
  moveCandidateStage,
  saveScreening,
  scheduleInterview,
  recordInterviewOutcome,
  rejectCandidate,
  acceptCandidate,
  listInterviews,
  listRejections,
  listAccepted,
  listPendingScreening,
} from './recruitmentApi';

export function findFieldControl(root, labelMatchers = []) {
  if (!root) return null;
  const matchers = (Array.isArray(labelMatchers) ? labelMatchers : [labelMatchers]).map((m) =>
    String(m || '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .replace(/[*:]/g, '')
      .trim()
  );
  const blocks = root.querySelectorAll('.fi, .fg, .form-row > div, .fgroup');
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

function selectText(selectEl) {
  if (!selectEl) return '';
  const val = String(selectEl.value || '').trim();
  if (val && !/^[a-f\d]{24}$/i.test(val)) return val;
  const opt = selectEl.options?.[selectEl.selectedIndex];
  return String(opt?.textContent || val || '').trim();
}

export async function loadAllPipelineCandidates(params = {}) {
  const stages = ['applied', 'screening', 'interview', 'offer', 'pooled', 'rejected', 'accepted'];
  const results = await Promise.all(
    stages.map((stage) =>
      listCandidates({
        stage,
        limit: 100,
        includeArchived: stage === 'accepted' ? 'true' : undefined,
        ...params,
      }).catch(() => ({ data: { candidates: [] } }))
    )
  );
  const map = new Map();
  results.forEach((res) => {
    (res?.data?.candidates || []).forEach((c) => {
      if (c?.id) map.set(String(c.id), c);
    });
  });
  // accepted list endpoint for archived
  try {
    const accepted = await listAccepted({ limit: 100 });
    (accepted?.data?.accepted || []).forEach((c) => {
      if (c?.id) map.set(String(c.id), c);
    });
  } catch {
    // ignore if not authorized
  }
  return [...map.values()];
}

export async function loadPendingForHr() {
  try {
    const { data } = await listPendingScreening({ limit: 100 });
    return data?.candidates || [];
  } catch {
    const { data } = await listCandidates({ stage: 'screening', limit: 100 });
    return data?.candidates || [];
  }
}

export function paintCandidateSelect(root, candidates = [], labelMatch = ['candidate']) {
  const select = findFieldControl(root, labelMatch);
  if (!select || select.tagName !== 'SELECT') return;
  const previous = select.value;
  const opts = ['<option value="">Select</option>'];
  candidates.forEach((c) => {
    const id = c.id || c._id;
    const label = `${c.fullName || 'Candidate'}${c.rank ? ` — ${c.rank}` : ''}${c.stage ? ` (${c.stage})` : ''}`;
    opts.push(`<option value="${id}">${label}</option>`);
  });
  select.innerHTML = opts.join('');
  if (previous && [...select.options].some((o) => o.value === previous)) {
    select.value = previous;
  }
}

export function paintPipelineTable(root, candidates = [], options = {}) {
  if (!root) return;
  const table = root.querySelector('table');
  if (!table) return;
  let tbody = table.querySelector('tbody');
  if (!tbody) {
    tbody = document.createElement('tbody');
    table.appendChild(tbody);
  }
  const {
    showPassReject = false,
    showMoveScreening = false,
    showAccept = false,
    showSchedule = false,
    readOnly = false,
  } = options;

  if (!candidates.length) {
    tbody.innerHTML =
      '<tr><td colspan="10" style="text-align:center;opacity:.7">No candidates</td></tr>';
    return;
  }

  tbody.innerHTML = candidates
    .map((c) => {
      const id = c.id || c._id;
      const actions = [];
      if (!readOnly && showMoveScreening && c.stage === 'applied') {
        actions.push(
          `<button type="button" class="tbtn" data-recruit-act="to-screening" data-candidate-id="${id}">Move to Screening</button>`
        );
      }
      if (!readOnly && showPassReject && c.stage === 'screening') {
        actions.push(
          `<button type="button" class="tbtn green" data-recruit-act="pass" data-candidate-id="${id}">Pass</button>`
        );
        actions.push(
          `<button type="button" class="tbtn danger" data-recruit-act="reject" data-candidate-id="${id}">Reject</button>`
        );
        actions.push(
          `<button type="button" class="tbtn" data-recruit-act="screen" data-candidate-id="${id}">Screen</button>`
        );
      }
      if (!readOnly && showSchedule && c.stage === 'interview') {
        actions.push(
          `<button type="button" class="tbtn" data-recruit-act="schedule" data-candidate-id="${id}">Schedule</button>`
        );
        actions.push(
          `<button type="button" class="tbtn green" data-recruit-act="accept" data-candidate-id="${id}">Accept</button>`
        );
        actions.push(
          `<button type="button" class="tbtn danger" data-recruit-act="reject" data-candidate-id="${id}">Reject</button>`
        );
      }
      if (!readOnly && showAccept && ['interview', 'offer'].includes(c.stage)) {
        actions.push(
          `<button type="button" class="tbtn green" data-recruit-act="accept" data-candidate-id="${id}">Accept</button>`
        );
      }
      if (readOnly) {
        actions.push(`<button type="button" class="tbtn" data-recruit-act="view" data-candidate-id="${id}"><i class="fa-solid fa-eye"></i> View</button>`);
      }
      return `<tr data-candidate-id="${id}">
        <td style="font-weight:600">${c.fullName || '—'}</td>
        <td>${c.rank || '—'}</td>
        <td>${c.nationality || '—'}</td>
        <td><span class="b b-blue">${c.stage || '—'}</span></td>
        <td>${c.email || '—'}</td>
        <td>${c.phone || '—'}</td>
        <td>${c.updatedAt ? new Date(c.updatedAt).toLocaleDateString() : '—'}</td>
        <td><div class="ca">${actions.join(' ') || '—'}</div></td>
      </tr>`;
    })
    .join('');
}

export function paintInterviewTable(root, interviews = []) {
  if (!root) return;
  const table = root.querySelector('table');
  if (!table) return;
  let tbody = table.querySelector('tbody');
  if (!tbody) {
    tbody = document.createElement('tbody');
    table.appendChild(tbody);
  }
  if (!interviews.length) {
    tbody.innerHTML =
      '<tr><td colspan="8" style="text-align:center;opacity:.7">No interviews scheduled</td></tr>';
    return;
  }
  tbody.innerHTML = interviews
    .map((c) => {
      const id = c.id || c._id;
      const when = c.interview?.scheduledAt
        ? new Date(c.interview.scheduledAt)
        : null;
      const date = when ? when.toLocaleDateString() : '—';
      const time = when ? when.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—';
      return `<tr data-candidate-id="${id}">
        <td>${date}</td>
        <td>${time}</td>
        <td style="font-weight:600">${c.fullName || '—'}</td>
        <td>${c.rank || c.screening?.positionApplied || '—'}</td>
        <td>${c.interview?.mode || '—'}</td>
        <td>${c.interview?.interviewerName || c.interview?.interviewerId || '—'}</td>
        <td><span class="b b-gold">${c.interview?.outcome || 'Scheduled'}</span></td>
        <td><div class="ca">
          <button type="button" class="tbtn" data-recruit-act="outcome" data-candidate-id="${id}">Record Outcome</button>
          <button type="button" class="tbtn green" data-recruit-act="accept" data-candidate-id="${id}">Accept</button>
          <button type="button" class="tbtn danger" data-recruit-act="reject" data-candidate-id="${id}">Reject</button>
        </div></td>
      </tr>`;
    })
    .join('');
}

export function paintRejectionReports(root, report = {}) {
  if (!root) return;
  const detailed = report.detailed || [];
  const summary = report.summary || {};
  const cards = root.querySelectorAll('.sc .sv, .kpi .kv');
  if (cards[0]) cards[0].textContent = String(summary.totalRejected ?? detailed.length);

  const table = root.querySelector('table');
  if (!table) return;
  let tbody = table.querySelector('tbody');
  if (!tbody) {
    tbody = document.createElement('tbody');
    table.appendChild(tbody);
  }
  if (!detailed.length) {
    tbody.innerHTML =
      '<tr><td colspan="8" style="text-align:center;opacity:.7">No rejections yet</td></tr>';
    return;
  }
  tbody.innerHTML = detailed
    .map(
      (c) => `<tr>
      <td style="font-weight:600">${c.fullName || '—'}</td>
      <td>${c.rank || '—'}</td>
      <td>${c.rejectedAtStage || '—'}</td>
      <td>${c.rejectionReason || '—'}</td>
      <td>${c.rejectedByName || '—'}</td>
      <td>${c.rejectedAt ? new Date(c.rejectedAt).toLocaleDateString() : '—'}</td>
    </tr>`
    )
    .join('');
}

export function getAddCandidateFormHtml() {
  return `
<h4>Add Candidate</h4>
<p style="font-size:12px;opacity:.75;margin-bottom:10px">Creates candidate at stage <strong>applied</strong>. Then move to Screening for HR/Officer pending queue.</p>
<div class="form-row">
  <div class="fi"><label>First Name *</label><input type="text" placeholder="First name"></div>
  <div class="fi"><label>Last Name *</label><input type="text" placeholder="Last name"></div>
  <div class="fi"><label>Full Name</label><input type="text" placeholder="Optional if first+last set"></div>
</div>
<div class="form-row">
  <div class="fi"><label>Email *</label><input type="email" placeholder="candidate@email.com"></div>
  <div class="fi"><label>Phone *</label><input type="text" placeholder="Phone"></div>
  <div class="fi"><label>Rank *</label><input type="text" placeholder="e.g. C/O, AB"></div>
</div>
<div class="form-row">
  <div class="fi"><label>Nationality *</label><input type="text" placeholder="Nationality"></div>
  <div class="fi"><label>Date of Birth *</label><input type="date"></div>
  <div class="fi"><label>Source</label><input type="text" placeholder="Agency / referral"></div>
</div>
<div class="form-row">
  <div class="fi"><label>Notes</label><textarea rows="2" placeholder="Optional notes..."></textarea></div>
</div>
<button type="button" class="tbtn pri" data-recruit-act="create-candidate">Save Candidate</button>
<button type="button" class="tbtn green" data-recruit-act="create-and-screen">Save & Move to Screening</button>
`;
}

export async function submitCreateCandidateFromForm(root, { moveToScreening = false } = {}) {
  const firstName = readFieldByLabel(root, ['first name']);
  const lastName = readFieldByLabel(root, ['last name']);
  const fullName = readFieldByLabel(root, ['full name']) || `${firstName} ${lastName}`.trim();
  const email = readFieldByLabel(root, ['email']);
  const phone = readFieldByLabel(root, ['phone']);
  const rank = readFieldByLabel(root, ['rank']);
  const nationality = readFieldByLabel(root, ['nationality']);
  const dateOfBirth = readFieldByLabel(root, ['date of birth', 'dob']);
  const source = readFieldByLabel(root, ['source']);
  const notes = readFieldByLabel(root, ['notes']);

  if (!fullName) {
    toast.error('Name is required');
    return null;
  }
  if (!email) {
    toast.error('Email is required');
    return null;
  }
  if (!phone) {
    toast.error('Phone is required');
    return null;
  }
  if (!rank) {
    toast.error('Rank is required');
    return null;
  }
  if (!nationality) {
    toast.error('Nationality is required');
    return null;
  }
  if (!dateOfBirth) {
    toast.error('Date of Birth is required');
    return null;
  }

  try {
    const { data } = await createCandidate({
      firstName,
      lastName,
      fullName,
      email,
      phone,
      rank,
      nationality,
      dateOfBirth,
      source,
      notes,
      stage: 'applied',
    });
    let candidate = data?.candidate;
    if (moveToScreening && candidate?.id) {
      const moved = await moveCandidateStage(candidate.id, { stage: 'screening' });
      candidate = moved?.data?.candidate || candidate;
      toast.success('Candidate created and moved to screening');
    } else {
      toast.success('Candidate created (stage = applied)');
    }
    return candidate;
  } catch (err) {
    toast.error(err?.response?.data?.message || 'Failed to create candidate');
    throw err;
  }
}

export async function submitScheduleInterviewFromForm(root, currentUser = {}) {
  const candidateControl = findFieldControl(root, ['candidate']);
  const candidateId = candidateControl?.value;
  if (!candidateId || !/^[a-f\d]{24}$/i.test(candidateId)) {
    toast.error('Select a shortlisted candidate');
    return null;
  }
  const date = readFieldByLabel(root, ['date']);
  const time = readFieldByLabel(root, ['time']);
  const modeRaw = readFieldByLabel(root, ['mode']);
  const panel = readFieldByLabel(root, ['interview panel', 'panel', 'interviewer']);
  const notes = readFieldByLabel(root, ['notes']);

  if (!date) {
    toast.error('Date is required');
    return null;
  }
  const scheduledAt = new Date(`${date}T${time || '10:00'}:00`);
  if (Number.isNaN(scheduledAt.getTime())) {
    toast.error('Invalid date/time');
    return null;
  }

  let mode = 'online';
  const m = String(modeRaw || '').toLowerCase();
  if (m.includes('phone')) mode = 'phone';
  else if (m.includes('person') || m.includes('office')) mode = 'in_person';

  const interviewerId = currentUser?.staffId || currentUser?.id || undefined;
  const interviewerName =
    currentUser?.staffName || currentUser?.name || panel || 'Interviewer';

  try {
    const { data } = await scheduleInterview(candidateId, {
      scheduledAt: scheduledAt.toISOString(),
      interviewerId,
      interviewerName,
      mode,
      notes,
    });
    toast.success('Interview scheduled');
    return data?.candidate;
  } catch (err) {
    toast.error(err?.response?.data?.message || 'Failed to schedule interview');
    throw err;
  }
}

export async function submitInterviewOutcomeFromForm(root) {
  const candidateControl = findFieldControl(root, ['candidate']);
  const candidateId = candidateControl?.value;
  if (!candidateId || !/^[a-f\d]{24}$/i.test(candidateId)) {
    toast.error('Select a candidate');
    return null;
  }
  const recommendation = readFieldByLabel(root, ['overall recommendation', 'recommendation']);
  const notes = readFieldByLabel(root, ['remarks', 'notes']);
  if (!notes) {
    toast.error('Remarks are required');
    return null;
  }

  let outcome = 'pass';
  const r = String(recommendation || '').toLowerCase();
  if (r.includes('do not') || r.includes('not recommend')) outcome = 'rejected';
  else if (r.includes('reserve')) outcome = 'hold';
  else if (r.includes('hire') || r.includes('recommend')) outcome = 'pass';

  try {
    const { data } = await recordInterviewOutcome(candidateId, {
      outcome,
      notes,
      accept: outcome === 'pass' && r.includes('strongly') ? false : false,
      reject: outcome === 'rejected',
      rejectionReason: outcome === 'rejected' ? notes : undefined,
    });
    toast.success(data?.message || 'Interview outcome recorded');
    return data;
  } catch (err) {
    toast.error(err?.response?.data?.message || 'Failed to record outcome');
    throw err;
  }
}

export async function passToInterview(candidateId) {
  const { data } = await moveCandidateStage(candidateId, { stage: 'interview' });
  toast.success('Candidate moved to Interview');
  return data?.candidate;
}

export async function rejectWithPrompt(candidateId) {
  const reason = window.prompt('Rejection reason (required):');
  if (reason == null) return null;
  if (!String(reason).trim()) {
    toast.error('Rejection reason is required');
    try {
      await rejectCandidate(candidateId, { rejectionReason: '' });
    } catch (err) {
      // expect 400
      toast.error(err?.response?.data?.message || 'Rejection reason is required');
    }
    return null;
  }
  try {
    const { data } = await rejectCandidate(candidateId, {
      rejectionReason: String(reason).trim(),
    });
    toast.success('Candidate rejected');
    return data?.candidate;
  } catch (err) {
    toast.error(err?.response?.data?.message || 'Reject failed');
    throw err;
  }
}

export async function acceptWithConfirm(candidateId) {
  if (!window.confirm('Accept candidate? This creates CrewMember (available) and archives the candidate.')) {
    return null;
  }
  try {
    const { data } = await acceptCandidate(candidateId, {});
    toast.success('Candidate accepted — CrewMember created (available)');
    return data;
  } catch (err) {
    toast.error(err?.response?.data?.message || 'Accept failed');
    throw err;
  }
}

// Re-export screening helpers used by Officer screen
export {
  submitScreeningFromForm,
  loadScreeningCandidates,
  paintPendingScreeningTable,
  updateScreeningStatCards,
  readScreeningForm,
} from './screeningWiring';

export {
  listInterviews,
  listRejections,
  listAccepted,
  listCandidates,
  saveScreening,
};
