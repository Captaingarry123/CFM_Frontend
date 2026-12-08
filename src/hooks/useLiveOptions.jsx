import React from 'react';
/**
 * Live dropdown options for crew and vessels.
 *
 * WHY: Many forms had their own hard-coded demo lists ("Andrei Kozlov — C/O",
 * "MV Nordic Spirit", ...), so a real crew member or vessel could not be picked.
 * These hooks give every form the same live lists, loaded once and cached by
 * the underlying services.
 */
import { useEffect, useState } from 'react';
import { loadClientCrewList } from '../services/clientCrewWiring';
import { loadLiveVesselOptions, subscribeClientVessels } from '../constants/clientFleet';

/** "Name — Rank" for display; value is the same string so existing form code keeps working. */
export function crewLabel(c) {
  const name = String(c?.fullName || c?.name || [c?.firstName, c?.lastName].filter(Boolean).join(' ') || '').trim();
  if (!name) return '';
  const rank = String(c?.rank || c?.rankCode || '').trim();
  return rank ? `${name} — ${rank}` : name;
}

export function useCrewOptions() {
  const [options, setOptions] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let cancelled = false;
    loadClientCrewList()
      .then(({ crews }) => {
        if (cancelled) return;
        const labels = [...new Set((crews || []).map(crewLabel).filter(Boolean))].sort((a, b) => a.localeCompare(b));
        setOptions(labels);
      })
      .catch(() => {
        if (!cancelled) setOptions([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return { options, loading };
}

export function useFleetVesselOptions() {
  const [options, setOptions] = useState([]);
  useEffect(() => {
    let cancelled = false;
    loadLiveVesselOptions()
      .then((list) => {
        if (!cancelled) setOptions((list || []).map((v) => v?.name).filter(Boolean));
      })
      .catch(() => {});
    const unsubscribe = subscribeClientVessels((vessels) => {
      if (!cancelled) setOptions((vessels || []).map((v) => v?.name).filter(Boolean));
    });
    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);
  return options;
}

/**
 * Drop-in <option> lists for existing <select>s:
 *   <select ...><option value="">Select crew member</option><CrewOptionList /></select>
 */
export function CrewOptionList() {
  const { options, loading } = useCrewOptions();
  if (loading) return <option value="" disabled>Loading crew…</option>;
  if (!options.length) return <option value="" disabled>No crew found</option>;
  return options.map((o) => (
    <option key={o} value={o}>
      {o}
    </option>
  ));
}

export function VesselOptionList() {
  const options = useFleetVesselOptions();
  if (!options.length) return <option value="" disabled>No vessels found</option>;
  return options.map((o) => (
    <option key={o} value={o}>
      {o}
    </option>
  ));
}
