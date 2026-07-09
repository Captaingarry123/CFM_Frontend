import React from 'react';

const PtwScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-helmet-safety" style={{ color: 'var(--yl)' }}></i>
                        Permit to Work System
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['ptw'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ptw', 0)}>
                        Active Permits
                      </button>
                      <button type="button" className={`tb${(activeTabs['ptw'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ptw', 1)}>
                        Issue New Permit
                      </button>
                      <button type="button" className={`tb${(activeTabs['ptw'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ptw', 2)}>
                        Closed Permits
                      </button>
                      <button type="button" className={`tb${(activeTabs['ptw'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ptw', 3)}>
                        PTW Statistics
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['ptw'] ?? 0) === 0 ? ' active' : ''}`} id="ptw-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Active Permits
                      </h4>
                      <div className="info-bar" style={{ background: '#FFF3E0', borderColor: '#FF9800' }}>
                        <i className="fa-solid fa-exclamation-triangle" style={{ color: '#E65100' }}></i>
                        <strong>
                          2 active permits.
                        </strong>
                        All permits must be signed by the Master before work commences. Permits expire at end of watch or as stated.
                      </div>
                      <table className="tbl">
                        <tr>
                          <th>
                            Permit #
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Location
                          </th>
                          <th>
                            Issued To
                          </th>
                          <th>
                            Valid Until
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            PTW-2026-042
                          </td>
                          <td>
                            <span className="b rd">
                              Hot Work
                            </span>
                          </td>
                          <td>
                            Engine Room — Purifier platform
                          </td>
                          <td>
                            3/E Petrov + Fitter
                          </td>
                          <td>
                            Jun 3, 1800
                          </td>
                          <td>
                            <span className="b gn">
                              Active
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-w tbtn-sm">
                              Monitor
                            </button>
                            <button type="button" className="tbtn tbtn-d tbtn-sm">
                              Cancel
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PTW-2026-041
                          </td>
                          <td>
                            <span className="b vt">
                              Enclosed Space
                            </span>
                          </td>
                          <td>
                            Ballast Tank 4P
                          </td>
                          <td>
                            Bosun + 2 ABs
                          </td>
                          <td>
                            Jun 3, 1600
                          </td>
                          <td>
                            <span className="b gn">
                              Active
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-w tbtn-sm">
                              Monitor
                            </button>
                            <button type="button" className="tbtn tbtn-d tbtn-sm">
                              Cancel
                            </button>
                          </td>
                        </tr>
                      </table>
                      <h4 style={{ marginTop: '16px' }}>
                        Quick Permit Action
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Permit
                          </label>
                          <select>
                            <option>
                              PTW-042 — Hot Work (ER Purifier)
                            </option>
                            <option>
                              PTW-041 — Enclosed Space (BT 4P)
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Action
                          </label>
                          <select>
                            <option>
                              Extend Duration
                            </option>
                            <option>
                              Close Permit
                            </option>
                            <option>
                              Suspend — Safety Concern
                            </option>
                            <option>
                              Cancel
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Remarks
                          </label>
                          <input type="text" placeholder="Notes..." />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-check"></i>
                        Process
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['ptw'] ?? 0) === 1 ? ' active' : ''}`} id="ptw-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Issue New Permit to Work
                      </h4>
                      <div className="info-bar">
                        <i className="fa-solid fa-circle-info"></i>
                        <strong>
                          Permit Issuance:
                        </strong>
                        All Permits to Work require Master's approval before commencement. Complete every section accurately — the permit is only valid for the time, location and personnel stated.
                      </div>
                      <h5 style={{ margin: '14px 0 8px', fontSize: '11px', fontWeight: '700', color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '.5px' }}>
                        1. Permit Details
                      </h5>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Permit Type
                          </label>
                          <select>
                            <option>
                              Hot Work (Welding/Cutting/Grinding)
                            </option>
                            <option>
                              Enclosed Space Entry
                            </option>
                            <option>
                              Working Aloft
                            </option>
                            <option>
                              Working Over Side
                            </option>
                            <option>
                              Electrical Isolation
                            </option>
                            <option>
                              Cold Work
                            </option>
                            <option>
                              Diving Operations
                            </option>
                            <option>
                              Helicopter Operations
                            </option>
                            <option>
                              Use of Open Flame
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Location
                          </label>
                          <input type="text" placeholder="e.g., Engine Room, Ballast Tank 3S" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Date & Start Time
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fi">
                          <label>
                            Valid Until
                          </label>
                          <input type="datetime-local" />
                        </div>
                      </div>
                      <h5 style={{ margin: '18px 0 8px', fontSize: '11px', fontWeight: '700', color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '.5px' }}>
                        2. Personnel
                      </h5>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Responsible Person
                          </label>
                          <select>
                            <option>
                              C/O Raghavan
                            </option>
                            <option>
                              C/E Rajendra
                            </option>
                            <option>
                              2/O Tanaka
                            </option>
                            <option>
                              3/O Fernandez
                            </option>
                            <option>
                              2/E Hassan
                            </option>
                            <option>
                              3/E Petrov
                            </option>
                            <option>
                              Bosun Osei
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Workers Involved
                          </label>
                          <input type="text" placeholder="e.g., Fitter R. Prasad, Oiler Ramos" />
                        </div>
                        <div className="fi">
                          <label>
                            Number of Persons
                          </label>
                          <input type="number" min="1" value="2" />
                        </div>
                      </div>
                      <h5 style={{ margin: '18px 0 8px', fontSize: '11px', fontWeight: '700', color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '.5px' }}>
                        3. Risk Assessment & Precautions
                      </h5>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Hazards Identified
                          </label>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: '8px 14px', padding: '12px 14px', border: '1px solid var(--border)', borderRadius: '6px', background: '#fafbfc' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '400', letterSpacing: '0', textTransform: 'none', color: 'var(--text)', margin: '0' }}>
                              <input type="checkbox" />
                              Fire / Explosion
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '400', letterSpacing: '0', textTransform: 'none', color: 'var(--text)', margin: '0' }}>
                              <input type="checkbox" />
                              Oxygen Deficiency
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '400', letterSpacing: '0', textTransform: 'none', color: 'var(--text)', margin: '0' }}>
                              <input type="checkbox" />
                              Toxic Gases
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '400', letterSpacing: '0', textTransform: 'none', color: 'var(--text)', margin: '0' }}>
                              <input type="checkbox" />
                              Fall from Height
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '400', letterSpacing: '0', textTransform: 'none', color: 'var(--text)', margin: '0' }}>
                              <input type="checkbox" />
                              Electrical Shock
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '400', letterSpacing: '0', textTransform: 'none', color: 'var(--text)', margin: '0' }}>
                              <input type="checkbox" />
                              Falling Objects
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '400', letterSpacing: '0', textTransform: 'none', color: 'var(--text)', margin: '0' }}>
                              <input type="checkbox" />
                              Confined Space
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '400', letterSpacing: '0', textTransform: 'none', color: 'var(--text)', margin: '0' }}>
                              <input type="checkbox" />
                              Hot Surfaces
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Risk Level
                          </label>
                          <select>
                            <option>
                              Low
                            </option>
                            <option selected>
                              Medium
                            </option>
                            <option>
                              High
                            </option>
                            <option>
                              Critical
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Risk Assessment Ref
                          </label>
                          <input type="text" placeholder="e.g., RA-2026-018" />
                        </div>
                      </div>
                      <h5 style={{ margin: '18px 0 8px', fontSize: '11px', fontWeight: '700', color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '.5px' }}>
                        4. Atmosphere / Gas Test Readings
                        <span style={{ fontWeight: '400', textTransform: 'none', letterSpacing: '0', color: 'var(--text2)' }}>
                          (if enclosed space or hot work)
                        </span>
                      </h5>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            O&#8322; (%)
                          </label>
                          <input type="number" step="0.1" placeholder="20.9" />
                        </div>
                        <div className="fi">
                          <label>
                            LEL (%)
                          </label>
                          <input type="number" step="0.1" placeholder="0" />
                        </div>
                        <div className="fi">
                          <label>
                            H&#8322;S (ppm)
                          </label>
                          <input type="number" step="1" placeholder="0" />
                        </div>
                        <div className="fi">
                          <label>
                            CO (ppm)
                          </label>
                          <input type="number" step="1" placeholder="0" />
                        </div>
                      </div>
                      <h5 style={{ margin: '18px 0 8px', fontSize: '11px', fontWeight: '700', color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '.5px' }}>
                        5. Pre-Work Checklist
                      </h5>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '6px 24px', padding: '12px 14px', border: '1px solid var(--border)', borderRadius: '6px', background: '#fafbfc' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', padding: '6px 0', cursor: 'pointer', margin: '0' }}>
                          <input type="checkbox" />
                          Area inspected and safe
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', padding: '6px 0', cursor: 'pointer', margin: '0' }}>
                          <input type="checkbox" />
                          Gas testing completed (if enclosed space / hot work)
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', padding: '6px 0', cursor: 'pointer', margin: '0' }}>
                          <input type="checkbox" />
                          PPE verified and issued
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', padding: '6px 0', cursor: 'pointer', margin: '0' }}>
                          <input type="checkbox" />
                          Fire watch posted (if hot work)
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', padding: '6px 0', cursor: 'pointer', margin: '0' }}>
                          <input type="checkbox" />
                          Communication equipment tested
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', padding: '6px 0', cursor: 'pointer', margin: '0' }}>
                          <input type="checkbox" />
                          Rescue equipment at standby
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', padding: '6px 0', cursor: 'pointer', margin: '0' }}>
                          <input type="checkbox" />
                          Toolbox talk conducted
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', padding: '6px 0', cursor: 'pointer', margin: '0' }}>
                          <input type="checkbox" />
                          Adjacent spaces checked
                        </label>
                      </div>
                      <div className="form-row" style={{ marginTop: '14px' }}>
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Additional Precautions / Special Instructions
                          </label>
                          <textarea rows="3" placeholder="List any additional precautions or special instructions..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', flexWrap: 'wrap', marginTop: '14px', paddingTop: '14px', borderTop: '1px solid var(--border)' }}>
                        <button type="button" className="tbtn" type="reset">
                          Reset
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-print"></i>
                          Print Permit
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-save"></i>
                          Save Draft
                        </button>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-file-signature"></i>
                          Issue Permit (Master Approval)
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['ptw'] ?? 0) === 2 ? ' active' : ''}`} id="ptw-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Closed Permits — Last 30 Days
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Permit #
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Location
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Duration
                          </th>
                          <th>
                            Incidents
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            PTW-2026-040
                          </td>
                          <td>
                            Working Aloft
                          </td>
                          <td>
                            Forecastle crane
                          </td>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            4 hrs
                          </td>
                          <td>
                            <span className="b gn">
                              None
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PTW-2026-039
                          </td>
                          <td>
                            Hot Work
                          </td>
                          <td>
                            Bosun store pipe repair
                          </td>
                          <td>
                            May 28
                          </td>
                          <td>
                            6 hrs
                          </td>
                          <td>
                            <span className="b gn">
                              None
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PTW-2026-038
                          </td>
                          <td>
                            Electrical
                          </td>
                          <td>
                            Cargo pump motor
                          </td>
                          <td>
                            May 25
                          </td>
                          <td>
                            3 hrs
                          </td>
                          <td>
                            <span className="b gn">
                              None
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PTW-2026-037
                          </td>
                          <td>
                            Enclosed Space
                          </td>
                          <td>
                            FP tank inspection
                          </td>
                          <td>
                            May 20
                          </td>
                          <td>
                            5 hrs
                          </td>
                          <td>
                            <span className="b gn">
                              None
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PTW-2026-036
                          </td>
                          <td>
                            Working Over Side
                          </td>
                          <td>
                            Hull marking painting
                          </td>
                          <td>
                            May 18
                          </td>
                          <td>
                            4 hrs
                          </td>
                          <td>
                            <span className="b gn">
                              None
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['ptw'] ?? 0) === 3 ? ' active' : ''}`} id="ptw-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Permit to Work Statistics
                      </h4>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--bl)' }}>
                            42
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Total Permits (2026)
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--rd)' }}>
                            12
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Hot Work
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--vt)' }}>
                            8
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Enclosed Space
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--gn)' }}>
                            0
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Incidents
                          </div>
                        </div>
                      </div>
                      <table className="tbl">
                        <tr>
                          <th>
                            Month
                          </th>
                          <th>
                            Hot Work
                          </th>
                          <th>
                            Enclosed Space
                          </th>
                          <th>
                            Working Aloft
                          </th>
                          <th>
                            Electrical
                          </th>
                          <th>
                            Other
                          </th>
                          <th>
                            Total
                          </th>
                          <th>
                            Incidents
                          </th>
                        </tr>
                        <tr>
                          <td>
                            June
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            3
                          </td>
                          <td>
                            0
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            10
                          </td>
                          <td>
                            0
                          </td>
                        </tr>
                        <tr>
                          <td>
                            April
                          </td>
                          <td>
                            3
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            9
                          </td>
                          <td>
                            0
                          </td>
                        </tr>
                        <tr>
                          <td>
                            March
                          </td>
                          <td>
                            3
                          </td>
                          <td>
                            3
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            8
                          </td>
                          <td>
                            0
                          </td>
                        </tr>
                      </table>
                    </div>
                  </div>
    </>
  );
};

export default PtwScreen;
