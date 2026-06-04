import React from 'react';
import SCREEN_REGISTRY from './screenRegistry';
import {
  Card,
  CardHeader,
  InfoBar,
  Badge,
  Stat,
  Tabs,
  TabPanel,
  Field,
  FormRow,
  Btn,
  Table,
  Check,
  UploadZone,
} from './CrewingAssistantPortal';

/* ----------- Crew Database ----------- */
SCREEN_REGISTRY['s-crewdb'] = function CrewDbScreen({ goto, getTab, setTab }) {
  const t = getTab('cdb');
  return (
    <Card>
      <CardHeader title="Crew Database" icon="fa-users" iconColor="var(--ca-brand)" />
      <Tabs tabs={['Crew List', 'Update Contact Details', 'Request Changes (→ CO)']} current={t} onChange={(i) => setTab('cdb', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-info-circle">Read access to full crew database. You can update contact details and document status. For rank/vessel changes, escalate to CO (L7).</InfoBar>
        <FormRow>
          <Field label="Search Crew"><input type="text" placeholder="Name, CDC, passport..." /></Field>
          <Field label="Vessel"><select><option>All Vessels</option><option>MV Horizon</option><option>MV Neptune</option><option>MV Oceanic Star</option><option>MV Pacific Voyager</option><option>MV Atlantic Pride</option></select></Field>
          <Field label="Rank"><select><option>All Ranks</option><option>Master</option><option>Chief Officer</option><option>2nd Officer</option><option>3rd Officer</option><option>Chief Engineer</option><option>2nd Engineer</option><option>3rd Engineer</option><option>Bosun</option><option>AB</option><option>OS</option><option>Oiler</option><option>Fitter</option><option>Cook</option><option>Steward</option></select></Field>
          <Field label="Doc Status"><select><option>All</option><option>Docs Complete</option><option>Docs Pending</option><option>Docs Expiring</option></select></Field>
        </FormRow>
        <Table>
          <tbody>
            <tr><th>Name</th><th>Rank</th><th>Vessel</th><th>CDC No.</th><th>COC Status</th><th>Medical</th><th>Flag Endorse.</th><th>Contract End</th><th>Action</th></tr>
            <tr><td>Capt. A. Mehta</td><td>Master</td><td>MV Horizon</td><td>MUM-89321</td><td><Badge tone="yl">Renewing</Badge></td><td><Badge tone="gn">Valid</Badge></td><td><Badge tone="gn">Valid</Badge></td><td>Jul 15, 2026</td><td><Btn tone="s" sm onClick={() => goto('s-crewprofile')}>View</Btn></td></tr>
            <tr><td>C/O R. Desai</td><td>Chief Officer</td><td>MV Neptune</td><td>GOA-45672</td><td><Badge tone="gn">Valid</Badge></td><td><Badge tone="gn">Valid</Badge></td><td><Badge tone="gn">Valid</Badge></td><td>Aug 20, 2026</td><td><Btn tone="s" sm onClick={() => goto('s-crewprofile')}>View</Btn></td></tr>
            <tr><td>2/O S. Patel</td><td>2nd Officer</td><td>MV Oceanic Star</td><td>CHN-78901</td><td><Badge tone="gn">Valid</Badge></td><td><Badge tone="rd">Expiring</Badge></td><td><Badge tone="yl">Applied</Badge></td><td>Jun 10, 2026</td><td><Btn tone="s" sm onClick={() => goto('s-crewprofile')}>View</Btn></td></tr>
            <tr><td>C/E M. Das</td><td>Chief Engineer</td><td>MV Horizon</td><td>KOL-56234</td><td><Badge tone="gn">Valid</Badge></td><td><Badge tone="gn">Valid</Badge></td><td><Badge tone="yl">Pending</Badge></td><td>Sep 05, 2026</td><td><Btn tone="s" sm onClick={() => goto('s-crewprofile')}>View</Btn></td></tr>
            <tr><td>2/E Ramesh K.</td><td>2nd Engineer</td><td>MV Neptune</td><td>VIZ-34521</td><td><Badge tone="gn">Valid</Badge></td><td><Badge tone="gn">Valid</Badge></td><td><Badge tone="gn">Valid</Badge></td><td>New Joiner</td><td><Btn tone="s" sm onClick={() => goto('s-crewprofile')}>View</Btn></td></tr>
            <tr><td>3/E V. Gupta</td><td>3rd Engineer</td><td>MV Pacific Voyager</td><td>DEL-67890</td><td><Badge tone="gn">Valid</Badge></td><td><Badge tone="gn">Valid</Badge></td><td><Badge tone="rd">Expired</Badge></td><td>Oct 12, 2026</td><td><Btn tone="s" sm onClick={() => goto('s-crewprofile')}>View</Btn></td></tr>
            <tr><td>Bosun P. Fernandes</td><td>Bosun</td><td>MV Horizon</td><td>GOA-23456</td><td><Badge tone="gn">Valid</Badge></td><td><Badge tone="rd">Expiring 7d</Badge></td><td>N/A</td><td>Jul 30, 2026</td><td><Btn tone="s" sm onClick={() => goto('s-crewprofile')}>View</Btn></td></tr>
            <tr><td>AB R. Thomas</td><td>AB</td><td>MV Atlantic Pride</td><td>KOC-11234</td><td><Badge tone="gn">Valid</Badge></td><td><Badge tone="gn">Valid</Badge></td><td>N/A</td><td>Nov 15, 2026</td><td><Btn tone="s" sm onClick={() => goto('s-crewprofile')}>View</Btn></td></tr>
          </tbody>
        </Table>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Update Crew Contact Details</h4>
        <InfoBar tone="yl" icon="fa-exclamation-triangle">
          You can update contact details and document status only. For rank/vessel/pay changes, submit request to CO (L7).
        </InfoBar>
        <FormRow>
          <Field label="Select Crew Member"><select><option>Capt. A. Mehta — MV Horizon</option><option>C/O R. Desai — MV Neptune</option><option>2/O S. Patel — MV Oceanic Star</option><option>C/E M. Das — MV Horizon</option><option>2/E Ramesh K. — MV Neptune</option><option>3/E V. Gupta — MV Pacific Voyager</option><option>Bosun P. Fernandes — MV Horizon</option></select></Field>
          <Field label="Field to Update"><select><option>Mobile Number</option><option>Email Address</option><option>Emergency Contact</option><option>Next of Kin</option><option>Permanent Address</option><option>Present Address</option><option>Bank Details</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="New Value"><input type="text" placeholder="Enter updated information..." /></Field>
          <Field label="Reason for Update"><select><option>Crew request</option><option>Routine verification</option><option>Master notification</option><option>Error correction</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Supporting Document (if any)"><input type="file" accept=".pdf,.jpg,.png" /></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" icon="fa-save">Update &amp; Notify CO</Btn></div>
      </TabPanel>
      <TabPanel active={t === 2}>
        <h4>Request Crew Data Change (Escalation to CO)</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>Select crew member...</option><option>Capt. A. Mehta — MV Horizon</option><option>C/O R. Desai — MV Neptune</option><option>2/O S. Patel — MV Oceanic Star</option></select></Field>
          <Field label="Change Type"><select><option>Rank Change</option><option>Vessel Transfer</option><option>Pay Revision</option><option>Contract Extension</option><option>Other</option></select></Field>
        </FormRow>
        <FormRow><Field label="Details / Justification"><textarea placeholder="Explain the requested change..." /></Field></FormRow>
        <FormRow><Field label="Supporting Document"><input type="file" accept=".pdf,.doc,.docx" /></Field></FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="w" icon="fa-arrow-up">Escalate to CO (L7)</Btn></div>
      </TabPanel>
    </Card>
  );
};

/* ----------- Crew Profile ----------- */
SCREEN_REGISTRY['s-crewprofile'] = function CrewProfileScreen({ goto, getTab, setTab }) {
  const t = getTab('cpf');
  return (
    <Card>
      <CardHeader
        title="Crew Profile — Capt. Avinash Mehta"
        icon="fa-id-card"
        iconColor="var(--ca-brand)"
        actions={<Btn tone="s" sm icon="fa-arrow-left" onClick={() => goto('s-crewdb')}>Back to List</Btn>}
      />
      <Tabs tabs={['Personal & Documents', 'Service History', 'Document Files']} current={t} onChange={(i) => setTab('cpf', i)} />
      <TabPanel active={t === 0}>
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 250 }}>
            <h4>Personal Information</h4>
            <Table>
              <tbody>
                <tr><td style={{ fontWeight: 600, width: '40%' }}>Full Name</td><td>Capt. Avinash Mehta</td></tr>
                <tr><td style={{ fontWeight: 600 }}>Rank</td><td>Master</td></tr>
                <tr><td style={{ fontWeight: 600 }}>CDC Number</td><td>MUM-89321</td></tr>
                <tr><td style={{ fontWeight: 600 }}>Passport</td><td>T1234567 (Exp: Mar 2031)</td></tr>
                <tr><td style={{ fontWeight: 600 }}>INDoS Number</td><td>08AB1234</td></tr>
                <tr><td style={{ fontWeight: 600 }}>DOB</td><td>15 Jun 1978 (47 years)</td></tr>
                <tr><td style={{ fontWeight: 600 }}>Nationality</td><td>Indian</td></tr>
                <tr><td style={{ fontWeight: 600 }}>Current Vessel</td><td>MV Horizon</td></tr>
                <tr><td style={{ fontWeight: 600 }}>Contract Start</td><td>Jan 15, 2026</td></tr>
                <tr><td style={{ fontWeight: 600 }}>Contract End</td><td>Jul 15, 2026</td></tr>
                <tr><td style={{ fontWeight: 600 }}>Mobile</td><td>+91 98765 43210</td></tr>
                <tr><td style={{ fontWeight: 600 }}>Email</td><td>a.mehta@seafarer.in</td></tr>
                <tr><td style={{ fontWeight: 600 }}>NOK</td><td>Mrs. S. Mehta (Wife) — +91 98765 11111</td></tr>
              </tbody>
            </Table>
          </div>
          <div style={{ flex: 1, minWidth: 250 }}>
            <h4>Document Status</h4>
            <Table>
              <tbody>
                <tr><th>Document</th><th>Number</th><th>Expiry</th><th>Status</th></tr>
                <tr><td>COC (Master)</td><td>COC-M-45678</td><td>Aug 2026</td><td><Badge tone="yl">Renewing</Badge></td></tr>
                <tr><td>GMDSS</td><td>GMDSS-9012</td><td>Dec 2027</td><td><Badge tone="gn">Valid</Badge></td></tr>
                <tr><td>Medical</td><td>MED-2026-001</td><td>Jan 2028</td><td><Badge tone="gn">Valid</Badge></td></tr>
                <tr><td>Panama Endorse.</td><td>PMA-7890</td><td>Aug 2027</td><td><Badge tone="gn">Valid</Badge></td></tr>
                <tr><td>Liberia Endorse.</td><td>LIB-3456</td><td>Mar 2027</td><td><Badge tone="gn">Valid</Badge></td></tr>
                <tr><td>Yellow Fever</td><td>YF-5678</td><td>Lifetime</td><td><Badge tone="gn">Valid</Badge></td></tr>
                <tr><td>STCW Courses</td><td>Multiple</td><td>Various</td><td><Badge tone="gn">Valid</Badge></td></tr>
              </tbody>
            </Table>
          </div>
        </div>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Service History</h4>
        <Table>
          <tbody>
            <tr><th>Vessel</th><th>Rank</th><th>From</th><th>To</th><th>Duration</th><th>Flag</th><th>Type</th></tr>
            <tr><td>MV Horizon</td><td>Master</td><td>Jan 2026</td><td>Present</td><td>4m 13d</td><td>Panama</td><td>Bulk Carrier</td></tr>
            <tr><td>MV Pacific Voyager</td><td>Master</td><td>Apr 2025</td><td>Oct 2025</td><td>6m</td><td>Liberia</td><td>Tanker</td></tr>
            <tr><td>MV Star Emerald</td><td>C/O</td><td>Aug 2024</td><td>Feb 2025</td><td>6m</td><td>Marshall Islands</td><td>Container</td></tr>
            <tr><td>MV Blue Wave</td><td>C/O</td><td>Jan 2024</td><td>Jul 2024</td><td>6m</td><td>Panama</td><td>Bulk Carrier</td></tr>
          </tbody>
        </Table>
      </TabPanel>
      <TabPanel active={t === 2}>
        <h4>Uploaded Documents</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 12, marginBottom: 16 }}>
          {[
            { name: 'COC_Master_AvinashMehta.pdf', meta: 'Uploaded: May 20, 2026 · 245 KB', bg: 'var(--ca-rd-bg)', cl: 'var(--ca-rd)' },
            { name: 'GMDSS_Certificate.pdf', meta: 'Uploaded: Jan 15, 2026 · 180 KB', bg: 'var(--ca-bl-bg)', cl: 'var(--ca-bl)' },
            { name: 'Medical_Fitness_2026.pdf', meta: 'Uploaded: Jan 10, 2026 · 320 KB', bg: 'var(--ca-gn-bg)', cl: 'var(--ca-gn)' },
            { name: 'Panama_Endorsement.pdf', meta: 'Uploaded: Feb 05, 2026 · 150 KB', bg: 'var(--ca-yl-bg)', cl: 'var(--ca-yl)' },
            { name: 'Passport_Scan.pdf', meta: 'Uploaded: Jan 15, 2026 · 400 KB', bg: 'var(--ca-pp-bg)', cl: 'var(--ca-pp)' },
          ].map((d) => (
            <div className="ca-doc-card" key={d.name}>
              <div className="ca-doc-icon" style={{ background: d.bg, color: d.cl }}>
                <i className="fa-solid fa-file-pdf"></i>
              </div>
              <div className="ca-doc-info">
                <div className="ca-doc-name">{d.name}</div>
                <div className="ca-doc-meta">{d.meta}</div>
              </div>
              <Btn tone="s" sm>View</Btn>
            </div>
          ))}
        </div>
        <h4>Upload New Document</h4>
        <FormRow>
          <Field label="Document Type"><select><option>COC</option><option>GMDSS</option><option>Medical Fitness</option><option>Flag Endorsement</option><option>Passport</option><option>CDC</option><option>STCW Certificate</option><option>Yellow Fever</option><option>Other</option></select></Field>
          <Field label="Document Number"><input type="text" placeholder="Enter doc number" /></Field>
          <Field label="Expiry Date"><input type="date" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Upload File"><input type="file" accept=".pdf,.jpg,.png" /></Field>
          <Field label="Notes"><input type="text" placeholder="Any remarks..." /></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" icon="fa-cloud-arrow-up">Upload &amp; File</Btn></div>
      </TabPanel>
    </Card>
  );
};

