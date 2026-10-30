import React from 'react';

export function CollapsibleNotice({ children, className = "al al-i", style }) {
  const [isVisible, setIsVisible] = React.useState(false);

  return (
    <div className="collapsible-notice-wrapper" style={{ position: 'relative', overflow: 'visible', width: '100%' }}>
      <div 
        className={`${className} collapsible-notice-box ${isVisible ? 'expanded' : 'collapsed'}`} 
        style={{ 
          ...style,
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          gap: '12px'
        }}
      >
        <div className="notice-text-wrapper" style={{ flex: 1 }}>
          {children}
        </div>
        <button 
          type="button" 
          className="notice-collapse-btn"
          onClick={() => setIsVisible(false)}
          title="Collapse Notice"
          aria-label="Collapse Notice"
        >
          <i className="fa-solid fa-chevron-right"></i>
        </button>
      </div>

      {!isVisible && (
        <button 
          type="button" 
          className={`${className} notice-restore-btn`}
          onClick={() => setIsVisible(true)}
          title="Show Notice"
          aria-label="Show Notice"
        >
          <i className="fa-solid fa-chevron-left"></i>
          <i className="fa-solid fa-bell"></i>
        </button>
      )}
    </div>
  );
}


/**
 * DPA Portal modal bodies + chrome — aligned with DexCentral_DPA_Portal.html
 * @param {{ activeModal: string, closeModal: () => void, openModal: (id: string) => void }} props
 */
