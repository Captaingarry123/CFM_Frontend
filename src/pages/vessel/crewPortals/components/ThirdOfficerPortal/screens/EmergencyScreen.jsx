import React from 'react';

const EmergencyScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal } = portalHandlers;

  return (
    <>
      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-shield-halved"></i>
            Emergency Situations
          </h3>
          <div className="ca">
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => onOpenModal('m-raiseemergency')}
            >
              <i className="fa-solid fa-exclamation-triangle"></i>
              RAISE EMERGENCY
            </button>
          </div>
        </div>
        <div className="tabs">
          <button type="button" className={`tb${(activeTabs['em'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('em', 0)}>
            Active Emergencies
          </button>
          <button type="button" className={`tb${(activeTabs['em'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('em', 1)}>
            Emergency Contacts
          </button>
          <button type="button" className={`tb${(activeTabs['em'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('em', 2)}>
            Emergency Log
          </button>
        </div>
        <div className={`tp${(activeTabs['em'] ?? 0) === 0 ? ' active' : ''}`} id="em-0">
          <div className="pms-launch" style={{ padding: '40px' }}>
            <i className="fa-solid fa-check-circle" style={{ color: 'var(--gn)' }}></i>
            <h3>
              No Active Emergencies
            </h3>
            <p>
              All systems normal. Maintain readiness and ensure emergency equipment is accessible.
            </p>
          </div>
          <h4 style={{ margin: '10px 22px', fontSize: '14px' }}>
            Emergency Readiness Checklist
          </h4>
          <div style={{ padding: '0 22px 20px' }}>
            <div className="checklist-item">
              <input type="checkbox" defaultChecked />
              General alarm system — tested and operational
            </div>
            <div className="checklist-item">
              <input type="checkbox" defaultChecked />
              PA system — functional on all decks
            </div>
            <div className="checklist-item">
              <input type="checkbox" defaultChecked />
              Emergency generator — auto-start tested
            </div>
            <div className="checklist-item">
              <input type="checkbox" defaultChecked />
              EPIRB & SART — in position, batteries valid
            </div>
            <div className="checklist-item">
              <input type="checkbox" defaultChecked />
              Lifeboats — ready for immediate lowering
            </div>
            <div className="checklist-item">
              <input type="checkbox" defaultChecked />
              Fire fighting equipment — all stations manned
            </div>
            <div className="checklist-item">
              <input type="checkbox" defaultChecked />
              SSAS — tested monthly, operational
            </div>
            <div className="checklist-item">
              <input type="checkbox" defaultChecked />
              Emergency contact list — posted on bridge and E/R
            </div>
          </div>
        </div>
        <div className={`tp${(activeTabs['em'] ?? 0) === 1 ? ' active' : ''}`} id="em-1">
          <table>
            <thead>
              <tr>
                <th>Contact</th>
                <th>Organization</th>
                <th>Phone / MMSI</th>
                <th>Email</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>DPA (24/7)</td>
                <td>Company Office</td>
                <td>+1-555-0199</td>
                <td>dpa@pacific-shipping.com</td>
                <td>
                  <button className="btn btn-sm btn-outline">View</button>
                </td>
              </tr>
              <tr>
                <td>MRCC Busan</td>
                <td>Korea Coast Guard</td>
                <td>+82-51-999-3333</td>
                <td>mrcc@kcg.go.kr</td>
                <td>
                  <button className="btn btn-sm btn-outline">View</button>
                </td>
              </tr>
              <tr>
                <td>MRCC Shanghai</td>
                <td>China MSA</td>
                <td>+86-21-12395</td>
                <td>mrcc@msa.gov.cn</td>
                <td>
                  <button className="btn btn-sm btn-outline">View</button>
                </td>
              </tr>
              <tr>
                <td>P&amp;I Club</td>
                <td>Japan P&amp;I Club</td>
                <td>+81-3-5533-0021</td>
                <td>claims@japanpandi.com</td>
                <td>
                  <button className="btn btn-sm btn-outline">View</button>
                </td>
              </tr>
              <tr>
                <td>Class Society (KR)</td>
                <td>Korean Register</td>
                <td>+82-70-8799-8000</td>
                <td>emergency@krs.co.kr</td>
                <td>
                  <button className="btn btn-sm btn-outline">View</button>
                </td>
              </tr>
              <tr>
                <td>Flag State (Panama)</td>
                <td>Panama Maritime Auth.</td>
                <td>+507-501-5000</td>
                <td>segumar@amp.gob.pa</td>
                <td>
                  <button className="btn btn-sm btn-outline">View</button>
                </td>
              </tr>
              <tr>
                <td>Salvage (SCOPIC)</td>
                <td>International Salvage Union</td>
                <td>+44-20-7623-3772</td>
                <td>info@marine-salvage.com</td>
                <td>
                  <button className="btn btn-sm btn-outline">View</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={`tp${(activeTabs['em'] ?? 0) === 2 ? ' active' : ''}`} id="em-2">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Severity</th>
                <th>Summary</th>
                <th>Duration</th>
                <th>Outcome</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>10-May-2026</td>
                <td>Fire Alarm</td>
                <td>
                  <span className="status status-warning">Level 3</span>
                </td>
                <td>Smoke detector activated in galley — false alarm from cooking</td>
                <td>8 min</td>
                <td>
                  <span className="status status-good">Resolved</span>
                </td>
                <td>
                  <button className="btn btn-sm btn-outline">View</button>
                </td>
              </tr>
              <tr>
                <td>22-Mar-2026</td>
                <td>MOB Scare</td>
                <td>
                  <span className="status status-danger">Level 2</span>
                </td>
                <td>Crew member missing from muster — found in engine room (UMS)</td>
                <td>15 min</td>
                <td>
                  <span className="status status-good">Resolved</span>
                </td>
                <td>
                  <button className="btn btn-sm btn-outline">View</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default EmergencyScreen;
