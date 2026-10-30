import React from 'react';

const VoyageReportScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-file-export" style={{ color: 'var(--cy)' }}></i>
                        Voyage Reports
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-p tbtn-sm">
                          <i className="fa-solid fa-file-export"></i>
                          Generate
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['vr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('vr', 0)}>
                        Arrival Report
                      </button>
                      <button type="button" className={`tb${(activeTabs['vr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('vr', 1)}>
                        Departure Report
                      </button>
                      <button type="button" className={`tb${(activeTabs['vr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('vr', 2)}>
                        Voyage Summary
                      </button>
                      <button type="button" className={`tb${(activeTabs['vr'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('vr', 3)}>
                        SoF (Statement of Facts)
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['vr'] ?? 0) === 0 ? ' active' : ''}`} id="vr-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Arrival Report
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Port
                          </label>
                          <input type="text" placeholder="e.g., Fujairah" />
                        </div>
                        <div className="fi">
                          <label>
                            Arrival Date/Time (LT)
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fi">
                          <label>
                            Arrival Date/Time (UTC)
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fi">
                          <label>
                            Berth / Anchorage
                          </label>
                          <input type="text" placeholder="e.g., Berth A-3" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Pilot On Board Time
                          </label>
                          <input type="time" />
                        </div>
                        <div className="fi">
                          <label>
                            First Line Ashore
                          </label>
                          <input type="time" />
                        </div>
                        <div className="fi">
                          <label>
                            All Fast Time
                          </label>
                          <input type="time" />
                        </div>
                        <div className="fi">
                          <label>
                            Gangway Down Time
                          </label>
                          <input type="time" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Draft Fwd (m)
                          </label>
                          <input type="number" step="0.01" />
                        </div>
                        <div className="fi">
                          <label>
                            Draft Aft (m)
                          </label>
                          <input type="number" step="0.01" />
                        </div>
                        <div className="fi">
                          <label>
                            Displacement (MT)
                          </label>
                          <input type="number" />
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px' }}>
                        Bunker ROB at Arrival
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            HFO (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fi">
                          <label>
                            LSMGO (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fi">
                          <label>
                            VLSFO (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fi">
                          <label>
                            FW (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Master's Remarks
                          </label>
                          <textarea placeholder="Arrival conditions, weather, any notable events..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-paper-plane"></i>
                          Submit Arrival Report
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          Save Draft
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['vr'] ?? 0) === 1 ? ' active' : ''}`} id="vr-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Departure Report
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Port
                          </label>
                          <input type="text" placeholder="e.g., Jebel Ali" />
                        </div>
                        <div className="fi">
                          <label>
                            Departure Date/Time (LT)
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fi">
                          <label>
                            Next Port
                          </label>
                          <input type="text" placeholder="e.g., Fujairah OPL" />
                        </div>
                        <div className="fi">
                          <label>
                            ETA Next Port
                          </label>
                          <input type="datetime-local" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Pilot Off Time
                          </label>
                          <input type="time" />
                        </div>
                        <div className="fi">
                          <label>
                            Last Line Away
                          </label>
                          <input type="time" />
                        </div>
                        <div className="fi">
                          <label>
                            Full Away Time
                          </label>
                          <input type="time" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Draft Fwd (m)
                          </label>
                          <input type="number" step="0.01" />
                        </div>
                        <div className="fi">
                          <label>
                            Draft Aft (m)
                          </label>
                          <input type="number" step="0.01" />
                        </div>
                        <div className="fi">
                          <label>
                            Cargo On Board (MT)
                          </label>
                          <input type="number" />
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px' }}>
                        Bunker ROB at Departure
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            HFO (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fi">
                          <label>
                            LSMGO (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fi">
                          <label>
                            VLSFO (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fi">
                          <label>
                            FW (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Master's Remarks
                          </label>
                          <textarea placeholder="Departure conditions, operations summary, cargo details..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Departure Report
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['vr'] ?? 0) === 2 ? ' active' : ''}`} id="vr-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Voyage Summary — V-2026/13 (Last Completed)
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <td style={{ fontWeight: '600' }}>
                            Voyage
                          </td>
                          <td>
                            V-2026/13
                          </td>
                          <td style={{ fontWeight: '600' }}>
                            Vessel
                          </td>
                          <td>
                            MV DexCentral Pioneer
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600' }}>
                            From
                          </td>
                          <td>
                            Singapore
                          </td>
                          <td style={{ fontWeight: '600' }}>
                            To
                          </td>
                          <td>
                            Jebel Ali, UAE
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600' }}>
                            Departed
                          </td>
                          <td>
                            May 20, 2026
                          </td>
                          <td style={{ fontWeight: '600' }}>
                            Arrived
                          </td>
                          <td>
                            May 28, 2026
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600' }}>
                            Distance (NM)
                          </td>
                          <td>
                            3,280
                          </td>
                          <td style={{ fontWeight: '600' }}>
                            Sea Days
                          </td>
                          <td>
                            8.0
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600' }}>
                            Avg Speed (kts)
                          </td>
                          <td>
                            12.2
                          </td>
                          <td style={{ fontWeight: '600' }}>
                            Weather Loss (hrs)
                          </td>
                          <td>
                            4
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600' }}>
                            HFO Consumed
                          </td>
                          <td>
                            186 MT
                          </td>
                          <td style={{ fontWeight: '600' }}>
                            MGO Consumed
                          </td>
                          <td>
                            16.8 MT
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600' }}>
                            Cargo (Discharge)
                          </td>
                          <td>
                            42,500 MT Crude
                          </td>
                          <td style={{ fontWeight: '600' }}>
                            Cargo Ops Duration
                          </td>
                          <td>
                            48 hrs
                          </td>
                        </tr>
                      </tbody></table>
                      <div style={{ marginTop: '14px' }}>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-print"></i>
                          Print Voyage Summary
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['vr'] ?? 0) === 3 ? ' active' : ''}`} id="vr-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Statement of Facts (SoF)
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Port
                          </label>
                          <input type="text" placeholder="e.g., Jebel Ali" />
                        </div>
                        <div className="fi">
                          <label>
                            Voyage
                          </label>
                          <input type="text" placeholder="e.g., V-2026/13" />
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px' }}>
                        Timeline of Events
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date/Time
                          </th>
                          <th>
                            Event
                          </th>
                          <th>
                            Remarks
                          </th>
                        </tr>
                        <tr>
                          <td>
                            <input type="datetime-local" />
                          </td>
                          <td>
                            <input type="text" placeholder="e.g., NOR Tendered" />
                          </td>
                          <td>
                            <input type="text" placeholder="Remarks" />
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <input type="datetime-local" />
                          </td>
                          <td>
                            <input type="text" placeholder="e.g., Pilot On Board" />
                          </td>
                          <td>
                            <input type="text" placeholder="Remarks" />
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <input type="datetime-local" />
                          </td>
                          <td>
                            <input type="text" placeholder="e.g., All Fast" />
                          </td>
                          <td>
                            <input type="text" placeholder="Remarks" />
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <input type="datetime-local" />
                          </td>
                          <td>
                            <input type="text" placeholder="e.g., Cargo Commenced" />
                          </td>
                          <td>
                            <input type="text" placeholder="Remarks" />
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <input type="datetime-local" />
                          </td>
                          <td>
                            <input type="text" placeholder="e.g., Cargo Completed" />
                          </td>
                          <td>
                            <input type="text" placeholder="Remarks" />
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <input type="datetime-local" />
                          </td>
                          <td>
                            <input type="text" placeholder="e.g., Departure" />
                          </td>
                          <td>
                            <input type="text" placeholder="Remarks" />
                          </td>
                        </tr>
                      </tbody></table>
                      <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-save"></i>
                          Save SoF
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-plus"></i>
                          Add Row
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-print"></i>
                          Print SoF
                        </button>
                      </div>
                    </div>
                  </div>
    </>
  );
};

export default VoyageReportScreen;