export function DPAPortalModalChrome({ activeModal, closeModal, openModal }) {
  if (!activeModal) return null;

  const hdr = (icon, title) => {
    const danger = activeModal === 'm-emergency';
    return (
      <div className="mhdr dpa-modal-mhdr">
        <h3 className="dpa-modal-mhdr-title">
          <span className={`dpa-modal-mhdr-icon${danger ? ' dpa-modal-mhdr-icon--danger' : ''}`} aria-hidden>
            <i className={`fa-solid ${icon}`}></i>
          </span>
          {title}
        </h3>
        <button type="button" className="dpa-modal-close" onClick={closeModal} aria-label="Close">
          <i className="fa-solid fa-times"></i>
        </button>
      </div>
    );
  };

  const foot = (children) => <div className="mfoot">{children}</div>;

  const cancel = <button type="button" className="tbtn" onClick={closeModal}>Cancel</button>;

  return (
    <div className="modal-overlay open" onClick={closeModal}>
      <div
        className={`modal show modal--dpa-themed${activeModal === 'm-risk' ? ' modal--dpa-risk-review' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        {activeModal === 'm-incident' && (
          <>
            <div className="mhdr dpa-modal-mhdr">
              <h3 className="dpa-modal-mhdr-title">
                <span className="dpa-modal-mhdr-icon" aria-hidden>
                  <i className="fa-solid fa-triangle-exclamation"></i>
                </span>
                Review &amp; Action Incident
              </h3>
              <button type="button" className="dpa-modal-close" onClick={closeModal} aria-label="Close">
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
            <div className="mbody">
              <div className="incident-review-banner" role="status">
                <i className="fa-solid fa-ship" aria-hidden></i>
                <p>
                  This incident was reported by the vessel. Review the details below and assign DPA actions.
                </p>
              </div>
              <div className="incident-review-readonly">
                <div className="fg">
                  <div className="fgroup">
                    <label>Incident ID</label>
                    <input className="fc" readOnly defaultValue="INC-2026-042" />
                  </div>
                  <div className="fgroup">
                    <label>Reported By (Vessel)</label>
                    <input className="fc" readOnly defaultValue="Master — MV Crystal Bay" />
                  </div>
                  <div className="fgroup">
                    <label>Incident Type</label>
                    <input className="fc" readOnly defaultValue="Navigation — Near Collision" />
                  </div>
                  <div className="fgroup">
                    <label>Severity</label>
                    <input className="fc" readOnly defaultValue="Serious" />
                  </div>
                  <div className="fgroup">
                    <label>Date &amp; Time</label>
                    <input className="fc" readOnly defaultValue="Apr 27, 2026 14:30 UTC" />
                  </div>
                  <div className="fgroup">
                    <label>Location</label>
                    <input className="fc" readOnly defaultValue="Port approach channel" />
                  </div>
                </div>
                <div className="fgroup incident-review-full">
                  <label>Vessel Description (read-only)</label>
                  <textarea
                    className="fc"
                    readOnly
                    rows={4}
                    defaultValue="Near collision during maneuvering in port approach channel. Outbound vessel crossed into inbound lane."
                  />
                </div>
              </div>
              <div className="incident-review-divider" />
              <div className="incident-review-dpa-heading">
                <i className="fa-solid fa-user-shield" aria-hidden></i>
                DPA Review &amp; Actions
              </div>
              <div className="incident-review-editable">
                <div className="fg">
                  <div className="fgroup">
                    <label>DPA Assessment *</label>
                    <select className="fc" defaultValue="">
                      <option value="">Select Action</option>
                      <option>Acknowledge — No Further Action</option>
                      <option>Request Additional Details from Vessel</option>
                      <option>Open Investigation</option>
                      <option>Raise NCR</option>
                      <option>Raise CAPA</option>
                      <option>Escalate to MD Director</option>
                      <option>Escalate to Safety Portal</option>
                      <option>Issue Fleet-Wide Safety Alert</option>
                    </select>
                  </div>
                  <div className="fgroup">
                    <label>Priority *</label>
                    <select className="fc" defaultValue="Critical — Immediate Action">
                      <option>Critical — Immediate Action</option>
                      <option>High — Within 24 Hours</option>
                      <option>Medium — Within 7 Days</option>
                      <option>Low — Next Review Cycle</option>
                    </select>
                  </div>
                  <div className="fgroup">
                    <label>Assign Investigation To</label>
                    <select className="fc" defaultValue="">
                      <option value="">Select Investigator</option>
                      <option>DPA — Capt. V. Krishnamurthy</option>
                      <option>Safety Supt. — Vikram Iyer</option>
                      <option>Safety Mgr. — Meera Patel</option>
                      <option>Safety Officer — Arun Pillai</option>
                      <option>External Investigator</option>
                    </select>
                  </div>
                  <div className="fgroup">
                    <label>Notify Portals</label>
                    <select className="fc" defaultValue="None">
                      <option>None</option>
                      <option>Safety Portal</option>
                      <option>QHSE Portal</option>
                      <option>Technical Portal</option>
                      <option>MD Director</option>
                      <option>HR Director (if crew-related)</option>
                      <option>Fleet Director</option>
                    </select>
                  </div>
                </div>
                <div className="fgroup incident-review-full">
                  <label>DPA Remarks *</label>
                  <textarea
                    className="fc"
                    rows={5}
                    placeholder="Enter DPA review notes, instructions, and required follow-up actions..."
                  />
                </div>
                <div className="fgroup incident-review-full" style={{ marginTop: 10 }}>
                  <label>Attach DPA Review Documents</label>
                  <input className="fc" type="file" multiple accept=".pdf,.jpg,.png,.docx" />
                </div>
              </div>
            </div>
            {foot(
              <>
                {cancel}
                <button type="button" className="tbtn success" onClick={closeModal}>
                  <i className="fa-solid fa-check"></i> Acknowledge
                </button>
                <button type="button" className="tbtn gold" onClick={() => openModal('m-investigate')}>
                  <i className="fa-solid fa-magnifying-glass"></i> Open Investigation
                </button>
                <button type="button" className="tbtn pri" onClick={closeModal}>
                  <i className="fa-solid fa-paper-plane"></i> Submit DPA Action
                </button>
              </>
            )}
          </>
        )}

        {activeModal === 'm-jsa-mooring' && (
          <>
            {hdr('fa-eye', 'Mooring Operations JSA')}
            <div className="mbody">
              <div className="al al-i">
                <i className="fa-solid fa-circle-info"></i>
                This is a preview modal. Wire it to your document store when ready.
              </div>
              <div className="fg">
                <div className="fgroup"><label>Document</label><input className="fc" readOnly defaultValue="Mooring Operations JSA" /></div>
                <div className="fgroup"><label>Revision</label><input className="fc" readOnly defaultValue="3.1" /></div>
                <div className="fgroup"><label>Applicable To</label><input className="fc" readOnly defaultValue="All vessels" /></div>
                <div className="fgroup"><label>Status</label><input className="fc" readOnly defaultValue="Published" /></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}>
                <label>Summary</label>
                <textarea className="fc" readOnly defaultValue="Hazard identification and control measures for mooring operations. Includes snap-back zones, PPE requirements, team briefing, and communication protocol." />
              </div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn pri" onClick={() => openModal('m-upload-doc')}><i className="fa-solid fa-upload"></i> Upload New Revision</button></>)}
          </>
        )}

        {activeModal === 'm-jsa-enclosed' && (
          <>
            {hdr('fa-eye', 'Enclosed Space Entry JSA')}
            <div className="mbody">
              <div className="al al-i">
                <i className="fa-solid fa-circle-info"></i>
                This is a preview modal. Wire it to your document store when ready.
              </div>
              <div className="fg">
                <div className="fgroup"><label>Document</label><input className="fc" readOnly defaultValue="Enclosed Space Entry JSA" /></div>
                <div className="fgroup"><label>Revision</label><input className="fc" readOnly defaultValue="2.4" /></div>
                <div className="fgroup"><label>Applicable To</label><input className="fc" readOnly defaultValue="All vessels" /></div>
                <div className="fgroup"><label>Status</label><input className="fc" readOnly defaultValue="Published" /></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}>
                <label>Summary</label>
                <textarea className="fc" readOnly defaultValue="Covers permit-to-work, atmosphere testing, standby man, rescue equipment readiness, and entry communication controls." />
              </div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn pri" onClick={() => openModal('m-upload-doc')}><i className="fa-solid fa-upload"></i> Upload New Revision</button></>)}
          </>
        )}

        {activeModal === 'm-jsa-hotwork' && (
          <>
            {hdr('fa-eye', 'Hot Work JSA')}
            <div className="mbody">
              <div className="al al-i">
                <i className="fa-solid fa-circle-info"></i>
                This is a preview modal. Wire it to your document store when ready.
              </div>
              <div className="fg">
                <div className="fgroup"><label>Document</label><input className="fc" readOnly defaultValue="Hot Work JSA" /></div>
                <div className="fgroup"><label>Revision</label><input className="fc" readOnly defaultValue="2.0" /></div>
                <div className="fgroup"><label>Applicable To</label><input className="fc" readOnly defaultValue="All vessels" /></div>
                <div className="fgroup"><label>Status</label><input className="fc" readOnly defaultValue="Published" /></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}>
                <label>Summary</label>
                <textarea className="fc" readOnly defaultValue="Includes hot work permit, fire watch, gas testing requirements, isolation, and firefighting readiness checks." />
              </div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn pri" onClick={() => openModal('m-upload-doc')}><i className="fa-solid fa-upload"></i> Upload New Revision</button></>)}
          </>
        )}

        {activeModal === 'm-jsa-heli' && (
          <>
            {hdr('fa-eye', 'Helicopter Operations JSA')}
            <div className="mbody">
              <div className="al al-i">
                <i className="fa-solid fa-circle-info"></i>
                This is a preview modal. Wire it to your document store when ready.
              </div>
              <div className="fg">
                <div className="fgroup"><label>Document</label><input className="fc" readOnly defaultValue="Helicopter Operations JSA" /></div>
                <div className="fgroup"><label>Revision</label><input className="fc" readOnly defaultValue="1.2" /></div>
                <div className="fgroup"><label>Applicable To</label><input className="fc" readOnly defaultValue="Offshore vessels" /></div>
                <div className="fgroup"><label>Status</label><input className="fc" readOnly defaultValue="Published" /></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}>
                <label>Summary</label>
                <textarea className="fc" readOnly defaultValue="Operational controls for helicopter landing operations including deck readiness, communications, exclusion zones, and emergency response." />
              </div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn pri" onClick={() => openModal('m-upload-doc')}><i className="fa-solid fa-upload"></i> Upload New Revision</button></>)}
          </>
        )}

        {activeModal === 'm-ncr' && (
          <>
            {hdr('fa-circle-exclamation', 'Raise Non-Conformity (NCR)')}
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Vessel *</label><select className="fc" defaultValue=""><option value="">Select</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option><option>Company-wide</option></select></div>
                <div className="fgroup"><label>ISM Code Element *</label><select className="fc" defaultValue=""><option value="">Select</option><option>1 - General</option><option>2 - Safety Policy</option><option>3 - Company Responsibility</option><option>4 - DPA</option><option>5 - Master&apos;s Responsibility</option><option>6 - Resources & Personnel</option><option>7 - Shipboard Operations</option><option>8 - Emergency Preparedness</option><option>9 - Reports & Analysis</option><option>10 - Maintenance</option><option>11 - Documentation</option><option>12 - Verification & Review</option></select></div>
                <div className="fgroup"><label>Source *</label><select className="fc" defaultValue=""><option>Internal Audit</option><option>External Audit</option><option>PSC Inspection</option><option>Incident Investigation</option><option>QHSE Audit</option><option>Vessel Report</option><option>DPA Inspection</option></select></div>
                <div className="fgroup"><label>Severity *</label><select className="fc" defaultValue=""><option>Observation</option><option>Minor NC</option><option>Major NC</option></select></div>
                <div className="fgroup"><label>Due Date for Closure *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Assigned To *</label><select className="fc" defaultValue=""><option>Vessel Master</option><option>Chief Officer</option><option>Chief Engineer</option><option>Safety Officer</option><option>Safety Superintendent</option><option>Technical Superintendent</option><option>Safety Manager</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>NCR Description *</label><textarea className="fc" placeholder="Describe the non-conformity in detail..." style={{ minHeight: 100 }} /></div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>Root Cause (if known)</label><textarea className="fc" placeholder="Preliminary root cause analysis..." /></div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>Proposed Corrective Action</label><textarea className="fc" placeholder="Recommended corrective actions..." /></div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>Evidence / Attachments</label><input className="fc" type="file" multiple accept=".pdf,.jpg,.png" /></div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn pri" onClick={closeModal}><i className="fa-solid fa-check"></i> Raise NCR</button></>)}
          </>
        )}

        {activeModal === 'm-drill' && (
          <>
            {hdr('fa-clipboard-list', 'Issue Drill Directive')}
            <div className="mbody">
              <CollapsibleNotice className="al al-i" style={{ marginBottom: 14 }}><i className="fa-solid fa-bullhorn"></i> Issue a directive to vessel(s) to conduct specific drills. The vessel Master will schedule and execute the drill, and report completion back to DPA.</CollapsibleNotice>
              <div className="fg">
                <div className="fgroup"><label>Drill Type Required *</label><select className="fc" defaultValue=""><option value="">Select</option><option>Abandon Ship</option><option>Fire</option><option>Man Overboard</option><option>Oil Spill Response</option><option>Enclosed Space Rescue</option><option>Security (ISPS)</option><option>Cargo Emergency</option><option>Collision / Grounding</option><option>Medical Emergency</option><option>Combined Emergency</option></select></div>
                <div className="fgroup"><label>Target Vessel(s) *</label><select className="fc" defaultValue=""><option value="">Select</option><option>All Fleet Vessels</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select></div>
                <div className="fgroup"><label>Complete By Date *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Reason for Directive *</label><select className="fc" defaultValue=""><option value="">Select</option><option>SOLAS Compliance Gap</option><option>Post-Incident Follow-up</option><option>Audit Finding</option><option>Fleet-Wide Safety Campaign</option><option>Seasonal/Regional Requirement</option><option>Company Policy</option><option>DPA Discretion</option></select></div>
                <div className="fgroup"><label>Regulation Reference</label><select className="fc" defaultValue=""><option>SOLAS III/19.3</option><option>MARPOL / SOPEP</option><option>ISPS Code</option><option>MSC.1/Circ.1401</option><option>ISM Code</option><option>Company Policy</option></select></div>
                <div className="fgroup"><label>Priority</label><select className="fc" defaultValue=""><option>Normal</option><option>Urgent — Within 48 Hours</option><option>Routine — Next Port Call</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>Scenario / Special Instructions *</label><textarea className="fc" placeholder="Describe the drill scenario, objectives, and any specific requirements the vessel must follow..." style={{ minHeight: 100 }} /></div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>Reporting Requirements</label><textarea className="fc" placeholder="What the vessel must report back (e.g., completion time, crew participation, lessons learned)..." /></div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn pri" onClick={closeModal}><i className="fa-solid fa-paper-plane"></i> Issue Directive to Vessel</button></>)}
          </>
        )}

        {activeModal === 'm-audit' && (
          <>
            {hdr('fa-magnifying-glass', 'Plan Audit')}
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Audit Type *</label><select className="fc" defaultValue=""><option value="">Select</option><option>Internal ISM Audit</option><option>Internal Safety Audit</option><option>Pre-PSC Readiness Audit</option><option>Pre-Vetting (SIRE/CDI)</option><option>Environmental Audit</option><option>ISPS Security Audit</option></select></div>
                <div className="fgroup"><label>Scope *</label><select className="fc" defaultValue=""><option>Full ISM (all elements)</option><option>ISM Elements 1-6</option><option>ISM Elements 7-12</option><option>Safety Equipment</option><option>Navigation</option><option>Environmental</option><option>Custom</option></select></div>
                <div className="fgroup"><label>Vessel *</label><select className="fc" defaultValue=""><option value="">Select</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option><option>Company (Shore)</option></select></div>
                <div className="fgroup"><label>Lead Auditor *</label><select className="fc" defaultValue=""><option>Suresh Menon (DPA)</option><option>James Wilson (Safety Mgr)</option><option>Priya Sharma (QHSE Mgr)</option><option>David Chen (Safety Supt)</option><option>External Auditor</option></select></div>
                <div className="fgroup"><label>Scheduled Date *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Duration (days)</label><input className="fc" type="number" placeholder="2" /></div>
                <div className="fgroup"><label>Port / Location</label><input className="fc" placeholder="e.g., Singapore, At Sea" /></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>Audit Objectives</label><textarea className="fc" placeholder="Specific objectives and focus areas..." /></div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>Checklist Template</label><select className="fc" defaultValue=""><option>Standard ISM Audit Checklist</option><option>SIRE VIQ Checklist</option><option>CDI Checklist</option><option>PSC Readiness Checklist</option><option>Custom</option></select></div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn pri" onClick={closeModal}><i className="fa-solid fa-calendar-plus"></i> Plan Audit</button></>)}
          </>
        )}

        {activeModal === 'm-ext-audit' && (
          <>
            {hdr('fa-building-columns', 'Log External Audit')}
            <div className="mbody">
              <CollapsibleNotice className="al al-i" style={{ marginBottom: 14 }}><i className="fa-solid fa-user-shield"></i> DPA logs external audit results conducted by Flag State, Classification Societies, OCIMF (SIRE/CDI), or other third-party auditors.</CollapsibleNotice>
              <div className="fg">
                <div className="fgroup"><label>Audit Type *</label><select className="fc" defaultValue=""><option value="">Select</option><option>Flag State Annual Audit</option><option>Flag State Interim Audit</option><option>Flag State Additional Audit</option><option>Class Society Annual Survey</option><option>Class Society Special Survey</option><option>OCIMF SIRE Inspection</option><option>CDI Inspection</option><option>P&amp;I Club Inspection</option><option>Charterer Vetting</option><option>ISM External Audit (Initial)</option><option>ISM External Audit (Renewal)</option><option>ISPS Audit</option><option>MLC Inspection</option><option>Other Third Party</option></select></div>
                <div className="fgroup"><label>Auditing Body *</label><input className="fc" placeholder="e.g., Panama Maritime Authority, DNV GL, OCIMF" /></div>
                <div className="fgroup"><label>Vessel *</label><select className="fc" defaultValue=""><option value="">Select</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option><option>Company (Shore Office)</option></select></div>
                <div className="fgroup"><label>Lead Auditor / Inspector *</label><input className="fc" placeholder="Auditor name" /></div>
                <div className="fgroup"><label>Audit Date *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Port / Location *</label><input className="fc" placeholder="e.g., Singapore, Rotterdam" /></div>
                <div className="fgroup"><label>Duration</label><select className="fc" defaultValue="1 Day"><option>Half Day</option><option>1 Day</option><option>2 Days</option><option>3+ Days</option></select></div>
                <div className="fgroup"><label>No. of Findings *</label><input className="fc" type="number" placeholder="0" /></div>
                <div className="fgroup"><label>No. of NCRs (Non-Conformities)</label><input className="fc" type="number" placeholder="0" /></div>
                <div className="fgroup"><label>No. of Observations</label><input className="fc" type="number" placeholder="0" /></div>
                <div className="fgroup"><label>Result *</label><select className="fc" defaultValue=""><option value="">Select</option><option>Satisfactory — No Issues</option><option>Satisfactory — Minor Findings</option><option>Conditional — Corrective Actions Required</option><option>Unsatisfactory — Major NCRs</option><option>DOC/SMC Issued</option><option>DOC/SMC Renewed</option><option>Certificate Withdrawn</option></select></div>
                <div className="fgroup"><label>Next Audit Due</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Certificate Affected</label><select className="fc" defaultValue="None"><option>None</option><option>DOC (Document of Compliance)</option><option>SMC (Safety Management Certificate)</option><option>ISSC (International Ship Security Certificate)</option><option>Class Certificate</option><option>Statutory Certificate</option><option>MLC Certificate</option></select></div>
                <div className="fgroup"><label>DPA Present</label><select className="fc" defaultValue="Yes"><option>Yes</option><option>No — Represented by Safety Manager</option><option>No — Remote Participation</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>Findings Summary *</label><textarea className="fc" placeholder="Summarize audit findings, observations, and NCRs raised..." style={{ minHeight: 100 }} /></div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>DPA Follow-up Actions</label><textarea className="fc" placeholder="Required follow-up actions, CAPA references, corrective deadlines..." /></div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>Upload Audit Report</label><input className="fc" type="file" multiple accept=".pdf,.docx,.xlsx" /></div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn gold" onClick={() => openModal('m-capa')}><i className="fa-solid fa-rotate"></i> Create CAPA</button><button type="button" className="tbtn pri" onClick={closeModal}><i className="fa-solid fa-check"></i> Log Audit</button></>)}
          </>
        )}

        {activeModal === 'm-safety-obs' && (
          <>
            {hdr('fa-clipboard-check', 'Review Safety Observation')}
            <div className="mbody">
              <CollapsibleNotice className="al al-i" style={{ marginBottom: 14 }}><i className="fa-solid fa-ship"></i> This observation was logged by vessel crew. Review and take DPA action if needed.</CollapsibleNotice>
              <div className="fg">
                <div className="fgroup"><label>Observation ID</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="OBS-2026-312" /></div>
                <div className="fgroup"><label>Vessel</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="MV Oceanic Pride" /></div>
                <div className="fgroup"><label>Category</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="Working at Height" /></div>
                <div className="fgroup"><label>Type</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="Unsafe Condition" /></div>
                <div className="fgroup"><label>Observer</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="Safety Officer" /></div>
                <div className="fgroup"><label>Date</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="Apr 28, 2026" /></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>Vessel Description (read-only)</label><textarea className="fc" readOnly style={{ opacity: 0.7, minHeight: 60 }} defaultValue="Crew painting accommodation block without safety harness at 3m height. Corrected on the spot — work stopped until harness fitted." /></div>
              <hr style={{ borderColor: 'var(--border)', margin: '16px 0' }} />
              <div style={{ fontWeight: 700, color: 'var(--brand)', marginBottom: 10 }}><i className="fa-solid fa-user-shield"></i> DPA Review</div>
              <div className="fg">
                <div className="fgroup"><label>DPA Action *</label><select className="fc" defaultValue=""><option value="">Select</option><option>Acknowledge — Vessel Action Sufficient</option><option>Request Follow-up from Vessel</option><option>Raise NCR — Repeated Unsafe Behavior</option><option>Issue Fleet-Wide Safety Bulletin</option><option>Escalate to Safety Portal</option></select></div>
                <div className="fgroup"><label>Trend Flag</label><select className="fc" defaultValue="No Pattern Detected"><option>No Pattern Detected</option><option>Recurring Issue — Same Vessel</option><option>Recurring Issue — Fleet-Wide</option><option>New Risk Identified</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>DPA Remarks</label><textarea className="fc" placeholder="Enter DPA review notes..." /></div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn success" onClick={closeModal}><i className="fa-solid fa-check"></i> Acknowledge</button><button type="button" className="tbtn pri" onClick={closeModal}><i className="fa-solid fa-paper-plane"></i> Submit Action</button></>)}
          </>
        )}

        {activeModal === 'm-near-miss' && (
          <>
            {hdr('fa-eye', 'Review Near-Miss Report')}
            <div className="mbody">
              <CollapsibleNotice className="al al-i" style={{ marginBottom: 14 }}><i className="fa-solid fa-ship"></i> This near-miss was reported by vessel crew. Review and take appropriate DPA action.</CollapsibleNotice>
              <div className="fg">
                <div className="fgroup"><label>Near-Miss ID</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="NM-2026-089" /></div>
                <div className="fgroup"><label>Vessel</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="MV Oceanic Pride" /></div>
                <div className="fgroup"><label>Category</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="Fall from Height" /></div>
                <div className="fgroup"><label>Potential Severity</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="High" /></div>
                <div className="fgroup"><label>Reported By</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="AB Seaman" /></div>
                <div className="fgroup"><label>Date</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="Apr 27, 2026" /></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>Vessel Description (read-only)</label><textarea className="fc" readOnly style={{ opacity: 0.7, minHeight: 60 }} defaultValue="Unsecured scaffolding during painting — crew member nearly fell from height." /></div>
              <hr style={{ borderColor: 'var(--border)', margin: '16px 0' }} />
              <div style={{ fontWeight: 700, color: 'var(--brand)', marginBottom: 10 }}><i className="fa-solid fa-user-shield"></i> DPA Review &amp; Action</div>
              <div className="fg">
                <div className="fgroup"><label>DPA Action *</label><select className="fc" defaultValue=""><option value="">Select Action</option><option>Acknowledge — Good Catch</option><option>Request Follow-up from Vessel</option><option>Raise NCR</option><option>Open Investigation</option><option>Issue Safety Alert to Fleet</option><option>Escalate to Safety Portal</option></select></div>
                <div className="fgroup"><label>Follow-up Required</label><select className="fc" defaultValue="No"><option>No</option><option>Yes — Within 7 Days</option><option>Yes — Within 30 Days</option><option>Yes — Immediate</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>DPA Remarks</label><textarea className="fc" placeholder="Enter DPA review notes and follow-up instructions..." /></div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn success" onClick={closeModal}><i className="fa-solid fa-check"></i> Acknowledge</button><button type="button" className="tbtn pri" onClick={closeModal}><i className="fa-solid fa-paper-plane"></i> Submit Action</button></>)}
          </>
        )}

        {activeModal === 'm-risk' && (
          <>
            {hdr('fa-scale-balanced', 'Review Risk Assessment')}
            <div className="mbody mbody--risk-review">
              <CollapsibleNotice className="al al-i" style={{ marginBottom: 14 }}><i className="fa-solid fa-ship"></i> This risk assessment was submitted by the vessel Safety Officer. Review and approve, reject, or request revision.</CollapsibleNotice>
              <div className="fg fg--risk-readonly">
                <div className="fgroup"><label>Risk Assessment ID</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="RA-006" /></div>
                <div className="fgroup"><label>Vessel</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="MV Crystal Bay" /></div>
                <div className="fgroup"><label>Hazard</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="Working at height during painting" /></div>
                <div className="fgroup"><label>Category</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="Operational" /></div>
                <div className="fgroup"><label>Likelihood</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="3 — Possible" /></div>
                <div className="fgroup"><label>Severity</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="4 — Major" /></div>
                <div className="fgroup"><label>Risk Level</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="High (12)" /></div>
                <div className="fgroup"><label>Submitted By</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="Safety Officer — Arun Pillai" /></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>Vessel Controls (read-only)</label><textarea className="fc" readOnly style={{ opacity: 0.7, minHeight: 72 }} defaultValue="Safety harness, scaffolding inspection, toolbox talk, buddy system, daily weather check before work." /></div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>Scheduled review</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="Jun 2026" /></div>
              <div className="dpa-risk-decision-panel">
                <div className="dpa-risk-decision-panel__title"><i className="fa-solid fa-user-shield" aria-hidden></i> DPA Review Decision</div>
                <div className="fg">
                  <div className="fgroup"><label>DPA Decision *</label><select className="fc" defaultValue=""><option value="">Select decision</option><option>Approve — Controls Adequate</option><option>Approve with Additional Controls</option><option>Request Revision — Controls Insufficient</option><option>Reject — Unacceptable Risk Level</option><option>Escalate to Safety Manager</option></select></div>
                  <div className="fgroup"><label>Next Review Date</label><input className="fc" type="date" /></div>
                </div>
                <div className="fgroup" style={{ marginTop: 12 }}><label>DPA Additional Controls / Remarks</label><textarea className="fc" placeholder="Enter additional control measures required or reasons for rejection..." style={{ minHeight: 100 }} /></div>
              </div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn danger" onClick={closeModal}><i className="fa-solid fa-times"></i> Reject</button><button type="button" className="tbtn gold" onClick={closeModal}><i className="fa-solid fa-rotate"></i> Request Revision</button><button type="button" className="tbtn success" onClick={closeModal}><i className="fa-solid fa-check"></i> Approve</button></>)}
          </>
        )}

        {activeModal === 'm-investigate' && (
          <>
            {hdr('fa-magnifying-glass', 'Start Investigation')}
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Incident ID *</label><input className="fc" placeholder="INC-2026-XXX" /></div>
                <div className="fgroup"><label>Lead Investigator *</label><select className="fc" defaultValue="DPA"><option>DPA</option><option>Safety Manager</option><option>Safety Superintendent</option><option>Vessel Master</option><option>External Investigator</option></select></div>
                <div className="fgroup"><label>Investigation Method *</label><select className="fc" defaultValue="Root Cause Analysis (RCA)"><option>Root Cause Analysis (RCA)</option><option>5-Why Analysis</option><option>Fault Tree Analysis</option><option>HFACS (Human Factors)</option><option>Bow-Tie Analysis</option></select></div>
                <div className="fgroup"><label>Target Completion *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Team Members</label><input className="fc" placeholder="Names of investigation team" /></div>
                <div className="fgroup"><label>Notify</label><select className="fc" multiple size={6}><option>MD Director</option><option>Safety Portal</option><option>QHSE Portal</option><option>Fleet Director</option><option>HR Director</option><option>P&amp;I Club</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>Investigation Scope</label><textarea className="fc" placeholder="Define the scope and objectives of the investigation..." /></div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn pri" onClick={closeModal}><i className="fa-solid fa-play"></i> Start Investigation</button></>)}
          </>
        )}

        {activeModal === 'm-capa' && (
          <>
            {hdr('fa-wrench', 'New Corrective/Preventive Action')}
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Source Reference *</label><input className="fc" placeholder="NCR-XXXX or INC-XXXX" /></div>
                <div className="fgroup"><label>CAPA Type *</label><select className="fc" defaultValue="Corrective"><option>Corrective</option><option>Preventive</option><option>Both</option></select></div>
                <div className="fgroup"><label>Vessel *</label><select className="fc" defaultValue=""><option value="">Select</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option><option>All Vessels</option></select></div>
                <div className="fgroup"><label>Owner *</label><select className="fc" defaultValue="Vessel Master"><option>Vessel Master</option><option>Safety Officer</option><option>Safety Superintendent</option><option>Technical Superintendent</option><option>Safety Manager</option><option>DPA</option></select></div>
                <div className="fgroup"><label>Due Date *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Priority *</label><select className="fc" defaultValue="Medium"><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>Root Cause *</label><textarea className="fc" placeholder="Identified root cause of the non-conformity or incident..." /></div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>Action Required *</label><textarea className="fc" placeholder="Detailed description of corrective/preventive actions..." /></div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>Verification Method</label><textarea className="fc" placeholder="How will effectiveness be verified?" /></div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn pri" onClick={closeModal}><i className="fa-solid fa-check"></i> Create CAPA</button></>)}
          </>
        )}

        {activeModal === 'm-emergency' && (
          <>
            {hdr('fa-bell', 'Activate Emergency Response')}
            <div className="mbody">
              <CollapsibleNotice className="al al-d"><i className="fa-solid fa-triangle-exclamation"></i> <strong>Warning:</strong> This will activate the emergency response protocol and notify all emergency contacts.</CollapsibleNotice>
              <div className="fg" style={{ marginTop: 14 }}>
                <div className="fgroup"><label>Emergency Type *</label><select className="fc" defaultValue=""><option value="">Select</option><option>Fire/Explosion</option><option>Abandon Ship</option><option>Man Overboard</option><option>Collision</option><option>Grounding</option><option>Oil Spill (Major)</option><option>Piracy/Security Threat</option><option>Medical Emergency (Critical)</option><option>Structural Failure</option><option>Flooding</option></select></div>
                <div className="fgroup"><label>Vessel *</label><select className="fc" defaultValue=""><option value="">Select</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select></div>
                <div className="fgroup"><label>Position</label><input className="fc" placeholder="Lat/Long or description" /></div>
                <div className="fgroup"><label>Persons at Risk</label><input className="fc" type="number" placeholder="Total crew onboard" /></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>Situation Summary *</label><textarea className="fc" placeholder="Brief summary of the emergency situation..." style={{ minHeight: 100 }} /></div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>Notify (select all)</label><select className="fc" multiple size={8} defaultValue={['All Emergency Contacts']}><option>All Emergency Contacts</option><option>MRCC</option><option>P&amp;I Club</option><option>Flag State</option><option>Class Society</option><option>MD Director</option><option>Fleet Director</option><option>HR Director</option></select></div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn danger" style={{ fontWeight: 700 }} onClick={closeModal}><i className="fa-solid fa-bell"></i> ACTIVATE EMERGENCY</button></>)}
          </>
        )}

        {activeModal === 'm-escalate' && (
          <>
            {hdr('fa-arrow-up-right-from-square', 'Inter-Portal Escalation')}
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Escalate To *</label><select className="fc" defaultValue=""><option value="">Select</option><option>MD Director Portal</option><option>Safety Portal</option><option>QHSE Portal</option><option>Technical Dept Portal</option><option>HR Director Portal</option><option>Fleet Director Portal</option><option>Multiple Portals</option></select></div>
                <div className="fgroup"><label>Escalation Type *</label><select className="fc" defaultValue=""><option value="">Select</option><option>Budget Override (&gt;$50K)</option><option>Safety Critical Decision</option><option>Policy Decision</option><option>Incident Notification</option><option>NCR Escalation</option><option>Training Request (→HR)</option><option>Vessel Technical Issue (→Tech)</option><option>Manning Request (→Fleet Dir)</option><option>Emergency Notification</option></select></div>
                <div className="fgroup"><label>Priority *</label><select className="fc" defaultValue="Critical"><option>Normal</option><option>High</option><option>Critical</option><option>Emergency</option></select></div>
                <div className="fgroup"><label>Related ID</label><input className="fc" placeholder="INC-XXXX, NCR-XXXX, DPA-XXXX" /></div>
                <div className="fgroup"><label>Amount (if budget)</label><input className="fc" type="number" placeholder="USD" /></div>
                <div className="fgroup"><label>Vessel</label><select className="fc" defaultValue="N/A"><option>N/A</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select></div>
                <div className="fgroup"><label>Subject *</label><input className="fc" placeholder="Brief escalation subject" /></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>Justification &amp; Details *</label><textarea className="fc" placeholder="Background context, risk assessment, recommended action..." style={{ minHeight: 120 }} /></div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>Attachments</label><input className="fc" type="file" multiple accept=".pdf,.docx,.xlsx,.jpg,.png" /></div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn pri" onClick={closeModal}><i className="fa-solid fa-paper-plane"></i> Submit Escalation</button></>)}
          </>
        )}

        {activeModal === 'm-psc' && (
          <>
            {hdr('fa-anchor', 'Review PSC Inspection & Assign Actions')}
            <div className="mbody">
              <CollapsibleNotice className="al al-i" style={{ marginBottom: 14 }}><i className="fa-solid fa-ship"></i> This PSC inspection was reported by the vessel Master. Review deficiencies and assign corrective actions.</CollapsibleNotice>
              <div className="fg">
                <div className="fgroup"><label>Vessel</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="MV Crystal Bay" /></div>
                <div className="fgroup"><label>Port</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="Singapore" /></div>
                <div className="fgroup"><label>MOU Region</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="Tokyo MOU" /></div>
                <div className="fgroup"><label>Inspector</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="MPA Singapore" /></div>
                <div className="fgroup"><label>Inspection Date</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="Apr 18, 2026" /></div>
                <div className="fgroup"><label>Result</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="Deficiencies (No Detention)" /></div>
                <div className="fgroup"><label>Deficiencies Found</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="3" /></div>
                <div className="fgroup"><label>Detainable</label><input className="fc" readOnly style={{ opacity: 0.7 }} defaultValue="0" /></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>Deficiency Details (from vessel)</label><textarea className="fc" readOnly style={{ opacity: 0.7, minHeight: 60 }} defaultValue={'1. Fire door self-closing mechanism defective (SOLAS II-2/9.4)\n2. Lifeboat launching drill record incomplete (SOLAS III/19.3)\n3. Oil Record Book entry gaps (MARPOL I/17)'} /></div>
              <hr style={{ borderColor: 'var(--border)', margin: '16px 0' }} />
              <div style={{ fontWeight: 700, color: 'var(--brand)', marginBottom: 10 }}><i className="fa-solid fa-user-shield"></i> DPA Actions</div>
              <div className="fg">
                <div className="fgroup"><label>DPA Action *</label><select className="fc" defaultValue=""><option value="">Select</option><option>Assign CAPA for Each Deficiency</option><option>Raise NCR — Systemic Issue</option><option>Request Verification from Vessel</option><option>Escalate to Technical Dept</option><option>Escalate to MD Director</option><option>Schedule Follow-up Inspection</option></select></div>
                <div className="fgroup"><label>Corrective Action Deadline</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Assign To</label><select className="fc" defaultValue=""><option value="">Select</option><option>Safety Supt. — Vikram Iyer</option><option>Tech Supt. — Ravi Shankar</option><option>Safety Mgr. — Meera Patel</option><option>Vessel Master</option></select></div>
                <div className="fgroup"><label>Notify Portals</label><select className="fc" defaultValue="None"><option>None</option><option>Safety Portal</option><option>Technical Portal</option><option>QHSE Portal</option><option>MD Director</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>DPA Remarks / Corrective Instructions *</label><textarea className="fc" placeholder="Enter corrective action instructions for each deficiency..." style={{ minHeight: 100 }} /></div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>Upload PSC Report (from vessel)</label><input className="fc" type="file" accept=".pdf" /></div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn gold" onClick={() => openModal('m-capa')}><i className="fa-solid fa-rotate"></i> Create CAPA</button><button type="button" className="tbtn pri" onClick={closeModal}><i className="fa-solid fa-paper-plane"></i> Submit DPA Action</button></>)}
          </>
        )}

        {activeModal === 'm-report' && (
          <>
            {hdr('fa-file-lines', 'Generate Report')}
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Report Type *</label><select className="fc" defaultValue=""><option value="">Select</option><option>Fleet Safety Report</option><option>Incident Investigation</option><option>ISM Compliance Report</option><option>PSC Inspection Report</option><option>Environmental Report</option><option>Management Review Minutes</option><option>NCR Summary</option><option>Drill Performance</option><option>KPI Dashboard</option><option>Custom</option></select></div>
                <div className="fgroup"><label>Period *</label><select className="fc" defaultValue="Current Month"><option>Current Month</option><option>Last Month</option><option>Current Quarter</option><option>Year to Date</option><option>Custom Range</option></select></div>
                <div className="fgroup"><label>Vessel Scope</label><select className="fc" defaultValue="All Vessels"><option>All Vessels</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select></div>
                <div className="fgroup"><label>Format *</label><select className="fc" defaultValue="PDF"><option>PDF</option><option>Excel (.xlsx)</option><option>Word (.docx)</option></select></div>
                <div className="fgroup"><label>Recipients</label><input className="fc" placeholder="email@DexCentral-maritime.com, ..." /></div>
                <div className="fgroup"><label>Schedule</label><select className="fc" defaultValue="One-time"><option>One-time</option><option>Weekly</option><option>Monthly</option><option>Quarterly</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>Notes / Additional Filters</label><textarea className="fc" placeholder="Additional requirements for this report..." /></div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn success" onClick={closeModal}><i className="fa-solid fa-eye"></i> Preview</button><button type="button" className="tbtn pri" onClick={closeModal}><i className="fa-solid fa-file-export"></i> Generate</button></>)}
          </>
        )}

        {activeModal === 'm-budget' && (
          <>
            {hdr('fa-sack-dollar', 'Budget Request')}
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Category *</label><select className="fc" defaultValue=""><option value="">Select</option><option>Safety Equipment &amp; LSA</option><option>Safety Training &amp; Drills</option><option>Audit &amp; Inspection</option><option>Environmental Compliance</option><option>PPE &amp; Consumables</option><option>Emergency Response</option><option>Other</option></select></div>
                <div className="fgroup"><label>Amount (USD) *</label><input className="fc" type="number" placeholder="28000" /></div>
                <div className="fgroup"><label>Period *</label><select className="fc" defaultValue="Q2 2026"><option>Q2 2026</option><option>Q3 2026</option><option>Q4 2026</option><option>FY 2027</option></select></div>
                <div className="fgroup"><label>Priority *</label><select className="fc" defaultValue="High"><option>Normal</option><option>High</option><option>Critical</option></select></div>
                <div className="fgroup"><label>Vessel</label><select className="fc" defaultValue="All Fleet"><option>All Fleet</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select></div>
                <div className="fgroup"><label>Approval Required From</label><select className="fc" defaultValue="DPA (≤$50K)"><option>DPA (≤$50K)</option><option>MD Director (&gt;$50K)</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>Justification *</label><textarea className="fc" placeholder="Why is this budget needed? Expected safety benefit, regulatory requirement..." style={{ minHeight: 100 }} /></div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>Supporting Documents</label><input className="fc" type="file" multiple accept=".pdf,.xlsx,.docx" /></div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn success" onClick={closeModal}><i className="fa-solid fa-save"></i> Draft</button><button type="button" className="tbtn pri" onClick={closeModal}><i className="fa-solid fa-paper-plane"></i> Submit</button></>)}
          </>
        )}

        {activeModal === 'm-sms-doc' && (
          <>
            {hdr('fa-book-open', 'New SMS Document')}
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Document Title *</label><input className="fc" placeholder="e.g., Enclosed Space Entry Procedure" /></div>
                <div className="fgroup"><label>Category *</label><select className="fc" defaultValue="Policy"><option>Policy</option><option>Procedure</option><option>Work Instruction</option><option>Form / Checklist</option><option>Guide</option></select></div>
                <div className="fgroup"><label>ISM Code Section</label><select className="fc" defaultValue="N/A"><option>N/A</option><option>Section 1-3 (General)</option><option>Section 4 (DPA)</option><option>Section 5 (Master)</option><option>Section 6 (Resources)</option><option>Section 7 (Operations)</option><option>Section 8 (Emergency)</option><option>Section 9 (Reports)</option><option>Section 10 (Maintenance)</option><option>Section 11 (Documentation)</option><option>Section 12 (Review)</option></select></div>
                <div className="fgroup"><label>Applicable To *</label><select className="fc" defaultValue="All Vessels"><option>All Vessels</option><option>Tankers Only</option><option>Bulk Carriers Only</option><option>Shore Office</option><option>Specific Vessel</option></select></div>
                <div className="fgroup"><label>Revision</label><input className="fc" placeholder="1.0" /></div>
                <div className="fgroup"><label>Effective Date *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Review Cycle</label><select className="fc" defaultValue="Annual"><option>Annual</option><option>Bi-annual</option><option>As Needed</option></select></div>
                <div className="fgroup"><label>Approved By</label><select className="fc" defaultValue="DPA"><option>DPA</option><option>Safety Manager</option><option>MD Director</option></select></div>
              </div>
              <div style={{ marginTop: 18 }}><label className="file-upload" style={{ display: 'block', cursor: 'pointer' }}><i className="fa-solid fa-cloud-arrow-up"></i><p>Upload SMS Document<br /><strong>PDF, DOCX</strong> — Max 25MB</p><input type="file" accept=".pdf,.docx" style={{ display: 'none' }} /></label></div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>Summary / Abstract</label><textarea className="fc" placeholder="Brief summary of the document contents..." /></div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn pri" onClick={closeModal}><i className="fa-solid fa-check"></i> Create Document</button></>)}
          </>
        )}

        {activeModal === 'm-upload-doc' && (
          <>
            {hdr('fa-upload', 'Upload Document')}
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Document Type *</label><select className="fc" defaultValue=""><option value="">Select</option><option>SMS Document</option><option>Certificate</option><option>Audit Report</option><option>Inspection Report</option><option>Incident Report</option><option>Drill Record</option><option>Risk Assessment</option><option>Policy</option><option>Training Record</option><option>Other</option></select></div>
                <div className="fgroup"><label>Related To *</label><select className="fc" defaultValue="All Fleet"><option>All Fleet</option><option>Specific Vessel</option><option>Company-wide</option></select></div>
                <div className="fgroup"><label>Vessel (if applicable)</label><select className="fc" defaultValue="N/A"><option>N/A</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select></div>
                <div className="fgroup"><label>Controlled Document</label><select className="fc" defaultValue="No"><option>Yes</option><option>No</option></select></div>
                <div className="fgroup"><label>Document Date</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Expiry Date</label><input className="fc" type="date" /></div>
              </div>
              <div style={{ marginTop: 18 }}><label className="file-upload" style={{ display: 'block', cursor: 'pointer' }}><i className="fa-solid fa-cloud-arrow-up"></i><p>Click to upload or drag &amp; drop<br /><strong>PDF, DOCX, XLSX, JPG, PNG</strong> — Max 25MB</p><input type="file" multiple accept=".pdf,.docx,.xlsx,.jpg,.png" style={{ display: 'none' }} /></label></div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>Description / Tags</label><textarea className="fc" placeholder="Brief description, keywords for search..." /></div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn pri" onClick={closeModal}><i className="fa-solid fa-upload"></i> Upload</button></>)}
          </>
        )}

        {activeModal === 'm-inspection' && (
          <>
            {hdr('fa-search', 'Schedule Vessel Inspection')}
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Vessel *</label><select className="fc" defaultValue=""><option value="">Select</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select></div>
                <div className="fgroup"><label>Inspection Type *</label><select className="fc" defaultValue="DPA Visit"><option>DPA Visit</option><option>Pre-PSC Readiness</option><option>Pre-Vetting (SIRE)</option><option>Quarterly Safety</option><option>Pre-Dry Dock</option><option>Condition Survey</option><option>Special</option></select></div>
                <div className="fgroup"><label>Inspector *</label><select className="fc" defaultValue="DPA"><option>DPA</option><option>Safety Manager</option><option>Safety Superintendent</option><option>Technical Superintendent</option><option>External Inspector</option></select></div>
                <div className="fgroup"><label>Scheduled Date *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Port / Location</label><input className="fc" placeholder="e.g., Singapore, At Sea" /></div>
                <div className="fgroup"><label>Duration</label><select className="fc" defaultValue="2 days"><option>1 day</option><option>2 days</option><option>3 days</option><option>1 week</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>Focus Areas</label><textarea className="fc" placeholder="Specific areas to focus on during inspection..." /></div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn pri" onClick={closeModal}><i className="fa-solid fa-calendar-check"></i> Schedule</button></>)}
          </>
        )}

        {activeModal === 'm-equip' && (
          <>
            {hdr('fa-fire-extinguisher', 'Flag Equipment Issue')}
            <div className="mbody">
              <CollapsibleNotice className="al al-i" style={{ marginBottom: 14 }}><i className="fa-solid fa-ship"></i> Equipment records are maintained by vessel crew. Use this form to flag overdue servicing, deficient equipment, or issue replacement directives.</CollapsibleNotice>
              <div className="fg">
                <div className="fgroup"><label>Vessel *</label><select className="fc" defaultValue=""><option value="">Select</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option></select></div>
                <div className="fgroup"><label>Equipment Type *</label><select className="fc" defaultValue="Life Saving Appliance (LSA)"><option>Life Saving Appliance (LSA)</option><option>Fire Fighting Appliance (FFA)</option><option>Navigation Safety</option><option>Communication</option><option>PPE</option></select></div>
                <div className="fgroup"><label>Issue Type *</label><select className="fc" defaultValue=""><option value="">Select</option><option>Service Overdue</option><option>Certificate Expired</option><option>Defective — Needs Replacement</option><option>Quantity Below SOLAS Minimum</option><option>Failed Inspection</option><option>Recall / Safety Notice</option></select></div>
                <div className="fgroup"><label>Equipment ID / Description *</label><input className="fc" placeholder="e.g., Life Raft #3, Stbd side" /></div>
                <div className="fgroup"><label>Priority *</label><select className="fc" defaultValue="Critical — Immediate Action"><option>Critical — Immediate Action</option><option>High — Next Port</option><option>Medium — Within 30 Days</option><option>Low — Next Scheduled Service</option></select></div>
                <div className="fgroup"><label>Action Required *</label><select className="fc" defaultValue=""><option value="">Select</option><option>Arrange Service at Next Port</option><option>Replace Before Sailing</option><option>Order Replacement Parts</option><option>Schedule Shore-Based Service</option><option>Escalate to Technical Dept</option><option>Notify Class Society</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>DPA Instructions *</label><textarea className="fc" placeholder="Enter specific instructions for the vessel and/or Technical Department..." style={{ minHeight: 80 }} /></div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>Supporting Document</label><input className="fc" type="file" accept=".pdf,.jpg,.png" /></div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn gold" onClick={() => openModal('m-escalate')}><i className="fa-solid fa-arrow-up-right-from-square"></i> Escalate to Tech</button><button type="button" className="tbtn pri" onClick={closeModal}><i className="fa-solid fa-paper-plane"></i> Issue Directive</button></>)}
          </>
        )}

        {activeModal === 'm-mgmt-review' && (
          <>
            {hdr('fa-users-rectangle', 'Schedule Management Review')}
            <div className="mbody">
              <div className="fg">
                <div className="fgroup"><label>Review Period *</label><select className="fc" defaultValue="Q2 2026"><option>Q2 2026</option><option>Q3 2026</option><option>Q4 2026</option><option>Annual 2026</option></select></div>
                <div className="fgroup"><label>Scheduled Date *</label><input className="fc" type="date" /></div>
                <div className="fgroup"><label>Location</label><select className="fc" defaultValue="Head Office"><option>Head Office</option><option>Virtual / Teams</option><option>External Venue</option></select></div>
                <div className="fgroup"><label>Chaired By</label><select className="fc" defaultValue="MD Director"><option>MD Director</option><option>DPA</option><option>Safety Manager</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>Attendees *</label><select className="fc" multiple size={8} defaultValue={['DPA', 'MD Director', 'Safety Manager']}><option>DPA</option><option>MD Director</option><option>Safety Manager</option><option>QHSE Manager</option><option>Fleet Director</option><option>HR Director</option><option>Technical Manager</option><option>External Auditor</option></select></div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>Agenda Items</label><textarea className="fc" placeholder="Key topics for the management review..." style={{ minHeight: 100 }} /></div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn pri" onClick={closeModal}><i className="fa-solid fa-calendar-check"></i> Schedule Review</button></>)}
          </>
        )}

        {activeModal === 'm-vessel-notify' && (
          <>
            {hdr('fa-ship', 'Vessel Safety Notification')}
            <div className="mbody">
              <CollapsibleNotice className="al al-i"><i className="fa-solid fa-circle-info"></i> This notification is sent to the vessel Master regarding safety matters from DPA.</CollapsibleNotice>
              <div className="fg" style={{ marginTop: 14 }}>
                <div className="fgroup"><label>To Vessel *</label><select className="fc" defaultValue=""><option value="">Select</option><option>MV Oceanic Pride</option><option>MT Pacific Star</option><option>MV Crystal Bay</option><option>MT Global Horizon</option><option>MV Sea Venture</option><option>All Vessels</option></select></div>
                <div className="fgroup"><label>Notification Type *</label><select className="fc" defaultValue="Safety Alert"><option>Safety Alert</option><option>NCR Response Required</option><option>Drill Instruction</option><option>Inspection Notice</option><option>Policy Update</option><option>Emergency Instruction</option><option>General Communication</option></select></div>
                <div className="fgroup"><label>Priority *</label><select className="fc" defaultValue="High"><option>Normal</option><option>High</option><option>Urgent</option></select></div>
                <div className="fgroup"><label>Response Required</label><select className="fc" defaultValue="Yes — within 24h"><option>Yes — within 24h</option><option>Yes — within 48h</option><option>Yes — within 7d</option><option>No — Informational</option></select></div>
              </div>
              <div className="fgroup" style={{ marginTop: 14 }}><label>Subject *</label><input className="fc" placeholder="e.g., NCR-2026-048 corrective action required" /></div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>Message *</label><textarea className="fc" placeholder="Detailed message to the vessel..." style={{ minHeight: 120 }} /></div>
              <div className="fgroup" style={{ marginTop: 10 }}><label>Attachments</label><input className="fc" type="file" multiple accept=".pdf,.docx,.jpg,.png" /></div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn pri" onClick={closeModal}><i className="fa-solid fa-paper-plane"></i> Send to Vessel</button></>)}
          </>
        )}

        {activeModal === 'm-app-ncr' && (
          <>
            {hdr('fa-circle-exclamation', 'NCR Closure Approval')}
            <div className="mbody">
              <div className="card approval-chain-card">
                <div className="approval-chain-label"><i className="fa-solid fa-route"></i> Approval Chain</div>
                <div className="approval-chain-row">
                  <span className="b b-green"><i className="fa-solid fa-check" style={{ fontSize: '8px' }}></i> Safety Officer — Submitted Closure Evidence</span>
                  <i className="fa-solid fa-arrow-right" style={{ color: 'var(--text2)', fontSize: '9px' }}></i>
                  <span className="b b-gold"><i className="fa-solid fa-clock" style={{ fontSize: '8px' }}></i> DPA — Pending (You)</span>
                </div>
              </div>
              <div className="fg">
                <div className="fgroup"><label>Approval ID</label><input className="fc" defaultValue="DPA-2026-040" readOnly /></div>
                <div className="fgroup"><label>Priority</label><select className="fc" defaultValue="High"><option>Critical</option><option>High</option><option>Normal</option></select></div>
                <div className="fgroup"><label>NCR ID</label><input className="fc" defaultValue="NCR-2026-049" readOnly /></div>
                <div className="fgroup"><label>Source</label><select className="fc" defaultValue="Internal Audit"><option>Internal Audit</option><option>External Audit</option><option>PSC Inspection</option><option>Incident Investigation</option><option>QHSE Audit</option><option>Vessel Report</option></select></div>
                <div className="fgroup"><label>Subject</label><input className="fc" defaultValue="NCR closure verification — bridge checklist" readOnly /></div>
                <div className="fgroup"><label>Vessel</label><input className="fc" defaultValue="MT Pacific Star" readOnly /></div>
                <div className="fgroup"><label>ISM Element</label><select className="fc" defaultValue="7 - Shipboard Operations"><option>1 - General</option><option>4 - DPA</option><option>5 - Master&apos;s Responsibility</option><option>7 - Shipboard Operations</option><option>9 - Reports & Analysis</option></select></div>
                <div className="fgroup"><label>Severity</label><select className="fc" defaultValue="Minor NC"><option>Observation</option><option>Minor NC</option><option>Major NC</option></select></div>
                <div className="fgroup"><label>Submitted By</label><input className="fc" defaultValue="James Wilson — Safety Officer" readOnly /></div>
                <div className="fgroup"><label>Root Cause Verified</label><select className="fc" defaultValue="Yes — documented"><option>Yes — documented</option><option>Partially</option><option>No — needs rework</option></select></div>
                <div className="fgroup"><label>Corrective Action Verified</label><select className="fc" defaultValue="Yes — evidence reviewed"><option>Yes — evidence reviewed</option><option>Pending evidence</option><option>Inadequate</option></select></div>
                <div className="fgroup"><label>Effectiveness Check</label><select className="fc" defaultValue="Scheduled — 30 days"><option>Scheduled — 30 days</option><option>Scheduled — 90 days</option><option>Not required</option></select></div>
                <div className="fgroup"><label>Notify / CC</label><select className="fc" defaultValue="Safety Manager"><option>Safety Manager</option><option>QHSE Manager</option><option>Master — MT Pacific Star</option><option>Internal Audit Lead</option></select></div>
                <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>DPA Decision Notes</label><textarea className="fc" rows="2" placeholder="Enter closure verification notes..."></textarea></div>
              </div>
            </div>
            {foot(<><button type="button" className="tbtn" onClick={closeModal}><i className="fa-solid fa-clock"></i> Defer</button><button type="button" className="tbtn danger" onClick={closeModal}><i className="fa-solid fa-times"></i> Reject Closure</button><button type="button" className="tbtn success" onClick={closeModal}><i className="fa-solid fa-check"></i> Approve Closure</button></>)}
          </>
        )}

        {activeModal === 'm-app-budget' && (
          <>
            {hdr('fa-coins', 'Budget Approval (\u2264$50K)')}
            <div className="mbody">
              <div className="card approval-chain-card">
                <div className="approval-chain-label"><i className="fa-solid fa-route"></i> Approval Chain</div>
                <div className="approval-chain-row">
                  <span className="b b-green"><i className="fa-solid fa-check" style={{ fontSize: '8px' }}></i> Originator — Submitted</span>
                  <i className="fa-solid fa-arrow-right" style={{ color: 'var(--text2)', fontSize: '9px' }}></i>
                  <span className="b b-gold"><i className="fa-solid fa-clock" style={{ fontSize: '8px' }}></i> DPA — Pending (You)</span>
                </div>
              </div>
              <div className="fg">
                <div className="fgroup"><label>Approval ID</label><input className="fc" defaultValue="DPA-2026-039" readOnly /></div>
                <div className="fgroup"><label>Priority</label><select className="fc" defaultValue="Critical"><option>Critical</option><option>High</option><option>Normal</option></select></div>
                <div className="fgroup"><label>Subject</label><input className="fc" defaultValue="Emergency liferaft replacement — MV Crystal Bay" readOnly /></div>
                <div className="fgroup"><label>Amount</label><input className="fc" defaultValue="$28,000" readOnly /></div>
                <div className="fgroup"><label>Submitted By</label><input className="fc" defaultValue="Jane Smith — Safety Manager" readOnly /></div>
                <div className="fgroup"><label>Cost Center</label><select className="fc" defaultValue="Safety Equipment"><option>Safety Equipment</option><option>Training</option><option>Inspections</option><option>NCR / CAPA Closure</option><option>Audit Costs</option><option>Welfare</option></select></div>
                <div className="fgroup"><label>Vessel</label><input className="fc" defaultValue="MV Crystal Bay" readOnly /></div>
                <div className="fgroup"><label>Urgency</label><select className="fc" defaultValue="Emergency — vessel safety"><option>Emergency — vessel safety</option><option>Routine — scheduled</option><option>Planned — can wait</option></select></div>
                <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>Justification</label><textarea className="fc" rows="2" readOnly defaultValue="Existing liferaft hydrostatic release found defective during onboard inspection. SOLAS Ch. III non-compliance risk. Vendor: Survitec Singapore — delivery 5 days. PSC detention risk if not rectified prior to next port call."></textarea></div>
                <div className="fgroup"><label>Approved Amount</label><input className="fc" type="text" defaultValue="$28,000" /></div>
                <div className="fgroup"><label>Assign Execution To</label><select className="fc" defaultValue="J. Smith — Safety Manager"><option>J. Smith — Safety Manager</option><option>Technical Manager</option><option>Superintendent — Tanker</option></select></div>
                <div className="fgroup"><label>Notify / CC</label><select className="fc" defaultValue="Master — MV Crystal Bay"><option>Master — MV Crystal Bay</option><option>Technical Manager</option><option>QHSE Manager</option><option>Fleet Director</option></select></div>
                <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>Decision Notes</label><textarea className="fc" rows="2" placeholder="Enter notes..."></textarea></div>
              </div>
            </div>
            {foot(<><button type="button" className="tbtn" onClick={closeModal}><i className="fa-solid fa-arrow-up"></i> Escalate to MD (&gt;$50K)</button><button type="button" className="tbtn danger" onClick={closeModal}><i className="fa-solid fa-times"></i> Reject</button><button type="button" className="tbtn success" onClick={closeModal}><i className="fa-solid fa-check"></i> Approve</button></>)}
          </>
        )}

        {activeModal === 'm-app-drill' && (
          <>
            {hdr('fa-clipboard-list', 'Drill / Exercise Approval')}
            <div className="mbody">
              <div className="card approval-chain-card">
                <div className="approval-chain-label"><i className="fa-solid fa-route"></i> Approval Chain</div>
                <div className="approval-chain-row">
                  <span className="b b-green"><i className="fa-solid fa-check" style={{ fontSize: '8px' }}></i> SSO / Master — Submitted</span>
                  <i className="fa-solid fa-arrow-right" style={{ color: 'var(--text2)', fontSize: '9px' }}></i>
                  <span className="b b-gold"><i className="fa-solid fa-clock" style={{ fontSize: '8px' }}></i> DPA — Pending (You)</span>
                  <i className="fa-solid fa-arrow-right" style={{ color: 'var(--text2)', fontSize: '9px' }}></i>
                  <span className="b b-gray">Vessel — Execute</span>
                </div>
              </div>
              <div className="fg">
                <div className="fgroup"><label>Approval ID</label><input className="fc" defaultValue="DPA-2026-038" readOnly /></div>
                <div className="fgroup"><label>Priority</label><select className="fc" defaultValue="High"><option>Critical</option><option>High</option><option>Normal</option></select></div>
                <div className="fgroup"><label>Drill Type</label><select className="fc" defaultValue="Security (ISPS Level 2)"><option>Security (ISPS Level 2)</option><option>Abandon Ship</option><option>Fire</option><option>Enclosed Space Rescue</option><option>Oil Spill (SOPEP)</option><option>Combined Emergency</option></select></div>
                <div className="fgroup"><label>Vessel</label><input className="fc" defaultValue="MT Pacific Star" readOnly /></div>
                <div className="fgroup"><label>Submitted By</label><input className="fc" defaultValue="SSO — MT Pacific Star" readOnly /></div>
                <div className="fgroup"><label>Reason</label><select className="fc" defaultValue="Regional security alert"><option>Regional security alert</option><option>Post-incident follow-up</option><option>Audit finding</option><option>Company campaign</option><option>SOLAS / ISPS compliance</option></select></div>
                <div className="fgroup"><label>Regulation Reference</label><select className="fc" defaultValue="ISPS Code A/13"><option>ISPS Code A/13</option><option>SOLAS III/19.3</option><option>MARPOL / SOPEP</option><option>MSC.1/Circ.1401</option></select></div>
                <div className="fgroup"><label>Scheduled Date</label><input className="fc" type="date" defaultValue="2026-04-30" /></div>
                <div className="fgroup"><label>Duration</label><select className="fc" defaultValue="2 hours"><option>1 hour</option><option>2 hours</option><option>Half day</option></select></div>
                <div className="fgroup"><label>Notify / CC</label><select className="fc" defaultValue="Master — MT Pacific Star"><option>Master — MT Pacific Star</option><option>CSO (Company)</option><option>Safety Manager</option><option>Fleet Director</option></select></div>
                <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>Scenario / Special Instructions</label><textarea className="fc" rows="2" defaultValue="ISPS Level 2 — increased vigilance, restricted access drill at port approach. SSO to brief crew, log timings, photograph access controls."></textarea></div>
                <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>DPA Decision Notes</label><textarea className="fc" rows="2" placeholder="Enter notes..."></textarea></div>
              </div>
            </div>
            {foot(<><button type="button" className="tbtn" onClick={closeModal}><i className="fa-solid fa-clock"></i> Defer</button><button type="button" className="tbtn danger" onClick={closeModal}><i className="fa-solid fa-times"></i> Reject</button><button type="button" className="tbtn success" onClick={closeModal}><i className="fa-solid fa-check"></i> Approve Drill</button></>)}
          </>
        )}

        {activeModal === 'm-app-safety-equip' && (
          <>
            {hdr('fa-life-ring', 'Safety Equipment Approval')}
            <div className="mbody">
              <div className="card approval-chain-card">
                <div className="approval-chain-label"><i className="fa-solid fa-route"></i> Approval Chain</div>
                <div className="approval-chain-row">
                  <span className="b b-green"><i className="fa-solid fa-check" style={{ fontSize: '8px' }}></i> Technical Manager — Submitted</span>
                  <i className="fa-solid fa-arrow-right" style={{ color: 'var(--text2)', fontSize: '9px' }}></i>
                  <span className="b b-gold"><i className="fa-solid fa-clock" style={{ fontSize: '8px' }}></i> DPA — Pending (You)</span>
                </div>
              </div>
              <div className="fg">
                <div className="fgroup"><label>Approval ID</label><input className="fc" defaultValue="DPA-2026-037" readOnly /></div>
                <div className="fgroup"><label>Priority</label><select className="fc" defaultValue="High"><option>Critical</option><option>High</option><option>Normal</option></select></div>
                <div className="fgroup"><label>Subject</label><input className="fc" defaultValue="Fire detection panel upgrade — MV Oceanic Pride" readOnly /></div>
                <div className="fgroup"><label>Equipment</label><select className="fc" defaultValue="Fire Detection Panel"><option>Fire Detection Panel</option><option>Lifeboat / Liferaft</option><option>BA Sets</option><option>EPIRB / SART</option><option>Fixed CO2 / Foam System</option><option>GMDSS</option></select></div>
                <div className="fgroup"><label>Vessel</label><input className="fc" defaultValue="MV Oceanic Pride" readOnly /></div>
                <div className="fgroup"><label>Amount</label><input className="fc" defaultValue="$42,500" readOnly /></div>
                <div className="fgroup"><label>Submitted By</label><input className="fc" defaultValue="Tech Manager" readOnly /></div>
                <div className="fgroup"><label>Vendor</label><select className="fc" defaultValue="Consilium Marine"><option>Consilium Marine</option><option>Survitec</option><option>Wärtsilä</option><option>Cobham SATCOM</option></select></div>
                <div className="fgroup"><label>Compliance Ref</label><select className="fc" defaultValue="SOLAS Ch. II-2"><option>SOLAS Ch. II-2</option><option>SOLAS Ch. III</option><option>MED Approval</option><option>Class Notation</option></select></div>
                <div className="fgroup"><label>Approved Amount</label><input className="fc" type="text" defaultValue="$42,500" /></div>
                <div className="fgroup"><label>Assign Execution To</label><select className="fc" defaultValue="Technical Manager"><option>Technical Manager</option><option>Superintendent</option><option>Safety Manager</option></select></div>
                <div className="fgroup"><label>Notify / CC</label><select className="fc" defaultValue="Master — MV Oceanic Pride"><option>Master — MV Oceanic Pride</option><option>Class Surveyor</option><option>Fleet Director</option></select></div>
                <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>Justification</label><textarea className="fc" rows="2" readOnly defaultValue="Existing fire detection panel obsolete — spares no longer manufactured. Two false alarms in last 90 days. Replacement maintains SOLAS Ch. II-2 compliance and class notation."></textarea></div>
                <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>Decision Notes</label><textarea className="fc" rows="2" placeholder="Enter notes..."></textarea></div>
              </div>
            </div>
            {foot(<><button type="button" className="tbtn" onClick={closeModal}><i className="fa-solid fa-arrow-up"></i> Escalate to MD (&gt;$50K)</button><button type="button" className="tbtn danger" onClick={closeModal}><i className="fa-solid fa-times"></i> Reject</button><button type="button" className="tbtn success" onClick={closeModal}><i className="fa-solid fa-check"></i> Approve</button></>)}
          </>
        )}

        {activeModal === 'm-app-training' && (
          <>
            {hdr('fa-graduation-cap', 'Training Approval')}
            <div className="mbody">
              <div className="card approval-chain-card">
                <div className="approval-chain-label"><i className="fa-solid fa-route"></i> Approval Chain</div>
                <div className="approval-chain-row">
                  <span className="b b-green"><i className="fa-solid fa-check" style={{ fontSize: '8px' }}></i> HR Portal — Submitted</span>
                  <i className="fa-solid fa-arrow-right" style={{ color: 'var(--text2)', fontSize: '9px' }}></i>
                  <span className="b b-gold"><i className="fa-solid fa-clock" style={{ fontSize: '8px' }}></i> DPA — Pending (You)</span>
                </div>
              </div>
              <div className="fg">
                <div className="fgroup"><label>Approval ID</label><input className="fc" defaultValue="DPA-2026-036" readOnly /></div>
                <div className="fgroup"><label>Priority</label><select className="fc" defaultValue="Normal"><option>Critical</option><option>High</option><option>Normal</option></select></div>
                <div className="fgroup"><label>Subject</label><input className="fc" defaultValue="Enclosed space rescue refresher — 8 crew" readOnly /></div>
                <div className="fgroup"><label>Training Type</label><select className="fc" defaultValue="Enclosed Space Rescue"><option>Enclosed Space Rescue</option><option>Advanced Fire Fighting</option><option>STCW Refresher</option><option>BA Set Operation</option><option>Bridge Resource Mgmt</option><option>Tanker / Gas Specific</option></select></div>
                <div className="fgroup"><label>Vessel / Group</label><input className="fc" defaultValue="MV Oceanic Pride" readOnly /></div>
                <div className="fgroup"><label>Crew Count</label><input className="fc" defaultValue="8" readOnly /></div>
                <div className="fgroup"><label>Amount</label><input className="fc" defaultValue="$12,400" readOnly /></div>
                <div className="fgroup"><label>Submitted By</label><input className="fc" defaultValue="HR Portal" readOnly /></div>
                <div className="fgroup"><label>Provider</label><select className="fc" defaultValue="Maritime Training Centre — Singapore"><option>Maritime Training Centre — Singapore</option><option>STC Group — Rotterdam</option><option>Warsash Maritime School</option><option>In-house Trainer</option></select></div>
                <div className="fgroup"><label>Compliance Ref</label><select className="fc" defaultValue="STCW A-VI/1"><option>STCW A-VI/1</option><option>SOLAS / Enclosed Space Entry</option><option>Company Policy</option><option>Flag State Requirement</option></select></div>
                <div className="fgroup"><label>Approved Amount</label><input className="fc" type="text" defaultValue="$12,400" /></div>
                <div className="fgroup"><label>Assign Execution To</label><select className="fc" defaultValue="HR Portal"><option>HR Portal</option><option>Crewing Manager</option><option>Safety Manager</option></select></div>
                <div className="fgroup"><label>Notify / CC</label><select className="fc" defaultValue="Master — MV Oceanic Pride"><option>Master — MV Oceanic Pride</option><option>Crewing Manager</option><option>Fleet Director</option></select></div>
                <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>Decision Notes</label><textarea className="fc" rows="2" placeholder="Enter notes..."></textarea></div>
              </div>
            </div>
            {foot(<><button type="button" className="tbtn" onClick={closeModal}><i className="fa-solid fa-clock"></i> Defer</button><button type="button" className="tbtn danger" onClick={closeModal}><i className="fa-solid fa-times"></i> Reject</button><button type="button" className="tbtn success" onClick={closeModal}><i className="fa-solid fa-check"></i> Approve Training</button></>)}
          </>
        )}

        {activeModal === 'm-app-capa' && (
          <>
            {hdr('fa-rotate', 'CAPA Closure Approval')}
            <div className="mbody">
              <div className="card approval-chain-card">
                <div className="approval-chain-label"><i className="fa-solid fa-route"></i> Approval Chain</div>
                <div className="approval-chain-row">
                  <span className="b b-green"><i className="fa-solid fa-check" style={{ fontSize: '8px' }}></i> Safety Officer — Submitted Closure</span>
                  <i className="fa-solid fa-arrow-right" style={{ color: 'var(--text2)', fontSize: '9px' }}></i>
                  <span className="b b-gold"><i className="fa-solid fa-clock" style={{ fontSize: '8px' }}></i> DPA — Pending (You)</span>
                </div>
              </div>
              <div className="fg">
                <div className="fgroup"><label>Approval ID</label><input className="fc" defaultValue="DPA-2026-035" readOnly /></div>
                <div className="fgroup"><label>Priority</label><select className="fc" defaultValue="Normal"><option>Critical</option><option>High</option><option>Normal</option></select></div>
                <div className="fgroup"><label>CAPA ID</label><input className="fc" defaultValue="CAPA-2026-021" readOnly /></div>
                <div className="fgroup"><label>Subject</label><input className="fc" defaultValue="PPE compliance review" readOnly /></div>
                <div className="fgroup"><label>Source</label><select className="fc" defaultValue="Internal Audit"><option>Internal Audit</option><option>External Audit</option><option>Incident Investigation</option><option>NCR Follow-up</option><option>QHSE Audit</option></select></div>
                <div className="fgroup"><label>Submitted By</label><input className="fc" defaultValue="James Wilson — Safety Officer" readOnly /></div>
                <div className="fgroup"><label>Effectiveness Verified</label><select className="fc" defaultValue="Yes — 30 day check passed"><option>Yes — 30 day check passed</option><option>Yes — 90 day check scheduled</option><option>No — re-open</option></select></div>
                <div className="fgroup"><label>Re-occurrence Risk</label><select className="fc" defaultValue="Low"><option>Low</option><option>Medium</option><option>High</option></select></div>
                <div className="fgroup"><label>Notify / CC</label><select className="fc" defaultValue="Safety Manager"><option>Safety Manager</option><option>QHSE Manager</option><option>Internal Audit Lead</option><option>Fleet Director</option></select></div>
                <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>Closure Evidence Summary</label><textarea className="fc" rows="2" readOnly defaultValue="Toolbox talks completed across all vessels. PPE register updated. Random spot checks (3 vessels) — 100% compliance. Closure photos and registers attached."></textarea></div>
                <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>DPA Decision Notes</label><textarea className="fc" rows="2" placeholder="Enter closure verification notes..."></textarea></div>
              </div>
            </div>
            {foot(<><button type="button" className="tbtn" onClick={closeModal}><i className="fa-solid fa-clock"></i> Defer</button><button type="button" className="tbtn danger" onClick={closeModal}><i className="fa-solid fa-times"></i> Reject Closure</button><button type="button" className="tbtn success" onClick={closeModal}><i className="fa-solid fa-check"></i> Approve Closure</button></>)}
          </>
        )}

        {![
          'm-incident', 'm-ncr', 'm-drill', 'm-audit', 'm-ext-audit', 'm-safety-obs', 'm-near-miss', 'm-risk',
          'm-investigate', 'm-capa', 'm-emergency', 'm-escalate', 'm-psc', 'm-report', 'm-budget', 'm-sms-doc',
          'm-upload-doc', 'm-inspection', 'm-equip', 'm-mgmt-review', 'm-vessel-notify',
          'm-app-ncr', 'm-app-budget', 'm-app-drill', 'm-app-safety-equip', 'm-app-training', 'm-app-capa',
        ].includes(activeModal) && (
          <>
            {hdr('fa-circle-info', activeModal.replace('m-', '').replace(/-/g, ' '))}
            <div className="mbody">
              <div style={{ padding: '20px', textAlign: 'center' }}>
                <p style={{ color: 'var(--text2)' }}>Form for <strong>{activeModal}</strong> is not mapped in this build.</p>
              </div>
            </div>
            {foot(<>{cancel}<button type="button" className="tbtn pri" onClick={closeModal}>Close</button></>)}
          </>
        )}
      </div>
    </div>
  );
}
