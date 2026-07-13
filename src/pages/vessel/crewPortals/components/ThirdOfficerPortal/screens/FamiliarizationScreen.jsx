import React from 'react';

const FamiliarizationScreen = ({ portalHandlers }) => {
  const { onOpenModal } = portalHandlers;

  return (
    <>
      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-shield-halved"></i>
            Familiarization
          </h3>
          <div className="ca">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onOpenModal('m-conductfam')}
            >
              <i className="fa-solid fa-chalkboard-user"></i>
              Conduct Familiarization
            </button>
          </div>
        </div>
        <div style={{ padding: '20px 22px' }}>
          <div className="alert-box alert-info">
            <i className="fa-solid fa-chalkboard-user"></i>
            <div>
              <strong>Familiarization Status:</strong>
              All mandatory familiarization items completed. Safety equipment
              familiarization due for new joiners at Busan crew change.
            </div>
          </div>
          <h4 style={{ marginBottom: '10px', fontSize: '14px' }}>My Familiarization Record</h4>
          <table>
            <thead>
              <tr>
                <th>Topic</th>
                <th>Completed Date</th>
                <th>Conducted By</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Ship-Specific Safety Familiarization</td>
                <td>01-Jun-2026</td>
                <td>C/O Williams</td>
                <td>
                  <span className="status status-good">Complete</span>
                </td>
                <td>
                  <button type="button" className="btn btn-sm btn-outline">
                    View
                  </button>
                </td>
              </tr>
              <tr>
                <td>Emergency Duties & Muster Station</td>
                <td>01-Jun-2026</td>
                <td>Master Anderson</td>
                <td>
                  <span className="status status-good">Complete</span>
                </td>
                <td>
                  <button type="button" className="btn btn-sm btn-outline">
                    View
                  </button>
                </td>
              </tr>
              <tr>
                <td>LSA Equipment Locations & Operation</td>
                <td>02-Jun-2026</td>
                <td>C/O Williams</td>
                <td>
                  <span className="status status-good">Complete</span>
                </td>
                <td>
                  <button type="button" className="btn btn-sm btn-outline">
                    View
                  </button>
                </td>
              </tr>
              <tr>
                <td>FFA Equipment & Fire Stations</td>
                <td>02-Jun-2026</td>
                <td>C/O Williams</td>
                <td>
                  <span className="status status-good">Complete</span>
                </td>
                <td>
                  <button type="button" className="btn btn-sm btn-outline">
                    View
                  </button>
                </td>
              </tr>
              <tr>
                <td>Bridge Equipment & ECDIS</td>
                <td>03-Jun-2026</td>
                <td>2/O Johnson</td>
                <td>
                  <span className="status status-good">Complete</span>
                </td>
                <td>
                  <button type="button" className="btn btn-sm btn-outline">
                    View
                  </button>
                </td>
              </tr>
              <tr>
                <td>ISPS Security Procedures</td>
                <td>03-Jun-2026</td>
                <td>Master Anderson</td>
                <td>
                  <span className="status status-good">Complete</span>
                </td>
                <td>
                  <button type="button" className="btn btn-sm btn-outline">
                    View
                  </button>
                </td>
              </tr>
              <tr>
                <td>SOPEP / SMPEP Procedures</td>
                <td>04-Jun-2026</td>
                <td>C/O Williams</td>
                <td>
                  <span className="status status-good">Complete</span>
                </td>
                <td>
                  <button type="button" className="btn btn-sm btn-outline">
                    View
                  </button>
                </td>
              </tr>
              <tr>
                <td>Enclosed Space Entry Procedures</td>
                <td>04-Jun-2026</td>
                <td>C/O Williams</td>
                <td>
                  <span className="status status-good">Complete</span>
                </td>
                <td>
                  <button type="button" className="btn btn-sm btn-outline">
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
};

export default FamiliarizationScreen;
