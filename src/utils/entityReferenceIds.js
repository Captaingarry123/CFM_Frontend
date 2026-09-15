/** Live reference IDs — CRW-2026-0001, VSL-2026-0001, CC-2026-0009, etc. */
export const LIVE_REF_PATTERN = /^[A-Z]{2,5}-\d{4}-\d{4,6}$/i;

export function isLiveReferenceId(value) {
  return LIVE_REF_PATTERN.test(String(value || '').trim());
}

export function crewReferenceId(crew) {
  return crew?.crewCode || crew?.crewId || '';
}

export function vesselReferenceId(vessel) {
  return vessel?.vesselCode || vessel?.vesselId || '';
}

export function crewSelectLabel(crew) {
  const code = crewReferenceId(crew);
  const name = crew?.fullName || crew?.name || [crew?.firstName, crew?.lastName].filter(Boolean).join(' ') || 'Crew';
  const rank = crew?.rank || '';
  if (code) return `${code} — ${name}${rank ? ` — ${rank}` : ''}`;
  return rank ? `${name} — ${rank}` : name;
}

export function vesselSelectLabel(vessel) {
  const code = vesselReferenceId(vessel);
  const name = vessel?.name || 'Vessel';
  if (code) return `${code} — ${name}`;
  return name;
}
