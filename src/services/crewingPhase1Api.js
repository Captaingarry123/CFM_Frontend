/**
 * Phase 1 — shared dashboard / vessels
 */
import { api } from '../utils/api';
import { createClientCrew } from './clientCrewApi';
import { readFieldByLabel } from './crewChangeWiring';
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
 * Read Quick Add Crew modal fields and POST /api/client/crew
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
  const status = readFieldByLabel(root, ['status']);
  const availableFrom = readFieldByLabel(root, ['available from', 'availability']);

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
    status,
    availabilityDate: availableFrom || undefined,
  };

  if (!payload.fullName) {
    toast.error('First and last name are required');
    throw new Error('Name required');
  }
  if (!payload.email) {
    toast.error('Email is required');
    throw new Error('Email required');
  }
  if (!payload.phone) {
    toast.error('Phone is required');
    throw new Error('Phone required');
  }
  if (!payload.rank || payload.rank.length < 2 || /^[a-z]{1,2}$/i.test(payload.rank)) {
    toast.error('Enter a valid rank');
    throw new Error('Rank required');
  }
  if (!payload.nationality || payload.nationality.length < 2 || /^[a-z]{1,2}$/i.test(payload.nationality)) {
    toast.error('Enter a valid nationality');
    throw new Error('Nationality required');
  }
  if (!payload.email.includes('@')) {
    toast.error('Enter a valid email address');
    throw new Error('Email invalid');
  }
  if (!payload.dateOfBirth) {
    toast.error('Date of birth is required');
    throw new Error('DOB required');
  }

  try {
    const res = await createClientCrew(payload);
    const crew = res.data?.crew;
    toast.success(crew?.fullName ? `Crew saved: ${crew.fullName}` : 'Crew member saved');
    return crew;
  } catch (err) {
    const msg = err?.response?.data?.message || 'Failed to save crew member';
    toast.error(msg);
    throw err;
  }
}
