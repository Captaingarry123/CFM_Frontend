import React, { useEffect, useState } from 'react';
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
import {
  fetchCrewChangesForTab,
  formatDateShort,
  formatStatusLabel,
  masterComplete,
  rankDisplay,
  signerDisplay,
  vesselNameOf,
} from '../../services/crewChangeWiring';
import {
  computeCertificateStats,
  daysUntil,
  loadCertificates,
} from '../../services/assignmentsWiring';
import { submitCrewChange } from '../../services/crewChangesApi';
import toast from 'react-hot-toast';

/* The Crew Database (`s-crewdb`), Crew Profile (`s-crewprofile`), and Crew
 * Profile Detail (`s-crewprofile-detail`) screens are rendered directly by
 * `CrewingAssistantPortal.js` using the shared Crewing Officer portal
 * components, so they intentionally do not register entries here. */

function certTone(status) {
  const s = String(status || '').toLowerCase();
  if (s.includes('expir') || s.includes('renew')) return 'yl';
  if (s.includes('valid') || s.includes('active')) return 'gn';
  if (s.includes('expired') || s.includes('invalid')) return 'rd';
  return 'bl';
}

function statusTone(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'completed' || s === 'approved') return 'gn';
  if (s === 'pending_approval' || s === 'pending' || s === 'draft') return 'yl';
  if (s === 'rejected' || s === 'cancelled') return 'rd';
  return 'bl';
}

