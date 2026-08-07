import React, { useState } from 'react';
import Phase1CrewChangesList from '../../../../../../components/phase1/Phase1CrewChangesList';

/**
 * Master Portal — Crew Change Planning (Phase 1 live wire).
 * Shows vessel-scoped crew changes; Master can Complete approved ones.
 */
const CrewChangeScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal } = portalHandlers;
  const [liveCount, setLiveCount] = useState(0);
  const tab = activeTabs?.cc ?? 0;

  return (
    <>
      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-people-arrows" style={{ color: 'var(--yl)' }}></i>
            Crew Change Planning
          </h3>
          <div className="ca">
            <button
              type="button"
              className="tbtn tbtn-p tbtn-sm"
              onClick={() => onOpenModal('modal-request-change')}
            >
              <i className="fa-solid fa-paper-plane"></i>
              Request Change
            </button>
          </div>
        </div>
        <div className="tabs">
          <button
            type="button"
            className={`tb${tab === 0 ? ' active' : ''}`}
            data-tabindex="0"
            onClick={() => onTab('cc', 0)}
          >
            Upcoming Changes
          </button>
          <button
            type="button"
            className={`tb${tab === 1 ? ' active' : ''}`}
            data-tabindex="1"
            onClick={() => onTab('cc', 1)}
          >
            Handover Checklist
          </button>
          <button
            type="button"
            className={`tb${tab === 2 ? ' active' : ''}`}
            data-tabindex="2"
            onClick={() => onTab('cc', 2)}
          >
            Familiarization Plan
          </button>
          <button
            type="button"
            className={`tb${tab === 3 ? ' active' : ''}`}
            data-tabindex="3"
            onClick={() => onTab('cc', 3)}
          >
            Crew Change History
          </button>
        </div>

        <div className={`tp${tab === 0 ? ' active' : ''}`} id="cc-0">
          <div className="info-bar" style={{ background: '#FFF3E0', borderColor: '#FF9800' }}>
            <i className="fa-solid fa-people-arrows" style={{ color: '#E65100' }}></i>
            <strong>{liveCount} crew change(s)</strong>
            &nbsp;visible for this vessel (live API). After office approval, use Complete to update
            onboard / leave status.
          </div>
          <Phase1CrewChangesList
            title="Vessel Crew Changes — Live"
            mode="master"
            onCountChange={setLiveCount}
          />
        </div>

        <div className={`tp${tab === 1 ? ' active' : ''}`} id="cc-1">
          <div className="info-bar">
            Handover checklist UI remains available. Complete the live crew change from Upcoming
            Changes when status is Approved.
          </div>
          <p style={{ opacity: 0.7, padding: 12 }}>
            Mock handover checklist retained for reference — wire checklist items in a later sprint.
          </p>
        </div>

        <div className={`tp${tab === 2 ? ' active' : ''}`} id="cc-2">
          <p style={{ opacity: 0.7, padding: 12 }}>
            Familiarization plan (mock) — connect to live onboarding module in a later phase.
          </p>
        </div>

        <div className={`tp${tab === 3 ? ' active' : ''}`} id="cc-3">
          <Phase1CrewChangesList
            title="Completed / History"
            mode="master"
            statusFilter="completed"
          />
        </div>
      </div>
    </>
  );
};

export default CrewChangeScreen;
