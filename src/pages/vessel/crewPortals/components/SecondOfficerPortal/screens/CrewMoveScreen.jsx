import React from 'react';

const CrewMoveScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-people-arrows" style={{ color: 'var(--brand)' }}></i>
                      Crew Movement
                    </h3>
                    <div className="ca">
                      <button className="btn btn-sm btn-outline">
                        <i className="fa-solid fa-print"></i>
                        Print List
                      </button>
                    </div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['cm'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('cm', 0)}>
                      Sign-On Schedule
                    </button>
                    <button type="button" className={`tb${(activeTabs['cm'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('cm', 1)}>
                      Sign-Off Schedule
                    </button>
                    <button type="button" className={`tb${(activeTabs['cm'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('cm', 2)}>
                      Current Crew List
                    </button>
                    <button type="button" className={`tb${(activeTabs['cm'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('cm', 3)}>
                      Handover Status
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['cm'] ?? 0) === 0 ? ' active' : ''}`} id="cm-0">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <strong>
                        View Only:
                      </strong>
                      Sign-on data is managed by the Crewing Officer and Crewing Assistant. 2/O can view schedule and prepare cabin assignments & familiarization.
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      Upcoming Sign-On — Busan (18 Jun 2024)
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Name
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Nationality
                          </th>
                          <th>
                            Joining Date
                          </th>
                          <th>
                            Contract
                          </th>
                          <th>
                            Cabin
                          </th>
                          <th>
                            Familiarization
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Rajesh Kumar
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            Indian
                          </td>
                          <td>
                            18 Jun
                          </td>
                          <td>
                            9+1 months
                          </td>
                          <td>
                            <span className="status status-warning">
                              Not Assigned
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                            <button className="btn btn-sm btn-primary">
                              <i className="fa-solid fa-door-open"></i>
                              Assign Cabin
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Ahmed Hassan
                          </td>
                          <td>
                            OS
                          </td>
                          <td>
                            Egyptian
                          </td>
                          <td>
                            18 Jun
                          </td>
                          <td>
                            9+1 months
                          </td>
                          <td>
                            <span className="status status-warning">
                              Not Assigned
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                            <button className="btn btn-sm btn-primary">
                              <i className="fa-solid fa-door-open"></i>
                              Assign Cabin
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 8px' }}>
                      Future Sign-On
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Name
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Nationality
                          </th>
                          <th>
                            Port
                          </th>
                          <th>
                            Expected Date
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
                            Wei Chen
                          </td>
                          <td>
                            Cook
                          </td>
                          <td>
                            Chinese
                          </td>
                          <td>
                            Nagoya
                          </td>
                          <td>
                            25 Jun
                          </td>
                          <td>
                            <span className="status status-info">
                              Confirmed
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
                            Carlos Mendez
                          </td>
                          <td>
                            Fitter
                          </td>
                          <td>
                            Filipino
                          </td>
                          <td>
                            Nagoya
                          </td>
                          <td>
                            25 Jun
                          </td>
                          <td>
                            <span className="status status-info">
                              Confirmed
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
                  </div>
                  <div className={`tp${(activeTabs['cm'] ?? 0) === 1 ? ' active' : ''}`} id="cm-1">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <strong>
                        View Only:
                      </strong>
                      Sign-off data is managed by the Crewing Officer and Crewing Assistant. 2/O can view schedule and coordinate cabin turnover.
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      Upcoming Sign-Off — Busan (18 Jun 2024)
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Name
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Nationality
                          </th>
                          <th>
                            Sign-Off Date
                          </th>
                          <th>
                            Contract End
                          </th>
                          <th>
                            Cabin
                          </th>
                          <th>
                            Handover
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Anil Sharma
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            Indian
                          </td>
                          <td>
                            18 Jun
                          </td>
                          <td>
                            17 Jun
                          </td>
                          <td>
                            C-12
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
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
                    <h4 style={{ margin: '16px 0 8px' }}>
                      Future Sign-Off
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Name
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Port
                          </th>
                          <th>
                            Expected Date
                          </th>
                          <th>
                            Contract Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Park Min-Jun
                          </td>
                          <td>
                            Bosun
                          </td>
                          <td>
                            Nagoya
                          </td>
                          <td>
                            25 Jun
                          </td>
                          <td>
                            <span className="status status-warning">
                              Due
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
                            Jose Reyes
                          </td>
                          <td>
                            Wiper
                          </td>
                          <td>
                            Nagoya
                          </td>
                          <td>
                            25 Jun
                          </td>
                          <td>
                            <span className="status status-warning">
                              Due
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
                  </div>
                  <div className={`tp${(activeTabs['cm'] ?? 0) === 2 ? ' active' : ''}`} id="cm-2">
                    <div className="kpi-grid">
                      <div className="kpi-card blue">
                        <h4>
                          Total Crew
                        </h4>
                        <div className="value">
                          22
                        </div>
                        <div className="sub">
                          Officers: 8 | Ratings: 14
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          All Certificates
                        </h4>
                        <div className="value">
                          Valid
                        </div>
                        <div className="sub">
                          No expiries within 90 days
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          Next Crew Change
                        </h4>
                        <div className="value">
                          Busan
                        </div>
                        <div className="sub">
                          18 Jun — 2 on / 1 off
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          Avg Contract
                        </h4>
                        <div className="value">
                          4.2 mo
                        </div>
                        <div className="sub">
                          Remaining average
                        </div>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Name
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Nationality
                          </th>
                          <th>
                            Joined
                          </th>
                          <th>
                            Contract End
                          </th>
                          <th>
                            Cabin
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
                            Capt. J. Anderson
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            British
                          </td>
                          <td>
                            01 Mar
                          </td>
                          <td>
                            01 Sep
                          </td>
                          <td>
                            Owner Suite
                          </td>
                          <td>
                            <span className="status status-good">
                              Active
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
                            R. Petrov
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            Russian
                          </td>
                          <td>
                            15 Mar
                          </td>
                          <td>
                            15 Sep
                          </td>
                          <td>
                            C-01
                          </td>
                          <td>
                            <span className="status status-good">
                              Active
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
                            S. Park
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            Korean
                          </td>
                          <td>
                            10 May
                          </td>
                          <td>
                            10 Nov
                          </td>
                          <td>
                            C-02
                          </td>
                          <td>
                            <span className="status status-good">
                              Active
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
                            M. Lopez
                          </td>
                          <td>
                            3/O
                          </td>
                          <td>
                            Filipino
                          </td>
                          <td>
                            20 Apr
                          </td>
                          <td>
                            20 Oct
                          </td>
                          <td>
                            C-03
                          </td>
                          <td>
                            <span className="status status-good">
                              Active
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
                            K. Nakamura
                          </td>
                          <td>
                            C/E
                          </td>
                          <td>
                            Japanese
                          </td>
                          <td>
                            01 Apr
                          </td>
                          <td>
                            01 Oct
                          </td>
                          <td>
                            C-04
                          </td>
                          <td>
                            <span className="status status-good">
                              Active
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
                            D. Müller
                          </td>
                          <td>
                            2/E
                          </td>
                          <td>
                            German
                          </td>
                          <td>
                            15 Apr
                          </td>
                          <td>
                            15 Oct
                          </td>
                          <td>
                            C-05
                          </td>
                          <td>
                            <span className="status status-good">
                              Active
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
                            Anil Sharma
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            Indian
                          </td>
                          <td>
                            10 Dec
                          </td>
                          <td>
                            17 Jun
                          </td>
                          <td>
                            C-12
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
                            A.B. Santos
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            Filipino
                          </td>
                          <td>
                            20 Jan
                          </td>
                          <td>
                            20 Jul
                          </td>
                          <td>
                            C-13
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medical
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
                  </div>
                  <div className={`tp${(activeTabs['cm'] ?? 0) === 3 ? ' active' : ''}`} id="cm-3">
                    <div className="alert-box alert-purple">
                      <i className="fa-solid fa-handshake"></i>
                      <strong>
                        Handover Tracking:
                      </strong>
                      Monitor handover progress for sign-off crew and incoming crew familiarization status.
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      Sign-Off Handover — Busan
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Crew Member
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Personal Effects
                          </th>
                          <th>
                            Cabin Cleared
                          </th>
                          <th>
                            Doc Handover
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Anil Sharma
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            <span className="status status-warning">
                              Packing
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              No
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Done
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              In Progress
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 8px' }}>
                      Sign-On Familiarization — Busan
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Crew Member
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Safety Induction
                          </th>
                          <th>
                            Emergency Duties
                          </th>
                          <th>
                            Muster Station
                          </th>
                          <th>
                            Ship Tour
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Rajesh Kumar
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Not Started
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Ahmed Hassan
                          </td>
                          <td>
                            OS
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Not Started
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

export default CrewMoveScreen;
