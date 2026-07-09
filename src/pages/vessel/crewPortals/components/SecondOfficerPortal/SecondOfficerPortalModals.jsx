import React from 'react';

const SecondOfficerPortalModals = ({ activeModal }) => (
  <>
        <div className={`modal${activeModal === 'm-confirm' ? ' active' : ''}`} id="m-confirm">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-check-circle" style={{ color: 'var(--gn)' }}></i>
              Confirm Action
            </h3>
            <p>
              Are you sure you want to proceed with this action?
            </p>
            <div className="form-actions" style={{ marginTop: '16px' }}>
              <button className="btn btn-primary">
                <i className="fa-solid fa-check"></i>
                Confirm
              </button>
              <button className="btn btn-outline">
                <i className="fa-solid fa-times"></i>
                Cancel
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${activeModal === 'm-success' ? ' active' : ''}`} id="m-success">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <div style={{ textAlign: 'center', padding: '30px 0' }}>
              <i className="fa-solid fa-circle-check" style={{ fontSize: '48px', color: 'var(--gn)' }}></i>
              <h3 style={{ marginTop: '16px' }}>
                Success!
              </h3>
              <p style={{ color: 'var(--text2)', marginTop: '8px' }}>
                Your record has been saved successfully.
              </p>
              <button className="btn btn-primary" style={{ marginTop: '20px' }}>
                OK
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${activeModal === 'm-viewcrew' ? ' active' : ''}`} id="m-viewcrew">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-user" style={{ color: 'var(--brand)' }}></i>
              Crew Member Details
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Name
                </label>
                <input type="text" value="AB Singh" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Rank
                </label>
                <input type="text" value="Able Seaman" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Nationality
                </label>
                <input type="text" value="Indian" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Watch
                </label>
                <input type="text" value="1200-1600 / 0000-0400" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Joined
                </label>
                <input type="text" value="10 May 2024" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Contract Expiry
                </label>
                <input type="text" value="10 Nov 2024" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Certificates
                </label>
                <input type="text" value="All valid" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Medical Fitness
                </label>
                <input type="text" value="Fit — valid until Mar 2025" readOnly />
              </div>
            </div>
            <div className="form-actions" style={{ marginTop: '16px' }}>
              <button className="btn btn-outline">
                Close
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${activeModal === 'm-emergency' ? ' active' : ''}`} id="m-emergency">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-exclamation-triangle" style={{ color: 'var(--rd)' }}></i>
              Emergency Contacts
            </h3>
            <table>
              <thead>
                <tr>
                  <th>
                    Contact
                  </th>
                  <th>
                    Name / Organization
                  </th>
                  <th>
                    Phone / Email
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    DPA
                  </td>
                  <td>
                    Capt. Anderson — DPA Office
                  </td>
                  <td>
                    +65 9123 4567
                  </td>
                </tr>
                <tr>
                  <td>
                    Marine Superintendent
                  </td>
                  <td>
                    Capt. Williams
                  </td>
                  <td>
                    +65 9234 5678
                  </td>
                </tr>
                <tr>
                  <td>
                    TMAS (Medical)
                  </td>
                  <td>
                    CIRM Rome
                  </td>
                  <td>
                    +39 06 5923 3333
                  </td>
                </tr>
                <tr>
                  <td>
                    P&I Club
                  </td>
                  <td>
                    West of England P&I
                  </td>
                  <td>
                    +44 20 7716 6000
                  </td>
                </tr>
                <tr>
                  <td>
                    SAR Authority
                  </td>
                  <td>
                    Korea Coast Guard (MRCC Busan)
                  </td>
                  <td>
                    VHF Ch 16 / +82 51 999 3333
                  </td>
                </tr>
                <tr>
                  <td>
                    Port Agent (Busan)
                  </td>
                  <td>
                    Korea Marine Services
                  </td>
                  <td>
                    +82 51 462 1234
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="form-actions" style={{ marginTop: '16px' }}>
              <button className="btn btn-outline">
                Close
              </button>
            </div>
          </div>
        </div>
  </>
);

export default SecondOfficerPortalModals;
