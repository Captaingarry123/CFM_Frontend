/**
 * STEP 24 recruitment wiring helpers — Officer / HR / CM portals.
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
import { appConfirm } from '../utils/appDialog';

export function unwrapRecruitmentPayload(res) {
  const body = res?.data;
  if (Array.isArray(body?.data)) {
    return {
      records: body.data,
      candidates: body.candidates || body.data,
      pipeline: body.pipeline || body.data,
      open: body.open || [],
      openPositions: body.openPositions || [],
      onboarding: body.onboarding || [],
      interviews: body.interviews || [],
      pending: body.pending || [],
      stats: body.stats || { total: body.data.length },
      canWrite: body.canWrite,
    };
  }
  return body?.data || body || null;
}

export function unwrapRecruitmentRecords(res) {
  const body = res?.data;
  const data = body?.data || body;
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.records)) return data.records;
  if (Array.isArray(data?.candidates)) return data.candidates;
  if (Array.isArray(data?.pipeline)) return data.pipeline;
  if (Array.isArray(body?.candidates)) return body.candidates;
  return [];
}

export function unwrapCandidate(res) {
  const body = res?.data;
  const data = body?.data || body;
  return data?.candidate || body?.candidate || data || null;
}

export async function loadRecruitmentDashboard(params = {}) {
  const res = await listCandidates(params);
  return unwrapRecruitmentPayload(res);
}

export async function loadOpenPositions(params = {}) {
  const res = await listCandidates({ status: 'open', ...params });
  return unwrapRecruitmentPayload(res);
}

export async function createCandidateRecord(payload) {
  const res = await createCandidate(payload);
  return unwrapCandidate(res);
}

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
    if (!label || !matchers.some((m) => {
      if (label === m) return true;
      try {
        const escaped = m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
        return new RegExp(`(?:^|\\s)${escaped}(?:\\s|$)`).test(label);
      } catch {
        return label.includes(m);
      }
    })) continue;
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
  try {
    const res = await listCandidates({ limit: 100, ...params });
    const payload = unwrapRecruitmentPayload(res);
    if (Array.isArray(payload?.pipeline)) return payload.pipeline;
    return unwrapRecruitmentRecords(res);
  } catch {
    return [];
  }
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

  const thead = table.querySelector('thead');
  if (thead) {
    thead.innerHTML = `<tr>
      <th>Candidate ID</th><th>Name</th><th>Rank</th><th>Nationality</th><th>Stage</th>
      <th>Email</th><th>Phone</th><th>Updated</th><th>Actions</th>
    </tr>`;
  }

  if (!candidates.length) {
    tbody.innerHTML =
      '<tr><td colspan="9" style="text-align:center;opacity:.7">No candidates</td></tr>';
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
      if (!readOnly && showMoveScreening && c.stage === 'screening' && !showPassReject) {
        actions.push('<span class="b b-gold">Awaiting HR</span>');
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
        <td><code>${id || '—'}</code></td>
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
  const thead = table.querySelector('thead');
  if (thead) {
    thead.innerHTML = `<tr>
      <th>Date</th><th>Time</th><th>Candidate</th><th>Rank</th>
      <th>Mode</th><th>Interviewer</th><th>Status</th><th>Acted By</th><th>Actions</th>
    </tr>`;
  }
  if (!interviews.length) {
    tbody.innerHTML =
      '<tr><td colspan="9" style="text-align:center;opacity:.7">No interviews scheduled</td></tr>';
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
      const outcome = c.interview?.outcome;
      const actedBy = c.interview?.actedByName || (c.interview?.actedBy ? 'Interviewer' : '—');
      return `<tr data-candidate-id="${id}">
        <td>${date}</td>
        <td>${time}</td>
        <td style="font-weight:600">${c.fullName || '—'}</td>
        <td>${c.rank || c.screening?.positionApplied || '—'}</td>
        <td>${c.interview?.mode || '—'}</td>
        <td>${c.interview?.interviewerName || c.interview?.interviewerId || '—'}</td>
        <td><span class="b ${outcome ? 'b-green' : 'b-gold'}">${outcome || 'Scheduled'}</span></td>
        <td>${outcome ? actedBy : '—'}</td>
        <td><div class="ca">
          <button type="button" class="tbtn" data-recruit-act="outcome" data-candidate-id="${id}">Record Outcome</button>
          <button type="button" class="tbtn green" data-recruit-act="accept" data-candidate-id="${id}">Accept</button>
          <button type="button" class="tbtn danger" data-recruit-act="reject" data-candidate-id="${id}">Reject</button>
        </div></td>
      </tr>`;
    })
    .join('');
}

export function currentStaffIdentity(user = {}) {
  return {
    staffId: user?.staffId || user?.staff_id || '',
    staffName: user?.staffName || user?.name || user?.contactPerson || 'Interviewer',
  };
}

export function ensureInterviewerSelect(root, currentUser = {}) {
  const select = findFieldControl(root, ['interviewer', 'interview panel']);
  if (!select || select.tagName !== 'SELECT') return;
  const block = select.closest('.fi, .fg');
  const label = block?.querySelector('label, .fl');
  if (label && /interview panel/i.test(label.textContent || '')) {
    label.textContent = 'Interviewer *';
  }
  const { staffId, staffName } = currentStaffIdentity(currentUser);
  const previous = select.value;
  const opts = ['<option value="">Select</option>'];
  if (staffId) {
    opts.push(`<option value="${staffId}">${staffName} (Me)</option>`);
  }
  select.innerHTML = opts.join('');
  if (previous && [...select.options].some((o) => o.value === previous)) {
    select.value = previous;
  } else if (staffId) {
    select.value = staffId;
  }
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

  if (!firstName) {
    toast.error('First Name is required');
    return null;
  }
  if (!lastName) {
    toast.error('Last Name is required');
    return null;
  }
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
    let candidate = data?.data?.candidate || data?.candidate;
    const savedId = candidate?.id || candidate?._id;
    if (moveToScreening && savedId) {
      const moved = await moveCandidateStage(savedId, { stage: 'screening' });
      candidate = moved?.data?.candidate || candidate;
      toast.success(`Candidate created and moved to screening — ID ${savedId}`);
    } else {
      toast.success(savedId ? `Candidate saved — ID ${savedId} — stage = Applied` : 'Candidate saved — stage = Applied');
    }
    return candidate;
  } catch (err) {
    toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to create candidate');
    throw err;
  }
}

export function parseInterviewDateTime(dateRaw, timeRaw) {
  const date = String(dateRaw || '').trim();
  const time = String(timeRaw || '').trim();
  if (!date || !time) return null;

  let year;
  let month;
  let day;
  const iso = date.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  const dmy = date.match(/^(\d{1,2})[/\-.](\d{1,2})[/\-.](\d{4})$/);
  if (iso) {
    year = Number(iso[1]);
    month = Number(iso[2]);
    day = Number(iso[3]);
  } else if (dmy) {
    const first = Number(dmy[1]);
    const second = Number(dmy[2]);
    year = Number(dmy[3]);
    if (first > 12 && second <= 12) {
      day = first;
      month = second;
    } else if (second > 12 && first <= 12) {
      month = first;
      day = second;
    } else {
      day = first;
      month = second;
    }
  } else {
    const fallback = new Date(date);
    if (Number.isNaN(fallback.getTime())) return null;
    year = fallback.getFullYear();
    month = fallback.getMonth() + 1;
    day = fallback.getDate();
  }

  let timePart = time.replace(/\s+/g, ' ');
  let ampm = '';
  const ampmMatch = timePart.match(/\s*(am|pm)\s*$/i);
  if (ampmMatch) {
    ampm = ampmMatch[1].toLowerCase();
    timePart = timePart.replace(/\s*(am|pm)\s*$/i, '').trim();
  }
  const tm = timePart.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
  if (!tm) return null;
  let hours = Number(tm[1]);
  const minutes = Number(tm[2]);
  const seconds = Number(tm[3] || 0);
  if (ampm === 'pm' && hours < 12) hours += 12;
  if (ampm === 'am' && hours === 12) hours = 0;
  if (
    year < 1970
    || month < 1 || month > 12
    || day < 1 || day > 31
    || hours < 0 || hours > 23
    || minutes < 0 || minutes > 59
    || seconds < 0 || seconds > 59
  ) {
    return null;
  }

  const scheduledAt = new Date(year, month - 1, day, hours, minutes, seconds);
  if (Number.isNaN(scheduledAt.getTime())) return null;
  return scheduledAt;
}

export async function submitScheduleInterviewFromForm(root, currentUser = {}) {
  const candidateControl = findFieldControl(root, ['candidate']);
  const candidateId = candidateControl?.value;
  if (!candidateId || !/^[a-f\d]{24}$/i.test(candidateId)) {
    toast.error('Select a candidate');
    return null;
  }
  const dateInput = root.querySelector('input[type="date"]');
  const timeInput = root.querySelector('input[type="time"]');
  const date = String(dateInput?.value || '').trim() || readFieldByLabel(root, ['interview date', 'date']);
  const time = String(timeInput?.value || '').trim() || readFieldByLabel(root, ['time']);
  const modeRaw = readFieldByLabel(root, ['mode']);
  const interviewerControl = findFieldControl(root, ['interviewer', 'interview panel']);
  const notes = readFieldByLabel(root, ['notes']);

  if (!date) {
    toast.error('Date is required');
    return null;
  }
  if (!time) {
    toast.error('Time is required');
    return null;
  }
  const scheduledAt = parseInterviewDateTime(date, time);
  if (!scheduledAt) {
    toast.error('Invalid date/time');
    return null;
  }

  let mode = 'online';
  const m = String(modeRaw || '').toLowerCase();
  if (m.includes('phone')) mode = 'phone';
  else if (m.includes('person') || m.includes('office')) mode = 'in_person';

  const identity = currentStaffIdentity(currentUser);
  const interviewerId =
    (interviewerControl?.value && /^[a-f\d]{24}$/i.test(interviewerControl.value)
      ? interviewerControl.value
      : '')
    || identity.staffId
    || undefined;
  const interviewerOpt = interviewerControl?.options?.[interviewerControl.selectedIndex];
  const interviewerName =
    String(interviewerOpt?.textContent || '').replace(/\s*\(Me\)\s*$/, '').trim()
    || identity.staffName
    || 'Interviewer';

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
    const actedBy = data?.candidate?.interview?.actedByName
      || data?.candidate?.interview?.actedBy
      || 'Interviewer';
    toast.success(`Outcome saved — actedBy = ${actedBy}`);
    return data;
  } catch (err) {
    toast.error(err?.response?.data?.message || 'Failed to record outcome');
    throw err;
  }
}

export async function passToInterview(candidateId) {
  const { data } = await moveCandidateStage(candidateId, { stage: 'interview' });
  toast.success('Passed to Interview — candidate left Pending Screening');
  return data?.candidate;
}

export function buildInterviewSchedulePayload({
  date,
  time,
  modeRaw,
  interviewerId,
  interviewerName,
  notes,
  currentUser,
} = {}) {
  if (!date) {
    toast.error('Date is required');
    return null;
  }
  if (!time) {
    toast.error('Time is required');
    return null;
  }
  const scheduledAt = parseInterviewDateTime(date, time);
  if (!scheduledAt) {
    toast.error('Invalid date/time');
    return null;
  }
  let mode = 'online';
  const m = String(modeRaw || '').toLowerCase();
  if (m.includes('phone')) mode = 'phone';
  else if (m.includes('person') || m.includes('office')) mode = 'in_person';
  else if (m.includes('online') || m.includes('video') || m.includes('zoom') || m.includes('teams')) {
    mode = 'online';
  }
  const identity = currentStaffIdentity(currentUser);
  return {
    scheduledAt: scheduledAt.toISOString(),
    interviewerId: interviewerId || identity.staffId || undefined,
    interviewerName: interviewerName || identity.staffName,
    mode,
    notes: notes || '',
    clearOutcome: true,
  };
}

export function mapRecommendationToOutcome(recommendation) {
  const r = String(recommendation || '').toLowerCase();
  if (r.includes('do not') || r.includes('not recommend')) return 'rejected';
  if (r.includes('reserve')) return 'hold';
  if (r.includes('hire') || r.includes('recommend') || r.includes('pass')) return 'pass';
  return 'pass';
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
  if (!await appConfirm('Accept candidate? This creates CrewMember (available) and archives the candidate.')) {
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
