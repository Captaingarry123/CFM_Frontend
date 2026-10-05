import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import CrewChangeActionModal from '../../../../../../components/CrewChangeActionModal';
import HandoverNotesModal from '../../../../../../components/HandoverNotesModal';
import {
  fetchCrewChangesForTab,
  formatDateShort,
  formatStatusLabel,
  signerDisplay,
  statusBadgeClass,
  rankDisplay,
} from '../../../../../../services/crewChangeWiring';
import { subscribeToCrewChanges } from '../../../../../../services/socket';

const CrewChangeScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;
  const [rows, setRows] = useState([]);
  const [historyRows, setHistoryRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [detailCcId, setDetailCcId] = useState('');
  const [handoverOpen, setHandoverOpen] = useState(false);

  const loadUpcoming = useCallback(async () => {
    try {
      setLoading(true);
      const [upcoming, approved] = await Promise.all([
        fetchCrewChangesForTab('upcoming'),
        fetchCrewChangesForTab('approved'),
      ]);
      const byId = new Map();
      [...upcoming, ...approved].forEach((item) => byId.set(String(item._id), item));
      setRows([...byId.values()]);
    } catch (err) {
      console.error('[C/O] load crew changes failed', err);
      toast.error('Failed to load crew changes');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadHistory = useCallback(async () => {
    try {
      const completed = await fetchCrewChangesForTab('completed');
      setHistoryRows(completed);
    } catch (err) {
      console.error('[C/O] load history failed', err);
    }
  }, []);

  const reload = useCallback(async () => {
    await loadUpcoming();
    await loadHistory();
  }, [loadUpcoming, loadHistory]);

  useEffect(() => {
    reload();
  }, [reload]);

  useEffect(() => {
    const unsub = subscribeToCrewChanges(() => {
      reload();
    });
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, [reload]);

  const tab = activeTabs['cx'] ?? 0;

  return (
    <>
      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-right-left" style={{ color: 'var(--tl)' }} />
            Crew Change — Deck Dept.
          </h3>
          <div className="ca">
            <button type="button" className="tbtn tbtn-p tbtn-sm" onClick={() => setHandoverOpen(true)}>
              <i className="fa-solid fa-clipboard-list" />
              Handover Notes
            </button>
          </div>
        </div>
        <div className="tabs">
          <button
            type="button"
            className={`tb${tab === 0 ? ' active' : ''}`}
            data-tabindex="0"
            onClick={() => onTab('cx', 0)}
          >
            Upcoming Changes
          </button>
          <button
            type="button"
            className={`tb${tab === 1 ? ' active' : ''}`}
            data-tabindex="1"
            onClick={() => onTab('cx', 1)}
          >
            Handover Checklist
          </button>
          <button
            type="button"
            className={`tb${tab === 2 ? ' active' : ''}`}
            data-tabindex="2"
            onClick={() => onTab('cx', 2)}
          >
            Sign-On/Off Log
          </button>
        </div>

        <div className={`tp${tab === 0 ? ' active' : ''}`} id="cx-0">
          <h4 style={{ marginBottom: '10px' }}>Upcoming Crew Changes — Deck Department</h4>
          <div className="info-bar" style={{ marginBottom: 10 }}>
            <i className="fa-solid fa-bolt" /> {loading ? `${rows.length} crew change(s)` : `${rows.length} live crew change(s)`}
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th>Crew</th>
                <th>Rank</th>
                <th>Relief Due</th>
                <th>Relief Name</th>
                <th>Port</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: 16 }}>
                    No upcoming crew changes.
                  </td>
                </tr>
              ) : (
                rows.map((item) => (
                  <tr key={item._id}>
                    <td>{signerDisplay(item.offSigners) || signerDisplay(item.onSigners)}</td>
                    <td>{rankDisplay(item)}</td>
                    <td>{formatDateShort(item.targetDate || item.createdAt)}</td>
                    <td>{signerDisplay(item.onSigners) || 'TBD'}</td>
                    <td>{item.port || '—'}</td>
                    <td>
                      <span className={statusBadgeClass(item.status)}>
                        {formatStatusLabel(item.status)}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="tbtn tbtn-s tbtn-sm"
                        onClick={() => setDetailCcId(item._id)}
                      >
                        <i className="fa-solid fa-eye" /> View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className={`tp${tab === 1 ? ' active' : ''}`} id="cx-1">
          <h4 style={{ marginBottom: '10px' }}>Handover Checklist — Departing Crew</h4>
          <div className="info-bar">
            Open Handover Notes to record off-signer briefings — saved live for incoming crew and Master.
          </div>
          <button type="button" className="tbtn tbtn-p" style={{ marginTop: 8 }} onClick={() => setHandoverOpen(true)}>
            <i className="fa-solid fa-pen-to-square" />
            Add / Edit Handover Notes
          </button>
        </div>

        <div className={`tp${tab === 2 ? ' active' : ''}`} id="cx-2">
          <h4 style={{ marginBottom: '10px' }}>Sign-On / Sign-Off Log — Deck Department</h4>
          <table className="tbl">
            <thead>
              <tr>
                <th>Date</th>
                <th>Crew</th>
                <th>Rank</th>
                <th>Type</th>
                <th>Port</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {historyRows.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: 16 }}>
                    No completed sign-on/off records yet.
                  </td>
                </tr>
              ) : (
                historyRows.map((item) => {
                  const isSignOn = Boolean(item.onSigners?.length);
                  return (
                    <tr key={item._id}>
                      <td>{formatDateShort(item.completedAt || item.targetDate || item.createdAt)}</td>
                      <td>{signerDisplay(isSignOn ? item.onSigners : item.offSigners)}</td>
                      <td>{rankDisplay(item)}</td>
                      <td>
                        <span className={`b ${isSignOn ? 'gn' : 'rd'}`}>
                          {isSignOn ? 'Sign-On' : 'Sign-Off'}
                        </span>
                      </td>
                      <td>{item.port || '—'}</td>
                      <td>{item.handoverNotes || item.notes || '—'}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <CrewChangeActionModal
        open={Boolean(detailCcId)}
        crewChangeId={detailCcId}
        mode="master"
        onClose={() => setDetailCcId('')}
        onChanged={reload}
      />

      <HandoverNotesModal open={handoverOpen} onClose={() => setHandoverOpen(false)} onSaved={reload} />
    </>
  );
};

export default CrewChangeScreen;