/* ----------- Crew Change Support ----------- */
SCREEN_REGISTRY['s-crewchange'] = function CrewChangeScreen({ getTab, setTab }) {
  const t = getTab('ccs');
  return (
    <Card>
      <CardHeader title="Crew Change Support" icon="fa-right-left" iconColor="var(--ca-yl)" />
      <Tabs tabs={['Active Changes', 'Checklist', 'Documentation Pack']} current={t} onChange={(i) => setTab('ccs', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-info-circle">Coordinate crew changes as assigned by CO/Superintendent. Track joining &amp; leaving status, prepare documentation packs, coordinate with Manning Agents.</InfoBar>
        <div className="ca-sg">
          <Stat name="Active Crew Changes" value="5" color="var(--ca-yl)" />
          <Stat name="Joining This Week" value="3" color="var(--ca-gn)" />
          <Stat name="Leaving This Week" value="2" color="var(--ca-bl)" />
          <Stat name="Docs Pending" value="4" color="var(--ca-rd)" />
        </div>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Type</th><th>Date</th><th>Port</th><th>Docs</th><th>Travel</th><th>Status</th><th>Action</th></tr>
            <tr><td>2/E Ramesh K.</td><td>2nd Engineer</td><td>MV Neptune</td><td><Badge tone="gn">Joining</Badge></td><td>May 30</td><td>Singapore</td><td><Badge tone="yl">3/5</Badge></td><td><Badge tone="gn">Booked</Badge></td><td><Badge tone="yl">In Progress</Badge></td><td><Btn tone="s" sm>Process</Btn></td></tr>
            <tr><td>AB D. Nair</td><td>AB</td><td>MV Horizon</td><td><Badge tone="gn">Joining</Badge></td><td>Jun 02</td><td>Fujairah</td><td><Badge tone="gn">5/5</Badge></td><td><Badge tone="yl">Pending</Badge></td><td><Badge tone="yl">In Progress</Badge></td><td><Btn tone="s" sm>Process</Btn></td></tr>
            <tr><td>Fitter S. Rao</td><td>Fitter</td><td>MV Oceanic Star</td><td><Badge tone="gn">Joining</Badge></td><td>Jun 05</td><td>Mumbai</td><td><Badge tone="rd">1/5</Badge></td><td><Badge tone="gy">Not Started</Badge></td><td><Badge tone="rd">Delayed</Badge></td><td><Btn tone="s" sm>Process</Btn></td></tr>
            <tr><td>3/O K. Iyer</td><td>3rd Officer</td><td>MV Pacific Voyager</td><td><Badge tone="bl">Leaving</Badge></td><td>May 29</td><td>Jebel Ali</td><td><Badge tone="gn">Complete</Badge></td><td><Badge tone="gn">Booked</Badge></td><td><Badge tone="gn">Ready</Badge></td><td><Btn tone="s" sm>Process</Btn></td></tr>
            <tr><td>Cook R. D&apos;Souza</td><td>Cook</td><td>MV Neptune</td><td><Badge tone="bl">Leaving</Badge></td><td>May 30</td><td>Singapore</td><td><Badge tone="yl">Partial</Badge></td><td><Badge tone="yl">Pending</Badge></td><td><Badge tone="yl">In Progress</Badge></td><td><Btn tone="s" sm>Process</Btn></td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 16 }}>Quick Crew Change Update</h4>
        <FormRow>
          <Field label="Select Crew Change"><select><option>2/E Ramesh — Joining MV Neptune</option><option>AB D. Nair — Joining MV Horizon</option><option>Fitter S. Rao — Joining MV Oceanic Star</option><option>3/O K. Iyer — Leaving MV Pacific Voyager</option><option>Cook D&apos;Souza — Leaving MV Neptune</option></select></Field>
          <Field label="Update Field"><select><option>Document Status</option><option>Travel Status</option><option>Port Transfer</option><option>Overall Status</option></select></Field>
          <Field label="New Value"><select><option>Complete</option><option>In Progress</option><option>Pending</option><option>Delayed</option><option>Cancelled</option></select></Field>
        </FormRow>
        <FormRow><Field label="Notes"><input type="text" placeholder="Update details..." /></Field></FormRow>
        <div style={{ marginTop: 10 }}>
          <Btn tone="p" sm icon="fa-save">Update</Btn>{' '}
          <Btn tone="w" sm icon="fa-arrow-up">Escalate to CO</Btn>
        </div>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Crew Change Checklist</h4>
        <FormRow>
          <Field label="Select Crew Change"><select><option>2/E Ramesh K. — Joining MV Neptune, May 30</option><option>AB D. Nair — Joining MV Horizon, Jun 02</option><option>Fitter S. Rao — Joining MV Oceanic Star, Jun 05</option><option>3/O K. Iyer — Leaving MV Pacific Voyager, May 29</option></select></Field>
        </FormRow>
        <div style={{ marginTop: 12 }}>
          <Check checked label="COC verified & valid" status={<Badge tone="gn">Done</Badge>} />
          <Check checked label="Medical fitness certificate valid" status={<Badge tone="gn">Done</Badge>} />
          <Check checked label="Flag state endorsement verified" status={<Badge tone="gn">Done</Badge>} />
          <Check label="STCW certificates complete" status={<Badge tone="yl">Pending</Badge>} />
          <Check label="Passport validity > 6 months" status={<Badge tone="yl">Pending</Badge>} />
          <Check label="Visa / port clearance obtained" status={<Badge tone="rd">Not Started</Badge>} />
          <Check label="Travel booked (flights + hotel)" status={<Badge tone="gn">Done</Badge>} />
          <Check label="Allotment & bank details confirmed" status={<Badge tone="yl">Pending</Badge>} />
          <Check label="Joining kit prepared" status={<Badge tone="rd">Not Started</Badge>} />
          <Check label="Master notified of arrival" status={<Badge tone="rd">Not Started</Badge>} />
        </div>
        <div style={{ marginTop: 14 }}>
          <Btn tone="p" icon="fa-save">Save Checklist</Btn>{' '}
          <Btn tone="s">Print Checklist</Btn>
        </div>
      </TabPanel>
      <TabPanel active={t === 2}>
        <h4>Crew Change Documentation Pack</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>2/E Ramesh K. — Joining MV Neptune</option><option>AB D. Nair — Joining MV Horizon</option></select></Field>
          <Field label="Pack Type"><select><option>Joining Pack (Full)</option><option>Leaving Pack (Full)</option><option>Document Verification Bundle</option><option>Port Immigration Bundle</option></select></Field>
        </FormRow>
        <InfoBar>Joining Pack includes: COC copy, Medical cert, Flag endorsements, Passport copy, STCW certificates, Visa, Allotment form, Employment contract, Pre-joining medical, Drug &amp; alcohol test results.</InfoBar>
        <div style={{ marginTop: 10 }}>
          <Btn tone="p" icon="fa-file-zipper">Generate Pack (PDF)</Btn>{' '}
          <Btn tone="s" icon="fa-print">Print Pack</Btn>{' '}
          <Btn tone="w" icon="fa-paper-plane">Send to Master</Btn>
        </div>
      </TabPanel>
    </Card>
  );
};

