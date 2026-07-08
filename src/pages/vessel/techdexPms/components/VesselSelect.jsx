import React, { useMemo } from 'react';

function readCrewPortalSession() {
  try {
    // TechDex PMS opens in a new tab, so prefer localStorage as a cross-tab source.
    const raw =
      sessionStorage.getItem('crewPortalSession') || localStorage.getItem('crewPortalSession');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

export default function VesselSelect() {
  const vessel = useMemo(() => {
    const session = readCrewPortalSession();
    const name = String(session?.vessel || '').trim() || 'Vessel';
    const imo = String(session?.vesselImo || '').trim() || null;
    const flag = String(session?.vesselFlag || '').trim() || null;
    return { name, imo, flag };
  }, []);

  return (
    <div className="vessel-dd">
      <button type="button" className="vessel-dd-trigger" aria-label="Active vessel" disabled>
        <span className="vessel-dd-trigger-icon" aria-hidden>
          <i className="fa-solid fa-ship" />
        </span>
        <span className="vessel-dd-trigger-text">
          <span className="vessel-dd-trigger-name">{vessel.name}</span>
          <span className="vessel-dd-trigger-imo">
            {vessel.imo ? `IMO ${vessel.imo}` : vessel.flag ? `Flag ${String(vessel.flag)}` : 'Active vessel'}
          </span>
        </span>
        <span className="vessel-dd-chevron" aria-hidden>
          <i className="fa-solid fa-lock" />
        </span>
      </button>
    </div>
  );
}
