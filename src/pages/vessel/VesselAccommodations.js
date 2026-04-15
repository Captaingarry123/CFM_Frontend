import React, { useMemo, useState, useCallback } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Plus, Bed, Save, X, ClipboardCheck } from 'lucide-react';
import './VesselFleetScreens.css';

const TAB_LABELS = ['Cabin Grid', 'Assignments', 'Inspection Records', 'MLC Compliance'];

/** Demo cabin master — MV Atlantic Pioneer (aligns with reference UI) */
const CABIN_MASTER = [
  { id: 'C-01', deck: 'Bridge Deck', type: "Master's Suite", area: 22, rankLabel: 'Master', occupant: 'Anand Sharma', status: 'occupied' },
  { id: 'C-02', deck: 'Upper Deck', type: 'Officer Single', area: 14, rankLabel: 'C/O', occupant: 'Dmitri Volkov', status: 'occupied' },
  { id: 'C-03', deck: 'Upper Deck', type: 'Officer Single', area: 14, rankLabel: '2/O', occupant: 'Rajesh Kumar', status: 'occupied' },
  { id: 'C-04', deck: 'Upper Deck', type: 'Officer Single', area: 14, rankLabel: 'C/E', occupant: 'Ivan Petrenko', status: 'occupied' },
  { id: 'C-05', deck: 'Main Deck', type: 'Officer Single', area: 14, rankLabel: '2/E', occupant: 'Zhang Wei', status: 'occupied' },
  { id: 'C-06', deck: 'Main Deck', type: 'Officer Single', area: 14, rankLabel: '3/O', occupant: 'Jose Garcia', status: 'occupied' },
  { id: 'C-07', deck: 'Main Deck', type: 'Rating Single', area: 7.5, rankLabel: 'Bosun', occupant: 'Carlos Mendoza', status: 'occupied' },
  { id: 'C-08', deck: 'Main Deck', type: 'Rating Single', area: 7.5, rankLabel: 'AB', occupant: 'Kim Dong-Hyun', status: 'occupied' },
  { id: 'C-09', deck: 'Main Deck', type: 'Rating Single', area: 7.5, rankLabel: 'AB', occupant: 'Patel Jayesh', status: 'occupied' },
  { id: 'C-10', deck: 'Main Deck', type: 'Rating Single', area: 7.5, rankLabel: 'Oiler', occupant: 'Santos Rodrigo', status: 'occupied' },
  { id: 'C-11', deck: 'Main Deck', type: 'Rating Single', area: 7.5, rankLabel: 'Cook', occupant: null, status: 'vacant' },
  { id: 'C-12', deck: 'Main Deck', type: 'Rating Single', area: 7.5, rankLabel: 'Steward', occupant: null, status: 'vacant' }
];

const ASSIGNMENT_FROM = {
  'C-01': 'Jan 10, 2026',
  'C-02': 'Jan 8, 2026',
  'C-03': 'Feb 1, 2026',
  'C-04': 'Dec 15, 2025',
  'C-05': 'Mar 1, 2026',
  'C-06': 'Jan 20, 2026',
  'C-07': 'Apr 1, 2026',
  'C-08': 'Mar 12, 2026',
  'C-09': 'Feb 20, 2026',
  'C-10': 'Jan 5, 2026',
  'C-11': '—',
  'C-12': '—'
};

/** Crew available to fill vacant cabins (demo — replace with API) */
const CREW_AVAILABLE = [
  { id: 'avail-1', label: 'James Okonkwo (Cook)' },
  { id: 'avail-2', label: 'Maria Lopez (Steward)' }
];

const INSPECTION_ROWS = [
  ['Apr 1, 2026', 'MV Atlantic Pioneer', 'Master + C/O', 'All cabins, galley, mess', '2 minor findings', '88/100', 'Jul 1, 2026'],
  ['Mar 15, 2026', 'MV Nordic Star', 'Master', 'All cabins, sanitary', '0 findings', '96/100', 'Jun 15, 2026']
];