/* ----------- Joining Formalities ----------- */
SCREEN_REGISTRY['s-joining'] = function JoiningScreen({ getTab, setTab }) {
  const t = getTab('jfm');
  return (
    <Card>
      <CardHeader title="Joining Formalities" icon="fa-plane-arrival" iconColor="var(--ca-gn)" />
      <Tabs tabs={['Pending Joinings', 'Process Joining', 'History']} current={t} onChange={(i) => setTab('jfm', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-plane-arrival">Process all joining formalities: document verification, kit preparation, sign-on procedures, P&amp;I club notification.</InfoBar>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Join Date</th><th>Port</th><th>Docs</th><th>Kit</th><th>Sign-On</th><th>Status</th><th>Action</th></tr>
            <tr><td>2/E Ramesh K.</td><td>2nd Engineer</td><td>MV Neptune</td><td>May 30</td><td>Singapore</td><td><Badge tone="yl">Partial</Badge></td><td><Badge tone="rd">Pending</Badge></td><td><Badge tone="gy">—</Badge></td><td><Badge tone="yl">In Progress</Badge></td><td><Btn tone="s" sm>Process</Btn></td></tr>
            <tr><td>AB D. Nair</td><td>AB</td><td>MV Horizon</td><td>Jun 02</td><td>Fujairah</td><td><Badge tone="gn">Complete</Badge></td><td><Badge tone="yl">Preparing</Badge></td><td><Badge tone="gy">—</Badge></td><td><Badge tone="yl">In Progress</Badge></td><td><Btn tone="s" sm>Process</Btn></td></tr>
            <tr><td>Fitter S. Rao</td><td>Fitter</td><td>MV Oceanic Star</td><td>Jun 05</td><td>Mumbai</td><td><Badge tone="rd">Missing</Badge></td><td><Badge tone="rd">Pending</Badge></td><td><Badge tone="gy">—</Badge></td><td><Badge tone="rd">Delayed</Badge></td><td><Btn tone="s" sm>Process</Btn></td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 16 }}>Quick Joining Action</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>2/E Ramesh K. — MV Neptune</option><option>AB D. Nair — MV Horizon</option><option>Fitter S. Rao — MV Oceanic Star</option></select></Field>
          <Field label="Action"><select><option>Mark Docs Complete</option><option>Mark Kit Prepared</option><option>Mark Sign-On Done</option><option>Update Status</option></select></Field>
          <Field label="Notes"><input type="text" placeholder="Notes..." /></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" sm icon="fa-check">Apply</Btn></div>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Process Joining</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>2/E Ramesh K.</option><option>AB D. Nair</option><option>Fitter S. Rao</option></select></Field>
          <Field label="Vessel"><select><option>MV Neptune</option><option>MV Horizon</option><option>MV Oceanic Star</option></select></Field>
          <Field label="Join Date"><input type="date" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Port of Joining"><select><option>Singapore</option><option>Fujairah</option><option>Mumbai</option><option>Chennai</option><option>Jebel Ali</option><option>Rotterdam</option></select></Field>
          <Field label="Contract Duration"><select><option>4 months</option><option>6 months</option><option>8 months</option><option>9 months</option><option>12 months</option></select></Field>
          <Field label="Replacement For"><input type="text" placeholder="Name of crew being relieved..." /></Field>
        </FormRow>
        <h4 style={{ marginTop: 16 }}>Document Verification</h4>
        {[
          'CDC (Continuous Discharge Certificate)',
          'COC (Certificate of Competency)',
          'Medical Fitness Certificate',
          'Flag State Endorsement(s)',
          'STCW Certificates (BST, PST, PSCRB, AFF, MFA, SSO)',
          'Passport (validity > 6 months)',
          'Yellow Fever Vaccination',
          'Drug & Alcohol Test Certificate',
          'Pre-joining Medical',
          'Contract of Employment (signed)',
          'Allotment Form',
          'P&I Club Letter',
        ].map((label) => <Check key={label} label={label} />)}
        <FormRow style={{ marginTop: 14 }}>
          <Field label="Joining Notes"><textarea placeholder="Any special instructions, cabin assignment, handover notes..." /></Field>
        </FormRow>
        <FormRow><Field label="Upload Additional Docs"><input type="file" accept=".pdf,.jpg,.png" multiple /></Field></FormRow>
        <div style={{ marginTop: 12 }}>
          <Btn tone="p" icon="fa-check">Complete Joining Formalities</Btn>{' '}
          <Btn tone="s">Save Progress</Btn>{' '}
          <Btn tone="w" icon="fa-arrow-up">Escalate to CO</Btn>
        </div>
      </TabPanel>
      <TabPanel active={t === 2}>
        <h4>Recent Joinings Processed</h4>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Joined</th><th>Port</th><th>Processed By</th><th>Notes</th></tr>
            <tr><td>OS M. Varma</td><td>OS</td><td>MV Neptune</td><td>May 20</td><td>Mumbai</td><td>Rajesh Kumar</td><td>All docs verified, smooth joining</td></tr>
            <tr><td>Oiler P. Reddy</td><td>Oiler</td><td>MV Atlantic Pride</td><td>May 18</td><td>Chennai</td><td>Rajesh Kumar</td><td>Medical had minor delay — resolved</td></tr>
            <tr><td>AB S. George</td><td>AB</td><td>MV Horizon</td><td>May 15</td><td>Fujairah</td><td>Rajesh Kumar</td><td>Visa processing took extra day</td></tr>
          </tbody>
        </Table>
      </TabPanel>
    </Card>
  );
};

/* ----------- Leaving Formalities ----------- */
SCREEN_REGISTRY['s-leaving'] = function LeavingScreen({ getTab, setTab }) {
  const t = getTab('lfm');
  return (
    <Card>
      <CardHeader title="Leaving Formalities" icon="fa-plane-departure" iconColor="var(--ca-bl)" />
      <Tabs tabs={['Pending Leavings', 'Process Leaving', 'History']} current={t} onChange={(i) => setTab('lfm', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-plane-departure">Process leaving formalities: sign-off procedures, document return, EOS settlement, repatriation coordination.</InfoBar>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Leave Date</th><th>Port</th><th>Sign-Off</th><th>Docs Return</th><th>EOS</th><th>Status</th><th>Action</th></tr>
            <tr><td>3/O K. Iyer</td><td>3rd Officer</td><td>MV Pacific Voyager</td><td>May 29</td><td>Jebel Ali</td><td><Badge tone="gn">Done</Badge></td><td><Badge tone="gn">Done</Badge></td><td><Badge tone="yl">Pending</Badge></td><td><Badge tone="yl">In Progress</Badge></td><td><Btn tone="s" sm>Process</Btn></td></tr>
            <tr><td>Cook R. D&apos;Souza</td><td>Cook</td><td>MV Neptune</td><td>May 30</td><td>Singapore</td><td><Badge tone="yl">Pending</Badge></td><td><Badge tone="yl">Pending</Badge></td><td><Badge tone="gy">—</Badge></td><td><Badge tone="yl">In Progress</Badge></td><td><Btn tone="s" sm>Process</Btn></td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 16 }}>Quick Leaving Action</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>3/O K. Iyer — MV Pacific Voyager</option><option>Cook R. D&apos;Souza — MV Neptune</option></select></Field>
          <Field label="Action"><select><option>Mark Sign-Off Done</option><option>Mark Docs Returned</option><option>Mark EOS Settled</option><option>Update Status</option></select></Field>
          <Field label="Notes"><input type="text" placeholder="Notes..." /></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" sm icon="fa-check">Apply</Btn></div>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Process Leaving</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>3/O K. Iyer — MV Pacific Voyager</option><option>Cook R. D&apos;Souza — MV Neptune</option></select></Field>
          <Field label="Reason for Leaving"><select><option>Contract completion</option><option>Mutual consent</option><option>Medical sign-off</option><option>Compassionate</option><option>Disciplinary</option><option>Company request</option></select></Field>
          <Field label="Sign-Off Date"><input type="date" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Port of Sign-Off"><select><option>Jebel Ali</option><option>Singapore</option><option>Mumbai</option><option>Chennai</option><option>Fujairah</option></select></Field>
          <Field label="Repatriation To"><input type="text" placeholder="Home airport..." /></Field>
          <Field label="Return Flight Date"><input type="date" /></Field>
        </FormRow>
        <h4 style={{ marginTop: 16 }}>Leaving Checklist</h4>
        {[
          'Sign-off completed by Master',
          'CDC stamped with service record',
          'Original documents returned to crew',
          'Discharge book updated',
          'Final wages calculated',
          'Leave pay settlement',
          'Travel allowance processed',
          'P&I notification sent',
          'Repatriation travel booked',
          'Experience / feedback letter issued',
          'Company property returned',
        ].map((label) => <Check key={label} label={label} />)}
        <FormRow style={{ marginTop: 14 }}>
          <Field label="Leaving Notes / Remarks"><textarea placeholder="Any issues, disputes, feedback..." /></Field>
        </FormRow>
        <FormRow>
          <Field label="Master's Assessment"><select><option>Excellent — Recommend re-hire</option><option>Good — Re-hire</option><option>Satisfactory</option><option>Below Average</option><option>Do Not Re-hire</option></select></Field>
          <Field label="Upload Sign-Off Letter"><input type="file" accept=".pdf,.jpg" /></Field>
        </FormRow>
        <div style={{ marginTop: 12 }}>
          <Btn tone="p" icon="fa-check">Complete Leaving Formalities</Btn>{' '}
          <Btn tone="s">Save Progress</Btn>
        </div>
      </TabPanel>
      <TabPanel active={t === 2}>
        <h4>Recent Leavings Processed</h4>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Left</th><th>Reason</th><th>Assessment</th><th>Processed By</th></tr>
            <tr><td>2/E P. Saxena</td><td>2nd Engineer</td><td>MV Neptune</td><td>May 15</td><td>Contract completion</td><td><Badge tone="gn">Excellent</Badge></td><td>Rajesh Kumar</td></tr>
            <tr><td>OS T. Mathew</td><td>OS</td><td>MV Horizon</td><td>May 10</td><td>Mutual consent</td><td><Badge tone="bl">Good</Badge></td><td>Rajesh Kumar</td></tr>
          </tbody>
        </Table>
      </TabPanel>
    </Card>
  );
};

