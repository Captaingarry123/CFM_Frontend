import React from 'react';

const CrewProfileScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-id-card" style={{ color: 'var(--bl)' }}></i>
                        Crew Profile — C/O S. Raghavan
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-s tbtn-sm">
                          <i className="fa-solid fa-arrow-left"></i>
                          Back to List
                        </button>
                      </div>
                    </div>
                    <div style={{ padding: '20px', display: 'grid', gridTemplateColumns: '200px 1fr', gap: '20px' }}>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'linear-gradient(135deg,var(--brand),var(--brand-light))', margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '36px', fontWeight: '700' }}>
                          SR
                        </div>
                        <h4>
                          S. Raghavan
                        </h4>
                        <div style={{ fontSize: '12px', color: 'var(--text2)' }}>
                          Chief Officer
                        </div>
                        <div style={{ marginTop: '8px' }}>
                          <span className="b gn">
                            Active — On Board
                          </span>
                        </div>
                        <div style={{ marginTop: '12px', fontSize: '12px', textAlign: 'left' }}>
                          <div style={{ padding: '4px 0', borderBottom: '1px solid #f0f0f0' }}>
                            <strong>
                              Nationality:
                            </strong>
                            Indian
                          </div>
                          <div style={{ padding: '4px 0', borderBottom: '1px solid #f0f0f0' }}>
                            <strong>
                              CDC:
                            </strong>
                            CHN-33210
                          </div>
                          <div style={{ padding: '4px 0', borderBottom: '1px solid #f0f0f0' }}>
                            <strong>
                              Passport:
                            </strong>
                            T7654321
                          </div>
                          <div style={{ padding: '4px 0', borderBottom: '1px solid #f0f0f0' }}>
                            <strong>
                              Joined:
                            </strong>
                            Apr 2, 2026
                          </div>
                          <div style={{ padding: '4px 0', borderBottom: '1px solid #f0f0f0' }}>
                            <strong>
                              Contract End:
                            </strong>
                            Oct 1, 2026
                          </div>
                          <div style={{ padding: '4px 0' }}>
                            <strong>
                              Months OB:
                            </strong>
                            2.0
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="tabs" style={{ padding: '0' }}>
                          <button type="button" className={`tb${(activeTabs['cp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('cp', 0)}>
                            Certificates
                          </button>
                          <button type="button" className={`tb${(activeTabs['cp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('cp', 1)}>
                            Experience
                          </button>
                          <button type="button" className={`tb${(activeTabs['cp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('cp', 2)}>
                            Appraisal
                          </button>
                          <button type="button" className={`tb${(activeTabs['cp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('cp', 3)}>
                            Master's Notes
                          </button>
                        </div>
                        <div className={`tp${(activeTabs['cp'] ?? 0) === 0 ? ' active' : ''}`} id="cp-0">
                          <table className="tbl"><tbody>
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
                                Status
                              </th>
                            </tr>
                            <tr>
                              <td>
                                COC — Chief Mate Unlimited
                              </td>
                              <td>
                                IND-CM-44521
                              </td>
                              <td>
                                Jan 2022
                              </td>
                              <td>
                                Jan 2027
                              </td>
                              <td>
                                <span className="b gn">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                GMDSS — GOC
                              </td>
                              <td>
                                GOC-8810
                              </td>
                              <td>
                                Mar 2023
                              </td>
                              <td>
                                Mar 2028
                              </td>
                              <td>
                                <span className="b gn">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Medical Certificate
                              </td>
                              <td>
                                MED-2026-112
                              </td>
                              <td>
                                Mar 2026
                              </td>
                              <td>
                                Mar 2028
                              </td>
                              <td>
                                <span className="b gn">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Flag Endorsement (Marshall Is.)
                              </td>
                              <td>
                                MI-FE-33421
                              </td>
                              <td>
                                Feb 2026
                              </td>
                              <td>
                                Feb 2027
                              </td>
                              <td>
                                <span className="b gn">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Advanced Fire Fighting
                              </td>
                              <td>
                                AFF-5540
                              </td>
                              <td>
                                Aug 2023
                              </td>
                              <td>
                                Aug 2028
                              </td>
                              <td>
                                <span className="b gn">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                ECDIS Type Specific
                              </td>
                              <td>
                                ECDIS-7721
                              </td>
                              <td>
                                Nov 2024
                              </td>
                              <td>
                                N/A
                              </td>
                              <td>
                                <span className="b gn">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Tanker Familiarization
                              </td>
                              <td>
                                TF-2200
                              </td>
                              <td>
                                Jun 2021
                              </td>
                              <td>
                                N/A
                              </td>
                              <td>
                                <span className="b gn">
                                  Valid
                                </span>
                              </td>
                            </tr>
                          </tbody></table>
                        </div>
                        <div className={`tp${(activeTabs['cp'] ?? 0) === 1 ? ' active' : ''}`} id="cp-1">
                          <h4 style={{ marginBottom: '10px' }}>
                            Sea Service Record
                          </h4>
                          <table className="tbl"><tbody>
                            <tr>
                              <th>
                                Vessel
                              </th>
                              <th>
                                Type
                              </th>
                              <th>
                                Rank
                              </th>
                              <th>
                                From
                              </th>
                              <th>
                                To
                              </th>
                              <th>
                                Duration
                              </th>
                            </tr>
                            <tr>
                              <td>
                                MV DexCentral Pioneer
                              </td>
                              <td>
                                Oil Tanker
                              </td>
                              <td>
                                Chief Officer
                              </td>
                              <td>
                                Apr 2026
                              </td>
                              <td>
                                Present
                              </td>
                              <td>
                                2.0 mo
                              </td>
                            </tr>
                            <tr>
                              <td>
                                MT Ocean Star
                              </td>
                              <td>
                                Chemical Tanker
                              </td>
                              <td>
                                Chief Officer
                              </td>
                              <td>
                                Aug 2025
                              </td>
                              <td>
                                Feb 2026
                              </td>
                              <td>
                                6.0 mo
                              </td>
                            </tr>
                            <tr>
                              <td>
                                MV Sea Dragon
                              </td>
                              <td>
                                Bulk Carrier
                              </td>
                              <td>
                                2nd Officer
                              </td>
                              <td>
                                Jan 2024
                              </td>
                              <td>
                                Jul 2025
                              </td>
                              <td>
                                6.0 mo
                              </td>
                            </tr>
                          </tbody></table>
                        </div>
                        <div className={`tp${(activeTabs['cp'] ?? 0) === 2 ? ' active' : ''}`} id="cp-2">
                          <h4 style={{ marginBottom: '10px' }}>
                            Performance Appraisal
                          </h4>
                          <div className="form-row">
                            <div className="fi">
                              <label>
                                Appraisal Period
                              </label>
                              <input type="text" defaultValue="Apr 2026 — Jun 2026" />
                            </div>
                            <div className="fi">
                              <label>
                                Overall Rating
                              </label>
                              <select defaultValue={"Very Good"}>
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
                          </div>
                          <table className="tbl"><tbody>
                            <tr>
                              <th>
                                Competency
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
                                Navigation & Watchkeeping
                              </td>
                              <td>
                                <span className="b gn">
                                  Excellent
                                </span>
                              </td>
                              <td>
                                Thorough passage planning, good situational awareness
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Cargo Operations
                              </td>
                              <td>
                                <span className="b gn">
                                  Very Good
                                </span>
                              </td>
                              <td>
                                Efficient cargo calculations, good stability knowledge
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Safety Leadership
                              </td>
                              <td>
                                <span className="b gn">
                                  Very Good
                                </span>
                              </td>
                              <td>
                                Proactive in safety drills, good toolbox talk quality
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Team Management
                              </td>
                              <td>
                                <span className="b gn">
                                  Very Good
                                </span>
                              </td>
                              <td>
                                Good rapport with deck crew
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Maintenance & Housekeeping
                              </td>
                              <td>
                                <span className="b bl">
                                  Good
                                </span>
                              </td>
                              <td>
                                Deck maintenance plan on track
                              </td>
                            </tr>
                          </tbody></table>
                          <div className="form-row" style={{ marginTop: '14px' }}>
                            <div className="fi" style={{ gridColumn: '1/-1' }}>
                              <label>
                                Master's Remarks
                              </label>
                              <textarea placeholder="Enter your overall assessment..." defaultValue={"Reliable officer with strong navigation skills. Recommended for continued employment. Ready for promotion assessment within 12 months."} />
                            </div>
                          </div>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button type="button" className="tbtn tbtn-p">
                              <i className="fa-solid fa-save"></i>
                              Save Appraisal
                            </button>
                            <button type="button" className="tbtn tbtn-s">
                              Submit to Shore
                            </button>
                          </div>
                        </div>
                        <div className={`tp${(activeTabs['cp'] ?? 0) === 3 ? ' active' : ''}`} id="cp-3">
                          <h4 style={{ marginBottom: '10px' }}>
                            Master's Private Notes
                          </h4>
                          <div className="info-bar" style={{ background: '#FFF3E0', borderColor: '#FF9800' }}>
                            <i className="fa-solid fa-lock" style={{ color: '#E65100' }}></i>
                            These notes are private and visible only to the Master. They are NOT shared with shore office or the crew member.
                          </div>
                          <div className="form-row">
                            <div className="fi" style={{ gridColumn: '1/-1' }}>
                              <label>
                                Notes
                              </label>
                              <textarea rows="6" placeholder="Enter private observations..." defaultValue={"Good officer overall. Needs to improve communication during cargo operations — sometimes assumes deck crew understood instructions without confirming. Discussed this informally. Will monitor."} />
                            </div>
                          </div>
                          <div className="form-row">
                            <div className="fi">
                              <label>
                                Recommend for Re-employment?
                              </label>
                              <select defaultValue={"Yes — Recommended"}>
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
                                Promotion Ready?
                              </label>
                              <select defaultValue={"Within 12 Months"}>
                                <option>
                                  Not Yet
                                </option>
                                <option>
                                  Within 12 Months
                                </option>
                                <option>
                                  Ready Now
                                </option>
                              </select>
                            </div>
                          </div>
                          <button type="button" className="tbtn tbtn-p">
                            <i className="fa-solid fa-save"></i>
                            Save Notes
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
    </>
  );
};

export default CrewProfileScreen;
