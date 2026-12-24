import React, { useState, useMemo } from 'react';
import LiveInboxScreen from '../../../../features/inbox/LiveInboxScreen';

export const DpaInboxScreen = ({
  inboxItems = [],
  onAct,
  onView,
  onCheckSla
}) => {
  const [filterType, setFilterType] = useState('mine');
  const [search, setSearch] = useState('');

  const filteredItems = useMemo(() => {
    return inboxItems.filter((item) => {
      // Type / tab filter
      if (filterType === 'mine' && !item.waitingOnMe) return false;
      if (filterType === 'safety' && item.type !== 'Incident' && item.type !== 'Near Miss' && item.type !== 'Observation') return false;
      if (filterType === 'audit' && item.type !== 'NCR' && item.type !== 'Audit' && item.type !== 'CAPA' && item.type !== 'PSC') return false;
      if (filterType === 'budget' && item.type !== 'Budget' && item.type !== 'Spend' && item.type !== 'Release') return false;
      if (filterType === 'esc' && item.type !== 'Escalation') return false;

      // Search filter
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          (item.id || '').toLowerCase().includes(q) ||
          (item.vessel || '').toLowerCase().includes(q) ||
          (item.title || '').toLowerCase().includes(q) ||
          (item.type || '').toLowerCase().includes(q) ||
          (item.raisedBy || '').toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [inboxItems, filterType, search]);

  const waitingOnMeCount = useMemo(() => {
    return inboxItems.filter((i) => i.waitingOnMe).length;
  }, [inboxItems]);

  return (
    <div className="screen active" id="s-inbox">
      <LiveInboxScreen />
      <div className="sh">
        <div>
          <h2>Sample records</h2>
          <div className="sub">
            For trying out the workflow. They are kept in this browser only and are not saved to the server.
          </div>
        </div>
        <div className="sh-actions">
          <button className="tbtn orange" type="button" onClick={onCheckSla}>
            <i className="fa-solid fa-stopwatch"></i> Run SLA Check
          </button>
        </div>
      </div>

      <div className="al al-i" style={{ marginBottom: 14 }}>
        <i className="fa-solid fa-circle-info"></i>
        <div>
          <strong>Action Required:</strong> You currently have <strong>{waitingOnMeCount}</strong> item(s) waiting for your direct decision (L5 DPA authority). Items requiring immediate attention are highlighted in orange.
        </div>
      </div>

      <div className="fbar">
        <div className="sb2">
          <i className="fa-solid fa-search"></i>
          <input
            type="text"
            placeholder="Search reference, vessel, subject, or submitter..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              type="button"
              className="tbtn sm"
              style={{ padding: '2px 6px' }}
              onClick={() => setSearch('')}
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          )}
        </div>
        <div className="chips" style={{ marginBottom: 0 }}>
          <button
            type="button"
            className={`chip ${filterType === 'mine' ? 'active' : ''}`}
            onClick={() => setFilterType('mine')}
          >
            <i className="fa-solid fa-user-clock" style={{ marginRight: 4 }}></i> Waiting on Me ({waitingOnMeCount})
          </button>
          <button
            type="button"
            className={`chip ${filterType === 'all' ? 'active' : ''}`}
            onClick={() => setFilterType('all')}
          >
            All Items ({inboxItems.length})
          </button>
          <button
            type="button"
            className={`chip ${filterType === 'safety' ? 'active' : ''}`}
            onClick={() => setFilterType('safety')}
          >
            Safety
          </button>
          <button
            type="button"
            className={`chip ${filterType === 'audit' ? 'active' : ''}`}
            onClick={() => setFilterType('audit')}
          >
            Audits & NCRs
          </button>
          <button
            type="button"
            className={`chip ${filterType === 'budget' ? 'active' : ''}`}
            onClick={() => setFilterType('budget')}
          >
            Budget & Spend
          </button>
          <button
            type="button"
            className={`chip ${filterType === 'esc' ? 'active' : ''}`}
            onClick={() => setFilterType('esc')}
          >
            Escalations
          </button>
        </div>
      </div>

      <div className="tw" style={{ marginTop: 12 }}>
        <table className="ct">
          <thead>
            <tr>
              <th>Reference / ID</th>
              <th>Vessel</th>
              <th>Subject / Summary</th>
              <th>Type</th>
              <th>Current Step</th>
              <th>SLA Status</th>
              <th>Submitted</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: '24px 12px', color: 'var(--text2)' }}>
                  <i className="fa-solid fa-inbox" style={{ fontSize: 24, display: 'block', marginBottom: 8, opacity: 0.5 }}></i>
                  No records match your selected filter.
                </td>
              </tr>
            ) : (
              filteredItems.map((item) => {
                const isMine = item.waitingOnMe;
                const slaBadge =
                  item.slaLevel === 'red'
                    ? 'b-red'
                    : item.slaLevel === 'gold'
                    ? 'b-gold'
                    : item.slaLevel === 'blue'
                    ? 'b-blue'
                    : 'b-green';

                const typeBadge =
                  item.type === 'Escalation'
                    ? 'b-red'
                    : item.type === 'Incident'
                    ? 'b-gold'
                    : item.type === 'Budget' || item.type === 'Spend'
                    ? 'b-brand'
                    : item.type === 'NCR'
                    ? 'b-purple'
                    : 'b-teal';

                return (
                  <tr key={item.id} className={isMine ? 'mine' : ''}>
                    <td style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                      <span
                        className="lnk"
                        onClick={() => onView(item)}
                        title="Click to view full record and audit trail"
                      >
                        {item.id}
                      </span>
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <i className="fa-solid fa-ship" style={{ color: 'var(--brand)', marginRight: 5 }}></i>
                      {item.vessel}
                    </td>
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--text)' }}>{item.title}</div>
                      <div style={{ fontSize: 10.5, color: 'var(--text2)', marginTop: 2 }}>
                        From: <strong>{item.raisedBy || item.source}</strong> · {item.docs?.length || 0} doc(s) attached
                      </div>
                    </td>
                    <td>
                      <span className={`b ${typeBadge}`}>{item.type}</span>
                    </td>
                    <td>
                      <div style={{ fontSize: 11, fontWeight: 600 }}>{item.step}</div>
                      <div style={{ fontSize: 10, color: isMine ? 'var(--brand-light)' : 'var(--text2)' }}>
                        Waiting on: <strong>{item.roleWaiting}</strong> {isMine && <span className="youtag">YOU</span>}
                      </div>
                    </td>
                    <td>
                      <span className={`b ${slaBadge}`}>
                        <i className="fa-solid fa-clock" style={{ marginRight: 3 }}></i>
                        {item.slaText}
                      </span>
                    </td>
                    <td style={{ fontSize: 11, color: 'var(--text2)', whiteSpace: 'nowrap' }}>
                      {item.date}
                    </td>
                    <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }} className="dpa-action-cell">
                      <div className="dpa-actions-row" style={{ justifyContent: 'flex-end' }}>
                        {isMine ? (
                          <button
                            type="button"
                            className="tbtn pri"
                            onClick={() => onAct(item)}
                          >
                            <i className="fa-solid fa-bolt"></i> Act
                          </button>
                        ) : null}
                        <button
                          type="button"
                          className="tbtn"
                          onClick={() => onView(item)}
                        >
                          <i className="fa-solid fa-eye"></i> View
                        </button>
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
  );
};

export default DpaInboxScreen;