/* ----------- Shore Accommodation ----------- */
SCREEN_REGISTRY['s-accommodation'] = function AccommodationScreen({ openModal, getTab, setTab }) {
  const t = getTab('acm');
  return (
    <Card>
      <CardHeader
        title="Shore Accommodation & Transit Management"
        icon="fa-building"
        iconColor="var(--ca-yl)"
        actions={<Btn tone="p" sm icon="fa-plus" onClick={() => openModal('checkin')}>New Check-In</Btn>}
      />
      <Tabs
        tabs={['Current Occupants', 'Check-In / Check-Out', 'Offshore ID & Port Clearance', 'Transit Log', 'Accommodation History']}
        current={t}
        onChange={(i) => setTab('acm', i)}
      />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-building">Shore accommodation occupancy tracker. Company-provided accommodation for crew awaiting offshore ID cards, port clearances, helicopter flights, or vessel berthing. Track arrivals (including late night/midnight), meals, and departures.</InfoBar>
        <div className="ca-sg">
          <Stat name="Currently In-House" value="8" color="var(--ca-bl)" />
          <Stat name="Awaiting Offshore ID" value="3" color="var(--ca-yl)" />
          <Stat name="Awaiting Port Clearance" value="2" color="var(--ca-yl)" />
          <Stat name="Ready for Deployment" value="3" color="var(--ca-gn)" />
          <Stat name="Returning from Sea" value="2" color="var(--ca-bl)" />
          <Stat name="Total Bed Capacity" value="20" color="var(--ca-text2)" />
        </div>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Rank</th><th>Vessel / Platform</th><th>Arrival</th><th>Arrived From</th><th>Room</th><th>Waiting For</th><th>Est. Departure</th><th>Days In</th><th>Status</th><th>Action</th></tr>
            <tr><td>2/E Ramesh K.</td><td>2nd Engineer</td><td>MV Neptune</td><td>May 27, 22:30</td><td>Mumbai (AI-456)</td><td>Room 3</td><td><Badge tone="yl">Port Clearance</Badge></td><td>May 30</td><td>1</td><td><Badge tone="yl">Waiting</Badge></td><td><Btn tone="s" sm>Update</Btn></td></tr>
            <tr><td>AB D. Nair</td><td>AB</td><td>MV Horizon</td><td>May 28, 01:15</td><td>Kochi (6E-789)</td><td>Room 5</td><td><Badge tone="yl">Offshore ID Card</Badge></td><td>Jun 02</td><td>0</td><td><Badge tone="yl">Waiting</Badge></td><td><Btn tone="s" sm>Update</Btn></td></tr>
            <tr><td>Fitter S. Rao</td><td>Fitter</td><td>MV Oceanic Star</td><td>May 26, 14:00</td><td>Vizag (Train)</td><td>Room 7</td><td><Badge tone="rd">Offshore ID (Delayed)</Badge></td><td>Jun 05</td><td>2</td><td><Badge tone="rd">Delayed</Badge></td><td><Btn tone="s" sm>Update</Btn></td></tr>
            <tr><td>3/E P. Joshi</td><td>3rd Engineer</td><td>Platform Alpha</td><td>May 27, 09:00</td><td>Delhi (AI-123)</td><td>Room 2</td><td><Badge tone="yl">ADNOC Badge</Badge></td><td>May 30</td><td>1</td><td><Badge tone="yl">Waiting</Badge></td><td><Btn tone="s" sm>Update</Btn></td></tr>
            <tr><td>C/O V. Menon</td><td>Chief Officer</td><td>Platform Alpha</td><td>May 27, 09:00</td><td>Mumbai (EK-501)</td><td>Room 1</td><td><Badge tone="gn">Badge Ready — Heli tomorrow</Badge></td><td>May 29</td><td>1</td><td><Badge tone="gn">Ready</Badge></td><td><Btn tone="s" sm>Update</Btn></td></tr>
            <tr><td>OS M. Khan</td><td>OS</td><td>MV Neptune</td><td>May 28, 00:45</td><td>Kolkata (6E-234)</td><td>Room 8</td><td><Badge tone="yl">Port Clearance</Badge></td><td>May 30</td><td>0</td><td><Badge tone="yl">Waiting</Badge></td><td><Btn tone="s" sm>Update</Btn></td></tr>
            <tr style={{ background: 'var(--ca-bl-bg)' }}><td>3/O K. Iyer</td><td>3rd Officer</td><td>MV Pacific Voyager</td><td>May 29, 06:00</td><td>Sign-off from vessel</td><td>Room 4</td><td><Badge tone="bl">Return flight booking</Badge></td><td>May 29 (PM)</td><td>0</td><td><Badge tone="bl">Returning</Badge></td><td><Btn tone="s" sm>Update</Btn></td></tr>
            <tr style={{ background: 'var(--ca-bl-bg)' }}><td>Cook R. D&apos;Souza</td><td>Cook</td><td>MV Neptune</td><td>May 30 (Expected)</td><td>Sign-off from vessel</td><td>Room 6</td><td><Badge tone="bl">Return flight booking</Badge></td><td>May 30 (PM)</td><td>—</td><td><Badge tone="bl">Expected</Badge></td><td><Btn tone="s" sm>Pre-assign</Btn></td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 16 }}>Quick Occupant Update</h4>
        <FormRow>
          <Field label="Select Crew"><select><option>2/E Ramesh K. — Room 3</option><option>AB D. Nair — Room 5</option><option>Fitter S. Rao — Room 7</option><option>3/E P. Joshi — Room 2</option><option>C/O V. Menon — Room 1</option><option>OS M. Khan — Room 8</option><option>3/O K. Iyer — Room 4</option></select></Field>
          <Field label="Update Type"><select><option>Offshore ID Received</option><option>Port Clearance Obtained</option><option>Badge Collected</option><option>Helicopter Scheduled</option><option>Vessel Boarding Confirmed</option><option>Return Flight Booked</option><option>Checked Out</option><option>Room Change</option><option>Extended Stay</option></select></Field>
          <Field label="Notes"><input type="text" placeholder="Update details..." /></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" sm icon="fa-save">Update</Btn></div>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4><i className="fa-solid fa-right-to-bracket" style={{ color: 'var(--ca-gn)' }}></i> Check-In — New Arrival</h4>
        <InfoBar tone="yl" icon="fa-clock">Crew may arrive at any hour — record exact arrival time including late night / midnight arrivals. This is required for accommodation billing, meal planning, and safety headcount.</InfoBar>
        <FormRow>
          <Field label="Crew Member"><select><option>Select from joining list...</option><option>2/E Ramesh K. (MV Neptune)</option><option>AB D. Nair (MV Horizon)</option><option>Fitter S. Rao (MV Oceanic Star)</option><option>3/E P. Joshi (Platform Alpha)</option><option>C/O V. Menon (Platform Alpha)</option><option>New — Enter manually</option></select></Field>
          <Field label="Direction"><select><option>Joining — Airport to Accommodation</option><option>Joining — Self-arrived to Accommodation</option><option>Returning — Sea/Platform to Accommodation</option><option>Transfer — From another accommodation</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Arrival Date"><input type="date" /></Field>
          <Field label="Arrival Time"><input type="time" /></Field>
          <Field label="Arrived From"><input type="text" placeholder="Airport, vessel, platform..." /></Field>
        </FormRow>
        <FormRow>
          <Field label="Flight / Transport Details"><input type="text" placeholder="Flight no, PNR, train, taxi..." /></Field>
          <Field label="Picked Up By"><input type="text" placeholder="Driver name / transport arranged by" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Accommodation"><select><option>Company Shore House — Fujairah</option><option>Company Shore House — Mumbai</option><option>Company Shore House — Abu Dhabi</option><option>Hotel Transit — Airport</option><option>Agent Accommodation</option></select></Field>
          <Field label="Room Assigned"><select>{Array.from({ length: 10 }, (_, i) => <option key={i}>{`Room ${i + 1}`}</option>)}</select></Field>
          <Field label="Bed / Bunk"><select><option>Single Room</option><option>Shared — Bunk A</option><option>Shared — Bunk B</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Vessel / Platform"><select><option>MV Horizon</option><option>MV Neptune</option><option>MV Oceanic Star</option><option>MV Pacific Voyager</option><option>MV Atlantic Pride</option><option>Platform Alpha (Offshore)</option><option>Platform Bravo (Offshore)</option></select></Field>
          <Field label="Waiting For"><select><option>Offshore ID Card / Badge</option><option>Port Clearance</option><option>ADNOC Badge Processing</option><option>Aramco Badge Processing</option><option>Shell Badge Processing</option><option>Helicopter Slot</option><option>Vessel Berthing</option><option>Launch / Boat Transfer</option><option>Return Flight Booking</option><option>Medical Clearance</option><option>Other</option></select></Field>
          <Field label="Estimated Stay (days)"><input type="number" min="1" placeholder="Expected days" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Meal Preference"><select><option>Veg</option><option>Non-Veg</option><option>Vegan</option><option>No Preference</option></select></Field>
          <Field label="Special Requirements"><input type="text" placeholder="Medical diet, prayer room, etc." /></Field>
        </FormRow>
        <FormRow>
          <Field label="ID Documents Collected"><select><option>Passport held by company</option><option>Passport with crew</option><option>CDC submitted for badge</option><option>All docs with crew</option></select></Field>
          <Field label="Notes"><textarea placeholder="Late arrival notes, condition on arrival, any issues..." /></Field>
        </FormRow>
        <div style={{ marginTop: 14 }}>
          <Btn tone="p" icon="fa-right-to-bracket">Check In</Btn>{' '}
          <Btn tone="s">Save Draft</Btn>
        </div>

        <hr style={{ margin: '24px 0', borderColor: 'var(--ca-border)' }} />

        <h4><i className="fa-solid fa-right-from-bracket" style={{ color: 'var(--ca-bl)' }}></i> Check-Out — Departure</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>C/O V. Menon — Room 1 (Ready for deployment)</option><option>3/O K. Iyer — Room 4 (Returning home)</option><option>2/E Ramesh K. — Room 3</option><option>AB D. Nair — Room 5</option></select></Field>
          <Field label="Departure Type"><select><option>Departing to Vessel / Port</option><option>Departing to Offshore Platform (Heli)</option><option>Departing to Airport (Return Home)</option><option>Transfer to Another Accommodation</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Check-Out Date"><input type="date" /></Field>
          <Field label="Check-Out Time"><input type="time" /></Field>
          <Field label="Transport Arranged"><select><option>Company Vehicle to Port</option><option>Company Vehicle to Airport</option><option>Company Vehicle to Heliport</option><option>Taxi</option><option>Agent Vehicle</option><option>Self-arrange</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Destination"><input type="text" placeholder="Port, airport, heliport..." /></Field>
          <Field label="Documents Returned"><select><option>All docs returned to crew</option><option>Passport returned</option><option>CDC returned</option><option>Badge issued — originals returned</option><option>Documents sent to vessel</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Room Condition"><select><option>Good — Clean</option><option>Needs cleaning</option><option>Damage reported</option></select></Field>
          <Field label="Checkout Notes"><textarea placeholder="Any issues, items left behind, feedback..." /></Field>
        </FormRow>
        <div style={{ marginTop: 14 }}><Btn tone="p" icon="fa-right-from-bracket">Check Out</Btn></div>
      </TabPanel>
      <TabPanel active={t === 2}>
        <InfoBar tone="yl" icon="fa-id-card">Offshore ID cards (ADNOC badge, Aramco badge, Shell badge) and port clearances can take 1–5 working days. Crew must wait in shore accommodation during this processing time. Track all applications here.</InfoBar>
        <div className="ca-sg">
          <Stat name="ADNOC Badge Pending" value="2" color="var(--ca-yl)" />
          <Stat name="Aramco Badge Pending" value="0" color="var(--ca-text2)" />
          <Stat name="Port Clearance Pending" value="2" color="var(--ca-yl)" />
          <Stat name="Avg Processing Time" value="2.3 days" color="var(--ca-bl)" />
        </div>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Type</th><th>Client / Authority</th><th>Applied</th><th>Docs Submitted</th><th>Expected</th><th>Reference</th><th>Days Waiting</th><th>Status</th><th>Action</th></tr>
            <tr><td>AB D. Nair</td><td>Offshore ID</td><td>ADNOC</td><td>May 28</td><td><Badge tone="gn">Complete</Badge></td><td>Jun 01</td><td>ADNOC-2026-4521</td><td>0</td><td><Badge tone="yl">Processing</Badge></td><td><Btn tone="s" sm>Follow Up</Btn></td></tr>
            <tr><td>3/E P. Joshi</td><td>Offshore ID</td><td>ADNOC</td><td>May 27</td><td><Badge tone="gn">Complete</Badge></td><td>May 30</td><td>ADNOC-2026-4520</td><td>1</td><td><Badge tone="yl">Processing</Badge></td><td><Btn tone="s" sm>Follow Up</Btn></td></tr>
            <tr><td>Fitter S. Rao</td><td>Offshore ID</td><td>ADNOC</td><td>May 26</td><td><Badge tone="yl">Medical pending</Badge></td><td>Jun 03</td><td>ADNOC-2026-4519</td><td>2</td><td><Badge tone="rd">Delayed</Badge></td><td><Btn tone="d" sm>Escalate</Btn></td></tr>
            <tr><td>2/E Ramesh K.</td><td>Port Clearance</td><td>Singapore MPA</td><td>May 27</td><td><Badge tone="gn">Complete</Badge></td><td>May 29</td><td>SG-PC-2026-789</td><td>1</td><td><Badge tone="yl">Processing</Badge></td><td><Btn tone="s" sm>Check</Btn></td></tr>
            <tr><td>OS M. Khan</td><td>Port Clearance</td><td>Singapore MPA</td><td>May 28</td><td><Badge tone="gn">Complete</Badge></td><td>May 30</td><td>SG-PC-2026-790</td><td>0</td><td><Badge tone="bl">Submitted</Badge></td><td><Btn tone="s" sm>Check</Btn></td></tr>
            <tr><td>C/O V. Menon</td><td>Offshore ID</td><td>ADNOC</td><td>May 25</td><td><Badge tone="gn">Complete</Badge></td><td>May 28</td><td>ADNOC-2026-4518</td><td>3</td><td><Badge tone="gn">Badge Collected</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 16 }}>Submit New Application</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>Select crew in accommodation...</option><option>2/E Ramesh K.</option><option>AB D. Nair</option><option>Fitter S. Rao</option><option>3/E P. Joshi</option><option>OS M. Khan</option></select></Field>
          <Field label="Application Type"><select><option>ADNOC Offshore ID / Badge</option><option>Saudi Aramco Badge</option><option>Shell Offshore Badge</option><option>BP Offshore Badge</option><option>ONGC Offshore Pass</option><option>Port Clearance</option><option>Immigration Shore Pass</option><option>Customs Clearance</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Client / Authority"><input type="text" placeholder="e.g. ADNOC, Singapore MPA" /></Field>
          <Field label="Application Date"><input type="date" /></Field>
          <Field label="Expected Processing (days)"><input type="number" min="1" placeholder="e.g. 3" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Documents Submitted"><select><option>All documents submitted</option><option>Passport submitted</option><option>CDC + Passport submitted</option><option>Medical pending</option><option>Photo pending</option><option>Partial — see notes</option></select></Field>
          <Field label="Agent / Facilitator"><input type="text" placeholder="PRO / agent handling application" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Upload Supporting Docs"><input type="file" accept=".pdf,.jpg,.png" multiple /></Field>
          <Field label="Notes"><textarea placeholder="Any special requirements, delays, issues..." /></Field>
        </FormRow>
        <div style={{ marginTop: 12 }}>
          <Btn tone="p" icon="fa-paper-plane">Submit Application</Btn>{' '}
          <Btn tone="s">Save Draft</Btn>
        </div>
      </TabPanel>
      <TabPanel active={t === 3}>
        <InfoBar icon="fa-route">Track all crew movements: Airport → Accommodation → Port/Heliport (joining) and Vessel → Accommodation → Airport (leaving). Essential for safety headcount, transport coordination, and billing.</InfoBar>
        <Table>
          <tbody>
            <tr><th>Date/Time</th><th>Crew</th><th>Movement</th><th>From</th><th>To</th><th>Transport</th><th>Driver / Vehicle</th><th>Status</th></tr>
            <tr><td>May 28, 01:15</td><td>AB D. Nair</td><td><Badge tone="gn">Arrival</Badge></td><td>Kochi Airport (6E-789)</td><td>Shore House — Room 5</td><td>Company Vehicle</td><td>Driver: Salim, Vehicle: DXB-4521</td><td><Badge tone="gn">Completed</Badge></td></tr>
            <tr><td>May 28, 00:45</td><td>OS M. Khan</td><td><Badge tone="gn">Arrival</Badge></td><td>Kolkata (6E-234) via Dubai</td><td>Shore House — Room 8</td><td>Company Vehicle</td><td>Driver: Salim, Vehicle: DXB-4521</td><td><Badge tone="gn">Completed</Badge></td></tr>
            <tr><td>May 29, 07:00</td><td>C/O V. Menon</td><td><Badge tone="bl">Departure</Badge></td><td>Shore House — Room 1</td><td>Heliport — Platform Alpha</td><td>Company Vehicle</td><td>Scheduled</td><td><Badge tone="yl">Scheduled</Badge></td></tr>
            <tr><td>May 29, 06:00</td><td>3/O K. Iyer</td><td><Badge tone="pp">Return from Sea</Badge></td><td>MV Pacific Voyager (Jebel Ali)</td><td>Shore House — Room 4</td><td>Agent Vehicle</td><td>Port Agent: Al Fattan</td><td><Badge tone="yl">Expected</Badge></td></tr>
            <tr><td>May 29, 14:00</td><td>3/O K. Iyer</td><td><Badge tone="bl">Departure</Badge></td><td>Shore House — Room 4</td><td>Dubai Airport (AI-789 to Chennai)</td><td>Company Vehicle</td><td>TBD</td><td><Badge tone="gy">Planned</Badge></td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 16 }}>Log New Transit Movement</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>2/E Ramesh K.</option><option>AB D. Nair</option><option>Fitter S. Rao</option><option>3/E P. Joshi</option><option>C/O V. Menon</option><option>OS M. Khan</option><option>3/O K. Iyer</option><option>Cook R. D&apos;Souza</option></select></Field>
          <Field label="Movement Type"><select><option>Airport → Accommodation (Arrival)</option><option>Accommodation → Port (Joining vessel)</option><option>Accommodation → Heliport (Offshore)</option><option>Accommodation → Airport (Return home)</option><option>Vessel → Accommodation (Sign-off arrival)</option><option>Platform → Accommodation (Offshore return)</option><option>Accommodation → Medical Center</option><option>Accommodation → Badge Office</option><option>Other Movement</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Date"><input type="date" /></Field>
          <Field label="Time"><input type="time" /></Field>
          <Field label="From"><input type="text" placeholder="Origin location..." /></Field>
        </FormRow>
        <FormRow>
          <Field label="To"><input type="text" placeholder="Destination..." /></Field>
          <Field label="Transport"><select><option>Company Vehicle</option><option>Agent Vehicle</option><option>Taxi</option><option>Company Bus</option><option>Self-arrange</option><option>Helicopter</option><option>Launch Boat</option></select></Field>
          <Field label="Driver / Vehicle No."><input type="text" placeholder="Driver name, vehicle plate..." /></Field>
        </FormRow>
        <FormRow><Field label="Notes"><input type="text" placeholder="Flight delay, midnight arrival, special instructions..." /></Field></FormRow>
        <div style={{ marginTop: 12 }}><Btn tone="p" icon="fa-plus">Log Movement</Btn></div>
      </TabPanel>
      <TabPanel active={t === 4}>
        <FormRow>
          <Field label="Search Crew"><input type="text" placeholder="Crew name..." /></Field>
          <Field label="Period"><select><option>This Month</option><option>Last Month</option><option>Last 3 Months</option><option>This Year</option><option>Custom</option></select></Field>
          <Field label="Accommodation"><select><option>All</option><option>Shore House — Fujairah</option><option>Shore House — Mumbai</option><option>Shore House — Abu Dhabi</option><option>Hotel Transit</option></select></Field>
        </FormRow>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Rank</th><th>Accommodation</th><th>Check-In</th><th>Check-Out</th><th>Days</th><th>Reason</th><th>Waiting For</th><th>Cost</th></tr>
            <tr><td>C/O V. Menon</td><td>Chief Officer</td><td>Shore House Fujairah</td><td>May 27, 09:00</td><td>May 29, 07:00</td><td>2</td><td>Joining — Platform Alpha</td><td>ADNOC Badge</td><td>$120</td></tr>
            <tr><td>OS T. Mathew</td><td>OS</td><td>Shore House Fujairah</td><td>May 13, 23:45</td><td>May 15, 08:00</td><td>2</td><td>Joining — MV Horizon</td><td>Port Clearance</td><td>$120</td></tr>
            <tr><td>Oiler P. Reddy</td><td>Oiler</td><td>Shore House Mumbai</td><td>May 16, 14:00</td><td>May 18, 06:00</td><td>2</td><td>Joining — MV Atlantic Pride</td><td>Vessel berthing</td><td>$80</td></tr>
            <tr><td>AB S. George</td><td>AB</td><td>Shore House Fujairah</td><td>May 14, 02:30</td><td>May 15, 16:00</td><td>1</td><td>Joining — MV Horizon</td><td>Port Clearance</td><td>$60</td></tr>
            <tr><td>2/E P. Saxena</td><td>2nd Engineer</td><td>Shore House Fujairah</td><td>May 15, 07:00</td><td>May 15, 22:00</td><td>1</td><td>Leaving — Return home</td><td>Return flight</td><td>$60</td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 16 }}>Accommodation Cost Summary</h4>
        <div className="ca-sg">
          <Stat name="This Month Total" value="$1,840" color="var(--ca-bl)" />
          <Stat name="Total Nights" value="28" color="var(--ca-bl)" />
          <Stat name="Avg Stay (days)" value="1.8" color="var(--ca-gn)" />
          <Stat name="Longest Wait" value="5 days" color="var(--ca-rd)" />
        </div>
        <div style={{ marginTop: 10 }}>
          <Btn tone="p" icon="fa-file-pdf">Generate Accommodation Report</Btn>{' '}
          <Btn tone="s" icon="fa-file-excel">Export to Excel</Btn>{' '}
          <Btn tone="w" icon="fa-arrow-up">Send to CO</Btn>
        </div>
      </TabPanel>
    </Card>
  );
};

