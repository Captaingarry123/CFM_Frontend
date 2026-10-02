/**
 * STEP 20 — Travel, Visa & Logistics wiring helpers
 * Shared GET/POST /api/travel payload for every permitted portal.
 */
import { listTravel, saveTravel, submitTravel, bookTravel } from './travelApi';

export async function loadTravel(params = {}) {
  const res = await listTravel(params);
  return res.data?.data || null;
}

export async function createTravelRecord(payload) {
  const res = await saveTravel(payload);
  return res.data?.data || null;
}

export async function submitTravelBooking(travelId) {
  const res = await submitTravel(travelId);
  return res.data?.data || null;
}

export async function bookTravelFlight(travelId) {
  const res = await bookTravel(travelId);
  return res.data?.data || null;
}

export function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' });
}

export function statusTone(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'active' || s === 'completed' || s === 'approved' || s === 'confirmed' || s === 'booked') return 'gn';
  if (s === 'pending' || s === 'draft' || s === 'processing' || s === 'pending_approval') return 'yl';
  if (s === 'cancelled' || s === 'canceled' || s === 'rejected') return 'rd';
  return 'bl';
}

export function statusLabel(status) {
  const s = String(status || 'unknown').replace(/_/g, ' ');
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function routeOf(row) {
  const from = row?.from || '—';
  const to = row?.to || '—';
  return `${from} → ${to}`;
}

export function costOf(row) {
  const n = Number(row?.costUSD ?? row?.estimatedCost ?? row?.ticketCost ?? 0);
  if (!n) return '—';
  return `$${n.toLocaleString()}`;
}
