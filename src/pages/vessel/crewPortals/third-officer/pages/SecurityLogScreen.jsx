import React from 'react';

const SecurityLogScreen = ({ portalHandlers }) => {
  const { onOpenModal } = portalHandlers;

  return (
    <>
      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-shield-halved"></i>
            Security Log
          </h3>
          <div className="ca">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onOpenModal('m-securityevent')}
            >
              <i className="fa-solid fa-plus"></i>
              Record Event
            </button>
          </div>
        </div>
        <div style={{ padding: '20px 22px' }}>
          <table>
            <thead>
              <tr>
                <th>Date/Time</th>
                <th>Event Type</th>
                <th>Description</th>
                <th>Recorded By</th>
                <th>Security Level</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>19-Jun 08:30</td>
                <td>
                  <span className="status status-info">Visitor</span>
                </td>
                <td>KR Classification surveyor embarked for annual survey</td>
                <td>3/O Park</td>
                <td>Level 1</td>
                <td>
                  <button className="btn btn-sm btn-outline">View</button>
                </td>
              </tr>
              <tr>
                <td>19-Jun 06:00</td>
                <td>
                  <span className="status status-good">Round</span>
                </td>
                <td>Security round completed — all clear</td>
                <td>3/O Park</td>
                <td>Level 1</td>
                <td>
                  <button className="btn btn-sm btn-outline">View</button>
                </td>
              </tr>
              <tr>
                <td>18-Jun 22:00</td>
                <td>
                  <span className="status status-good">Round</span>
                </td>
                <td>Security round completed — all clear</td>
                <td>2/O Johnson</td>
                <td>Level 1</td>
                <td>
                  <button className="btn btn-sm btn-outline">View</button>
                </td>
              </tr>
              <tr>
                <td>18-Jun 18:15</td>
                <td>
                  <span className="status status-warning">Event</span>
                </td>
                <td>
                  Gangway watch reports unidentified person on quay — identified as port security
                </td>
                <td>3/O Park</td>
                <td>Level 1</td>
                <td>
                  <button className="btn btn-sm btn-outline">View</button>
                </td>
              </tr>
              <tr>
                <td>18-Jun 14:00</td>
                <td>
                  <span className="status status-info">Visitor</span>
                </td>
                <td>Ship chandler delivery — provisions</td>
                <td>AB Kim</td>
                <td>Level 1</td>
                <td>
                  <button className="btn btn-sm btn-outline">View</button>
                </td>
              </tr>
              <tr>
                <td>18-Jun 06:00</td>
                <td>
                  <span className="status status-good">Round</span>
                </td>
                <td>Security round completed — all clear</td>
                <td>3/O Park</td>
                <td>Level 1</td>
                <td>
                  <button className="btn btn-sm btn-outline">View</button>
                </td>
              </tr>
              <tr>
                <td>17-Jun 15:00</td>
                <td>
                  <span className="status status-info">Declaration</span>
                </td>
                <td>DoS exchanged with Busan Port Facility</td>
                <td>Master Anderson</td>
                <td>Level 1</td>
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

export default SecurityLogScreen;