/* ----------- Document Registry ----------- */
SCREEN_REGISTRY['s-docregistry'] = function DocRegistryScreen({ openModal, getTab, setTab }) {
  const t = getTab('drg');
  return (
    <Card>
      <CardHeader
        title="Document Registry"
        icon="fa-folder-open"
        iconColor="var(--ca-bl)"
        actions={<Btn tone="p" sm icon="fa-plus" onClick={() => openModal('quickupload')}>Quick Upload</Btn>}
      />
      <Tabs tabs={['Browse Documents', 'Register New', 'Bulk Upload']} current={t} onChange={(i) => setTab('drg', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-folder-open">
          Central document registry for all crew documents. Tracks document types, versions, and filing locations. <strong>MLC 2006 / ISM Code</strong> require systematic document control.
        </InfoBar>
        <div className="ca-sg">
          <Stat name="Total Documents" value="2,847" color="var(--ca-bl)" />
          <Stat name="This Month Uploads" value="87" color="var(--ca-gn)" />
          <Stat name="Pending Verification" value="12" color="var(--ca-yl)" />
          <Stat name="Archived" value="1,456" color="var(--ca-text2)" />
        </div>
        <FormRow>
          <Field label="Search Documents"><input type="text" placeholder="Name, number, crew member..." /></Field>
          <Field label="Document Type"><select><option>All Types</option><option>COC</option><option>GMDSS</option><option>Flag Endorsement</option><option>Medical Fitness</option><option>Passport</option><option>CDC</option><option>STCW Certificate</option><option>Contract</option><option>Allotment</option><option>P&amp;I Letter</option><option>Visa</option></select></Field>
          <Field label="Vessel"><select><option>All Vessels</option><option>MV Horizon</option><option>MV Neptune</option><option>MV Oceanic Star</option><option>MV Pacific Voyager</option><option>MV Atlantic Pride</option></select></Field>
          <Field label="Status"><select><option>All</option><option>Active</option><option>Expiring Soon</option><option>Expired</option><option>Archived</option></select></Field>
        </FormRow>
        <Table>
          <tbody>
            <tr><th>Doc ID</th><th>Type</th><th>Crew</th><th>Number</th><th>Vessel</th><th>Issued</th><th>Expiry</th><th>Status</th><th>Action</th></tr>
            <tr><td>DOC-2847</td><td>COC (Master)</td><td>Capt. Mehta</td><td>COC-M-45678</td><td>MV Horizon</td><td>Aug 2021</td><td>Aug 2026</td><td><Badge tone="yl">Renewing</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>DOC-2846</td><td>GMDSS</td><td>C/O Desai</td><td>GMDSS-9012</td><td>MV Neptune</td><td>Jan 2023</td><td>Dec 2027</td><td><Badge tone="gn">Valid</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>DOC-2845</td><td>Medical</td><td>Bosun Fernandes</td><td>MED-2024-089</td><td>MV Horizon</td><td>Jun 2024</td><td>Jun 2026</td><td><Badge tone="rd">Expiring 7d</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>DOC-2844</td><td>Flag Endorse. (Panama)</td><td>C/E Das</td><td>PMA-Pending</td><td>MV Horizon</td><td>—</td><td>—</td><td><Badge tone="yl">Applied</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>DOC-2843</td><td>Passport</td><td>2/E Ramesh</td><td>T9876543</td><td>MV Neptune</td><td>Mar 2022</td><td>Mar 2032</td><td><Badge tone="gn">Valid</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>DOC-2842</td><td>STCW (BST)</td><td>AB Thomas</td><td>BST-78901</td><td>MV Atlantic Pride</td><td>May 2024</td><td>May 2029</td><td><Badge tone="gn">Valid</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
          </tbody>
        </Table>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Register New Document</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>Capt. A. Mehta — MV Horizon</option><option>C/O R. Desai — MV Neptune</option><option>2/O S. Patel — MV Oceanic Star</option><option>C/E M. Das — MV Horizon</option><option>2/E Ramesh K. — MV Neptune</option><option>3/E V. Gupta — MV Pacific Voyager</option><option>Bosun Fernandes — MV Horizon</option><option>AB Thomas — MV Atlantic Pride</option></select></Field>
          <Field label="Document Type"><select><option>COC</option><option>GMDSS</option><option>Flag Endorsement</option><option>Medical Fitness</option><option>Passport</option><option>CDC</option><option>STCW Certificate</option><option>Contract of Employment</option><option>Allotment Form</option><option>P&amp;I Letter</option><option>Visa</option><option>Drug &amp; Alcohol Test</option><option>Yellow Fever</option><option>Other</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Document Number"><input type="text" placeholder="Enter document number" /></Field>
          <Field label="Issuing Authority"><input type="text" placeholder="e.g. DG Shipping, Panama Maritime Authority" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Issue Date"><input type="date" /></Field>
          <Field label="Expiry Date"><input type="date" /></Field>
          <Field label="Place of Issue"><input type="text" placeholder="City, Country" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Upload Scan (PDF/Image)"><input type="file" accept=".pdf,.jpg,.png" /></Field>
          <Field label="Verification Status"><select><option>Pending Verification</option><option>Verified — Original Seen</option><option>Verified — Authenticated Copy</option><option>Needs Re-verification</option></select></Field>
        </FormRow>
        <FormRow><Field label="Notes"><textarea placeholder="Any remarks about this document..." /></Field></FormRow>
        <div style={{ marginTop: 12 }}>
          <Btn tone="p" icon="fa-plus">Register Document</Btn>{' '}
          <Btn tone="s">Save Draft</Btn>
        </div>
      </TabPanel>
      <TabPanel active={t === 2}>
        <h4>Bulk Upload Documents</h4>
        <InfoBar tone="yl" icon="fa-lightbulb">Upload multiple documents at once. System will attempt to auto-classify using AI OCR. Review classifications before confirming.</InfoBar>
        <UploadZone multiple title="Drop files here or click to browse" sub="Supports: PDF, JPG, PNG — Max 20 files, 50MB total" accept=".pdf,.jpg,.png" />
        <FormRow>
          <Field label="Default Crew Member (for batch)"><select><option>Auto-detect from document</option><option>Capt. A. Mehta</option><option>C/O R. Desai</option><option>2/O S. Patel</option></select></Field>
          <Field label="Default Vessel"><select><option>Auto-detect</option><option>MV Horizon</option><option>MV Neptune</option><option>MV Oceanic Star</option></select></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" icon="fa-upload">Upload &amp; Process</Btn></div>
      </TabPanel>
    </Card>
  );
};

/* ----------- Certificate Tracker ----------- */
SCREEN_REGISTRY['s-certificates'] = function CertificatesScreen({ getTab, setTab }) {
  const t = getTab('crt');
  return (
    <Card>
      <CardHeader title="Certificate Tracker" icon="fa-certificate" iconColor="var(--ca-brand)" />
      <Tabs tabs={['COC Overview', 'STCW Certificates', 'Renewal Tracking']} current={t} onChange={(i) => setTab('crt', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-certificate">Track all Certificates of Competency (COC), GMDSS, and STCW certificates for fleet crew. <strong>STCW Convention</strong> mandates valid COC for all watchkeeping officers.</InfoBar>
        <div className="ca-sg">
          <Stat name="Total COCs Tracked" value="156" color="var(--ca-bl)" />
          <Stat name="Valid" value="138" color="var(--ca-gn)" />
          <Stat name="Expiring (90 days)" value="14" color="var(--ca-yl)" />
          <Stat name="Expired / Renewing" value="4" color="var(--ca-rd)" />
        </div>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>COC Grade</th><th>Number</th><th>Issue</th><th>Expiry</th><th>Days Left</th><th>Status</th><th>Action</th></tr>
            <tr><td>Capt. Mehta</td><td>Master</td><td>MV Horizon</td><td>Master (FG)</td><td>COC-M-45678</td><td>Aug 2021</td><td>Aug 2026</td><td style={{ color: 'var(--ca-yl)', fontWeight: 700 }}>72</td><td><Badge tone="yl">Renewing</Badge></td><td><Btn tone="s" sm>Track</Btn></td></tr>
            <tr><td>C/O Desai</td><td>Chief Officer</td><td>MV Neptune</td><td>Mate (FG)</td><td>COC-CO-34567</td><td>Mar 2022</td><td>Mar 2027</td><td style={{ color: 'var(--ca-gn)' }}>292</td><td><Badge tone="gn">Valid</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>2/O Patel</td><td>2nd Officer</td><td>MV Oceanic Star</td><td>2/O (FG)</td><td>COC-2O-23456</td><td>Jun 2023</td><td>Jun 2028</td><td style={{ color: 'var(--ca-gn)' }}>748</td><td><Badge tone="gn">Valid</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>C/E Das</td><td>Chief Engineer</td><td>MV Horizon</td><td>C/E (Motor)</td><td>COC-CE-56789</td><td>Jan 2022</td><td>Jan 2027</td><td style={{ color: 'var(--ca-gn)' }}>228</td><td><Badge tone="gn">Valid</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>3/E Gupta</td><td>3rd Engineer</td><td>MV Pacific Voyager</td><td>3/E (Motor)</td><td>COC-3E-67890</td><td>Sep 2023</td><td>Sep 2028</td><td style={{ color: 'var(--ca-gn)' }}>830</td><td><Badge tone="gn">Valid</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 16 }}>Quick Certificate Verification</h4>
        <FormRow>
          <Field label="Select Certificate"><select><option>Capt. Mehta — COC Master FG</option><option>C/O Desai — COC Mate FG</option><option>2/O Patel — COC 2/O FG</option><option>C/E Das — COC C/E Motor</option><option>3/E Gupta — COC 3/E Motor</option></select></Field>
          <Field label="Verification Status"><select><option>Verified — Original Seen</option><option>Verified — Authenticated Copy</option><option>Needs Re-verification</option><option>Renewal Initiated</option></select></Field>
          <Field label="Verified Date"><input type="date" /></Field>
        </FormRow>
        <FormRow><Field label="Notes"><input type="text" placeholder="Verification notes..." /></Field></FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" sm icon="fa-check">Update Verification</Btn></div>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>STCW Certificates</h4>
        <FormRow>
          <Field label="Filter by Crew"><select><option>All Crew</option><option>Capt. Mehta</option><option>C/O Desai</option><option>2/O Patel</option><option>C/E Das</option><option>2/E Ramesh</option></select></Field>
          <Field label="Certificate Type"><select><option>All STCW</option><option>BST (Basic Safety)</option><option>PST (Proficiency Survival Craft)</option><option>PSCRB (Proficiency Survival Craft &amp; Rescue)</option><option>AFF (Advanced Fire Fighting)</option><option>MFA (Medical First Aid)</option><option>SSO (Ship Security Officer)</option><option>ECDIS</option><option>BRM/ERM</option><option>Tanker Familiarization</option></select></Field>
        </FormRow>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Certificate</th><th>Number</th><th>Issued</th><th>Expiry</th><th>Status</th></tr>
            <tr><td>Capt. Mehta</td><td>BST</td><td>BST-45001</td><td>Mar 2024</td><td>Mar 2029</td><td><Badge tone="gn">Valid</Badge></td></tr>
            <tr><td>Capt. Mehta</td><td>AFF</td><td>AFF-45002</td><td>Mar 2024</td><td>Mar 2029</td><td><Badge tone="gn">Valid</Badge></td></tr>
            <tr><td>Capt. Mehta</td><td>SSO</td><td>SSO-45003</td><td>Mar 2024</td><td>Mar 2029</td><td><Badge tone="gn">Valid</Badge></td></tr>
            <tr><td>C/O Desai</td><td>BST</td><td>BST-34001</td><td>Jan 2024</td><td>Jan 2029</td><td><Badge tone="gn">Valid</Badge></td></tr>
            <tr><td>C/O Desai</td><td>ECDIS</td><td>ECD-34002</td><td>Feb 2024</td><td>Feb 2029</td><td><Badge tone="gn">Valid</Badge></td></tr>
            <tr><td>2/O Patel</td><td>BST</td><td>BST-23001</td><td>May 2023</td><td>May 2028</td><td><Badge tone="gn">Valid</Badge></td></tr>
            <tr><td>Bosun Fernandes</td><td>BST</td><td>BST-67001</td><td>Apr 2024</td><td>Apr 2029</td><td><Badge tone="gn">Valid</Badge></td></tr>
          </tbody>
        </Table>
      </TabPanel>
      <TabPanel active={t === 2}>
        <h4>Renewal Tracking</h4>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Certificate</th><th>Current Expiry</th><th>Renewal Started</th><th>Application Ref</th><th>Expected</th><th>Status</th><th>Action</th></tr>
            <tr><td>Capt. Mehta</td><td>COC (Master FG)</td><td>Aug 2026</td><td>May 15, 2026</td><td>DGS-REN-2026-4521</td><td>Jul 2026</td><td><Badge tone="yl">Under Review</Badge></td><td><Btn tone="s" sm>Follow Up</Btn></td></tr>
            <tr><td>3/O Iyer</td><td>BST</td><td>Jul 2026</td><td>May 20, 2026</td><td>STCW-REN-2026-890</td><td>Jun 2026</td><td><Badge tone="bl">Enrolled</Badge></td><td><Btn tone="s" sm>Check</Btn></td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 16 }}>Submit Renewal Request</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>Select crew...</option><option>Capt. Mehta</option><option>C/O Desai</option><option>2/O Patel</option></select></Field>
          <Field label="Certificate"><select><option>COC</option><option>GMDSS</option><option>BST</option><option>AFF</option><option>MFA</option><option>SSO</option><option>ECDIS</option></select></Field>
          <Field label="Current Expiry"><input type="date" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Renewal Authority"><input type="text" placeholder="e.g. DG Shipping Mumbai" /></Field>
          <Field label="Application Reference"><input type="text" placeholder="Application/receipt number" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Upload Application Copy"><input type="file" accept=".pdf,.jpg,.png" /></Field>
          <Field label="Notes"><textarea placeholder="Any additional details..." /></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" icon="fa-plus">Submit Renewal</Btn></div>
      </TabPanel>
    </Card>
  );
};

