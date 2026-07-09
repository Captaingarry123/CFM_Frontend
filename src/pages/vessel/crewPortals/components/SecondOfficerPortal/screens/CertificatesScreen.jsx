import React from 'react';

const CertificatesScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-certificate" style={{ color: 'var(--brand)' }}></i>
                      My Certificates
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['ct'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ct', 0)}>
                      Certificate List
                    </button>
                    <button type="button" className={`tb${(activeTabs['ct'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ct', 1)}>
                      Renewal Tracker
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['ct'] ?? 0) === 0 ? ' active' : ''}`} id="ct-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Certificate
                          </th>
                          <th>
                            Number
                          </th>
                          <th>
                            Issued
                          </th>
                          <th>
                            Expiry
                          </th>
                          <th>
                            Issuing Authority
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            COC — Officer in Charge of Watch
                          </td>
                          <td>
                            NK-2024-0245
                          </td>
                          <td>
                            15 Mar 2022
                          </td>
                          <td>
                            14 Mar 2027
                          </td>
                          <td>
                            India MMD
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            GMDSS GOC
                          </td>
                          <td>
                            GOC-2024-1122
                          </td>
                          <td>
                            10 Jan 2022
                          </td>
                          <td>
                            09 Jan 2027
                          </td>
                          <td>
                            India MMD
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medical First Aid (STCW)
                          </td>
                          <td>
                            MFA-2023-0089
                          </td>
                          <td>
                            20 Jun 2023
                          </td>
                          <td>
                            19 Jun 2028
                          </td>
                          <td>
                            India MMD
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medical Care (STCW)
                          </td>
                          <td>
                            MC-2023-0077
                          </td>
                          <td>
                            22 Jun 2023
                          </td>
                          <td>
                            21 Jun 2028
                          </td>
                          <td>
                            India MMD
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Basic Safety Training (STCW)
                          </td>
                          <td>
                            BST-2020-0456
                          </td>
                          <td>
                            01 May 2020
                          </td>
                          <td>
                            30 Apr 2025
                          </td>
                          <td>
                            India MMD
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            SSO Certificate
                          </td>
                          <td>
                            SSO-2023-0034
                          </td>
                          <td>
                            15 Aug 2023
                          </td>
                          <td>
                            14 Aug 2028
                          </td>
                          <td>
                            India MMD
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ECDIS (Type Specific — Furuno)
                          </td>
                          <td>
                            ECDIS-F-2024-112
                          </td>
                          <td>
                            01 Feb 2024
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            Furuno Academy
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Seaman Book
                          </td>
                          <td>
                            CDC-IND-2020-4567
                          </td>
                          <td>
                            15 May 2020
                          </td>
                          <td>
                            14 May 2030
                          </td>
                          <td>
                            India MMD
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Passport
                          </td>
                          <td>
                            T1234567
                          </td>
                          <td>
                            20 Jul 2022
                          </td>
                          <td>
                            19 Jul 2032
                          </td>
                          <td>
                            India
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['ct'] ?? 0) === 1 ? ' active' : ''}`} id="ct-1">
                    <div className="alert-box alert-success">
                      <i className="fa-solid fa-check-circle"></i>
                      <strong>
                        All Clear:
                      </strong>
                      No certificates expiring within 90 days.
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Certificate
                          </th>
                          <th>
                            Expiry
                          </th>
                          <th>
                            Days Remaining
                          </th>
                          <th>
                            Action Required
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Basic Safety Training
                          </td>
                          <td>
                            30 Apr 2025
                          </td>
                          <td>
                            320
                          </td>
                          <td>
                            Renewal course 3 months prior
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            COC — OOW
                          </td>
                          <td>
                            14 Mar 2027
                          </td>
                          <td>
                            1,004
                          </td>
                          <td>
                            None
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            GMDSS GOC
                          </td>
                          <td>
                            09 Jan 2027
                          </td>
                          <td>
                            940
                          </td>
                          <td>
                            None
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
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

export default CertificatesScreen;
