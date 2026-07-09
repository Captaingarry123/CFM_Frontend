import React from 'react';

const ChartsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-map" style={{ color: 'var(--brand)' }}></i>
                      Chart Management
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['ch'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ch', 0)}>
                      ECDIS Portfolio
                    </button>
                    <button type="button" className={`tb${(activeTabs['ch'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ch', 1)}>
                      Paper Charts
                    </button>
                    <button type="button" className={`tb${(activeTabs['ch'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ch', 2)}>
                      NTM Corrections
                    </button>
                    <button type="button" className={`tb${(activeTabs['ch'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ch', 3)}>
                      Chart Catalog
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['ch'] ?? 0) === 0 ? ' active' : ''}`} id="ch-0">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          ENC Cells Loaded
                        </h4>
                        <div className="value">
                          248
                        </div>
                        <div className="sub">
                          All voyage charts loaded
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Last ECDIS Update
                        </h4>
                        <div className="value">
                          12 Jun
                        </div>
                        <div className="sub">
                          Week 23/2024 applied
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          Pending Updates
                        </h4>
                        <div className="value">
                          2
                        </div>
                        <div className="sub">
                          Week 24/2024 received
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          ECDIS License
                        </h4>
                        <div className="value">
                          Valid
                        </div>
                        <div className="sub">
                          Expires: 31 Dec 2024
                        </div>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            ENC Cell
                          </th>
                          <th>
                            Region
                          </th>
                          <th>
                            Scale
                          </th>
                          <th>
                            Edition
                          </th>
                          <th>
                            Last Update
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            KR4G0540
                          </td>
                          <td>
                            Busan Approach
                          </td>
                          <td>
                            1:45,000
                          </td>
                          <td>
                            Ed 12
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            KR5G0101
                          </td>
                          <td>
                            Busan Harbor
                          </td>
                          <td>
                            1:12,500
                          </td>
                          <td>
                            Ed 8
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            KR4G0538
                          </td>
                          <td>
                            Korean Strait
                          </td>
                          <td>
                            1:90,000
                          </td>
                          <td>
                            Ed 15
                          </td>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            <span className="status status-warning">
                              Update Pending
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              <i className="fa-solid fa-upload"></i>
                              Update
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            JP4G0180
                          </td>
                          <td>
                            Tsushima Strait
                          </td>
                          <td>
                            1:90,000
                          </td>
                          <td>
                            Ed 11
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Apply ECDIS Update
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Update Source
                        </label>
                        <select>
                          <option>
                            USB — NTM Weekly
                          </option>
                          <option>
                            ECDIS Online Update
                          </option>
                          <option>
                            CD/DVD Media
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Week / Edition
                        </label>
                        <input type="text" placeholder="e.g., Week 24/2024" />
                      </div>
                      <div className="form-group">
                        <label>
                          Date Applied
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Applied By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-upload"></i>
                        Record Update Applied
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['ch'] ?? 0) === 1 ? ' active' : ''}`} id="ch-1">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <strong>
                        Paper Chart Portfolio:
                      </strong>
                      Carried as backup per SOLAS requirements. All paper charts to be corrected within 48 hours of NTM receipt.
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Chart No.
                          </th>
                          <th>
                            Title
                          </th>
                          <th>
                            Scale
                          </th>
                          <th>
                            Last Corrected
                          </th>
                          <th>
                            NTMs Applied
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            BA 656
                          </td>
                          <td>
                            Approaches to Busan
                          </td>
                          <td>
                            1:50,000
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            Up to W23
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            BA 657
                          </td>
                          <td>
                            Busan Harbor
                          </td>
                          <td>
                            1:12,500
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            Up to W23
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            BA 3294
                          </td>
                          <td>
                            Korea Strait — Western Part
                          </td>
                          <td>
                            1:200,000
                          </td>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            Up to W22
                          </td>
                          <td>
                            <span className="status status-warning">
                              Correction Due
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              <i className="fa-solid fa-pen"></i>
                              Correct
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            BA 3295
                          </td>
                          <td>
                            Korea Strait — Eastern Part
                          </td>
                          <td>
                            1:200,000
                          </td>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            Up to W22
                          </td>
                          <td>
                            <span className="status status-warning">
                              Correction Due
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              <i className="fa-solid fa-pen"></i>
                              Correct
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Record Chart Correction
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Chart Number
                        </label>
                        <input type="text" placeholder="e.g., BA 656" />
                      </div>
                      <div className="form-group">
                        <label>
                          NTM Reference
                        </label>
                        <input type="text" placeholder="e.g., W24/2024 No. 1234" />
                      </div>
                      <div className="form-group">
                        <label>
                          Correction Type
                        </label>
                        <select>
                          <option>
                            NTM Correction
                          </option>
                          <option>
                            T&P Notice
                          </option>
                          <option>
                            New Edition
                          </option>
                          <option>
                            Withdrawn — Replaced
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date Corrected
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Corrected By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Correction
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['ch'] ?? 0) === 2 ? ' active' : ''}`} id="ch-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            NTM Week
                          </th>
                          <th>
                            Received
                          </th>
                          <th>
                            Charts Affected
                          </th>
                          <th>
                            Applied
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Week 24/2024
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            2 charts
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              <i className="fa-solid fa-play"></i>
                              Apply
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Week 23/2024
                          </td>
                          <td>
                            7 Jun
                          </td>
                          <td>
                            4 charts
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Week 22/2024
                          </td>
                          <td>
                            31 May
                          </td>
                          <td>
                            3 charts
                          </td>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Week 21/2024
                          </td>
                          <td>
                            24 May
                          </td>
                          <td>
                            1 chart
                          </td>
                          <td>
                            26 May
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Log NTM Receipt
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          NTM Week
                        </label>
                        <input type="text" placeholder="e.g., Week 24/2024" />
                      </div>
                      <div className="form-group">
                        <label>
                          Date Received
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          No. of Charts Affected
                        </label>
                        <input type="number" placeholder="e.g., 4" />
                      </div>
                      <div className="form-group">
                        <label>
                          Source
                        </label>
                        <select>
                          <option>
                            ADMIRALTY NTM
                          </option>
                          <option>
                            NavArea Warning
                          </option>
                          <option>
                            T&P Notice
                          </option>
                          <option>
                            Local Notice to Mariners
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Remarks
                        </label>
                        <textarea placeholder="List chart numbers affected..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Log NTM
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['ch'] ?? 0) === 3 ? ' active' : ''}`} id="ch-3">
                    <div className="form-grid" style={{ marginBottom: '12px' }}>
                      <div className="form-group">
                        <label>
                          Region Filter
                        </label>
                        <select>
                          <option>
                            All Regions
                          </option>
                          <option>
                            Korea & Japan
                          </option>
                          <option>
                            Southeast Asia
                          </option>
                          <option>
                            Indian Ocean
                          </option>
                          <option>
                            Mediterranean
                          </option>
                          <option>
                            Atlantic
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Chart Type
                        </label>
                        <select>
                          <option>
                            All Types
                          </option>
                          <option>
                            ENC Only
                          </option>
                          <option>
                            Paper Only
                          </option>
                        </select>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Chart No.
                          </th>
                          <th>
                            Title
                          </th>
                          <th>
                            Scale
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Region
                          </th>
                          <th>
                            Onboard
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            BA 656
                          </td>
                          <td>
                            Approaches to Busan
                          </td>
                          <td>
                            1:50,000
                          </td>
                          <td>
                            Paper + ENC
                          </td>
                          <td>
                            Korea
                          </td>
                          <td>
                            <span className="status status-good">
                              Yes
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            BA 657
                          </td>
                          <td>
                            Busan Harbor
                          </td>
                          <td>
                            1:12,500
                          </td>
                          <td>
                            Paper + ENC
                          </td>
                          <td>
                            Korea
                          </td>
                          <td>
                            <span className="status status-good">
                              Yes
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            BA 3294
                          </td>
                          <td>
                            Korea Strait W
                          </td>
                          <td>
                            1:200,000
                          </td>
                          <td>
                            Paper + ENC
                          </td>
                          <td>
                            Korea
                          </td>
                          <td>
                            <span className="status status-good">
                              Yes
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            BA 4510
                          </td>
                          <td>
                            Busan to Nagoya
                          </td>
                          <td>
                            1:1,000,000
                          </td>
                          <td>
                            Paper + ENC
                          </td>
                          <td>
                            Japan
                          </td>
                          <td>
                            <span className="status status-good">
                              Yes
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
    </>
  );
};

export default ChartsScreen;