/* ----------- Flag State Endorsements ----------- */
SCREEN_REGISTRY['s-flagstate'] = function FlagStateScreen({ getTab, setTab }) {
  const t = getTab('fse');
  return (
    <Card>
      <CardHeader title="Flag State Endorsements" icon="fa-flag" iconColor="var(--ca-yl)" />
      <Tabs tabs={['Endorsement Matrix', 'Apply New', 'Track Applications']} current={t} onChange={(i) => setTab('fse', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-flag">Track flag state endorsements required for officers to serve on vessels under specific flags. Officers need valid endorsements matching the vessel&apos;s flag state. <strong>STCW Regulation I/10</strong> governs recognition of certificates.</InfoBar>
        <div className="ca-sg">
          <Stat name="Total Endorsements" value="89" color="var(--ca-bl)" />
          <Stat name="Valid" value="76" color="var(--ca-gn)" />
          <Stat name="Applied / Pending" value="6" color="var(--ca-yl)" />
          <Stat name="Expired / Needed" value="7" color="var(--ca-rd)" />
        </div>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Rank</th><th>Flag State</th><th>Endorsement No.</th><th>Vessel</th><th>Issued</th><th>Expiry</th><th>Status</th><th>Action</th></tr>
            <tr><td>Capt. Mehta</td><td>Master</td><td>🇵🇦 Panama</td><td>PMA-7890</td><td>MV Horizon</td><td>Sep 2022</td><td>Aug 2027</td><td><Badge tone="gn">Valid</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>Capt. Mehta</td><td>Master</td><td>🇱🇷 Liberia</td><td>LIB-3456</td><td>—</td><td>Apr 2022</td><td>Mar 2027</td><td><Badge tone="gn">Valid</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>C/E Das</td><td>Chief Engineer</td><td>🇵🇦 Panama</td><td>PMA-Pending</td><td>MV Horizon</td><td>—</td><td>—</td><td><Badge tone="yl">Applied</Badge></td><td><Btn tone="s" sm>Track</Btn></td></tr>
            <tr><td>2/O Patel</td><td>2nd Officer</td><td>🇲🇭 Marshall Islands</td><td>MI-Applied</td><td>MV Oceanic Star</td><td>—</td><td>—</td><td><Badge tone="yl">Applied</Badge></td><td><Btn tone="s" sm>Track</Btn></td></tr>
            <tr><td>3/E Gupta</td><td>3rd Engineer</td><td>🇵🇦 Panama</td><td>PMA-9012 (Expired)</td><td>MV Pacific Voyager</td><td>Jun 2021</td><td>May 2026</td><td><Badge tone="rd">Expired</Badge></td><td><Btn tone="d" sm>Renew</Btn></td></tr>
          </tbody>
        </Table>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Apply for New Endorsement</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>Capt. A. Mehta</option><option>C/O R. Desai</option><option>2/O S. Patel</option><option>C/E M. Das</option><option>2/E Ramesh K.</option><option>3/E V. Gupta</option></select></Field>
          <Field label="Flag State"><select><option>Panama</option><option>Liberia</option><option>Marshall Islands</option><option>Bahamas</option><option>Singapore</option><option>Malta</option><option>Cyprus</option><option>Hong Kong</option><option>Bermuda</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="COC Number (Indian)"><input type="text" placeholder="Original COC reference" /></Field>
          <Field label="Application Date"><input type="date" /></Field>
          <Field label="Agent / Facilitator"><input type="text" placeholder="If using agent for application" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Upload COC Copy"><input type="file" accept=".pdf,.jpg,.png" /></Field>
          <Field label="Upload Passport Copy"><input type="file" accept=".pdf,.jpg,.png" /></Field>
          <Field label="Upload Photo"><input type="file" accept=".jpg,.png" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Payment Reference"><input type="text" placeholder="Fee payment receipt number" /></Field>
          <Field label="Application Fee (USD)"><input type="number" placeholder="Amount paid" /></Field>
        </FormRow>
        <FormRow><Field label="Notes"><textarea placeholder="Any remarks or special instructions..." /></Field></FormRow>
        <div style={{ marginTop: 12 }}>
          <Btn tone="p" icon="fa-paper-plane">Submit Application</Btn>{' '}
          <Btn tone="s">Save Draft</Btn>
        </div>
      </TabPanel>
      <TabPanel active={t === 2}>
        <h4>Flag State Application Tracker</h4>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Flag</th><th>Applied</th><th>Ref No.</th><th>Fee</th><th>Expected</th><th>Status</th><th>Action</th></tr>
            <tr><td>C/E Das</td><td>🇵🇦 Panama</td><td>May 10</td><td>PMA-APP-2026-789</td><td>$150</td><td>Jun 10</td><td><Badge tone="yl">Processing</Badge></td><td><Btn tone="s" sm>Follow Up</Btn></td></tr>
            <tr><td>2/O Patel</td><td>🇲🇭 Marshall Islands</td><td>May 15</td><td>MI-APP-2026-456</td><td>$200</td><td>Jun 15</td><td><Badge tone="bl">Under Review</Badge></td><td><Btn tone="s" sm>Follow Up</Btn></td></tr>
            <tr><td>3/E Gupta</td><td>🇵🇦 Panama</td><td>May 25</td><td>PMA-REN-2026-012</td><td>$150</td><td>Jun 25</td><td><Badge tone="bl">Submitted</Badge></td><td><Btn tone="s" sm>Check</Btn></td></tr>
          </tbody>
        </Table>
      </TabPanel>
    </Card>
  );
};

/* ----------- Medical Certificates ----------- */
SCREEN_REGISTRY['s-medical'] = function MedicalScreen({ openModal, getTab, setTab }) {
  const t = getTab('mdc');
  return (
    <Card>
      <CardHeader title="Medical Certificates" icon="fa-heart-pulse" iconColor="var(--ca-rd)" />
      <Tabs tabs={['Medical Status', 'Register / Update', 'History']} current={t} onChange={(i) => setTab('mdc', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-heart-pulse">Track medical fitness certificates for all crew. <strong>MLC 2006 Standard A2.1 / ILO 73</strong>: All seafarers must hold valid medical certificates. <strong>STCW A-I/9</strong> sets medical standards for watchkeeping.</InfoBar>
        <div className="ca-sg">
          <Stat name="Total Crew Medicals" value="142" color="var(--ca-bl)" />
          <Stat name="Valid" value="134" color="var(--ca-gn)" />
          <Stat name="Expiring (60 days)" value="4" color="var(--ca-yl)" />
          <Stat name="Expired / Restricted" value="4" color="var(--ca-rd)" />
        </div>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Certificate No.</th><th>Issued</th><th>Expiry</th><th>Days Left</th><th>Restrictions</th><th>Status</th><th>Action</th></tr>
            <tr><td>Bosun Fernandes</td><td>Bosun</td><td>MV Horizon</td><td>MED-2024-089</td><td>Jun 2024</td><td>Jun 04, 2026</td><td style={{ color: 'var(--ca-rd)', fontWeight: 700 }}>7</td><td>None</td><td><Badge tone="rd">Expiring!</Badge></td><td><Btn tone="d" sm>Urgent</Btn></td></tr>
            <tr><td>OS Varma</td><td>OS</td><td>MV Neptune</td><td>MED-2024-120</td><td>Jul 2024</td><td>Jul 2026</td><td style={{ color: 'var(--ca-yl)', fontWeight: 700 }}>38</td><td>None</td><td><Badge tone="yl">Expiring</Badge></td><td><Btn tone="w" sm>Notify</Btn></td></tr>
            <tr><td>Capt. Mehta</td><td>Master</td><td>MV Horizon</td><td>MED-2026-001</td><td>Jan 2026</td><td>Jan 2028</td><td style={{ color: 'var(--ca-gn)' }}>605</td><td>None</td><td><Badge tone="gn">Valid</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>C/O Desai</td><td>Chief Officer</td><td>MV Neptune</td><td>MED-2025-078</td><td>Nov 2025</td><td>Nov 2027</td><td style={{ color: 'var(--ca-gn)' }}>540</td><td>None</td><td><Badge tone="gn">Valid</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>2/O Patel</td><td>2nd Officer</td><td>MV Oceanic Star</td><td>MED-2024-156</td><td>Aug 2024</td><td>Aug 2026</td><td style={{ color: 'var(--ca-yl)', fontWeight: 700 }}>65</td><td>Color vision: Restricted</td><td><Badge tone="yl">Expiring</Badge></td><td><Btn tone="w" sm>Notify</Btn></td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 16 }}>Quick Medical Action</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>Bosun Fernandes — Expiring 7d CRITICAL</option><option>OS Varma — Expiring 38d</option><option>2/O Patel — Expiring 65d (Restricted)</option></select></Field>
          <Field label="Action"><select><option>Schedule Medical Exam</option><option>Notify Crew for Renewal</option><option>Escalate to CO (Urgent)</option><option>Mark Renewal Started</option><option>Upload New Certificate</option></select></Field>
          <Field label="Notes"><input type="text" placeholder="Action notes..." /></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}>
          <Btn tone="p" sm icon="fa-check">Execute Action</Btn>{' '}
          <Btn tone="w" sm icon="fa-arrow-up" onClick={() => openModal('escalate')}>Escalate</Btn>
        </div>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Register / Update Medical Certificate</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>Bosun P. Fernandes — MV Horizon</option><option>OS M. Varma — MV Neptune</option><option>2/O S. Patel — MV Oceanic Star</option><option>Other crew member...</option></select></Field>
          <Field label="Medical Type"><select><option>Pre-Sea Medical (STCW)</option><option>Pre-Joining Medical</option><option>Periodic Medical Renewal</option><option>Drug &amp; Alcohol Test</option><option>P&amp;I Pre-Employment Medical</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Certificate Number"><input type="text" placeholder="Medical certificate number" /></Field>
          <Field label="Examining Doctor / Clinic"><input type="text" placeholder="Approved medical practitioner name" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Examination Date"><input type="date" /></Field>
          <Field label="Expiry Date"><input type="date" /></Field>
          <Field label="Fitness Category"><select><option>Fit for Sea Service — No Restrictions</option><option>Fit — With Restrictions</option><option>Temporarily Unfit</option><option>Permanently Unfit</option></select></Field>
        </FormRow>
        <FormRow><Field label="Restrictions (if any)"><textarea placeholder="Detail any medical restrictions..." /></Field></FormRow>
        <FormRow>
          <Field label="Upload Medical Certificate"><input type="file" accept=".pdf,.jpg,.png" /></Field>
          <Field label="Upload Lab Reports"><input type="file" accept=".pdf,.jpg,.png" multiple /></Field>
        </FormRow>
        <div style={{ marginTop: 12 }}>
          <Btn tone="p" icon="fa-save">Save Medical Record</Btn>{' '}
          <Btn tone="w" icon="fa-bell">Notify CO (if restricted)</Btn>
        </div>
      </TabPanel>
      <TabPanel active={t === 2}>
        <h4>Medical History Log</h4>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Type</th><th>Date</th><th>Doctor/Clinic</th><th>Result</th><th>Notes</th></tr>
            <tr><td>Bosun Fernandes</td><td>Periodic Renewal</td><td>Jun 2024</td><td>Dr. Rao, Mumbai</td><td><Badge tone="gn">Fit</Badge></td><td>No restrictions</td></tr>
            <tr><td>Bosun Fernandes</td><td>Drug &amp; Alcohol</td><td>Jun 2024</td><td>PathLab Mumbai</td><td><Badge tone="gn">Clear</Badge></td><td>All parameters normal</td></tr>
            <tr><td>2/O Patel</td><td>Pre-Joining</td><td>Aug 2024</td><td>Dr. Shah, Ahmedabad</td><td><Badge tone="yl">Fit w/ Restriction</Badge></td><td>Color vision deficiency noted</td></tr>
            <tr><td>Capt. Mehta</td><td>Periodic Renewal</td><td>Jan 2026</td><td>Dr. Nair, Mumbai</td><td><Badge tone="gn">Fit</Badge></td><td>Excellent health</td></tr>
          </tbody>
        </Table>
      </TabPanel>
    </Card>
  );
};

/* ----------- Expiry Tracker ----------- */
SCREEN_REGISTRY['s-expiry'] = function ExpiryScreen({ getTab, setTab }) {
  const t = getTab('exp');
  return (
    <Card>
      <CardHeader title="Expiry Tracker" icon="fa-clock" iconColor="var(--ca-rd)" />
      <Tabs tabs={['Critical Alerts', 'Calendar View', 'Alert Settings']} current={t} onChange={(i) => setTab('exp', i)} />
      <TabPanel active={t === 0}>
        <InfoBar tone="rd" icon="fa-clock"><strong>Critical Alerts!</strong> 22 documents expiring within 90 days across the fleet. Documents expiring within 30 days are flagged URGENT. Notifications sent to CO (L7) automatically.</InfoBar>
        <div className="ca-sg">
          <Stat name="Expiring 0–7 days" value="3" color="var(--ca-rd)" />
          <Stat name="Expiring 8–30 days" value="7" color="var(--ca-yl)" />
          <Stat name="Expiring 31–60 days" value="6" color="var(--ca-bl)" />
          <Stat name="Expiring 61–90 days" value="6" color="var(--ca-text2)" />
        </div>
        <FormRow>
          <Field label="Time Window"><select><option>All (0–90 days)</option><option>Critical (0–7 days)</option><option>Urgent (0–30 days)</option><option>Warning (31–60 days)</option><option>Notice (61–90 days)</option></select></Field>
          <Field label="Document Type"><select><option>All Types</option><option>COC</option><option>Medical</option><option>Flag Endorsement</option><option>STCW</option><option>Passport</option><option>Visa</option></select></Field>
          <Field label="Vessel"><select><option>All Vessels</option><option>MV Horizon</option><option>MV Neptune</option><option>MV Oceanic Star</option></select></Field>
        </FormRow>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Document</th><th>Vessel</th><th>Expiry</th><th>Days Left</th><th>Renewal Status</th><th>Action</th></tr>
            <tr style={{ background: 'var(--ca-rd-bg)' }}><td>Bosun Fernandes</td><td>Medical Fitness</td><td>MV Horizon</td><td>Jun 04, 2026</td><td style={{ color: 'var(--ca-rd)', fontWeight: 700 }}>7</td><td><Badge tone="rd">NOT STARTED</Badge></td><td><Btn tone="d" sm>Urgent Action</Btn></td></tr>
            <tr style={{ background: 'var(--ca-rd-bg)' }}><td>3/E Gupta</td><td>Flag Endorse. (Panama)</td><td>MV Pacific Voyager</td><td>May 30, 2026</td><td style={{ color: 'var(--ca-rd)', fontWeight: 700 }}>2</td><td><Badge tone="yl">Applied</Badge></td><td><Btn tone="d" sm>Follow Up</Btn></td></tr>
            <tr style={{ background: 'var(--ca-rd-bg)' }}><td>AB R. Thomas</td><td>BST Certificate</td><td>MV Atlantic Pride</td><td>Jun 01, 2026</td><td style={{ color: 'var(--ca-rd)', fontWeight: 700 }}>4</td><td><Badge tone="yl">Enrolled</Badge></td><td><Btn tone="w" sm>Check</Btn></td></tr>
            <tr><td>OS Varma</td><td>Medical Fitness</td><td>MV Neptune</td><td>Jul 05, 2026</td><td style={{ color: 'var(--ca-yl)' }}>38</td><td><Badge tone="gy">Not Started</Badge></td><td><Btn tone="w" sm>Notify</Btn></td></tr>
            <tr><td>2/O Patel</td><td>Medical Fitness</td><td>MV Oceanic Star</td><td>Aug 02, 2026</td><td style={{ color: 'var(--ca-yl)' }}>65</td><td><Badge tone="gy">Not Started</Badge></td><td><Btn tone="s" sm>Plan</Btn></td></tr>
            <tr><td>Capt. Mehta</td><td>COC (Master)</td><td>MV Horizon</td><td>Aug 08, 2026</td><td style={{ color: 'var(--ca-yl)' }}>72</td><td><Badge tone="yl">Renewing</Badge></td><td><Btn tone="s" sm>Track</Btn></td></tr>
          </tbody>
        </Table>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Expiry Calendar View</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
          <Card style={{ borderLeft: '4px solid var(--ca-rd)' }}>
            <h4 style={{ color: 'var(--ca-rd)' }}>June 2026</h4>
            <div style={{ fontSize: 12, lineHeight: 1.8 }}>
              <div>Jun 04 — Bosun Fernandes: Medical <Badge tone="rd">7d</Badge></div>
              <div>Jun 01 — AB Thomas: BST <Badge tone="rd">4d</Badge></div>
              <div>Jun 10 — 2/O Patel: Flag MI <Badge tone="yl">13d</Badge></div>
            </div>
          </Card>
          <Card style={{ borderLeft: '4px solid var(--ca-yl)' }}>
            <h4 style={{ color: 'var(--ca-yl)' }}>July 2026</h4>
            <div style={{ fontSize: 12, lineHeight: 1.8 }}>
              <div>Jul 05 — OS Varma: Medical <Badge tone="yl">38d</Badge></div>
              <div>Jul 15 — Capt. Mehta: Contract End</div>
              <div>Jul 30 — Bosun Fernandes: Contract End</div>
            </div>
          </Card>
          <Card style={{ borderLeft: '4px solid var(--ca-bl)' }}>
            <h4 style={{ color: 'var(--ca-bl)' }}>August 2026</h4>
            <div style={{ fontSize: 12, lineHeight: 1.8 }}>
              <div>Aug 02 — 2/O Patel: Medical <Badge tone="bl">65d</Badge></div>
              <div>Aug 08 — Capt. Mehta: COC <Badge tone="bl">72d</Badge></div>
              <div>Aug 20 — C/O Desai: Contract End</div>
            </div>
          </Card>
        </div>
      </TabPanel>
      <TabPanel active={t === 2}>
        <h4>Configure Expiry Alert Rules</h4>
        <InfoBar icon="fa-bell">Set automatic notification rules. Alerts go to you (Coordinator) and are forwarded to CO (L7) based on urgency.</InfoBar>
        <FormRow>
          <Field label="Document Type"><select><option>All Types</option><option>COC</option><option>Medical</option><option>Flag Endorsement</option><option>STCW</option><option>Passport</option></select></Field>
          <Field label="First Alert (days before)"><select><option>90 days</option><option>60 days</option><option>30 days</option></select></Field>
          <Field label="Second Alert"><select><option>30 days</option><option>14 days</option></select></Field>
          <Field label="Critical Alert"><select><option>7 days</option><option>3 days</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Auto-escalate to CO at"><select><option>30 days before expiry</option><option>14 days before expiry</option><option>7 days before expiry</option></select></Field>
          <Field label="Email Notification"><select><option>Enabled</option><option>Disabled</option></select></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" icon="fa-save">Save Alert Rules</Btn></div>
      </TabPanel>
    </Card>
  );
};

/* ----------- Scan & Upload ----------- */
SCREEN_REGISTRY['s-upload'] = function UploadScreen({ getTab, setTab }) {
  const t = getTab('upl');
  return (
    <Card>
      <CardHeader title="Scan & Upload" icon="fa-cloud-arrow-up" iconColor="var(--ca-brand)" />
      <Tabs tabs={['Quick Upload', 'Manual Upload', 'Statistics']} current={t} onChange={(i) => setTab('upl', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-cloud-arrow-up">Upload and digitize crew documents. AI OCR auto-detects document type, crew name, and expiry dates. Review and confirm before filing.</InfoBar>
        <div style={{ marginBottom: 16 }}>
          <UploadZone multiple title="Drop documents here or click to browse" sub="Supports: PDF, JPG, PNG, TIFF — Max 50MB per file" />
        </div>
        <h4>Recent Uploads</h4>
        <Table>
          <tbody>
            <tr><th>File</th><th>Type (Auto-detected)</th><th>Crew (Auto-detected)</th><th>Uploaded</th><th>Size</th><th>OCR Status</th><th>Action</th></tr>
            <tr><td>COC_Master_AvinashMehta.pdf</td><td>COC</td><td>Capt. Mehta</td><td>May 28, 10:30</td><td>245 KB</td><td><Badge tone="gn">Processed</Badge></td><td><Btn tone="s" sm>Review</Btn></td></tr>
            <tr><td>GMDSS_Renewal_Desai.pdf</td><td>GMDSS</td><td>C/O Desai</td><td>May 28, 09:15</td><td>180 KB</td><td><Badge tone="gn">Processed</Badge></td><td><Btn tone="s" sm>Review</Btn></td></tr>
            <tr><td>Medical_Scan_Fernandes.jpg</td><td>Medical</td><td>Bosun Fernandes</td><td>May 27, 16:00</td><td>1.2 MB</td><td><Badge tone="yl">Needs Review</Badge></td><td><Btn tone="w" sm>Review</Btn></td></tr>
          </tbody>
        </Table>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Manual Document Upload</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>Select crew member...</option><option>Capt. A. Mehta — MV Horizon</option><option>C/O R. Desai — MV Neptune</option><option>2/O S. Patel — MV Oceanic Star</option><option>C/E M. Das — MV Horizon</option><option>2/E Ramesh K. — MV Neptune</option><option>Bosun Fernandes — MV Horizon</option></select></Field>
          <Field label="Document Type"><select><option>COC</option><option>GMDSS</option><option>Medical Fitness</option><option>Flag Endorsement</option><option>Passport</option><option>CDC</option><option>STCW Certificate</option><option>Contract</option><option>Allotment Form</option><option>Visa</option><option>Other</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Document Number"><input type="text" placeholder="Enter document number" /></Field>
          <Field label="Expiry Date"><input type="date" /></Field>
          <Field label="Filing Category"><select><option>Active — Crew File</option><option>Active — Vessel File</option><option>Archive — Previous</option><option>Temporary — Pending Verification</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Select File"><input type="file" accept=".pdf,.jpg,.png,.tiff" /></Field>
          <Field label="Notes"><textarea placeholder="Any remarks about this document..." /></Field>
        </FormRow>
        <div style={{ marginTop: 12 }}><Btn tone="p" icon="fa-cloud-arrow-up">Upload &amp; File</Btn></div>
      </TabPanel>
      <TabPanel active={t === 2}>
        <h4>Upload Statistics</h4>
        <div className="ca-sg">
          <Stat name="Today" value="5" color="var(--ca-gn)" />
          <Stat name="This Week" value="23" color="var(--ca-bl)" />
          <Stat name="This Month" value="87" color="var(--ca-bl)" />
          <Stat name="Total Storage" value="2.4 GB" color="var(--ca-text2)" />
        </div>
        <h4>Upload History</h4>
        <Table>
          <tbody>
            <tr><th>Date</th><th>Files</th><th>Types</th><th>Auto-Filed</th><th>Manual Review</th></tr>
            <tr><td>May 28</td><td>5</td><td>COC (2), Medical (1), Passport (1), STCW (1)</td><td>4</td><td>1</td></tr>
            <tr><td>May 27</td><td>8</td><td>Flag Endorse. (3), Medical (2), COC (1), Contract (2)</td><td>7</td><td>1</td></tr>
            <tr><td>May 26</td><td>3</td><td>Visa (1), STCW (2)</td><td>3</td><td>0</td></tr>
          </tbody>
        </Table>
      </TabPanel>
    </Card>
  );
};

/* ----------- Archive & Filing ----------- */
SCREEN_REGISTRY['s-archive'] = function ArchiveScreen({ getTab, setTab }) {
  const t = getTab('arc');
  return (
    <Card>
      <CardHeader title="Archive & Filing" icon="fa-box-archive" iconColor="var(--ca-text2)" />
      <Tabs tabs={['Browse Archive', 'Archive Documents']} current={t} onChange={(i) => setTab('arc', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-box-archive">Document archive organized by crew member, vessel, and document type. ISM Code requires retention of records for minimum periods. Use this to retrieve historical documents for audits.</InfoBar>
        <FormRow>
          <Field label="Search Archive"><input type="text" placeholder="Crew name, document number, keyword..." /></Field>
          <Field label="Archive Category"><select><option>All Categories</option><option>Expired Documents</option><option>Previous Contracts</option><option>Left Crew Files</option><option>Audit Records</option><option>Correspondence</option></select></Field>
          <Field label="Year"><select><option>All Years</option><option>2026</option><option>2025</option><option>2024</option><option>2023</option></select></Field>
        </FormRow>
        <Table>
          <tbody>
            <tr><th>File</th><th>Crew</th><th>Category</th><th>Archived</th><th>Reason</th><th>Size</th><th>Action</th></tr>
            <tr><td>COC_2OPatel_Expired_2024.pdf</td><td>2/O Patel</td><td>Expired Docs</td><td>Mar 2024</td><td>Replaced by renewed COC</td><td>220 KB</td><td><Btn tone="s" sm>Retrieve</Btn></td></tr>
            <tr><td>Medical_BosunPatel_2023.pdf</td><td>Bosun Patel (Left)</td><td>Left Crew</td><td>Jan 2024</td><td>Crew left company</td><td>350 KB</td><td><Btn tone="s" sm>Retrieve</Btn></td></tr>
            <tr><td>SIRE_Bundle_MVHorizon_2025.zip</td><td>—</td><td>Audit Records</td><td>Oct 2025</td><td>SIRE inspection completed</td><td>5.8 MB</td><td><Btn tone="s" sm>Retrieve</Btn></td></tr>
            <tr><td>Contract_3ESaxena_2024.pdf</td><td>3/E Saxena (Left)</td><td>Previous Contracts</td><td>Sep 2024</td><td>Contract completed</td><td>140 KB</td><td><Btn tone="s" sm>Retrieve</Btn></td></tr>
          </tbody>
        </Table>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Archive Document</h4>
        <FormRow>
          <Field label="Select Document to Archive"><select><option>Search active documents...</option></select></Field>
          <Field label="Archive Reason"><select><option>Document expired — replaced by new</option><option>Crew left company</option><option>Contract completed</option><option>Audit completed</option><option>Superseded</option><option>Other</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Retention Period"><select><option>5 years (ISM default)</option><option>3 years</option><option>10 years</option><option>Permanent</option></select></Field>
          <Field label="Notes"><textarea placeholder="Any remarks about archiving..." /></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" icon="fa-box-archive">Archive Document</Btn></div>
        <h4 style={{ marginTop: 20 }}>Bulk Archive — Expired Documents</h4>
        <InfoBar tone="yl" icon="fa-broom">Auto-detected expired documents eligible for archiving. Review and confirm.</InfoBar>
        <Table>
          <tbody>
            <tr><th><input type="checkbox" /></th><th>Document</th><th>Crew</th><th>Expired</th><th>Replacement</th></tr>
            <tr><td><input type="checkbox" defaultChecked /></td><td>Medical MED-2023-034</td><td>OS M. Varma</td><td>Jul 2024</td><td>MED-2024-120 (Active)</td></tr>
            <tr><td><input type="checkbox" defaultChecked /></td><td>Flag Endorse. PMA-5678</td><td>3/E Gupta</td><td>May 2026</td><td>PMA-REN-2026-012 (Applied)</td></tr>
            <tr><td><input type="checkbox" /></td><td>BST Certificate BST-56001</td><td>AB Thomas</td><td>Jun 2026</td><td>Renewal enrolled</td></tr>
          </tbody>
        </Table>
        <div style={{ marginTop: 10 }}><Btn tone="p" icon="fa-box-archive">Archive Selected</Btn></div>
      </TabPanel>
    </Card>
  );
};
