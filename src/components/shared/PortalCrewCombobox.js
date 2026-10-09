import React, { useEffect, useId, useMemo, useState } from 'react';
import { loadClientCrewList } from '../../services/clientCrewWiring';
import './PortalCrewCombobox.css';

function crewDisplayName(crew) {
  const name = String(crew?.fullName || crew?.name || '').trim();
  const rank = String(crew?.rank || crew?.designation || '').trim();
  if (name && rank) return `${name} — ${rank}`;
  return name || rank || 'Crew member';
}

function crewVesselId(crew) {
  if (crew?.vesselId) return String(crew.vesselId);
  if (crew?.currentVesselId) return String(crew.currentVesselId);
  const v = crew?.currentVessel;
  if (v && typeof v === 'object') return String(v._id || v.id || '');
  if (typeof v === 'string') return v;
  return '';
}

function resolveCrewFromText(text, options) {
  const raw = String(text || '').trim();
  if (!raw) return { crewId: '', crewName: '' };

  const lower = raw.toLowerCase();
  const exact = options.find((c) => {
    const name = String(c.fullName || c.name || '').trim();
    const display = crewDisplayName(c).toLowerCase();
    return name.toLowerCase() === lower || display === lower;
  });
  if (exact) {
    return {
      crewId: String(exact._id || exact.id || ''),
      crewName: String(exact.fullName || exact.name || raw).trim(),
    };
  }

  const partial = options.filter((c) => {
    const hay = `${c.fullName || c.name || ''} ${c.rank || c.designation || ''}`.toLowerCase();
    return hay.includes(lower);
  });
  if (partial.length === 1) {
    const c = partial[0];
    return {
      crewId: String(c._id || c.id || ''),
      crewName: String(c.fullName || c.name || raw).trim(),
    };
  }

  return { crewId: '', crewName: raw };
}

/**
 * Crew name field: suggests roster from live crew list; free text when not on list.
 */
export default function PortalCrewCombobox({
  value = '',
  crewId = '',
  onChange,
  vesselId = '',
  disabled = false,
  placeholder = 'Search crew or type a name',
  className = '',
  inputId,
}) {
  const listId = useId().replace(/:/g, '');
  const [crewRows, setCrewRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(false);
    const params = { limit: 500, lite: true, directory: true };
    if (vesselId) params.vesselId = vesselId;
    loadClientCrewList(params)
      .then(({ crews }) => {
        if (!cancelled) setCrewRows(Array.isArray(crews) ? crews : []);
      })
      .catch(() => {
        if (!cancelled) {
          setCrewRows([]);
          setLoadError(true);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [vesselId]);

  const filteredCrew = useMemo(() => {
    if (!vesselId) return [];
    const vid = String(vesselId);
    return crewRows.filter((c) => crewVesselId(c) === vid);
  }, [crewRows, vesselId]);

  const datalistOptions = useMemo(
    () => filteredCrew.map((c) => ({
      id: String(c._id || c.id),
      label: crewDisplayName(c),
    })),
    [filteredCrew],
  );

  const emitChange = (text) => {
    const next = resolveCrewFromText(text, filteredCrew);
    onChange?.(next);
  };

  return (
    <div className={`portal-crew-combobox ${className}`.trim()}>
      <input
        id={inputId}
        className="spf-input portal-crew-combobox-input"
        type="text"
        list={listId}
        value={value}
        disabled={disabled || loading}
        placeholder={loading ? 'Loading crew…' : placeholder}
        autoComplete="off"
        onChange={(e) => emitChange(e.target.value)}
        onBlur={(e) => emitChange(e.target.value)}
        aria-describedby={loadError ? `${listId}-hint` : undefined}
      />
      <datalist id={listId}>
        {datalistOptions.map((opt) => (
          <option key={opt.id} value={opt.label} />
        ))}
      </datalist>
      {loadError ? (
        <p className="portal-crew-combobox-hint" id={`${listId}-hint`}>
          Crew list unavailable — you can still type a name manually.
        </p>
      ) : (
        <p className="portal-crew-combobox-hint">
          {vesselId
            ? 'Suggestions: crew assigned to this vessel (all ranks). Type any name if not listed.'
            : 'Select a vessel first for crew suggestions, or type a name manually.'}
          {crewId ? ' · Linked to roster record' : value ? ' · Manual entry' : ''}
        </p>
      )}
    </div>
  );
}