/* ----------- Crew Change Support ----------- */
SCREEN_REGISTRY['s-crewchange'] = function CrewChangeScreen({ getTab, setTab }) {
  const t = getTab('ccs');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actingId, setActingId] = useState('');

  const reload = async () => {
    setLoading(true);
    try {
      const items = await fetchCrewChangesForTab('all');
      setRows(Array.isArray(items) ? items : []);
    } catch (err) {
      console.error('[Assistant] crew changes load failed', err);
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const items = await fetchCrewChangesForTab('all');
        if (!cancelled) setRows(Array.isArray(items) ? items : []);
      } catch (err) {
        console.error('[Assistant] crew changes load failed', err);
        if (!cancelled) setRows([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const handleProcess = async (item) => {
    const id = item._id;
    if (!id) return;
    const status = String(item.status || '').toLowerCase();
    try {
      setActingId(id);
      if (status === 'draft') {
        await submitCrewChange(id);
        toast.success('Submitted for approval');
      } else if (status === 'approved') {
        await masterComplete(id);
      } else {
        toast(`Status: ${formatStatusLabel(item.status)} · ${item.referenceCode || id}`);
      }
      await reload();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Action failed');
    } finally {
      setActingId('');
    }
  };

  const joining = rows.filter((r) => {
    const type = String(r.changeType || r.reason || '').toLowerCase();
    return type.includes('join') || (r.onSigners && r.onSigners.length);
  }).length;
  const leaving = rows.filter((r) => {
    const type = String(r.changeType || r.reason || '').toLowerCase();
    return type.includes('leav') || type.includes('sign.?off') || type.includes('relief');
  }).length;

  return (
    <Card>
      <CardHeader title="Crew Change Support" icon="fa-right-left" iconColor="var(--ca-yl)" />
      <Tabs tabs={['Active Changes', 'Checklist', 'Documentation Pack']} current={t} onChange={(i) => setTab('ccs', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-info-circle">Coordinate crew changes as assigned by CO/Superintendent. Track joining &amp; leaving status, prepare documentation packs, coordinate with Manning Agents.</InfoBar>
        <div className="ca-sg">
          <Stat name="Active Crew Changes" value={String(rows.length)} color="var(--ca-yl)" />
          <Stat name="Joining This Week" value={String(joining)} color="var(--ca-gn)" />
          <Stat name="Leaving This Week" value={String(leaving)} color="var(--ca-bl)" />
          <Stat name="Docs Pending" value={String(rows.filter((r) => String(r.status || '').toLowerCase() !== 'completed').length)} color="var(--ca-rd)" />
        </div>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Type</th><th>Date</th><th>Port</th><th>Docs</th><th>Travel</th><th>Status</th><th>Action</th></tr>
            {loading ? (
              <tr><td colSpan={10} style={{ textAlign: 'center', padding: 16 }}>Loading…</td></tr>
            ) : rows.length === 0 ? (
              <tr><td colSpan={10} style={{ textAlign: 'center', padding: 16 }}>No records found</td></tr>
            ) : rows.map((item) => {
              const crew = signerDisplay(item.onSigners) !== '—'
                ? signerDisplay(item.onSigners)
                : signerDisplay(item.offSigners);
              const typeLabel = item.changeType || item.reason || 'Crew Change';
              const isJoin = String(typeLabel).toLowerCase().includes('join');
              return (
                <tr key={item._id || item.referenceCode}>
                  <td>{crew}</td>
                  <td>{rankDisplay(item)}</td>
                  <td>{vesselNameOf(item)}</td>
                  <td><Badge tone={isJoin ? 'gn' : 'bl'}>{typeLabel}</Badge></td>
                  <td>{formatDateShort(item.targetDate || item.createdAt)}</td>
                  <td>{item.port || '—'}</td>
                  <td><Badge tone="gy">—</Badge></td>
                  <td><Badge tone="gy">—</Badge></td>
                  <td><Badge tone={statusTone(item.status)}>{formatStatusLabel(item.status)}</Badge></td>
                  <td>
                    <Btn
                      tone="s"
                      sm
                      disabled={actingId === item._id}
                      onClick={() => handleProcess(item)}
                    >
                      {String(item.status || '').toLowerCase() === 'draft'
                        ? 'Submit'
                        : String(item.status || '').toLowerCase() === 'approved'
                          ? 'Complete'
                          : 'Process'}
                    </Btn>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
        <h4 style={{ marginTop: 16 }}>Quick Crew Change Update</h4>
        <FormRow>
          <Field label="Select Crew Change">
            <select>
              {rows.length === 0
                ? <option>No crew changes</option>
                : rows.map((item) => (
                  <option key={item._id || item.referenceCode}>
                    {signerDisplay(item.onSigners) !== '—' ? signerDisplay(item.onSigners) : signerDisplay(item.offSigners)}
                    {' — '}
                    {vesselNameOf(item)}
                  </option>
                ))}
            </select>
          </Field>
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
          <Field label="Select Crew Change">
            <select>
              {rows.length === 0
                ? <option>No crew changes</option>
                : rows.map((item) => (
                  <option key={`chk-${item._id || item.referenceCode}`}>
                    {signerDisplay(item.onSigners) !== '—' ? signerDisplay(item.onSigners) : signerDisplay(item.offSigners)}
                    {' — '}
                    {vesselNameOf(item)}
                  </option>
                ))}
            </select>
          </Field>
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
          <Field label="Crew Member">
            <select>
              {rows.length === 0
                ? <option>No crew changes</option>
                : rows.map((item) => (
                  <option key={`pack-${item._id || item.referenceCode}`}>
                    {signerDisplay(item.onSigners) !== '—' ? signerDisplay(item.onSigners) : signerDisplay(item.offSigners)}
                    {' — '}
                    {vesselNameOf(item)}
                  </option>
                ))}
            </select>
          </Field>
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
SCREEN_REGISTRY['s-joining'] = function JoiningScreen({ getTab, setTab, openModal }) {
  const t = getTab('jfm');
  return (
    <Card>
      <CardHeader
        title="Joining Formalities"
        icon="fa-plane-arrival"
        iconColor="var(--ca-gn)"
        actions={
          t === 0
            ? <Btn tone="p" sm icon="fa-plus" onClick={() => openModal && openModal('processjoining')}>Add</Btn>
            : null
        }
      />
      <Tabs tabs={['Pending Joinings', 'History']} current={t} onChange={(i) => setTab('jfm', i)} />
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
SCREEN_REGISTRY['s-leaving'] = function LeavingScreen({ getTab, setTab, openModal }) {
  const t = getTab('lfm');
  return (
    <Card>
      <CardHeader
        title="Leaving Formalities"
        icon="fa-plane-departure"
        iconColor="var(--ca-bl)"
        actions={
          t === 0
            ? <Btn tone="p" sm icon="fa-plus" onClick={() => openModal && openModal('processleaving')}>Add</Btn>
            : null
        }
      />
      <Tabs tabs={['Pending Leavings', 'History']} current={t} onChange={(i) => setTab('lfm', i)} />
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
        actions={
          t === 1
            ? (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <Btn tone="p" sm icon="fa-right-to-bracket" onClick={() => openModal('fullcheckin')}>Check-In</Btn>
                <Btn tone="s" sm icon="fa-right-from-bracket" onClick={() => openModal('fullcheckout')}>Check-Out</Btn>
              </div>
            )
            : t === 2
              ? <Btn tone="p" sm icon="fa-plus" onClick={() => openModal('newapplication')}>Submit New Application</Btn>
              : t === 3
                ? <Btn tone="p" sm icon="fa-plus" onClick={() => openModal('newtransit')}>New Transit Movement</Btn>
                : null
        }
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
            <tr><td>2/E Ramesh K.</td><td>2nd Engineer</td><td>MV Neptune</td><td>May 27, 22:30</td><td>Mumbai (AI-456)</td><td>Room 3</td><td><Badge tone="yl">Port Clearance</Badge></td><td>May 30</td><td>1</td><td><Badge tone="yl">Waiting</Badge></td><td><Btn tone="s" sm onClick={() => openModal('quickoccupant')}>Update</Btn></td></tr>
            <tr><td>AB D. Nair</td><td>AB</td><td>MV Horizon</td><td>May 28, 01:15</td><td>Kochi (6E-789)</td><td>Room 5</td><td><Badge tone="yl">Offshore ID Card</Badge></td><td>Jun 02</td><td>0</td><td><Badge tone="yl">Waiting</Badge></td><td><Btn tone="s" sm onClick={() => openModal('quickoccupant')}>Update</Btn></td></tr>
            <tr><td>Fitter S. Rao</td><td>Fitter</td><td>MV Oceanic Star</td><td>May 26, 14:00</td><td>Vizag (Train)</td><td>Room 7</td><td><Badge tone="rd">Offshore ID (Delayed)</Badge></td><td>Jun 05</td><td>2</td><td><Badge tone="rd">Delayed</Badge></td><td><Btn tone="s" sm onClick={() => openModal('quickoccupant')}>Update</Btn></td></tr>
            <tr><td>3/E P. Joshi</td><td>3rd Engineer</td><td>Platform Alpha</td><td>May 27, 09:00</td><td>Delhi (AI-123)</td><td>Room 2</td><td><Badge tone="yl">ADNOC Badge</Badge></td><td>May 30</td><td>1</td><td><Badge tone="yl">Waiting</Badge></td><td><Btn tone="s" sm onClick={() => openModal('quickoccupant')}>Update</Btn></td></tr>
            <tr><td>C/O V. Menon</td><td>Chief Officer</td><td>Platform Alpha</td><td>May 27, 09:00</td><td>Mumbai (EK-501)</td><td>Room 1</td><td><Badge tone="gn">Badge Ready — Heli tomorrow</Badge></td><td>May 29</td><td>1</td><td><Badge tone="gn">Ready</Badge></td><td><Btn tone="s" sm onClick={() => openModal('quickoccupant')}>Update</Btn></td></tr>
            <tr><td>OS M. Khan</td><td>OS</td><td>MV Neptune</td><td>May 28, 00:45</td><td>Kolkata (6E-234)</td><td>Room 8</td><td><Badge tone="yl">Port Clearance</Badge></td><td>May 30</td><td>0</td><td><Badge tone="yl">Waiting</Badge></td><td><Btn tone="s" sm onClick={() => openModal('quickoccupant')}>Update</Btn></td></tr>
            <tr style={{ background: 'var(--ca-bl-bg)' }}><td>3/O K. Iyer</td><td>3rd Officer</td><td>MV Pacific Voyager</td><td>May 29, 06:00</td><td>Sign-off from vessel</td><td>Room 4</td><td><Badge tone="bl">Return flight booking</Badge></td><td>May 29 (PM)</td><td>0</td><td><Badge tone="bl">Returning</Badge></td><td><Btn tone="s" sm onClick={() => openModal('quickoccupant')}>Update</Btn></td></tr>
            <tr style={{ background: 'var(--ca-bl-bg)' }}><td>Cook R. D&apos;Souza</td><td>Cook</td><td>MV Neptune</td><td>May 30 (Expected)</td><td>Sign-off from vessel</td><td>Room 6</td><td><Badge tone="bl">Return flight booking</Badge></td><td>May 30 (PM)</td><td>—</td><td><Badge tone="bl">Expected</Badge></td><td><Btn tone="s" sm>Pre-assign</Btn></td></tr>
          </tbody>
        </Table>
      </TabPanel>
      <TabPanel active={t === 1}>
        <InfoBar tone="yl" icon="fa-clock">Crew may arrive at any hour — record exact arrival time including late night / midnight arrivals. Use the <strong>Check-In</strong> or <strong>Check-Out</strong> button at the top right to open the form. Required for accommodation billing, meal planning, and safety headcount.</InfoBar>
        <h4 style={{ marginTop: 16 }}>Recent Check-Ins / Check-Outs</h4>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Rank</th><th>Type</th><th>Date / Time</th><th>From / To</th><th>Room</th><th>Status</th></tr>
            <tr><td>AB D. Nair</td><td>AB</td><td><Badge tone="gn">Check-In</Badge></td><td>May 28, 01:15</td><td>Kochi Airport → Room 5</td><td>Room 5</td><td><Badge tone="gn">Completed</Badge></td></tr>
            <tr><td>OS M. Khan</td><td>OS</td><td><Badge tone="gn">Check-In</Badge></td><td>May 28, 00:45</td><td>Kolkata Airport → Room 8</td><td>Room 8</td><td><Badge tone="gn">Completed</Badge></td></tr>
            <tr><td>2/E Ramesh K.</td><td>2nd Engineer</td><td><Badge tone="gn">Check-In</Badge></td><td>May 27, 22:30</td><td>Mumbai Airport → Room 3</td><td>Room 3</td><td><Badge tone="gn">Completed</Badge></td></tr>
            <tr><td>C/O V. Menon</td><td>Chief Officer</td><td><Badge tone="bl">Check-Out</Badge></td><td>May 29, 07:00</td><td>Room 1 → Heliport (Platform Alpha)</td><td>Room 1</td><td><Badge tone="yl">Scheduled</Badge></td></tr>
            <tr><td>3/O K. Iyer</td><td>3rd Officer</td><td><Badge tone="bl">Check-Out</Badge></td><td>May 29, 14:00</td><td>Room 4 → Dubai Airport (AI-789)</td><td>Room 4</td><td><Badge tone="gy">Planned</Badge></td></tr>
          </tbody>
        </Table>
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
      <Tabs tabs={['Browse Documents', 'Bulk Upload']} current={t} onChange={(i) => setTab('drg', i)} />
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
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
          <Btn tone="p" icon="fa-plus" onClick={() => openModal && openModal('registernewdoc')}>Register New Document</Btn>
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
        <h4>Bulk Upload Documents</h4>
        <InfoBar tone="yl" icon="fa-lightbulb">Upload multiple documents at once. Review and classify each document before confirming.</InfoBar>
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
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const items = await loadCertificates();
        if (!cancelled) setCerts(Array.isArray(items) ? items : []);
      } catch (err) {
        console.error('[Assistant] certificates load failed', err);
        if (!cancelled) setCerts([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const stats = computeCertificateStats(certs);
  const renewing = certs.filter((c) => {
    const d = daysUntil(c.expiryDate);
    return d != null && d >= 0 && d <= 90;
  });

  return (
    <Card>
      <CardHeader title="Certificate Tracker" icon="fa-certificate" iconColor="var(--ca-brand)" />
      <Tabs tabs={['COC Overview', 'STCW Certificates', 'Renewal Tracking']} current={t} onChange={(i) => setTab('crt', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-certificate">Track all Certificates of Competency (COC), GMDSS, and STCW certificates for fleet crew. <strong>STCW Convention</strong> mandates valid COC for all watchkeeping officers.</InfoBar>
        <div className="ca-sg">
          <Stat name="Total COCs Tracked" value={String(stats.total || 0)} color="var(--ca-bl)" />
          <Stat name="Valid" value={String(stats.valid || 0)} color="var(--ca-gn)" />
          <Stat name="Expiring (90 days)" value={String(stats.expiring90 || 0)} color="var(--ca-yl)" />
          <Stat name="Expired / Renewing" value={String(stats.expired || 0)} color="var(--ca-rd)" />
        </div>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>COC Grade</th><th>Number</th><th>Issue</th><th>Expiry</th><th>Days Left</th><th>Status</th><th>Action</th></tr>
            {loading ? (
              <tr><td colSpan={10} style={{ textAlign: 'center', padding: 16 }}>Loading…</td></tr>
            ) : certs.length === 0 ? (
              <tr><td colSpan={10} style={{ textAlign: 'center', padding: 16 }}>No records found</td></tr>
            ) : certs.map((c) => {
              const days = daysUntil(c.expiryDate);
              return (
                <tr key={c._id || `${c.crewMember}-${c.certificateNumber}`}>
                  <td>{c.crewMember || '—'}</td>
                  <td>{c.rank || '—'}</td>
                  <td>{c.vessel || '—'}</td>
                  <td>{c.certificateTypeLabel || c.certificateType || '—'}</td>
                  <td>{c.certificateNumber || '—'}</td>
                  <td>{formatDateShort(c.issueDate)}</td>
                  <td>{formatDateShort(c.expiryDate)}</td>
                  <td style={{ color: days != null && days <= 90 ? 'var(--ca-yl)' : 'var(--ca-gn)', fontWeight: 700 }}>
                    {days == null ? '—' : days < 0 ? 'Expired' : days}
                  </td>
                  <td><Badge tone={certTone(c.status)}>{c.status || '—'}</Badge></td>
                  <td>
                    <Btn
                      tone="s"
                      sm
                      onClick={() => toast.success(`${c.crewMember || 'Crew'} · ${c.certificateTypeLabel || c.certificateType || 'Cert'} · ${c.certificateNumber || '—'}`)}
                    >
                      View
                    </Btn>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
        <h4 style={{ marginTop: 16 }}>Quick Certificate Verification</h4>
        <FormRow>
          <Field label="Select Certificate">
            <select>
              {certs.length === 0
                ? <option>No certificates</option>
                : certs.map((c) => (
                  <option key={`sel-${c._id || c.certificateNumber}`}>
                    {(c.crewMember || 'Crew')} — {(c.certificateTypeLabel || c.certificateType || 'Cert')}
                  </option>
                ))}
            </select>
          </Field>
          <Field label="Verification Status"><select><option>Verified — Original Seen</option><option>Verified — Authenticated Copy</option><option>Needs Re-verification</option><option>Renewal Initiated</option></select></Field>
          <Field label="Verified Date"><input type="date" /></Field>
        </FormRow>
        <FormRow><Field label="Notes"><input type="text" placeholder="Verification notes..." /></Field></FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" sm icon="fa-check">Update Verification</Btn></div>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>STCW Certificates</h4>
        <FormRow>
          <Field label="Filter by Crew"><select><option>All Crew</option></select></Field>
          <Field label="Certificate Type"><select><option>All STCW</option><option>BST (Basic Safety)</option><option>PST (Proficiency Survival Craft)</option><option>PSCRB (Proficiency Survival Craft &amp; Rescue)</option><option>AFF (Advanced Fire Fighting)</option><option>MFA (Medical First Aid)</option><option>SSO (Ship Security Officer)</option><option>ECDIS</option><option>BRM/ERM</option><option>Tanker Familiarization</option></select></Field>
        </FormRow>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Certificate</th><th>Number</th><th>Issued</th><th>Expiry</th><th>Status</th></tr>
            {loading ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: 16 }}>Loading…</td></tr>
            ) : certs.length === 0 ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: 16 }}>No records found</td></tr>
            ) : certs.map((c) => (
              <tr key={`stcw-${c._id || c.certificateNumber}`}>
                <td>{c.crewMember || '—'}</td>
                <td>{c.certificateTypeLabel || c.certificateType || '—'}</td>
                <td>{c.certificateNumber || '—'}</td>
                <td>{formatDateShort(c.issueDate)}</td>
                <td>{formatDateShort(c.expiryDate)}</td>
                <td><Badge tone={certTone(c.status)}>{c.status || '—'}</Badge></td>
              </tr>
            ))}
          </tbody>
        </Table>
      </TabPanel>
      <TabPanel active={t === 2}>
        <h4>Renewal Tracking</h4>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Certificate</th><th>Current Expiry</th><th>Renewal Started</th><th>Application Ref</th><th>Expected</th><th>Status</th><th>Action</th></tr>
            {loading ? (
              <tr><td colSpan={8} style={{ textAlign: 'center', padding: 16 }}>Loading…</td></tr>
            ) : renewing.length === 0 ? (
              <tr><td colSpan={8} style={{ textAlign: 'center', padding: 16 }}>No records found</td></tr>
            ) : renewing.map((c) => (
              <tr key={`ren-${c._id || c.certificateNumber}`}>
                <td>{c.crewMember || '—'}</td>
                <td>{c.certificateTypeLabel || c.certificateType || '—'}</td>
                <td>{formatDateShort(c.expiryDate)}</td>
                <td>—</td>
                <td>—</td>
                <td>—</td>
                <td><Badge tone="yl">Expiring</Badge></td>
                <td><Btn tone="s" sm>Follow Up</Btn></td>
              </tr>
            ))}
          </tbody>
        </Table>
        <h4 style={{ marginTop: 16 }}>Submit Renewal Request</h4>
        <FormRow>
          <Field label="Crew Member">
            <select>
              <option>Select crew...</option>
              {[...new Set(certs.map((c) => c.crewMember).filter(Boolean))].map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </Field>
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

        <h4 style={{ marginTop: 16 }}>Quick Endorsement Status Update</h4>
        <FormRow>
          <Field label="Select Endorsement">
            <select>
              <option>Capt. Mehta — Panama (PMA-7890)</option>
              <option>Capt. Mehta — Liberia (LIB-3456)</option>
              <option>C/E Das — Panama (PMA-Pending)</option>
              <option>2/O Patel — Marshall Islands (MI-Applied)</option>
              <option>3/E Gupta — Panama (PMA-9012)</option>
            </select>
          </Field>
          <Field label="New Status">
            <select>
              <option>Applied</option>
              <option>Under Review</option>
              <option>Issued / Valid</option>
              <option>Renewal Submitted</option>
              <option>Rejected</option>
              <option>Expired</option>
            </select>
          </Field>
        </FormRow>
        <FormRow>
          <Field label="Reference / Endorsement No.">
            <input type="text" placeholder="Update number if received..." />
          </Field>
          <Field label="Issued Date"><input type="date" /></Field>
          <Field label="Expiry Date"><input type="date" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Notes"><input type="text" placeholder="Optional remarks for this update..." /></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}>
          <Btn tone="p" sm icon="fa-save">Update</Btn>{' '}
          <Btn tone="w" sm icon="fa-arrow-up">Escalate to CO</Btn>
        </div>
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

        <h4 style={{ marginTop: 16 }}>Update Application Status</h4>
        <FormRow>
          <Field label="Select Application">
            <select>
              <option>C/E Das — Panama (PMA-APP-2026-789)</option>
              <option>2/O Patel — Marshall Islands (MI-APP-2026-456)</option>
              <option>3/E Gupta — Panama (PMA-REN-2026-012)</option>
            </select>
          </Field>
          <Field label="New Status">
            <select>
              <option>Submitted</option>
              <option>Processing</option>
              <option>Under Review</option>
              <option>Issued / Valid</option>
              <option>Rejected</option>
              <option>Resubmission Required</option>
            </select>
          </Field>
        </FormRow>
        <FormRow>
          <Field label="Endorsement Number (If Received)">
            <input type="text" placeholder="Endorsement number from flag state" />
          </Field>
          <Field label="Upload Endorsement Copy">
            <input type="file" accept=".pdf,.jpg,.png" />
          </Field>
        </FormRow>
        <div style={{ marginTop: 10 }}>
          <Btn tone="p" icon="fa-save">Update Status</Btn>
        </div>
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
/* Month-grid calendar view for the Expiry Tracker. Mirrors the look of the
 * Safety/Drills calendar (MON-SUN columns, day cells with colored event chips).
 */
const EXPIRY_CAL_MONTHS = [
  {
    year: 2026,
    month: 5, // June (0-indexed)
    label: 'June 2026',
    startWeekday: 1, // Mon=1 ... Sun=0; June 1, 2026 is Monday
    daysInMonth: 30,
    events: {
      1: [{ text: 'AB Thomas: BST Cert Exp', tone: 'rd' }],
      4: [{ text: 'Bosun Fernandes: Medical', tone: 'rd' }],
      10: [{ text: '2/O Patel: Flag MI', tone: 'yl' }],
    },
  },
  {
    year: 2026,
    month: 6, // July
    label: 'July 2026',
    startWeekday: 3, // July 1, 2026 is Wednesday
    daysInMonth: 31,
    events: {
      5: [{ text: 'OS Varma: Medical', tone: 'yl' }],
      15: [{ text: 'Capt. Mehta: Contract End', tone: 'bl' }],
      30: [{ text: 'Bosun Fernandes: Contract End', tone: 'bl' }],
    },
  },
  {
    year: 2026,
    month: 7, // August
    label: 'August 2026',
    startWeekday: 6, // August 1, 2026 is Saturday
    daysInMonth: 31,
    events: {
      2: [{ text: '2/O Patel: Medical', tone: 'bl' }],
      8: [{ text: 'Capt. Mehta: COC', tone: 'bl' }],
      20: [{ text: 'C/O Desai: Contract End', tone: 'bl' }],
    },
  },
];

const EXPIRY_CAL_TONE_STYLES = {
  rd: { background: 'var(--ca-rd-bg)', color: 'var(--ca-rd)', border: '1px solid var(--ca-rd)' },
  yl: { background: 'var(--ca-yl-bg)', color: 'var(--ca-yl)', border: '1px solid var(--ca-yl)' },
  bl: { background: 'var(--ca-bl-bg)', color: 'var(--ca-bl)', border: '1px solid var(--ca-bl)' },
  gn: { background: 'var(--ca-gn-bg)', color: 'var(--ca-gn)', border: '1px solid var(--ca-gn)' },
};

function ExpiryCalendarMonth() {
  const [monthIdx, setMonthIdx] = React.useState(0);
  const m = EXPIRY_CAL_MONTHS[monthIdx];

  // Compute the grid: leading blanks + month days + trailing blanks to fill weeks.
  // We use Mon-first week. startWeekday: 0=Sun..6=Sat -> convert to Mon-first index.
  const leading = (m.startWeekday + 6) % 7;
  const totalCells = Math.ceil((leading + m.daysInMonth) / 7) * 7;
  const cells = [];
  for (let i = 0; i < totalCells; i++) {
    const dayNum = i - leading + 1;
    const inMonth = dayNum >= 1 && dayNum <= m.daysInMonth;
    cells.push({ inMonth, dayNum: inMonth ? dayNum : null });
  }

  const dayHeaders = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            onClick={() => setMonthIdx((monthIdx - 1 + EXPIRY_CAL_MONTHS.length) % EXPIRY_CAL_MONTHS.length)}
            style={{ background: 'transparent', border: '1px solid var(--ca-border)', borderRadius: 6, width: 28, height: 28, cursor: 'pointer', color: 'var(--ca-text2)' }}
            aria-label="Previous month"
          >
            <i className="fa-solid fa-chevron-left" />
          </button>
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>{m.label}</h3>
          <span style={{ color: 'var(--ca-text2)', fontSize: 13 }}>Upcoming drills &amp; certificate expiries</span>
          <button
            type="button"
            onClick={() => setMonthIdx((monthIdx + 1) % EXPIRY_CAL_MONTHS.length)}
            style={{ background: 'transparent', border: '1px solid var(--ca-border)', borderRadius: 6, width: 28, height: 28, cursor: 'pointer', color: 'var(--ca-text2)' }}
            aria-label="Next month"
          >
            <i className="fa-solid fa-chevron-right" />
          </button>
        </div>
        <div style={{ display: 'inline-flex', borderRadius: 6, overflow: 'hidden', border: '1px solid var(--ca-border)' }}>
          <button type="button" style={{ background: 'var(--ca-yl)', color: '#fff', border: 'none', padding: '6px 18px', fontWeight: 600, cursor: 'pointer' }}>Month</button>
          <button type="button" style={{ background: 'var(--ca-card)', color: 'var(--ca-text2)', border: 'none', padding: '6px 18px', fontWeight: 600, cursor: 'pointer' }}>Year</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8 }}>
        {dayHeaders.map((d) => (
          <div key={d} style={{ textAlign: 'center', fontSize: 11, fontWeight: 700, letterSpacing: 1, color: 'var(--ca-text2)', padding: '4px 0' }}>
            {d}
          </div>
        ))}
        {cells.map((c, idx) => {
          const events = c.inMonth ? m.events[c.dayNum] || [] : [];
          return (
            <div
              key={idx}
              style={{
                minHeight: 92,
                background: c.inMonth ? 'var(--ca-card)' : 'transparent',
                border: c.inMonth ? '1px solid var(--ca-border)' : '1px dashed transparent',
                borderRadius: 8,
                padding: 8,
                opacity: c.inMonth ? 1 : 0.4,
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 700, color: c.inMonth ? 'var(--ca-text)' : 'var(--ca-text2)', marginBottom: 6 }}>
                {c.dayNum || ''}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {events.map((e, ei) => (
                  <div
                    key={ei}
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      padding: '3px 6px',
                      borderRadius: 4,
                      lineHeight: 1.3,
                      ...EXPIRY_CAL_TONE_STYLES[e.tone],
                    }}
                  >
                    {e.text}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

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
        <ExpiryCalendarMonth />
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
        <InfoBar icon="fa-cloud-arrow-up">Upload and digitize crew documents. Tag the document type, crew name, and expiry dates, then review and confirm before filing.</InfoBar>
        <div style={{ marginBottom: 16 }}>
          <UploadZone multiple title="Drop documents here or click to browse" sub="Supports: PDF, JPG, PNG, TIFF — Max 50MB per file" />
        </div>
        <h4>Recent Uploads</h4>
        <Table>
          <tbody>
            <tr><th>File</th><th>Type</th><th>Crew</th><th>Uploaded</th><th>Size</th><th>Status</th><th>Action</th></tr>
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