const MLC_REQUIREMENTS = [
  { text: 'Minimum cabin area — Officers (≥ 7.5 m²)', badge: 'Compliant (avg 14.2 m²)', tone: 'ok' },
  { text: 'Minimum cabin area — Ratings (≥ 4.5 m²)', badge: 'Compliant (avg 7.8 m²)', tone: 'ok' },
  { text: 'Separate sleeping berths (no hot bunking)', badge: 'Compliant', tone: 'ok' },
  { text: 'Natural lighting and ventilation', badge: 'Compliant', tone: 'ok' },
  {
    text: 'Noise levels in sleeping rooms (≤ 60 dB)',
    badge: 'Review — Engine room adjacent cabins',
    tone: 'review',
    warn: true
  },
  { text: 'Mess rooms separate from sleeping quarters', badge: 'Compliant', tone: 'ok' },
  { text: 'Recreational facilities on board', badge: 'Compliant', tone: 'ok' }
];

/** MLC Reg. 3.1 minimum area (m²) by cabin category — simplified demo rules */
function mlcMinAreaM2(cabinType) {
  const t = (cabinType || '').toLowerCase();
  if (t.includes("master") || t.includes('officer')) return 7.5;
  if (t.includes('rating')) return 4.5;
  return 4.5;
}

function mlcComplianceLabel(cabinType, area) {
  const min = mlcMinAreaM2(cabinType);
  const ok = area >= min;
  const detail = `${cabinType} ≥ ${min}m²`;
  return { ok, detail };
}

