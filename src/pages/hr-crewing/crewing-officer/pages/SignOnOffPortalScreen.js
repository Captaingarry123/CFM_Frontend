import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import CrewChangePlanningScreen from '../../../../components/crewchanges/CrewChangePlanningScreen';
import OtbLetterFormModal, { getLocalOtbLetters } from '../../../../components/OtbLetterFormModal';

const TAB_STATE_STORAGE_KEY = 'co-portal-tab-state';
const SCREEN_ID = 's-signonoff';

function getStoredTabIndex(fallback = 0) {
  try {
    const raw = localStorage.getItem(TAB_STATE_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const idx = parsed?.[SCREEN_ID];
    if (typeof idx !== 'number') return fallback;
    return Math.min(Math.max(idx, 0), 1);
  } catch {
    return fallback;
  }
}

function storeTabIndex(index) {
  try {
    const raw = localStorage.getItem(TAB_STATE_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    parsed[SCREEN_ID] = index;
    localStorage.setItem(TAB_STATE_STORAGE_KEY, JSON.stringify(parsed));
  } catch {
    // ignore
  }
}

function OtbLettersTab() {
  const [letters, setLetters] = useState([]);
  const [otbOpen, setOtbOpen] = useState(false);

  const loadLetters = useCallback(() => {
    setLetters(getLocalOtbLetters());
  }, []);

  useEffect(() => {
    loadLetters();
  }, [loadLetters]);

  return (
    <>
      <div className="card">
        <div className="ch">
          <div>
            <h3>Order to Board (OTB) Letters</h3>
            <p style={{ margin: '4px 0 0', fontSize: 11, color: 'var(--text2)' }}>
              Recently generated OTB letters for crew embarkation.
            </p>
          </div>
          <div className="ca">
            <button type="button" className="tbtn pri" onClick={() => setOtbOpen(true)}>
              <i className="fa-solid fa-plus" /> + Generate OTB Letter
            </button>
          </div>
        </div>

        <div className="tw">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Crew</th>
                <th>Vessel</th>
                <th>Port</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {letters.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>
                    No OTB letters generated yet.
                  </td>
                </tr>
              ) : (
                letters.map((letter) => (
                  <tr key={letter.id}>
                    <td>{letter.date}</td>
                    <td style={{ fontWeight: 600 }}>{letter.crew}</td>
                    <td>{letter.vessel}</td>
                    <td>{letter.port}</td>
                    <td>
                      <div className="cc-actions-cell" style={{ display: 'inline-flex', gap: 6 }}>
                        <button
                          type="button"
                          className="tbtn tbtn-sm"
                          onClick={() => toast.success('Downloading OTB Letter…')}
                        >
                          <i className="fa-solid fa-download" /> Download
                        </button>
                        <button type="button" className="tbtn tbtn-sm" onClick={() => window.print()}>
                          <i className="fa-solid fa-print" /> Print
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <OtbLetterFormModal
        open={otbOpen}
        onClose={() => setOtbOpen(false)}
        onGenerated={() => {
          setOtbOpen(false);
          loadLetters();
        }}
      />
    </>
  );
}

export default function SignOnOffPortalScreen({ screenRootId = SCREEN_ID }) {
  const [activeTab, setActiveTab] = useState(() => getStoredTabIndex(0));

  const setTab = (index) => {
    setActiveTab(index);
    storeTabIndex(index);
  };

  return (
    <div className="screen active" id={screenRootId}>
      <div className="tabs">
        <button
          type="button"
          className={`tb${activeTab === 0 ? ' active' : ''}`}
          onClick={() => setTab(0)}
        >
          Sign On/Off Records
        </button>
        <button
          type="button"
          className={`tb${activeTab === 1 ? ' active' : ''}`}
          onClick={() => setTab(1)}
        >
          OTB Letters
        </button>
      </div>

      <div className={`tp${activeTab === 0 ? ' active' : ''}`}>
        <CrewChangePlanningScreen
          preset="officer"
          canWrite
          defaultSection="records"
          composeLabel="New Crew Change"
          title="Sign On / Sign Off Records"
          subtitle="Shared CrewChange records — create, submit, and track sign-on/off across all portals."
        />
      </div>

      <div className={`tp${activeTab === 1 ? ' active' : ''}`}>
        <OtbLettersTab />
      </div>
    </div>
  );
}
