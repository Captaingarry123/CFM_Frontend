/**
 * Phase 1 — shared dashboard / vessels
 */
import { api } from '../utils/api';
import { createSharedCrew } from './sharedCrewApi';
import { readFieldByLabel, resolveVesselId } from './crewChangeWiring';
import toast from 'react-hot-toast';

export async function fetchCrewingDashboard() {
  const res = await api.get('/crewing-phase1/dashboard');
  return res.data;
}

export async function fetchPhase1Vessels() {
  const res = await api.get('/crewing-phase1/vessels');
  return res.data?.data || [];
}

export async function fetchCrewingKpis() {
  const res = await api.get('/crewing-phase1/kpis');
  return res.data?.data || null;
}

/**
 * Read Add Crew form and POST /api/crew (shared CrewMember).
 */
export async function createQuickAddCrewFromForm(root) {
  if (!root) throw new Error('Form root missing');

  const firstName = readFieldByLabel(root, ['first name']);
  const lastName = readFieldByLabel(root, ['last name']);
  const rank = readFieldByLabel(root, ['rank']);
  const nationality = readFieldByLabel(root, ['nationality']);
  const dateOfBirth = readFieldByLabel(root, ['date of birth', 'dob']);
  const phone = readFieldByLabel(root, ['phone']);
  const email = readFieldByLabel(root, ['email']);
  const passportNo = readFieldByLabel(root, ['passport']);
  const cdc = readFieldByLabel(root, ['cdc', 'seaman']);
  const manningAgent = readFieldByLabel(root, ['manning']);
  const manningAgentId = readFieldByLabel(root, ['manning agent id', 'agent id']);
  const availableFrom = readFieldByLabel(root, ['available from', 'availability']);
  const vesselSelect = Array.from(root.querySelectorAll('.fi, .fg')).find((block) => {
    const label = String(block.querySelector('label, .fl')?.textContent || '').trim().toLowerCase();
    return label === 'vessel';
  })?.querySelector('select');
  const vesselOptionText = String(vesselSelect?.options?.[vesselSelect.selectedIndex]?.text || '').trim();
  const vesselId = resolveVesselId(vesselSelect?.value || vesselOptionText);
  const vesselName = !vesselOptionText || /^select/i.test(vesselOptionText) ? '' : vesselOptionText;

  const payload = {
    firstName,
    lastName,
    fullName: `${firstName} ${lastName}`.trim(),
    rank: /^select/i.test(rank) ? '' : rank,
    nationality,
    dateOfBirth,
    phone,
    email,
    passportNo,
    cdc,
    manningAgent,
    manningAgentId: manningAgentId || manningAgent || undefined,
    availabilityDate: availableFrom || undefined,
    vesselId: vesselId || undefined,
    vesselName: vesselName || undefined,
  };

  if (!firstName) {
    toast.error('First name is required');
    throw new Error('firstName required');
  }
  if (!lastName) {
    toast.error('Last name is required');
    throw new Error('lastName required');
  }
  if (!payload.rank) {
    toast.error('Rank is required');
    throw new Error('Rank required');
  }

  try {
    const res = await createSharedCrew(payload);
    const crew = res.data?.data || res.data?.crew || res.data;
    const code = crew?.crewCode ? ` (${crew.crewCode})` : '';
    toast.success(crew?.fullName ? `Crew saved: ${crew.fullName}${code}` : 'Crew member saved');
    return crew;
  } catch (err) {
    const msg = err?.response?.data?.error || err?.response?.data?.message || 'Failed to save crew member';
    toast.error(msg);
    throw err;
  }
}
