import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import SignOnOffFormModal from './SignOnOffFormModal';
import SignOnOffViewModal from './SignOnOffViewModal';
import {
  deleteSignOnOffRecord,
  fetchCrewChangesForTab,
  formatDateShort,
  formatStatusLabel,
  isSignOnOffRecord,
  rankDisplay,
  signerDisplay,
  statusBadgeClass,
  vesselNameOf,
} from '../services/crewChangeWiring';
import useLiveSocketRefresh from '../hooks/useLiveSocketRefresh';
import {
  subscribeToCrewChanges,
  mergeCrewChangeRecord,
  CREW_CHANGE_REFRESH_EVENTS,
} from '../services/socket';

function crewNameOf(record) {
  return (
    record?.crewMember ||
    record?.seafarerName ||
    signerDisplay(record?.onSigners) ||
    signerDisplay(record?.offSigners) ||
    '—'
  );
}

function typeBadge(changeType) {
  const isOn = String(changeType || '').toLowerCase().includes('sign on');
  return isOn
    ? '<span class="b b-green">Sign On</span>'
    : '<span class="b b-blue">Sign Off</span>';
}

export default function SignOnOffRecordsScreen({
  readOnly = false,
  showCreateButtons = true,
  title = 'Sign On / Sign Off Records',
  subtitle = 'Records created here sync to Gantt Planner across all portals.',
  infoNotice = null,
}) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState('All');
  const [vesselFilter, setVesselFilter] = useState('All Vessels');
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [signOnOpen, setSignOnOpen] = useState(false);
  const [signOffOpen, setSignOffOpen] = useState(false);

  const loadRecords = useCallback(async () => {
    setLoading(true);
    try {
      const all = await fetchCrewChangesForTab('all', { includeLocal: false });
      setRecords(all.filter(isSignOnOffRecord));
    } catch (err) {
      console.error('[SignOnOffRecordsScreen] load failed', err);
      toast.error('Failed to load Sign-On/Sign-Off records');
      setRecords([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  useEffect(() => {
    const unsub = subscribeToCrewChanges(({ type, data }) => {
      if (!data || !isSignOnOffRecord(data)) return;
      if (type === 'created' || type === 'updated') {
        setRecords((prev) => mergeCrewChangeRecord(prev, data));
      } else if (type === 'deleted') {
        const id = String(data?.id || data?._id || '');
        if (!id) return;
        setRecords((prev) => prev.filter((r) => String(r.id || r._id) !== id));
      }
    });
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, []);

  useLiveSocketRefresh(loadRecords, CREW_CHANGE_REFRESH_EVENTS, 500);

  const vessels = useMemo(() => {
    const names = new Set(records.map((r) => vesselNameOf(r)).filter((v) => v && v !== '—'));
    return ['All Vessels', ...Array.from(names).sort()];
  }, [records]);

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const type = String(record.changeType || '');
      if (typeFilter === 'Sign On' && !type.toLowerCase().includes('sign on')) return false;
      if (typeFilter === 'Sign Off' && !type.toLowerCase().includes('sign off')) return false;
      if (vesselFilter !== 'All Vessels' && vesselNameOf(record) !== vesselFilter) return false;
      return true;
    });
  }, [records, typeFilter, vesselFilter]);

  const handleDelete = async (record) => {
    const id = record?.id || record?._id;
    if (!id) return;
    if (!window.confirm('Are you sure you want to delete this Sign-On/Off record?')) return;
    await deleteSignOnOffRecord(id);
    setRecords((prev) => prev.filter((r) => String(r.id || r._id) !== String(id)));
    toast.success('Record deleted successfully');
  };

  return (
    <div className="sign-on-off-records-screen">
      {infoNotice}

      <div className="card">
        <div className="ch">
          <div>
            <h3>{title}</h3>
            {subtitle ? (
              <p style={{ margin: '4px 0 0', fontSize: 11, color: 'var(--text2)' }}>{subtitle}</p>
            ) : null}
          </div>
          {showCreateButtons && !readOnly ? (
            <div className="ca">
              <button type="button" className="tbtn pri" onClick={() => setSignOnOpen(true)}>
                <i className="fa-solid fa-plane-arrival" /> + Process Sign-On
              </button>
              <button type="button" className="tbtn orange" onClick={() => setSignOffOpen(true)}>
                <i className="fa-solid fa-plane-departure" /> + Process Sign-Off
              </button>
            </div>
          ) : null}
        </div>

        <div className="form-row" style={{ marginBottom: 12 }}>
          <div className="fi">
            <label>Vessel</label>
            <select value={vesselFilter} onChange={(e) => setVesselFilter(e.target.value)}>
              {vessels.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>
          <div className="fi">
            <label>Type</label>
            <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
              <option>All</option>
              <option>Sign On</option>
              <option>Sign Off</option>
            </select>
          </div>
          <div className="fi" style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button type="button" className="tbtn" onClick={loadRecords}>
              <i className="fa-solid fa-arrow-rotate-right" /> Refresh
            </button>
          </div>
        </div>

        <div className="tw">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Crew Member</th>
                <th>Rank</th>
                <th>Vessel</th>
                <th>Type</th>
                <th>Port</th>
                <th>OTB Letter</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={9} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>
                    Loading Sign-On/Sign-Off records…
                  </td>
                </tr>
              ) : filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={9} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>
                    No Sign-On/Sign-Off records found.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((record) => {
                  const id = record.id || record._id;
                  return (
                    <tr key={id}>
                      <td>{formatDateShort(record.targetDate || record.createdAt)}</td>
                      <td style={{ fontWeight: 600 }}>{crewNameOf(record)}</td>
                      <td>{record.rank || rankDisplay(record)}</td>
                      <td>{vesselNameOf(record)}</td>
                      <td dangerouslySetInnerHTML={{ __html: typeBadge(record.changeType) }} />
                      <td>{record.port || '—'}</td>
                      <td>
                        {record.otbLetterGenerated ? (
                          <span className="b b-green">Issued</span>
                        ) : (
                          <span className="b b-gray">—</span>
                        )}
                      </td>
                      <td>
                        <span className={statusBadgeClass(record.status)}>
                          {formatStatusLabel(record.status)}
                        </span>
                      </td>
                      <td>
                        <div className="cc-actions-cell" style={{ display: 'inline-flex', gap: 6 }}>
                          <button
                            type="button"
                            className="tbtn tbtn-sm"
                            onClick={() => setSelectedRecord(record)}
                          >
                            <i className="fa-solid fa-eye" /> View
                          </button>
                          {!readOnly ? (
                            <button
                              type="button"
                              className="tbtn tbtn-sm co-del-btn"
                              style={{
                                color: '#ef4444',
                                borderColor: 'rgba(239,68,68,0.35)',
                                background: 'rgba(239,68,68,0.08)',
                              }}
                              onClick={() => handleDelete(record)}
                            >
                              <i className="fa-solid fa-trash-can" /> Delete
                            </button>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <SignOnOffViewModal
        open={Boolean(selectedRecord)}
        record={selectedRecord}
        onClose={() => setSelectedRecord(null)}
      />

      {!readOnly ? (
        <>
          <SignOnOffFormModal
            open={signOnOpen}
            type="Sign On"
            onClose={() => setSignOnOpen(false)}
            onCreated={() => {
              setSignOnOpen(false);
              loadRecords();
            }}
          />
          <SignOnOffFormModal
            open={signOffOpen}
            type="Sign Off"
            onClose={() => setSignOffOpen(false)}
            onCreated={() => {
              setSignOffOpen(false);
              loadRecords();
            }}
          />
        </>
      ) : null}
    </div>
  );
}
