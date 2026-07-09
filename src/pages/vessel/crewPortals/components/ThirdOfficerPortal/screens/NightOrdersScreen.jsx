import React from 'react';

const NightOrdersScreen = () => (
  <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-moon" style={{ color: 'var(--brand)' }}></i>
                      Night Orders
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="no-panel">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-circle-info"></i>
                      <div>
                        <strong>Night Orders:</strong>
                        {' '}
                        Standing and voyage-specific night orders from the Master. All watchkeepers must read and sign before commencing night watch.
                      </div>
                    </div>

                    <div className="no-order-card no-order-card--standing">
                      <div className="no-order-card__header">
                        <div className="no-order-card__title">
                          <span className="no-order-card__icon" aria-hidden>
                            <i className="fa-solid fa-book-bookmark"></i>
                          </span>
                          <div>
                            <h4>Standing Night Orders</h4>
                            <p>Permanent instructions — valid for all voyages</p>
                          </div>
                        </div>
                        <span className="status status-good">Effective</span>
                      </div>
                      <ol className="no-order-list no-order-list--two-col">
                        <li>Call me immediately if visibility falls below 3 nautical miles.</li>
                        <li>Call me if any vessel approaches within CPA of 2 NM or TCPA less than 15 minutes.</li>
                        <li>Call me if the wind exceeds Force 7 or sea state deteriorates significantly.</li>
                        <li>Call me before any course alteration greater than 10 degrees.</li>
                        <li>Call me if there is any doubt regarding the safety of navigation.</li>
                        <li>Call me if any navigational equipment malfunctions.</li>
                        <li>Call me if any security-related incident occurs.</li>
                        <li>Maintain proper lookout at all times per COLREGS Rule 5.</li>
                        <li>Record position fixes every 30 minutes during night watches.</li>
                        <li>Check UMS alarm status at E/R at each watch relief.</li>
                      </ol>
                      <div className="no-signature">
                        <div className="no-signature__item">
                          <span className="no-signature__label">Master</span>
                          <span className="no-signature__value">Capt. Anderson, James</span>
                        </div>
                        <div className="no-signature__item">
                          <span className="no-signature__label">Date</span>
                          <span className="no-signature__value">01-Jun-2026</span>
                        </div>
                      </div>
                    </div>

                    <div className="no-order-card no-order-card--voyage">
                      <div className="no-order-card__header">
                        <div className="no-order-card__title">
                          <span className="no-order-card__icon no-order-card__icon--voyage" aria-hidden>
                            <i className="fa-solid fa-route"></i>
                          </span>
                          <div>
                            <h4>Voyage Night Orders — 19 Jun 2026</h4>
                            <p>Tonight&apos;s watch-specific instructions</p>
                          </div>
                        </div>
                        <span className="status status-info">Current</span>
                      </div>
                      <div className="no-meta-bar">
                        <div className="no-meta-item">
                          <i className="fa-solid fa-ship" aria-hidden></i>
                          <span>
                            <strong>Voyage</strong>
                            Busan → Shanghai
                          </span>
                        </div>
                        <div className="no-meta-item">
                          <i className="fa-solid fa-clock" aria-hidden></i>
                          <span>
                            <strong>ETA</strong>
                            21-Jun-2026 08:00 LT
                          </span>
                        </div>
                      </div>
                      <h5 className="no-subtitle">
                        <i className="fa-solid fa-list-check" aria-hidden></i>
                        Special Instructions
                      </h5>
                      <ol className="no-order-list no-order-list--voyage">
                        <li>TSS Korea Strait — maintain designated traffic lane, monitor VHF Ch.16 and Ch.12 (Busan VTS).</li>
                        <li>Heavy fishing activity expected between 34°N and 33°N — maintain extra vigilance and use radar overlay.</li>
                        <li>Current set expected 0.5–1.0 kt NW — check for set and drift during night fixes.</li>
                        <li>Reduce speed if overtaking fishing vessels in restricted waters.</li>
                      </ol>
                      <div className="no-signature">
                        <div className="no-signature__item">
                          <span className="no-signature__label">Master</span>
                          <span className="no-signature__value">Capt. Anderson</span>
                        </div>
                        <div className="no-signature__item">
                          <span className="no-signature__label">Issued</span>
                          <span className="no-signature__value">19:30 UTC</span>
                        </div>
                      </div>
                    </div>

                    <div className="no-ack-card">
                      <div className="no-ack-card__header">
                        <h4>
                          <i className="fa-solid fa-pen-to-square" aria-hidden></i>
                          Acknowledgment
                        </h4>
                        <span className="no-ack-card__hint">Read &amp; sign before commencing watch</span>
                      </div>
                      <div className="no-ack-table-wrap">
                        <table>
                          <thead>
                            <tr>
                              <th>Watch</th>
                              <th>OOW</th>
                              <th>Read &amp; Signed</th>
                              <th>Time</th>
                              <th>Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>2000–0000</td>
                              <td>3/O Park</td>
                              <td>
                                <span className="status status-good">Signed</span>
                              </td>
                              <td>19:45</td>
                              <td>
                                <button type="button" className="btn btn-sm btn-outline">View</button>
                              </td>
                            </tr>
                            <tr>
                              <td>0000–0400</td>
                              <td>2/O Johnson</td>
                              <td>
                                <span className="status status-warning">Pending</span>
                              </td>
                              <td>—</td>
                              <td>
                                <button type="button" className="btn btn-sm btn-primary">Sign</button>
                              </td>
                            </tr>
                            <tr>
                              <td>0400–0800</td>
                              <td>C/O Williams</td>
                              <td>
                                <span className="status status-warning">Pending</span>
                              </td>
                              <td>—</td>
                              <td>
                                <button type="button" className="btn btn-sm btn-outline">View</button>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
  </>
);

export default NightOrdersScreen;
