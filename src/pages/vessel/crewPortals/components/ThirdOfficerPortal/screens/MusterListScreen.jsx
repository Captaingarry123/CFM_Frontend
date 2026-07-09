import React from 'react';

const MusterListScreen = () => (
  <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Muster List
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div style={{ padding: '20px 22px' }}>
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-users-rectangle"></i>
                      <div>
                        <strong>
                          Muster List:
                        </strong>
                        Posted at all muster stations. Updated whenever crew changes occur. 3/O is responsible for maintaining muster list accuracy as Safety Officer.
                      </div>
                    </div>
                    <div className="kpi-grid">
                      <div className="kpi-card blue">
                        <h4>
                          Total Crew
                        </h4>
                        <div className="value">
                          28
                        </div>
                        <div className="sub">
                          Officers: 8 / Ratings: 20
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Muster Stations
                        </h4>
                        <div className="value">
                          2
                        </div>
                        <div className="sub">
                          Port & Starboard
                        </div>
                      </div>
                      <div className="kpi-card teal">
                        <h4>
                          Last Updated
                        </h4>
                        <div className="value">
                          01-Jun
                        </div>
                        <div className="sub">
                          After crew change
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          Next Update
                        </h4>
                        <div className="value">
                          Busan
                        </div>
                        <div className="sub">
                          Crew change pending
                        </div>
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Emergency Duties Assignment
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Rank/Name
                          </th>
                          <th>
                            Muster Station
                          </th>
                          <th>
                            Emergency Duty
                          </th>
                          <th>
                            Alternate Duty
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Master — Capt. Anderson
                          </td>
                          <td>
                            Bridge
                          </td>
                          <td>
                            Overall Command
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            Lifeboat No.1
                          </td>
                          <td>
                            Lifeboat Commander (Port)
                          </td>
                          <td>
                            Fire Team Leader
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            2/O Johnson
                          </td>
                          <td>
                            Bridge
                          </td>
                          <td>
                            Communications / GMDSS
                          </td>
                          <td>
                            Lifeboat No.2
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600', color: 'var(--brand)' }}>
                            3/O Park
                          </td>
                          <td style={{ fontWeight: '600' }}>
                            Lifeboat No.2
                          </td>
                          <td style={{ fontWeight: '600' }}>
                            Lifeboat Commander (Stbd)
                          </td>
                          <td style={{ fontWeight: '600' }}>
                            Fire Team No.2
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C/E Thompson
                          </td>
                          <td>
                            Engine Room
                          </td>
                          <td>
                            E/R Emergency Team
                          </td>
                          <td>
                            Fire Pump Operation
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            2/E Martinez
                          </td>
                          <td>
                            Engine Room
                          </td>
                          <td>
                            E/R Emergency Team
                          </td>
                          <td>
                            Emergency Generator
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ETO Yamamoto
                          </td>
                          <td>
                            Bridge
                          </td>
                          <td>
                            Communication Equipment
                          </td>
                          <td>
                            Emergency Lighting
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Bosun Tanaka
                          </td>
                          <td>
                            Lifeboat No.1
                          </td>
                          <td>
                            Deck Team — Boat Launching
                          </td>
                          <td>
                            Mooring Emergency
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            AB Kim
                          </td>
                          <td>
                            Lifeboat No.2
                          </td>
                          <td>
                            Fire Party No.2
                          </td>
                          <td>
                            Boat Crew
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            AB Lee
                          </td>
                          <td>
                            Lifeboat No.1
                          </td>
                          <td>
                            Fire Party No.1
                          </td>
                          <td>
                            Boat Crew
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cook — Chef Domingo
                          </td>
                          <td>
                            Lifeboat No.1
                          </td>
                          <td>
                            First Aid / Provisions
                          </td>
                          <td>
                            Boat Crew
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
  </>
);

export default MusterListScreen;
