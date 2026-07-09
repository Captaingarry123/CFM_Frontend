import React from 'react';

const CabinsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-door-open" style={{ color: 'var(--brand)' }}></i>
                      Cabin Assignment
                    </h3>
                    <div className="ca">
                      <button className="btn btn-sm btn-primary">
                        <i className="fa-solid fa-user-plus"></i>
                        Quick Assign
                      </button>
                    </div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['cb'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('cb', 0)}>
                      Cabin Overview
                    </button>
                    <button type="button" className={`tb${(activeTabs['cb'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('cb', 1)}>
                      Assign Cabin
                    </button>
                    <button type="button" className={`tb${(activeTabs['cb'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('cb', 2)}>
                      Current Assignments
                    </button>
                    <button type="button" className={`tb${(activeTabs['cb'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('cb', 3)}>
                      Cabin Maintenance
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['cb'] ?? 0) === 0 ? ' active' : ''}`} id="cb-0">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          Total Cabins
                        </h4>
                        <div className="value">
                          25
                        </div>
                        <div className="sub">
                          Officer: 10 | Rating: 15
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Occupied
                        </h4>
                        <div className="value">
                          22
                        </div>
                        <div className="sub">
                          88% occupancy
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          Available
                        </h4>
                        <div className="value">
                          3
                        </div>
                        <div className="sub">
                          C-14, C-22, C-25
                        </div>
                      </div>
                      <div className="kpi-card red">
                        <h4>
                          Under Maintenance
                        </h4>
                        <div className="value">
                          0
                        </div>
                        <div className="sub">
                          All serviceable
                        </div>
                      </div>
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      Cabin Status by Deck
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Deck
                          </th>
                          <th>
                            Cabin No.
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Occupant
                          </th>
                          <th>
                            Rank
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
                            A Deck
                          </td>
                          <td>
                            Owner Suite
                          </td>
                          <td>
                            Single — VIP
                          </td>
                          <td>
                            Capt. J. Anderson
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            <span className="status status-good">
                              Occupied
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
                            A Deck
                          </td>
                          <td>
                            C-01
                          </td>
                          <td>
                            Single — Officer
                          </td>
                          <td>
                            R. Petrov
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            <span className="status status-good">
                              Occupied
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
                            A Deck
                          </td>
                          <td>
                            C-02
                          </td>
                          <td>
                            Single — Officer
                          </td>
                          <td>
                            S. Park
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            <span className="status status-good">
                              Occupied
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
                            A Deck
                          </td>
                          <td>
                            C-03
                          </td>
                          <td>
                            Single — Officer
                          </td>
                          <td>
                            M. Lopez
                          </td>
                          <td>
                            3/O
                          </td>
                          <td>
                            <span className="status status-good">
                              Occupied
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
                            B Deck
                          </td>
                          <td>
                            C-12
                          </td>
                          <td>
                            Single — Rating
                          </td>
                          <td>
                            Anil Sharma
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            <span className="status status-warning">
                              Signing Off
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
                            B Deck
                          </td>
                          <td>
                            C-14
                          </td>
                          <td>
                            Single — Rating
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-info">
                              Available
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              <i className="fa-solid fa-user-plus"></i>
                              Assign
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C Deck
                          </td>
                          <td>
                            C-22
                          </td>
                          <td>
                            Single — Rating
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-info">
                              Available
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              <i className="fa-solid fa-user-plus"></i>
                              Assign
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C Deck
                          </td>
                          <td>
                            C-25
                          </td>
                          <td>
                            Single — Rating
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-info">
                              Available
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              <i className="fa-solid fa-user-plus"></i>
                              Assign
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['cb'] ?? 0) === 1 ? ' active' : ''}`} id="cb-1">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <strong>
                        Cabin Assignment:
                      </strong>
                      2/O can assign cabins when C/O or Master is busy. Select a crew member and available cabin to create the assignment.
                    </div>
                    <h4 style={{ margin: '12px 0 10px' }}>
                      Assign Cabin to Crew Member
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Crew Member
                        </label>
                        <select>
                          <option>
                            — Select Crew Member —
                          </option>
                          <option>
                            Rajesh Kumar (AB) — Joining Busan 18 Jun
                          </option>
                          <option>
                            Ahmed Hassan (OS) — Joining Busan 18 Jun
                          </option>
                          <option>
                            Wei Chen (Cook) — Joining Nagoya 25 Jun
                          </option>
                          <option>
                            Carlos Mendez (Fitter) — Joining Nagoya 25 Jun
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Available Cabin
                        </label>
                        <select>
                          <option>
                            — Select Cabin —
                          </option>
                          <option>
                            C-14 (B Deck — Single Rating)
                          </option>
                          <option>
                            C-22 (C Deck — Single Rating)
                          </option>
                          <option>
                            C-25 (C Deck — Single Rating)
                          </option>
                          <option>
                            C-12 (B Deck — Available after sign-off 18 Jun)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Joining Port
                        </label>
                        <select>
                          <option>
                            Busan
                          </option>
                          <option>
                            Nagoya
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Joining Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Cabin Readiness
                        </label>
                        <select>
                          <option>
                            Ready — Cleaned & prepared
                          </option>
                          <option>
                            Needs cleaning
                          </option>
                          <option>
                            Needs linen change
                          </option>
                          <option>
                            Minor repair needed
                          </option>
                          <option>
                            Not yet vacated
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Special Requirements
                        </label>
                        <textarea placeholder="Any special cabin requirements (medical, dietary, accessibility)..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Assigned By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                      <div className="form-group">
                        <label>
                          Approved By
                        </label>
                        <select>
                          <option>
                            Pending Approval
                          </option>
                          <option>
                            Master
                          </option>
                          <option>
                            C/O
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-user-plus"></i>
                        Assign Cabin
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['cb'] ?? 0) === 2 ? ' active' : ''}`} id="cb-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Cabin
                          </th>
                          <th>
                            Deck
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Occupant
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Joined
                          </th>
                          <th>
                            Contract End
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Owner Suite
                          </td>
                          <td>
                            A Deck
                          </td>
                          <td>
                            VIP
                          </td>
                          <td>
                            Capt. J. Anderson
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            01 Mar
                          </td>
                          <td>
                            01 Sep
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
                            C-01
                          </td>
                          <td>
                            A Deck
                          </td>
                          <td>
                            Officer
                          </td>
                          <td>
                            R. Petrov
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            15 Mar
                          </td>
                          <td>
                            15 Sep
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
                            C-02
                          </td>
                          <td>
                            A Deck
                          </td>
                          <td>
                            Officer
                          </td>
                          <td>
                            S. Park
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            10 May
                          </td>
                          <td>
                            10 Nov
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
                            C-03
                          </td>
                          <td>
                            A Deck
                          </td>
                          <td>
                            Officer
                          </td>
                          <td>
                            M. Lopez
                          </td>
                          <td>
                            3/O
                          </td>
                          <td>
                            20 Apr
                          </td>
                          <td>
                            20 Oct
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
                            C-04
                          </td>
                          <td>
                            A Deck
                          </td>
                          <td>
                            Officer
                          </td>
                          <td>
                            K. Nakamura
                          </td>
                          <td>
                            C/E
                          </td>
                          <td>
                            01 Apr
                          </td>
                          <td>
                            01 Oct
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
                            C-05
                          </td>
                          <td>
                            A Deck
                          </td>
                          <td>
                            Officer
                          </td>
                          <td>
                            D. Müller
                          </td>
                          <td>
                            2/E
                          </td>
                          <td>
                            15 Apr
                          </td>
                          <td>
                            15 Oct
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
                            C-12
                          </td>
                          <td>
                            B Deck
                          </td>
                          <td>
                            Rating
                          </td>
                          <td>
                            Anil Sharma
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            10 Dec
                          </td>
                          <td>
                            17 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-right-left"></i>
                              Reassign
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C-13
                          </td>
                          <td>
                            B Deck
                          </td>
                          <td>
                            Rating
                          </td>
                          <td>
                            A.B. Santos
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            20 Jan
                          </td>
                          <td>
                            20 Jul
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
                  </div>
                  <div className={`tp${(activeTabs['cb'] ?? 0) === 3 ? ' active' : ''}`} id="cb-3">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Cabin Preparation Checklist — Busan Crew Change
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        C-12: Linen stripped, cabin cleaned (after Anil Sharma sign-off)
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        C-12: Fresh linen set provided
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        C-12: Welcome pack prepared (towels, soap, ship info)
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        C-14: Clean and prepare for Rajesh Kumar (AB)
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        C-14: Fresh linen set provided
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        C-22: Clean and prepare for Ahmed Hassan (OS)
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        C-22: Fresh linen set provided
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        All new crew cabins: Safety card posted, muster station info displayed
                      </span>
                    </div>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Report Cabin Issue
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Cabin Number
                        </label>
                        <select>
                          <option>
                            C-12
                          </option>
                          <option>
                            C-14
                          </option>
                          <option>
                            C-22
                          </option>
                          <option>
                            C-25
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Issue Type
                        </label>
                        <select>
                          <option>
                            Plumbing
                          </option>
                          <option>
                            Electrical
                          </option>
                          <option>
                            A/C — Ventilation
                          </option>
                          <option>
                            Furniture
                          </option>
                          <option>
                            Cleanliness
                          </option>
                          <option>
                            Pest Control
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Description
                        </label>
                        <textarea placeholder="Describe the issue..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Priority
                        </label>
                        <select>
                          <option>
                            Low — Next convenient
                          </option>
                          <option>
                            Medium — Before crew joining
                          </option>
                          <option>
                            High — Immediate attention
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Submit Cabin Issue
                      </button>
                    </div>
                  </div>
                </div>
    </>
  );
};

export default CabinsScreen;
