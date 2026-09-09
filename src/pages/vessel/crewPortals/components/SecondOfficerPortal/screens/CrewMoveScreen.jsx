import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { api } from '../../../../../../utils/api';
import {
  fetchLiveCrewChangesForPlanning,
  formatDateShort,
  formatStatusLabel,
  rankDisplay,
  statusBadgeClass,
} from '../../../../../../services/crewChangeWiring';
import { sanitizeDisplayText } from '../../../../../../utils/sanitizeDisplayText';
import { subscribeToCrewChanges } from '../../../../../../services/socket';
import CrewChangeActionModal from '../../../../../../components/CrewChangeActionModal';

function signerName(signer) {
  if (!signer) return '—';
  if (signer.name) return sanitizeDisplayText(signer.name);
  const p = signer.crew?.personalInfo;
  if (p) return sanitizeDisplayText([p.firstName, p.lastName].filter(Boolean).join(' ')) || '—';
  return '—';
}

function groupByPortDate(items, mode) {
  const groups = new Map();
  items.forEach((item) => {
    const signers = mode === 'on' ? item.onSigners : item.offSigners;
    if (!Array.isArray(signers) || !signers.length) return;
    const port = item.port || 'TBD';
    const dateKey = item.targetDate || item.createdAt || '';
    const key = `${port}|${dateKey}`;
    if (!groups.has(key)) {
      groups.set(key, { port, date: dateKey, rows: [] });
    }
    signers.forEach((signer) => {
      groups.get(key).rows.push({ item, signer });
    });
  });
  return [...groups.values()].sort((a, b) => new Date(a.date) - new Date(b.date));
}

function splitNearFuture(groups, today) {
  const near = [];
  const future = [];
  const cutoff = new Date(today);
  cutoff.setDate(cutoff.getDate() + 14);
  groups.forEach((group) => {
    const d = new Date(group.date);
    if (Number.isNaN(d.getTime()) || d <= cutoff) near.push(group);
    else future.push(group);
  });
  return { near, future };
}

const EmptyRow = ({ cols, message }) => (
  <tr>
    <td colSpan={cols} style={{ textAlign: 'center', padding: 20, color: 'var(--text2)' }}>
      {message}
    </td>
  </tr>
);

const CrewMoveScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;
  const [loading, setLoading] = useState(false);
  const [upcoming, setUpcoming] = useState([]);
  const [crewList, setCrewList] = useState([]);
  const [detailCcId, setDetailCcId] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [{ upcoming: up }, crewRes] = await Promise.all([
        fetchLiveCrewChangesForPlanning(),
        api.get('/vessel/crew-list').catch(() => ({ data: [] })),
      ]);
      setUpcoming(up);
      setCrewList(Array.isArray(crewRes.data) ? crewRes.data : crewRes.data?.assignments || []);
    } catch (err) {
      console.error('[2/O CrewMove] load failed', err);
      setUpcoming([]);
      setCrewList([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    const unsub = subscribeToCrewChanges(() => loadData());
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, [loadData]);

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const signOnGroups = useMemo(
    () => groupByPortDate(upcoming.filter((i) => Array.isArray(i.onSigners) && i.onSigners.length), 'on'),
    [upcoming]
  );
  const signOffGroups = useMemo(
    () => groupByPortDate(upcoming.filter((i) => Array.isArray(i.offSigners) && i.offSigners.length), 'off'),
    [upcoming]
  );

  const signOnSplit = useMemo(() => splitNearFuture(signOnGroups, today), [signOnGroups, today]);
  const signOffSplit = useMemo(() => splitNearFuture(signOffGroups, today), [signOffGroups, today]);

  const handoverRows = useMemo(() => {
    return upcoming.filter(
      (item) =>
        (Array.isArray(item.offSigners) && item.offSigners.length) ||
        (Array.isArray(item.onSigners) && item.onSigners.length)
    );
  }, [upcoming]);

  const nextChangeSummary = useMemo(() => {
    const next = signOnGroups[0] || signOffGroups[0];
    if (!next) return { port: '—', detail: 'No scheduled changes' };
    const onCount = signOnGroups[0] === next ? next.rows.length : 0;
    const offCount = signOffGroups.find((g) => g.port === next.port && g.date === next.date)?.rows.length || 0;
    return {
      port: next.port,
      detail: `${onCount} on / ${offCount} off · ${formatDateShort(next.date)}`,
    };
  }, [signOnGroups, signOffGroups]);

  const tab = activeTabs.cm ?? 0;

  const renderViewButton = (item) =>
    item?._id ? (
      <button type="button" className="tbtn tbtn-sm" onClick={() => setDetailCcId(item._id)}>
        <i className="fa-solid fa-eye" /> View
      </button>
    ) : (
      '—'
    );

  const renderSignOnTable = (groups, emptyMsg) => (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Rank</th>
          <th>Nationality</th>
          <th>Joining Date</th>
          <th>Port</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {loading ? (
          <EmptyRow cols={7} message="Loading sign-on schedule…" />
        ) : groups.length === 0 ? (
          <EmptyRow cols={7} message={emptyMsg} />
        ) : (
          groups.flatMap((group) =>
            group.rows.map(({ item, signer }) => (
              <tr key={`${item._id}-${signerName(signer)}`}>
                <td>{signerName(signer)}</td>
                <td>{sanitizeDisplayText(signer.rank || rankDisplay(item))}</td>
                <td>{sanitizeDisplayText(signer.nationality || '—')}</td>
                <td>{formatDateShort(item.targetDate || item.createdAt)}</td>
                <td>{item.port || '—'}</td>
                <td>
                  <span className={statusBadgeClass(item.status)}>{formatStatusLabel(item.status)}</span>
                </td>
                <td>{renderViewButton(item)}</td>
              </tr>
            ))
          )
        )}
      </tbody>
    </table>
  );

  const renderSignOffTable = (groups, emptyMsg) => (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Rank</th>
          <th>Port</th>
          <th>Sign-Off Date</th>
          <th>Handover</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {loading ? (
          <EmptyRow cols={7} message="Loading sign-off schedule…" />
        ) : groups.length === 0 ? (
          <EmptyRow cols={7} message={emptyMsg} />
        ) : (
          groups.flatMap((group) =>
            group.rows.map(({ item, signer }) => (
              <tr key={`${item._id}-${signerName(signer)}`}>
                <td>{signerName(signer)}</td>
                <td>{sanitizeDisplayText(signer.rank || rankDisplay(item))}</td>
                <td>{item.port || '—'}</td>
                <td>{formatDateShort(item.targetDate || item.createdAt)}</td>
                <td>{item.handoverNotes ? 'Notes recorded' : 'Pending'}</td>
                <td>
                  <span className={statusBadgeClass(item.status)}>{formatStatusLabel(item.status)}</span>
                </td>
                <td>{renderViewButton(item)}</td>
              </tr>
            ))
          )
        )}
      </tbody>
    </table>
  );

  return (
    <>
      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-people-arrows" style={{ color: 'var(--brand)' }} />
            Crew Movement
          </h3>
          <div className="ca">
            <span className="b b-blue">{loading ? 'Loading…' : 'Live'}</span>
          </div>
        </div>
        <div className="tabs">
          <button type="button" className={`tb${tab === 0 ? ' active' : ''}`} onClick={() => onTab('cm', 0)}>
            Sign-On Schedule
          </button>
          <button type="button" className={`tb${tab === 1 ? ' active' : ''}`} onClick={() => onTab('cm', 1)}>
            Sign-Off Schedule
          </button>
          <button type="button" className={`tb${tab === 2 ? ' active' : ''}`} onClick={() => onTab('cm', 2)}>
            Current Crew List
          </button>
          <button type="button" className={`tb${tab === 3 ? ' active' : ''}`} onClick={() => onTab('cm', 3)}>
            Handover Status
          </button>
        </div>

        <div className={`tp${tab === 0 ? ' active' : ''}`} id="cm-0">
          <div className="alert-box alert-info">
            <i className="fa-solid fa-info-circle" />
            <strong>View Only:</strong> Sign-on data from live crew change planning — managed by Crewing Officer / Assistant.
          </div>
          {signOnSplit.near[0] && (
            <h4 style={{ margin: '12px 0 8px' }}>
              Upcoming Sign-On — {signOnSplit.near[0].port} ({formatDateShort(signOnSplit.near[0].date)})
            </h4>
          )}
          {renderSignOnTable(signOnSplit.near, 'No upcoming sign-on scheduled.')}
          <h4 style={{ margin: '16px 0 8px' }}>Future Sign-On</h4>
          {renderSignOnTable(signOnSplit.future, 'No future sign-on entries.')}
        </div>

        <div className={`tp${tab === 1 ? ' active' : ''}`} id="cm-1">
          <div className="alert-box alert-info">
            <i className="fa-solid fa-info-circle" />
            <strong>View Only:</strong> Sign-off data from live crew change planning.
          </div>
          {signOffSplit.near[0] && (
            <h4 style={{ margin: '12px 0 8px' }}>
              Upcoming Sign-Off — {signOffSplit.near[0].port} ({formatDateShort(signOffSplit.near[0].date)})
            </h4>
          )}
          {renderSignOffTable(signOffSplit.near, 'No upcoming sign-off scheduled.')}
          <h4 style={{ margin: '16px 0 8px' }}>Future Sign-Off</h4>
          {renderSignOffTable(signOffSplit.future, 'No future sign-off entries.')}
        </div>

        <div className={`tp${tab === 2 ? ' active' : ''}`} id="cm-2">
          <div className="kpi-grid">
            <div className="kpi-card blue">
              <h4>Total Crew</h4>
              <div className="value">{crewList.length}</div>
              <div className="sub">Live onboard roster</div>
            </div>
            <div className="kpi-card amber">
              <h4>Next Crew Change</h4>
              <div className="value">{nextChangeSummary.port}</div>
              <div className="sub">{nextChangeSummary.detail}</div>
            </div>
            <div className="kpi-card green">
              <h4>Sign-On Pending</h4>
              <div className="value">{signOnGroups.reduce((n, g) => n + g.rows.length, 0)}</div>
              <div className="sub">From live planning</div>
            </div>
            <div className="kpi-card purple">
              <h4>Sign-Off Pending</h4>
              <div className="value">{signOffGroups.reduce((n, g) => n + g.rows.length, 0)}</div>
              <div className="sub">From live planning</div>
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Rank</th>
                <th>Nationality</th>
                <th>Joined</th>
                <th>Contract End</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <EmptyRow cols={6} message="Loading crew list…" />
              ) : crewList.length === 0 ? (
                <EmptyRow cols={6} message="No onboard crew found." />
              ) : (
                crewList.map((row) => {
                  const name =
                    row.crewName ||
                    row.fullName ||
                    sanitizeDisplayText(
                      [row.personalInfo?.firstName, row.personalInfo?.lastName].filter(Boolean).join(' ')
                    ) ||
                    '—';
                  return (
                    <tr key={row._id || `${name}-${row.rank}`}>
                      <td>{name}</td>
                      <td>{sanitizeDisplayText(row.rank || row.assignedRank || '—')}</td>
                      <td>{sanitizeDisplayText(row.nationality || row.personalInfo?.nationality || '—')}</td>
                      <td>{formatDateShort(row.signOnDate || row.startDate || row.joinDate)}</td>
                      <td>{formatDateShort(row.signOffDate || row.endDate || row.contractEndDate)}</td>
                      <td>
                        <span className="status status-good">{row.status || 'Active'}</span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className={`tp${tab === 3 ? ' active' : ''}`} id="cm-3">
          <div className="alert-box alert-purple">
            <i className="fa-solid fa-handshake" />
            <strong>Handover Tracking:</strong> Live handover notes from crew change records.
          </div>
          <table>
            <thead>
              <tr>
                <th>Crew Member</th>
                <th>Rank</th>
                <th>Type</th>
                <th>Port</th>
                <th>Date</th>
                <th>Handover Notes</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <EmptyRow cols={8} message="Loading handover status…" />
              ) : handoverRows.length === 0 ? (
                <EmptyRow cols={8} message="No handover items scheduled." />
              ) : (
                handoverRows.flatMap((item) => {
                  const rows = [];
                  (item.offSigners || []).forEach((signer, idx) => {
                    rows.push(
                      <tr key={`${item._id}-off-${idx}`}>
                        <td>{signerName(signer)}</td>
                        <td>{sanitizeDisplayText(signer.rank || rankDisplay(item))}</td>
                        <td>Sign-Off</td>
                        <td>{item.port || '—'}</td>
                        <td>{formatDateShort(item.targetDate || item.createdAt)}</td>
                        <td>{item.handoverNotes ? 'Recorded' : 'Pending'}</td>
                        <td>
                          <span className={statusBadgeClass(item.status)}>{formatStatusLabel(item.status)}</span>
                        </td>
                        <td>{idx === 0 ? renderViewButton(item) : '—'}</td>
                      </tr>
                    );
                  });
                  (item.onSigners || []).forEach((signer, idx) => {
                    rows.push(
                      <tr key={`${item._id}-on-${idx}`}>
                        <td>{signerName(signer)}</td>
                        <td>{sanitizeDisplayText(signer.rank || rankDisplay(item))}</td>
                        <td>Sign-On</td>
                        <td>{item.port || '—'}</td>
                        <td>{formatDateShort(item.targetDate || item.createdAt)}</td>
                        <td>{item.specialEquipmentTraining ? 'Training noted' : 'Pending'}</td>
                        <td>
                          <span className={statusBadgeClass(item.status)}>{formatStatusLabel(item.status)}</span>
                        </td>
                        <td>{idx === 0 && !(item.offSigners || []).length ? renderViewButton(item) : '—'}</td>
                      </tr>
                    );
                  });
                  return rows;
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
      <CrewChangeActionModal
        open={Boolean(detailCcId)}
        crewChangeId={detailCcId}
        mode="view"
        onClose={() => setDetailCcId('')}
        onChanged={loadData}
      />
    </>
  );
};

export default CrewMoveScreen;
