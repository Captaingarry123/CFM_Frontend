import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import CrewChangeActionModal from '../../../../../../components/CrewChangeActionModal';
import {
  fetchCrewChangesForTab,
  formatDateShort,
  formatStatusLabel,
  masterComplete,
  signerDisplay,
  statusBadgeClass,
  rankDisplay,
} from '../../../../../../services/crewChangeWiring';
import HandoverNotesModal from '../../../../../../components/HandoverNotesModal';
import { subscribeToCrewChanges } from '../../../../../../services/socket';
import EmergencyResponseScreen from '../../../../../../components/emergency/EmergencyResponseScreen';

const CrewChangeScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal } = portalHandlers;
  const [rows, setRows] = useState([]);
  const [historyRows, setHistoryRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [detailCcId, setDetailCcId] = useState('');
  const [handoverOpen, setHandoverOpen] = useState(false);

  const loadUpcoming = useCallback(async () => {
    try {
      setLoading(true);
      // Master sees pending_approval (notify) + approved (ready to complete)
      const [upcoming, approved] = await Promise.all([
        fetchCrewChangesForTab('upcoming'),
        fetchCrewChangesForTab('approved'),
      ]);
      const byId = new Map();
      [...upcoming, ...approved].forEach((item) => byId.set(String(item._id), item));
      setRows([...byId.values()]);
    } catch (err) {
      console.error('[Master] load crew changes failed', err);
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
      console.error('[Master] load history failed', err);
    }
  }, []);

  useEffect(() => {
    loadUpcoming();
    loadHistory();
  }, [loadUpcoming, loadHistory]);

  useEffect(() => {
    const unsub = subscribeToCrewChanges(() => {
      loadUpcoming();
      loadHistory();
    });
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, [loadUpcoming, loadHistory]);

  const handleComplete = async (id) => {
    try {
      await masterComplete(id);
      await loadUpcoming();
      await loadHistory();
    } catch (err) {
      console.error('[Master] complete failed', err);
      toast.error(err?.response?.data?.message || 'Failed to complete crew change');
    }
  };

  const tab = activeTabs['cc'] ?? 0;

  return (
    <>
      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-people-arrows" style={{ color: 'var(--yl)' }}></i>
            Crew Change Planning
          </h3>
          <div className="ca">
            <button type="button" className="tbtn tbtn-p tbtn-sm" onClick={() => onOpenModal('modal-request-change')}>
              <i className="fa-solid fa-paper-plane"></i>
              Request Change
            </button>
          </div>
        </div>
        <div className="tabs">
          <button type="button" className={`tb${tab === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('cc', 0)}>
            Upcoming Changes
          </button>
          <button type="button" className={`tb${tab === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('cc', 1)}>
            Handover Checklist
          </button>
          <button type="button" className={`tb${tab === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('cc', 2)}>
            Familiarization Plan
          </button>
          <button type="button" className={`tb${tab === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('cc', 3)}>
            Crew Change History
          </button>
          <button type="button" className={`tb${tab === 4 ? ' active' : ''}`} data-tabindex="4" onClick={() => onTab('cc', 4)}>
            Emergency Alerts
          </button>
        </div>

        <div className={`tp${tab === 0 ? ' active' : ''}`} id="cc-0">
          <div className="info-bar" style={{ background: '#FFF3E0', borderColor: '#FF9800' }}>
            <i className="fa-solid fa-people-arrows" style={{ color: '#E65100' }}></i>
            <strong>{loading ? 'Loading…' : `${rows.length} crew change(s)`}</strong>
            {' '}— approved items can be completed onboard.
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th>Date</th>
                <th>Port</th>
                <th>Sign-Off</th>
                <th>Sign-On</th>
                <th>Rank</th>
                <th>Ref</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: 16 }}>
                    No upcoming crew changes for this vessel.
                  </td>
                </tr>
              ) : (
                rows.map((item) => (
                  <tr key={item._id}>
                    <td>{formatDateShort(item.targetDate || item.createdAt)}</td>
                    <td>{item.port || '—'}</td>
                    <td>{signerDisplay(item.offSigners)}</td>
                    <td>{signerDisplay(item.onSigners)}</td>
                    <td>{rankDisplay(item)}</td>
                    <td>{item.referenceCode || '—'}</td>
                    <td>
                      <span className={statusBadgeClass(item.status)}>
                        {formatStatusLabel(item.status)}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'inline-flex', gap: 6, flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          className="tbtn tbtn-s tbtn-sm"
                          onClick={() => setDetailCcId(item._id)}
                        >
                          <i className="fa-solid fa-eye"></i> View
                        </button>
                        {item.status === 'approved' ? (
                          <button
                            type="button"
                            className="tbtn tbtn-g tbtn-sm"
                            onClick={() => handleComplete(item._id)}
                          >
                            <i className="fa-solid fa-check"></i> Complete
                          </button>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className={`tp${tab === 1 ? ' active' : ''}`} id="cc-1">
          <h4 style={{ marginBottom: '12px' }}>Crew Change Handover Checklist</h4>
          <div className="info-bar" style={{ background: '#E8F5E9', borderColor: '#4CAF50' }}>
            <i className="fa-solid fa-clipboard-check" style={{ color: '#2E7D32' }}></i>
            Record handover notes for incoming crew — live across all portals.
          </div>
          <button type="button" className="tbtn tbtn-p" style={{ marginTop: 8 }} onClick={() => setHandoverOpen(true)}>
            <i className="fa-solid fa-pen-to-square"></i> Add / Edit Handover Notes
          </button>
        </div>

        <div className={`tp${tab === 2 ? ' active' : ''}`} id="cc-2">
          <h4 style={{ marginBottom: '12px' }}>Familiarization Plan</h4>
          <div className="info-bar">
            Familiarization tasks remain available after Master completes the crew change.
          </div>
        </div>

        <div className={`tp${tab === 3 ? ' active' : ''}`} id="cc-3">
          <table className="tbl">
            <thead>
              <tr>
                <th>Date</th>
                <th>Port</th>
                <th>Sign-Off</th>
                <th>Sign-On</th>
                <th>Rank</th>
                <th>Ref</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {historyRows.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: 16 }}>
                    No completed crew changes yet.
                  </td>
                </tr>
              ) : (
                historyRows.map((item) => (
                  <tr key={item._id}>
                    <td>{formatDateShort(item.completedAt || item.targetDate || item.createdAt)}</td>
                    <td>{item.port || '—'}</td>
                    <td>{signerDisplay(item.offSigners)}</td>
                    <td>{signerDisplay(item.onSigners)}</td>
                    <td>{rankDisplay(item)}</td>
                    <td>{item.referenceCode || '—'}</td>
                    <td>
                      <span className="b gn">Complete</span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="tbtn tbtn-s tbtn-sm"
                        onClick={() => setDetailCcId(item._id)}
                      >
                        <i className="fa-solid fa-eye"></i> View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className={`tp${tab === 4 ? ' active' : ''}`} id="cc-4">
          <EmergencyResponseScreen
            embedded
            skin="vessel"
            preset="master"
            canComplete
            title="Emergency Alerts"
            subtitle="Critical emergencies for your vessel — acknowledge when response is complete."
          />
        </div>
      </div>

      <CrewChangeActionModal
        open={Boolean(detailCcId)}
        crewChangeId={detailCcId}
        mode="master"
        onClose={() => setDetailCcId('')}
        onChanged={() => {
          loadUpcoming();
          loadHistory();
        }}
      />

      <HandoverNotesModal
        open={handoverOpen}
        onClose={() => setHandoverOpen(false)}
        onSaved={() => {
          loadUpcoming();
          loadHistory();
        }}
      />
    </>
  );
};

export default CrewChangeScreen;