const VesselAccommodations = () => {
  const { user } = useAuth();
  const vesselName = user?.vessel?.name || 'MV Atlantic Pioneer';

  const [tab, setTab] = useState(0);
  const [deckFilter, setDeckFilter] = useState('All Decks');

  const [assignOpen, setAssignOpen] = useState(false);
  const [inspectionOpen, setInspectionOpen] = useState(false);

  const [assignForm, setAssignForm] = useState({
    vessel: vesselName,
    crewId: '',
    cabinId: '',
    assignmentDate: ''
  });

  const [inspectionForm, setInspectionForm] = useState({
    vessel: vesselName,
    inspectedBy: '',
    areasCovered: '',
    inspectionDate: '',
    inspectionType: 'Quarterly Routine',
    score: '88',
    findingsDetails: '',
    nextDue: '',
    numFindings: '0'
  });

  const crewOptions = CREW_AVAILABLE;

  const vacantCabins = useMemo(() => CABIN_MASTER.filter((c) => c.status === 'vacant'), []);

  const selectedCabin = useMemo(
    () => CABIN_MASTER.find((c) => c.id === assignForm.cabinId) || null,
    [assignForm.cabinId]
  );

  const mlcCheck = useMemo(() => {
    if (!selectedCabin) return null;
    return mlcComplianceLabel(selectedCabin.type, selectedCabin.area);
  }, [selectedCabin]);

  const assignValid =
    assignForm.vessel &&
    assignForm.crewId &&
    assignForm.cabinId &&
    assignForm.assignmentDate &&
    vacantCabins.some((v) => v.id === assignForm.cabinId);

  const filteredGridCabins = useMemo(() => {
    return CABIN_MASTER.filter((c) => {
      if (deckFilter !== 'All Decks' && c.deck !== deckFilter) return false;
      return true;
    });
  }, [deckFilter]);

  const assignmentRows = useMemo(() => {
    return CABIN_MASTER.map((c) => ({
      cabin: c.id,
      vessel: vesselName,
      deck: c.deck,
      type: c.type,
      area: c.area,
      occupant: c.occupant || '—',
      from: ASSIGNMENT_FROM[c.id] || '—',
      status: c.status === 'occupied' ? 'occupied' : 'vacant'
    }));
  }, [vesselName]);

  const setAf = useCallback((key, value) => {
    setAssignForm((p) => ({ ...p, [key]: value }));
  }, []);

  const setIf = useCallback((key, value) => {
    setInspectionForm((p) => ({ ...p, [key]: value }));
  }, []);

  const openAssign = () => {
    setAssignForm((p) => ({
      ...p,
      vessel: vesselName,
      crewId: '',
      cabinId: vacantCabins[0]?.id || '',
      assignmentDate: ''
    }));
    setAssignOpen(true);
  };

  const submitAssign = () => {
    if (!assignValid) return;
    toast.success(`Cabin assigned (demo): ${assignForm.cabinId}`);
    setAssignOpen(false);
  };

  const submitInspection = () => {
    if (!inspectionForm.vessel || !inspectionForm.inspectedBy || !inspectionForm.inspectionDate) {
      toast.error('Fill required fields');
      return;
    }
    toast.success('Inspection saved (demo)');
    setInspectionOpen(false);
  };

  const decks = ['All Decks', 'Bridge Deck', 'Upper Deck', 'Main Deck'];

  return (
    <div className="vacc-root min-h-full bg-transparent">
      <div className="vacc-inner">
        <div className="vacc-page-head">
          <div>
            <h1>Accommodations</h1>
            <p className="vacc-page-sub">Cabin assignments and berthing management</p>
          </div>
          <button type="button" className="vacc-btn-assign" onClick={openAssign}>
            <Bed className="vfp-icon" strokeWidth={2} />
            Assign Cabin
          </button>
        </div>

        <nav className="vacc-tabs" aria-label="Accommodations sections">
          {TAB_LABELS.map((label, i) => (
            <button
              key={label}
              type="button"
              className={`vacc-tab${tab === i ? ' active' : ''}`}
              onClick={() => setTab(i)}
            >
              {label}
            </button>
          ))}
        </nav>

        {tab === 0 && (
          <>
            <div className="vacc-filters">
              <label>
                Vessel
                <select className="vacc-select" value={vesselName} disabled aria-readonly>
                  <option>{vesselName}</option>
                </select>
              </label>
              <label>
                Deck
                <select className="vacc-select" value={deckFilter} onChange={(e) => setDeckFilter(e.target.value)}>
                  {decks.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="vacc-panel-title">
              <h2>Cabin Layout — {vesselName}</h2>
            </div>
            <div className="vacc-card-shell">
              <div className="vacc-cabin-grid">
                {filteredGridCabins.map((c) => (
                  <div
                    key={c.id}
                    className={`vacc-cabin-tile ${c.status === 'occupied' ? 'occupied' : c.status === 'maintenance' ? 'maintenance' : 'vacant'}`}
                  >
                    <div className="vacc-cabin-id">{c.id}</div>
                    <div className="vacc-cabin-rank">{c.rankLabel}</div>
                    {c.status === 'occupied' ? (
                      <div className="vacc-cabin-name">{c.occupant}</div>
                    ) : (
                      <div className="vacc-cabin-vacant">Vacant</div>
                    )}
                  </div>
                ))}
              </div>
              <div className="vacc-legend">
                <span>
                  <span className="vacc-sq g" /> Occupied
                </span>
                <span>
                  <span className="vacc-sq b" /> Vacant
                </span>
                <span>
                  <span className="vacc-sq r" /> Maintenance
                </span>
              </div>
            </div>
          </>
        )}

        {tab === 1 && (
          <div className="vacc-card-shell">
            <div className="vacc-panel-title" style={{ marginBottom: 4 }}>
              <h2>Cabin Assignments</h2>
            </div>
            <div className="vacc-table-wrap">
              <table className="vacc-table">
                <thead>
                  <tr>
                    <th>Cabin</th>
                    <th>Vessel</th>
                    <th>Deck</th>
                    <th>Type</th>
                    <th>Area (m²)</th>
                    <th>Occupant</th>
                    <th>From</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {assignmentRows.map((r) => (
                    <tr key={r.cabin}>
                      <td>
                        <strong>{r.cabin}</strong>
                      </td>
                      <td>{r.vessel}</td>
                      <td>{r.deck}</td>
                      <td>{r.type}</td>
                      <td>{r.area}</td>
                      <td>{r.occupant}</td>
                      <td>{r.from}</td>
                      <td>
                        <span className={`vacc-status ${r.status}`}>{r.status === 'occupied' ? 'Occupied' : 'Vacant'}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 2 && (
          <div className="vacc-card-shell">
            <div className="vacc-panel-title">
              <h2>Accommodation Inspection Records</h2>
              <button type="button" className="vacc-btn-inline" onClick={() => setInspectionOpen(true)}>
                <Plus className="vfp-icon" strokeWidth={2.5} /> Record Inspection
              </button>
            </div>
            <div className="vacc-table-wrap">
              <table className="vacc-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Vessel</th>
                    <th>Inspected by</th>
                    <th>Areas covered</th>
                    <th>Findings</th>
                    <th>Score</th>
                    <th>Next due</th>
                  </tr>
                </thead>
                <tbody>
                  {INSPECTION_ROWS.map((row, i) => (
                    <tr key={i}>
                      {row.map((cell, j) => (
                        <td key={`${i}-${j}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 3 && (
          <div className="vacc-card-shell">
            <div className="vacc-panel-title" style={{ marginBottom: 4 }}>
              <h2>MLC 2006 — Accommodation Compliance (Reg. 3.1)</h2>
            </div>
            <div className="vacc-mlc-list">
              {MLC_REQUIREMENTS.map((row) => (
                <div key={row.text} className={`vacc-mlc-row${row.warn ? ' warn' : ''}`}>
                  <div className="vacc-mlc-req">{row.text}</div>
                  <div className={`vacc-mlc-badge ${row.tone === 'review' ? 'review' : 'ok'}`}>{row.badge}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {assignOpen && (
        <div className="vacc-modal-overlay" role="presentation" onClick={() => setAssignOpen(false)}>
          <div className="vacc-modal" role="dialog" aria-labelledby="assign-cabin-title" onClick={(e) => e.stopPropagation()}>
            <div className="vacc-modal-head">
              <h3 id="assign-cabin-title">
                <Bed className="vfp-icon" />
                Assign Cabin
              </h3>
              <button type="button" className="vacc-modal-close" onClick={() => setAssignOpen(false)} aria-label="Close">
                <X className="vfp-icon" />
              </button>
            </div>
            <div className="vacc-modal-body">
              <div className="vacc-form-grid">
                <div className="vacc-field">
                  <label>VESSEL *</label>
                  <select
                    className="vacc-readonly"
                    value={assignForm.vessel}
                    onChange={(e) => setAf('vessel', e.target.value)}
                  >
                    <option>{vesselName}</option>
                  </select>
                </div>
                <div className="vacc-field">
                  <label>CREW MEMBER *</label>
                  <select value={assignForm.crewId} onChange={(e) => setAf('crewId', e.target.value)}>
                    <option value="">Select crew...</option>
                    {crewOptions.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="vacc-field">
                  <label>CABIN TYPE</label>
                  <input className="vacc-readonly" readOnly value={selectedCabin?.type || '—'} />
                </div>
                <div className="vacc-field">
                  <label>CABIN NUMBER *</label>
                  <select value={assignForm.cabinId} onChange={(e) => setAf('cabinId', e.target.value)}>
                    <option value="">Select cabin...</option>
                    {vacantCabins.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.id} — {c.rankLabel} (vacant)
                      </option>
                    ))}
                  </select>
                </div>
                <div className="vacc-field">
                  <label>ASSIGNMENT DATE *</label>
                  <input type="date" value={assignForm.assignmentDate} onChange={(e) => setAf('assignmentDate', e.target.value)} />
                </div>
                <div className="vacc-field">
                  <label>DECK</label>
                  <input className="vacc-readonly" readOnly value={selectedCabin?.deck || '—'} />
                </div>
                <div className="vacc-field">
                  <label>AREA (M²)</label>
                  <input className="vacc-readonly" readOnly value={selectedCabin ? String(selectedCabin.area) : '—'} />
                </div>
                {mlcCheck && (
                  <div className="vacc-mlc-box">
                    <strong>MLC REG. 3.1 COMPLIANT:</strong>{' '}
                    {mlcCheck.ok ? (
                      <span>
                        ✓ Yes — {mlcCheck.detail}
                      </span>
                    ) : (
                      <span>Review — area below minimum for category</span>
                    )}
                  </div>
                )}
              </div>
            </div>
            <div className="vacc-modal-foot">
              <button type="button" className="vacc-btn-cancel" onClick={() => setAssignOpen(false)}>
                Cancel
              </button>
              <button type="button" className="vacc-btn-save" disabled={!assignValid} onClick={submitAssign}>
                <Save className="vfp-icon" />
                Assign Cabin
              </button>
            </div>
          </div>
        </div>
      )}

      {inspectionOpen && (
        <div className="vacc-modal-overlay" role="presentation" onClick={() => setInspectionOpen(false)}>
          <div className="vacc-modal wide" role="dialog" aria-labelledby="inspection-title" onClick={(e) => e.stopPropagation()}>
            <div className="vacc-modal-head">
              <h3 id="inspection-title">
                <ClipboardCheck className="vfp-icon text-emerald-600" />
                Record Accommodation Inspection
              </h3>
              <button type="button" className="vacc-modal-close" onClick={() => setInspectionOpen(false)} aria-label="Close">
                <X className="vfp-icon" />
              </button>
            </div>
            <div className="vacc-modal-body">
              <div className="vacc-form-grid">
                <div className="vacc-field">
                  <label>VESSEL *</label>
                  <select value={inspectionForm.vessel} onChange={(e) => setIf('vessel', e.target.value)}>
                    <option>{vesselName}</option>
                    <option>MV Nordic Star</option>
                  </select>
                </div>
                <div className="vacc-field">
                  <label>INSPECTED BY *</label>
                  <input
                    placeholder="e.g. Master + C/O"
                    value={inspectionForm.inspectedBy}
                    onChange={(e) => setIf('inspectedBy', e.target.value)}
                  />
                </div>
                <div className="vacc-field full">
                  <label>AREAS COVERED</label>
                  <input
                    placeholder="e.g. All cabins, galley, mess, sanitary"
                    value={inspectionForm.areasCovered}
                    onChange={(e) => setIf('areasCovered', e.target.value)}
                  />
                </div>
                <div className="vacc-field">
                  <label>INSPECTION DATE *</label>
                  <input type="date" value={inspectionForm.inspectionDate} onChange={(e) => setIf('inspectionDate', e.target.value)} />
                </div>
                <div className="vacc-field">
                  <label>INSPECTION TYPE</label>
                  <select value={inspectionForm.inspectionType} onChange={(e) => setIf('inspectionType', e.target.value)}>
                    <option>Quarterly Routine</option>
                    <option>Annual</option>
                    <option>Follow-up</option>
                  </select>
                </div>
                <div className="vacc-field">
                  <label>SCORE (OUT OF 100)</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={inspectionForm.score}
                    onChange={(e) => setIf('score', e.target.value)}
                  />
                </div>
                <div className="vacc-field">
                  <label>NEXT INSPECTION DUE</label>
                  <input type="date" value={inspectionForm.nextDue} onChange={(e) => setIf('nextDue', e.target.value)} />
                </div>
                <div className="vacc-field">
                  <label>NUMBER OF FINDINGS</label>
                  <input
                    type="number"
                    min={0}
                    value={inspectionForm.numFindings}
                    onChange={(e) => setIf('numFindings', e.target.value)}
                  />
                </div>
                <div className="vacc-field full">
                  <label>FINDINGS DETAILS</label>
                  <textarea
                    placeholder="Detail any findings or non-conformities..."
                    value={inspectionForm.findingsDetails}
                    onChange={(e) => setIf('findingsDetails', e.target.value)}
                  />
                </div>
                <div className="vacc-field full">
                  <label>ATTACH REPORT / PHOTOS</label>
                  <div className="vacc-file-row">
                    <button type="button" className="vacc-btn-cancel" onClick={() => toast('File upload — wire to storage when backend is ready')}>
                      Choose Files
                    </button>
                    <span>No file chosen</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="vacc-modal-foot">
              <button type="button" className="vacc-btn-cancel" onClick={() => setInspectionOpen(false)}>
                Cancel
              </button>
              <button type="button" className="vacc-btn-save" onClick={submitInspection}>
                <Save className="vfp-icon" />
                Save Inspection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VesselAccommodations;
