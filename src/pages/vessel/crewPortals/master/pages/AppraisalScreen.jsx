import React from 'react';

const AppraisalScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-star-half-stroke" style={{ color: 'var(--yl)' }}></i>
                        Crew Appraisal & Recommendations
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['apr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('apr', 0)}>
                        Appraisal Overview
                      </button>
                      <button type="button" className={`tb${(activeTabs['apr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('apr', 1)}>
                        Write Appraisal
                      </button>
                      <button type="button" className={`tb${(activeTabs['apr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('apr', 2)}>
                        Promotion Recommendations
                      </button>
                      <button type="button" className={`tb${(activeTabs['apr'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('apr', 3)}>
                        Appraisal History
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['apr'] ?? 0) === 0 ? ' active' : ''}`} id="apr-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Crew Appraisal Status — Current Contract Period
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Crew
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Months OB
                          </th>
                          <th>
                            Mid-Contract
                          </th>
                          <th>
                            End-Contract
                          </th>
                          <th>
                            Overall Rating
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            S. Raghavan
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            2.0
                          </td>
                          <td>
                            <span className="b yl">
                              Due Aug
                            </span>
                          </td>
                          <td>
                            <span className="b gy">
                              Oct
                            </span>
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Start
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            K. Tanaka
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            4.8
                          </td>
                          <td>
                            <span className="b gn">
                              Done
                            </span>
                          </td>
                          <td>
                            <span className="b yl">
                              Due Jul
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Very Good
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Write
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            R. Fernandez
                          </td>
                          <td>
                            3/O
                          </td>
                          <td>
                            1.1
                          </td>
                          <td>
                            <span className="b gy">
                              Aug
                            </span>
                          </td>
                          <td>
                            <span className="b gy">
                              Nov
                            </span>
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Start
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            P. Rajendra
                          </td>
                          <td>
                            C/E
                          </td>
                          <td>
                            5.8
                          </td>
                          <td>
                            <span className="b gn">
                              Done
                            </span>
                          </td>
                          <td>
                            <span className="b rd">
                              Due Now
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Excellent
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Complete
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            M. Hassan
                          </td>
                          <td>
                            2/E
                          </td>
                          <td>
                            3.4
                          </td>
                          <td>
                            <span className="b yl">
                              Due Jun
                            </span>
                          </td>
                          <td>
                            <span className="b gy">
                              Aug
                            </span>
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Write
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            B. Osei
                          </td>
                          <td>
                            Bosun
                          </td>
                          <td>
                            5.0
                          </td>
                          <td>
                            <span className="b gn">
                              Done
                            </span>
                          </td>
                          <td>
                            <span className="b yl">
                              Due Jul
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Write
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['apr'] ?? 0) === 1 ? ' active' : ''}`} id="apr-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Write Crew Appraisal
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Crew Member
                          </label>
                          <select>
                            <option>
                              Select crew...
                            </option>
                            <option>
                              C/O S. Raghavan
                            </option>
                            <option>
                              2/O K. Tanaka
                            </option>
                            <option>
                              3/O R. Fernandez
                            </option>
                            <option>
                              C/E P. Rajendra
                            </option>
                            <option>
                              2/E M. Hassan
                            </option>
                            <option>
                              3/E A. Petrov
                            </option>
                            <option>
                              ETO J. Santos
                            </option>
                            <option>
                              Bosun B. Osei
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Appraisal Type
                          </label>
                          <select>
                            <option>
                              Mid-Contract
                            </option>
                            <option>
                              End-of-Contract
                            </option>
                            <option>
                              Special (Early Termination)
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Period From
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fi">
                          <label>
                            Period To
                          </label>
                          <input type="date" defaultValue="2026-06-03" />
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px' }}>
                        Competency Ratings
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Competency Area
                          </th>
                          <th>
                            Rating
                          </th>
                          <th>
                            Comments
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Professional Knowledge & Skills
                          </td>
                          <td>
                            <select>
                              <option>
                                Outstanding
                              </option>
                              <option>
                                Very Good
                              </option>
                              <option>
                                Good
                              </option>
                              <option>
                                Satisfactory
                              </option>
                              <option>
                                Below Average
                              </option>
                            </select>
                          </td>
                          <td>
                            <input type="text" placeholder="Comments..." />
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Safety Awareness & Compliance
                          </td>
                          <td>
                            <select>
                              <option>
                                Outstanding
                              </option>
                              <option>
                                Very Good
                              </option>
                              <option>
                                Good
                              </option>
                              <option>
                                Satisfactory
                              </option>
                              <option>
                                Below Average
                              </option>
                            </select>
                          </td>
                          <td>
                            <input type="text" placeholder="Comments..." />
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Teamwork & Communication
                          </td>
                          <td>
                            <select>
                              <option>
                                Outstanding
                              </option>
                              <option>
                                Very Good
                              </option>
                              <option>
                                Good
                              </option>
                              <option>
                                Satisfactory
                              </option>
                              <option>
                                Below Average
                              </option>
                            </select>
                          </td>
                          <td>
                            <input type="text" placeholder="Comments..." />
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Leadership (if applicable)
                          </td>
                          <td>
                            <select>
                              <option>
                                Outstanding
                              </option>
                              <option>
                                Very Good
                              </option>
                              <option>
                                Good
                              </option>
                              <option>
                                Satisfactory
                              </option>
                              <option>
                                Below Average
                              </option>
                              <option>
                                N/A
                              </option>
                            </select>
                          </td>
                          <td>
                            <input type="text" placeholder="Comments..." />
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Reliability & Discipline
                          </td>
                          <td>
                            <select>
                              <option>
                                Outstanding
                              </option>
                              <option>
                                Very Good
                              </option>
                              <option>
                                Good
                              </option>
                              <option>
                                Satisfactory
                              </option>
                              <option>
                                Below Average
                              </option>
                            </select>
                          </td>
                          <td>
                            <input type="text" placeholder="Comments..." />
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Maintenance & Housekeeping
                          </td>
                          <td>
                            <select>
                              <option>
                                Outstanding
                              </option>
                              <option>
                                Very Good
                              </option>
                              <option>
                                Good
                              </option>
                              <option>
                                Satisfactory
                              </option>
                              <option>
                                Below Average
                              </option>
                            </select>
                          </td>
                          <td>
                            <input type="text" placeholder="Comments..." />
                          </td>
                        </tr>
                      </tbody></table>
                      <div className="form-row" style={{ marginTop: '14px' }}>
                        <div className="fi">
                          <label>
                            Overall Rating
                          </label>
                          <select>
                            <option>
                              Outstanding
                            </option>
                            <option>
                              Very Good
                            </option>
                            <option>
                              Good
                            </option>
                            <option>
                              Satisfactory
                            </option>
                            <option>
                              Below Average
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Recommend for Re-employment?
                          </label>
                          <select>
                            <option>
                              Yes — Strongly Recommended
                            </option>
                            <option>
                              Yes — Recommended
                            </option>
                            <option>
                              Yes — With Conditions
                            </option>
                            <option>
                              Not Recommended
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Ready for Promotion?
                          </label>
                          <select>
                            <option>
                              Not Yet
                            </option>
                            <option>
                              Within 12 Months
                            </option>
                            <option>
                              Ready Now
                            </option>
                            <option>
                              Already Qualified
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Master's Detailed Remarks
                          </label>
                          <textarea rows="4" placeholder="Provide detailed assessment of the crew member's performance..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-save"></i>
                          Save Appraisal
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-paper-plane"></i>
                          Submit to Shore
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-print"></i>
                          Print
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['apr'] ?? 0) === 2 ? ' active' : ''}`} id="apr-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Promotion Recommendations to Shore Office
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Crew
                          </th>
                          <th>
                            Current Rank
                          </th>
                          <th>
                            Recommended For
                          </th>
                          <th>
                            Sea Service
                          </th>
                          <th>
                            Master's Assessment
                          </th>
                          <th>
                            Submitted
                          </th>
                          <th>
                            Shore Response
                          </th>
                        </tr>
                        <tr>
                          <td>
                            S. Raghavan
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            8 yrs as C/O
                          </td>
                          <td>
                            <span className="b gn">
                              Ready within 12 months
                            </span>
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                        </tr>
                        <tr>
                          <td>
                            K. Tanaka
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            Chief Officer
                          </td>
                          <td>
                            4 yrs as 2/O
                          </td>
                          <td>
                            <span className="b gn">
                              Ready Now
                            </span>
                          </td>
                          <td>
                            May 2026
                          </td>
                          <td>
                            <span className="b bl">
                              Under Review
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            M. Hassan
                          </td>
                          <td>
                            2/E
                          </td>
                          <td>
                            Chief Engineer
                          </td>
                          <td>
                            5 yrs as 2/E
                          </td>
                          <td>
                            <span className="b yl">
                              Within 12 months
                            </span>
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Submit Promotion Recommendation
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Crew Member
                          </label>
                          <select>
                            <option>
                              Select crew...
                            </option>
                            <option>
                              C/O S. Raghavan
                            </option>
                            <option>
                              2/O K. Tanaka
                            </option>
                            <option>
                              2/E M. Hassan
                            </option>
                            <option>
                              3/O R. Fernandez
                            </option>
                            <option>
                              3/E A. Petrov
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Recommended For
                          </label>
                          <select>
                            <option>
                              Next Senior Rank
                            </option>
                            <option>
                              Same Rank — Larger Vessel
                            </option>
                            <option>
                              Specialized Role
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Readiness
                          </label>
                          <select>
                            <option>
                              Ready Now
                            </option>
                            <option>
                              Within 6 Months
                            </option>
                            <option>
                              Within 12 Months
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Master's Justification
                          </label>
                          <textarea placeholder="Provide detailed justification for promotion recommendation..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Recommendation
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['apr'] ?? 0) === 3 ? ' active' : ''}`} id="apr-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Appraisal History — All Crew
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Crew
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Rating
                          </th>
                          <th>
                            Re-employ
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            May 2026
                          </td>
                          <td>
                            K. Tanaka
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            Mid-Contract
                          </td>
                          <td>
                            <span className="b gn">
                              Very Good
                            </span>
                          </td>
                          <td>
                            Yes
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 2026
                          </td>
                          <td>
                            B. Osei
                          </td>
                          <td>
                            Bosun
                          </td>
                          <td>
                            Mid-Contract
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                          <td>
                            Yes
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Apr 2026
                          </td>
                          <td>
                            P. Rajendra
                          </td>
                          <td>
                            C/E
                          </td>
                          <td>
                            Mid-Contract
                          </td>
                          <td>
                            <span className="b gn">
                              Excellent
                            </span>
                          </td>
                          <td>
                            Yes — Strongly
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Apr 2026
                          </td>
                          <td>
                            M. Hassan
                          </td>
                          <td>
                            2/E
                          </td>
                          <td>
                            Familiarization
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                          <td>
                            Yes
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                  </div>
    </>
  );
};

export default AppraisalScreen;
