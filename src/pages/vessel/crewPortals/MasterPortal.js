import React, { useEffect, useRef, useState } from 'react';
import PortalSidebarLogo from '../../../components/PortalSidebarLogo';
import PortalLogoutButton from '../../../components/PortalLogoutButton';
import './MasterPortal.css';

/**
 * MasterPortal
 *
 * Single source of truth for the Vessel Master Portal UI. The body markup is
 * embedded as a string; the sidebar is then re-extracted from that string and
 * rebuilt in JSX so it can host the shared <PortalSidebarLogo />, the
 * floating collapse toggle, and the common <PortalLogoutButton />, while the
 * rest of the portal continues to render via dangerouslySetInnerHTML. A
 * single click delegate handles nav, tab, modal, and sign-out actions via
 * data-* attributes. The active screen / tab selection is persisted in
 * localStorage so a page refresh restores the previous view.
 */

const MASTER_PORTAL_HTML = `<!-- SIDEBAR -->
<div class="sb">
<div class="slogo">
<h2><i class="fa-solid fa-ship"></i> CrewDex</h2>
<small>Vessel Master Portal</small>
<div class="vessel-badge">
<i class="fa-solid fa-anchor"></i>
<div><strong>MV CrewDex Pioneer</strong><br>IMO 9876543 &bull; Flag: Marshall Islands</div>
</div>
</div>

<div class="sbl">Bridge Overview</div>
<div class="ni active" data-action="nav" data-target="s-dashboard"><i class="fa-solid fa-gauge-high"></i> Dashboard</div>
<div class="ni" data-action="nav" data-target="s-crewonboard"><i class="fa-solid fa-users"></i> Crew On Board</div>
<div class="ni" data-action="nav" data-target="s-crewprofile"><i class="fa-solid fa-id-card"></i> Crew Profile</div>

<div class="sbl">Crew Management</div>
<div class="ni" data-action="nav" data-target="s-watchschedule"><i class="fa-solid fa-clock-rotate-left"></i> Watch Schedule</div>
<div class="ni" data-action="nav" data-target="s-resthours"><i class="fa-solid fa-bed"></i> Rest Hours (MLC)</div>
<div class="ni" data-action="nav" data-target="s-musterlist"><i class="fa-solid fa-list-ol"></i> Muster List</div>
<div class="ni" data-action="nav" data-target="s-cabins"><i class="fa-solid fa-door-open"></i> Cabin Assignment</div>
<div class="ni" data-action="nav" data-target="s-crewchange"><i class="fa-solid fa-people-arrows"></i> Crew Change Planning</div>
<div class="ni" data-action="nav" data-target="s-familiarization"><i class="fa-solid fa-chalkboard-user"></i> Familiarization</div>
<div class="ni" data-action="nav" data-target="s-appraisal"><i class="fa-solid fa-star-half-stroke"></i> Crew Appraisal</div>

<div class="sbl">Safety & Compliance</div>
<div class="ni" data-action="nav" data-target="s-emergency"><i class="fa-solid fa-bell"></i> Emergency Plan</div>
<div class="ni" data-action="nav" data-target="s-ism"><i class="fa-solid fa-shield-halved"></i> ISM / SMS</div>
<div class="ni" data-action="nav" data-target="s-drills"><i class="fa-solid fa-fire-extinguisher"></i> Drills & Exercises</div>
<div class="ni" data-action="nav" data-target="s-ptw"><i class="fa-solid fa-helmet-safety"></i> Permit to Work</div>
<div class="ni" data-action="nav" data-target="s-risk"><i class="fa-solid fa-triangle-exclamation"></i> Risk Assessment</div>
<div class="ni" data-action="nav" data-target="s-incidents"><i class="fa-solid fa-burst"></i> Incidents & Near Miss</div>
<div class="ni" data-action="nav" data-target="s-psc"><i class="fa-solid fa-clipboard-check"></i> PSC Readiness</div>
<div class="ni" data-action="nav" data-target="s-sire"><i class="fa-solid fa-magnifying-glass-chart"></i> SIRE / CDI / Vetting</div>
<div class="ni" data-action="nav" data-target="s-deficiency"><i class="fa-solid fa-list-check"></i> Deficiency Tracker</div>

<div class="sbl">Navigation & Voyage</div>
<div class="ni" data-action="nav" data-target="s-voyage"><i class="fa-solid fa-route"></i> Voyage Planning</div>
<div class="ni" data-action="nav" data-target="s-portops"><i class="fa-solid fa-harbor"></i> Port Operations</div>
<div class="ni" data-action="nav" data-target="s-noon"><i class="fa-solid fa-sun"></i> Noon Reports</div>

<div class="sbl">Documents</div>
<div class="ni" data-action="nav" data-target="s-shipcerts"><i class="fa-solid fa-certificate"></i> Ship Certificates</div>
<div class="ni" data-action="nav" data-target="s-crewdocs"><i class="fa-solid fa-folder-open"></i> Crew Documents</div>
<div class="ni" data-action="nav" data-target="s-officiallog"><i class="fa-solid fa-book"></i> Official Log Book</div>
<div class="ni" data-action="nav" data-target="s-orders"><i class="fa-solid fa-scroll"></i> Standing Orders</div>
<div class="ni" data-action="nav" data-target="s-marpol"><i class="fa-solid fa-leaf"></i> MARPOL / Env Logs</div>

<div class="sbl">Medical & Welfare</div>
<div class="ni" data-action="nav" data-target="s-medical"><i class="fa-solid fa-kit-medical"></i> Medical Log</div>
<div class="ni" data-action="nav" data-target="s-welfare"><i class="fa-solid fa-heart"></i> Crew Welfare</div>
<div class="ni" data-action="nav" data-target="s-grievance"><i class="fa-solid fa-comments"></i> Grievance</div>

<div class="sbl">Shore Communication</div>
<div class="ni" data-action="nav" data-target="s-shorecomm"><i class="fa-solid fa-satellite-dish"></i> Shore Comm Hub</div>
<div class="ni" data-action="nav" data-target="s-suptlink"><i class="fa-solid fa-link"></i> Superintendent Link</div>
<div class="ni" data-action="nav" data-target="s-dpalink"><i class="fa-solid fa-shield"></i> DPA Channel</div>
<div class="ni" data-action="nav" data-target="s-crewinglink"><i class="fa-solid fa-headset"></i> Crewing Office Link</div>
<div class="ni" data-action="nav" data-target="s-circulars"><i class="fa-solid fa-bullhorn"></i> Company Circulars</div>

<div class="sbl">Technical & Stores</div>
<div class="ni" data-action="nav" data-target="s-pms"><i class="fa-solid fa-gears"></i> PMS Overview</div>
<div class="ni" data-action="nav" data-target="s-stores"><i class="fa-solid fa-boxes-stacked"></i> Stores & Provisions</div>
<div class="ni" data-action="nav" data-target="s-budget"><i class="fa-solid fa-wallet"></i> Vessel Budget</div>

<div class="sbl">Reports</div>
<div class="ni" data-action="nav" data-target="s-monthlyreport"><i class="fa-solid fa-file-lines"></i> Monthly Report</div>
<div class="ni" data-action="nav" data-target="s-voyagereport"><i class="fa-solid fa-file-export"></i> Voyage Reports</div>

<div class="sbl">System</div>
<div class="ni" data-action="nav" data-target="s-settings"><i class="fa-solid fa-gear"></i> Settings</div>
<div class="ni" data-action="nav" data-target="s-auditlog"><i class="fa-solid fa-clock-rotate-left"></i> Audit Log</div>
</div>

<!-- MAIN AREA -->
<div class="main">
<div class="topbar">
<h2 id="page-title"><i class="fa-solid fa-gauge-high"></i> Dashboard</h2>
<div class="tright">
<button class="tbtn tbtn-s tbtn-sm" data-action="openModal" data-modal="modal-crew-search" title="Quick Crew Search"><i class="fa-solid fa-magnifying-glass"></i> Quick Crew Search</button>
<span style="font-size:12px;color:var(--text2)">Capt. Vikram Mehta &bull; Master</span>
<i class="fa-solid fa-bell" style="font-size:16px;color:var(--text2);cursor:pointer"></i><span class="tbadge">7</span>
<i class="fa-solid fa-circle-user" style="font-size:22px;color:var(--brand);cursor:pointer"></i>
</div>
</div>
<div class="content">
<div class="screen active" id="s-dashboard">
<div class="vessel-status">
<div class="vs-item"><div class="vs-label">Current Position</div><div class="vs-value">25°12'N 55°16'E</div><div class="vs-sub">Persian Gulf — En Route Fujairah</div></div>
<div class="vs-item"><div class="vs-label">Voyage Status</div><div class="vs-value">V-2026/14</div><div class="vs-sub">Jebel Ali → Fujairah OPL &bull; ETA 04 Jun 0600</div></div>
<div class="vs-item"><div class="vs-label">Vessel Status</div><div class="vs-value" style="color:#66BB6A">Operational</div><div class="vs-sub">Speed: 12.4 kts &bull; Course: 145°T</div></div>
</div>
<div class="kpi-row">
<div class="kpi"><div class="ki" style="background:#E3F2FD;color:var(--bl)"><i class="fa-solid fa-users"></i></div><div><div class="kv">24</div><div class="kl">Crew On Board</div><div class="kt" style="color:var(--gn)"><i class="fa-solid fa-check-circle"></i> Full manning</div></div></div>
<div class="kpi"><div class="ki" style="background:#FFF3E0;color:var(--yl)"><i class="fa-solid fa-people-arrows"></i></div><div><div class="kv">3</div><div class="kl">Crew Changes Due</div><div class="kt" style="color:var(--yl)"><i class="fa-solid fa-clock"></i> Next: Jun 8</div></div></div>
<div class="kpi"><div class="ki" style="background:#FFEBEE;color:var(--rd)"><i class="fa-solid fa-certificate"></i></div><div><div class="kv">2</div><div class="kl">Certs Expiring &lt;30d</div><div class="kt" style="color:var(--rd)"><i class="fa-solid fa-exclamation-triangle"></i> Action needed</div></div></div>
<div class="kpi"><div class="ki" style="background:#E8F5E9;color:var(--gn)"><i class="fa-solid fa-fire-extinguisher"></i></div><div><div class="kv">Jun 1</div><div class="kl">Last Drill</div><div class="kt" style="color:var(--gn)"><i class="fa-solid fa-check"></i> Fire & Abandon Ship</div></div></div>
<div class="kpi"><div class="ki" style="background:#EDE7F6;color:var(--vt)"><i class="fa-solid fa-bed"></i></div><div><div class="kv">0</div><div class="kl">Rest Hour Violations</div><div class="kt" style="color:var(--gn)"><i class="fa-solid fa-check-circle"></i> All compliant</div></div></div>
<div class="kpi"><div class="ki" style="background:#E0F7FA;color:var(--cy)"><i class="fa-solid fa-clipboard-check"></i></div><div><div class="kv">92%</div><div class="kl">PSC Readiness Score</div><div class="kt" style="color:var(--gn)"><i class="fa-solid fa-arrow-up"></i> +3% from last month</div></div></div>
</div>
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-gauge-high" style="color:var(--bl)"></i> Bridge Dashboard</h3></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="db">Today's Overview</button>
<button class="tb" data-action="stab" data-tabgroup="db">Upcoming Events</button>
<button class="tb" data-action="stab" data-tabgroup="db">Shore Messages</button>
<button class="tb" data-action="stab" data-tabgroup="db">Quick Actions</button>
</div>

<div class="tp active" id="db-0">
<div class="info-bar" style="background:#E3F2FD;border-color:#0F2C5A"><i class="fa-solid fa-info-circle" style="color:#06122B"></i> <strong>Today, Jun 3 2026:</strong> Vessel en route to Fujairah OPL. ETA tomorrow 0600. Pilot boarding at 0530. 2/E Ramesh joining at Fujairah — itinerary confirmed.</div>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:14px">
<div>
<h4 style="font-size:13px;margin-bottom:10px">Today's Schedule</h4>
<div class="timeline">
<div class="tl-item done"><div class="tl-time">0600</div><div class="tl-title">Morning Safety Round</div><div class="tl-desc">Completed by C/O — all stations normal</div></div>
<div class="tl-item done"><div class="tl-time">0800</div><div class="tl-title">Watch Handover: 2/O → C/O</div><div class="tl-desc">Bridge watch handover completed</div></div>
<div class="tl-item"><div class="tl-time">1000</div><div class="tl-title">Toolbox Talk — Enclosed Space Entry</div><div class="tl-desc">Engine room ballast tank inspection prep</div></div>
<div class="tl-item"><div class="tl-time">1200</div><div class="tl-title">Noon Position Report</div><div class="tl-desc">Submit daily noon report to shore</div></div>
<div class="tl-item"><div class="tl-time">1400</div><div class="tl-title">SIRE VIQ Review Session</div><div class="tl-desc">Review Ch. 4 Navigation — pre-vetting prep</div></div>
<div class="tl-item"><div class="tl-time">1800</div><div class="tl-title">Night Order Issue</div><div class="tl-desc">Issue night orders for approach to Fujairah</div></div>
</div>
</div>
<div>
<h4 style="font-size:13px;margin-bottom:10px">Active Alerts</h4>
<table class="tbl">
<tr><th>Alert</th><th>Priority</th><th>Status</th></tr>
<tr><td><i class="fa-solid fa-certificate" style="color:var(--rd)"></i> 2/O GMDSS cert expires Jun 15</td><td><span class="b rd">High</span></td><td><span class="b yl">Renewal Pending</span></td></tr>
<tr><td><i class="fa-solid fa-people-arrows" style="color:var(--yl)"></i> C/E relief due Jun 8</td><td><span class="b yl">Medium</span></td><td><span class="b bl">Confirmed</span></td></tr>
<tr><td><i class="fa-solid fa-oil-can" style="color:var(--cy)"></i> PMS: ME cylinder lube overdue 3 days</td><td><span class="b yl">Medium</span></td><td><span class="b yl">Scheduled Jun 4</span></td></tr>
<tr><td><i class="fa-solid fa-ship" style="color:var(--vt)"></i> SIRE inspection due Jun 20</td><td><span class="b bl">Info</span></td><td><span class="b bl">Preparing</span></td></tr>
<tr><td><i class="fa-solid fa-kit-medical" style="color:var(--gn)"></i> Medical chest quarterly check due</td><td><span class="b bl">Info</span></td><td><span class="b yl">Due Jun 5</span></td></tr>
</table>

<h4 style="margin-top:16px">Quick Alert Action</h4>
<div class="form-row"><div class="fi"><label>Select Alert</label><select><option>2/O GMDSS cert expires Jun 15</option><option>C/E relief due Jun 8</option><option>PMS: ME cylinder lube overdue</option><option>SIRE inspection Jun 20</option><option>Medical chest quarterly check</option></select></div>
<div class="fi"><label>Action</label><select><option>Acknowledge</option><option>Escalate to Shore</option><option>Add to Calendar</option><option>Mark Resolved</option><option>Delegate to Officer</option></select></div>
<div class="fi"><label>Assign To</label><select><option>Self (Master)</option><option>C/O Raghavan</option><option>C/E Rajendra</option><option>2/O Tanaka</option></select></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-check"></i> Process Alert</button>
</div>
</div>
</div>

<div class="tp" id="db-1">
<h4 style="margin-bottom:12px">Upcoming 14-Day Calendar</h4>
<table class="tbl">
<tr><th>Date</th><th>Event</th><th>Type</th><th>Details</th><th>Status</th></tr>
<tr><td>Jun 4</td><td>Arrive Fujairah OPL</td><td><span class="b bl">Voyage</span></td><td>Pilot boarding 0530, berth Alpha-3</td><td><span class="b gn">Confirmed</span></td></tr>
<tr><td>Jun 4</td><td>2/E Ramesh Sign-On</td><td><span class="b vt">Crew Change</span></td><td>Joining via launch 0800. Itinerary issued.</td><td><span class="b gn">Ready</span></td></tr>
<tr><td>Jun 5</td><td>Cargo Operations Start</td><td><span class="b yl">Cargo</span></td><td>Loading 45,000 MT HSFO — ETC 36 hrs</td><td><span class="b bl">Planned</span></td></tr>
<tr><td>Jun 5</td><td>Medical Chest Quarterly Inspection</td><td><span class="b pk">Medical</span></td><td>Required per MLC 2006</td><td><span class="b yl">Pending</span></td></tr>
<tr><td>Jun 7</td><td>Abandon Ship Drill</td><td><span class="b rd">Safety</span></td><td>Monthly requirement — all crew</td><td><span class="b bl">Scheduled</span></td></tr>
<tr><td>Jun 8</td><td>C/E Rajendra Sign-Off</td><td><span class="b vt">Crew Change</span></td><td>Relief C/E Prakash confirmed at Fujairah</td><td><span class="b gn">Confirmed</span></td></tr>
<tr><td>Jun 10</td><td>Depart Fujairah</td><td><span class="b bl">Voyage</span></td><td>Next port: Khalifa Port, Abu Dhabi</td><td><span class="b bl">Planned</span></td></tr>
<tr><td>Jun 15</td><td>2/O GMDSS Certificate Expiry</td><td><span class="b rd">Document</span></td><td>Renewal in progress — awaiting shore</td><td><span class="b rd">Critical</span></td></tr>
<tr><td>Jun 20</td><td>SIRE Inspection (OCIMF)</td><td><span class="b yl">Vetting</span></td><td>Inspector: TBC. Pre-vetting prep ongoing.</td><td><span class="b yl">Preparing</span></td></tr>
</table>
</div>

<div class="tp" id="db-2">
<h4 style="margin-bottom:12px">Recent Shore Messages</h4>
<table class="tbl">
<tr><th>From</th><th>Department</th><th>Subject</th><th>Time</th><th>Priority</th><th>Action</th></tr>
<tr><td>Capt. Nair</td><td>Superintendent (L6)</td><td>SIRE VIQ 8 — Navigation audit prep list</td><td>Today 09:15</td><td><span class="b yl">Medium</span></td><td><button class="tbtn tbtn-s tbtn-sm">Read</button> <button class="tbtn tbtn-p tbtn-sm">Reply</button></td></tr>
<tr><td>Priya Sharma</td><td>Crewing Officer (L7)</td><td>2/E Ramesh joining docs — confirmed</td><td>Today 08:30</td><td><span class="b bl">Normal</span></td><td><button class="tbtn tbtn-s tbtn-sm">Read</button> <button class="tbtn tbtn-p tbtn-sm">Ack</button></td></tr>
<tr><td>Capt. Rao</td><td>DPA (L4)</td><td>ISM Audit follow-up — close NC-2024-07</td><td>Yesterday</td><td><span class="b rd">High</span></td><td><button class="tbtn tbtn-s tbtn-sm">Read</button> <button class="tbtn tbtn-p tbtn-sm">Reply</button></td></tr>
<tr><td>Rajesh Kumar</td><td>Coordinator (L9)</td><td>Crew document scan batch uploaded</td><td>Yesterday</td><td><span class="b bl">Normal</span></td><td><button class="tbtn tbtn-s tbtn-sm">Read</button></td></tr>
<tr><td>Fleet HQ</td><td>Fleet Director (L2)</td><td>Q2 fleet safety performance bulletin</td><td>Jun 1</td><td><span class="b bl">Info</span></td><td><button class="tbtn tbtn-s tbtn-sm">Read</button></td></tr>
</table>

<h4 style="margin-top:16px">Quick Reply</h4>
<div class="form-row"><div class="fi"><label>Reply To</label><select><option>Capt. Nair — Superintendent</option><option>Priya Sharma — CO</option><option>Capt. Rao — DPA</option><option>Rajesh Kumar — Coordinator</option><option>Fleet HQ</option></select></div>
<div class="fi"><label>Priority</label><select><option>Normal</option><option>High</option><option>Urgent</option></select></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Message</label><textarea placeholder="Type your reply..."></textarea></div></div>
<div style="display:flex;gap:8px"><button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Send Reply</button><button class="tbtn tbtn-s">Attach File</button></div>
</div>

<div class="tp" id="db-3">
<h4 style="margin-bottom:12px">Quick Actions</h4>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:16px">
<button class="tbtn tbtn-p" style="padding:16px;flex-direction:column;display:flex;align-items:center;gap:6px;pointer-events:none;cursor:default"><i class="fa-solid fa-sun" style="font-size:20px"></i> Submit Noon Report</button>
<button class="tbtn tbtn-s" style="padding:16px;flex-direction:column;display:flex;align-items:center;gap:6px;pointer-events:none;cursor:default"><i class="fa-solid fa-fire-extinguisher" style="font-size:20px"></i> Record Drill</button>
<button class="tbtn tbtn-w" style="padding:16px;flex-direction:column;display:flex;align-items:center;gap:6px;pointer-events:none;cursor:default"><i class="fa-solid fa-burst" style="font-size:20px"></i> Report Incident</button>
<button class="tbtn tbtn-g" style="padding:16px;flex-direction:column;display:flex;align-items:center;gap:6px;pointer-events:none;cursor:default"><i class="fa-solid fa-helmet-safety" style="font-size:20px"></i> Issue Permit</button>
<button class="tbtn tbtn-s" style="padding:16px;flex-direction:column;display:flex;align-items:center;gap:6px;pointer-events:none;cursor:default"><i class="fa-solid fa-scroll" style="font-size:20px"></i> Night Orders</button>
<button class="tbtn tbtn-s" style="padding:16px;flex-direction:column;display:flex;align-items:center;gap:6px;pointer-events:none;cursor:default"><i class="fa-solid fa-people-arrows" style="font-size:20px"></i> Crew Change</button>
<button class="tbtn tbtn-s" style="padding:16px;flex-direction:column;display:flex;align-items:center;gap:6px;pointer-events:none;cursor:default"><i class="fa-solid fa-satellite-dish" style="font-size:20px"></i> Shore Message</button>
<button class="tbtn tbtn-d" style="padding:16px;flex-direction:column;display:flex;align-items:center;gap:6px;pointer-events:none;cursor:default"><i class="fa-solid fa-list-check" style="font-size:20px"></i> Deficiency</button>
</div>

<h4 style="margin-top:16px">Quick Noon Report Entry</h4>
<div class="form-row">
<div class="fi"><label>Date</label><input type="date" value="2026-06-03"></div>
<div class="fi"><label>Position (Lat)</label><input type="text" value="25°12.3'N"></div>
<div class="fi"><label>Position (Lon)</label><input type="text" value="55°16.8'E"></div>
<div class="fi"><label>Course</label><input type="text" value="145°T"></div>
</div>
<div class="form-row">
<div class="fi"><label>Speed (kts)</label><input type="number" value="12.4" step="0.1"></div>
<div class="fi"><label>Distance Run (NM)</label><input type="number" value="298"></div>
<div class="fi"><label>HFO ROB (MT)</label><input type="number" value="1245"></div>
<div class="fi"><label>Weather</label><select><option>Fair</option><option>Moderate</option><option>Rough</option><option>Storm</option></select></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Submit Noon Report</button>
</div>

</div></div>

<div class="screen" id="s-crewonboard">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-users" style="color:var(--bl)"></i> Crew On Board — MV CrewDex Pioneer</h3><div class="ca"><button class="tbtn tbtn-p tbtn-sm"><i class="fa-solid fa-user-plus"></i> Sign On</button> <button class="tbtn tbtn-d tbtn-sm"><i class="fa-solid fa-user-minus"></i> Sign Off</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="cob">Manning List</button>
<button class="tb" data-action="stab" data-tabgroup="cob">Department View</button>
<button class="tb" data-action="stab" data-tabgroup="cob">Watch Allocation</button>
<button class="tb" data-action="stab" data-tabgroup="cob">Add/Remove Crew</button>
</div>
<div class="tp active" id="cob-0">
<div class="info-bar" style="background:#E3F2FD;border-color:#0F2C5A"><i class="fa-solid fa-users" style="color:#06122B"></i> <strong>Total On Board: 24</strong> — Safe Manning: 18 | Current: 24 | Max Capacity: 28 | Supernumerary: 0</div>
<table class="tbl">
<tr><th>#</th><th>Name</th><th>Rank</th><th>Nationality</th><th>CDC No</th><th>Joined</th><th>Contract End</th><th>Months OB</th><th>Status</th><th>Action</th></tr>
<tr><td>1</td><td><strong>Capt. Vikram Mehta</strong></td><td>Master</td><td>Indian</td><td>MUM-45672</td><td>Mar 15</td><td>Sep 14</td><td>2.6</td><td><span class="b gn">Active</span></td><td><button class="tbtn tbtn-s tbtn-sm" data-action="nav" data-target="s-crewprofile">Profile</button></td></tr>
<tr><td>2</td><td>S. Raghavan</td><td>Chief Officer</td><td>Indian</td><td>CHN-33210</td><td>Apr 2</td><td>Oct 1</td><td>2.0</td><td><span class="b gn">Active</span></td><td><button class="tbtn tbtn-s tbtn-sm" data-action="nav" data-target="s-crewprofile">Profile</button></td></tr>
<tr><td>3</td><td>K. Tanaka</td><td>2nd Officer</td><td>Japanese</td><td>TKY-88124</td><td>Jan 10</td><td>Jul 9</td><td>4.8</td><td><span class="b gn">Active</span></td><td><button class="tbtn tbtn-s tbtn-sm" data-action="nav" data-target="s-crewprofile">Profile</button></td></tr>
<tr><td>4</td><td>R. Fernandez</td><td>3rd Officer</td><td>Filipino</td><td>MNL-67890</td><td>May 1</td><td>Nov 1</td><td>1.1</td><td><span class="b gn">Active</span></td><td><button class="tbtn tbtn-s tbtn-sm" data-action="nav" data-target="s-crewprofile">Profile</button></td></tr>
<tr><td>5</td><td>P. Rajendra</td><td>Chief Engineer</td><td>Indian</td><td>MUM-22345</td><td>Dec 8</td><td>Jun 8</td><td>5.8</td><td><span class="b rd">Due Relief</span></td><td><button class="tbtn tbtn-s tbtn-sm" data-action="nav" data-target="s-crewprofile">Profile</button></td></tr>
<tr><td>6</td><td>M. Hassan</td><td>2nd Engineer</td><td>Egyptian</td><td>ALX-11234</td><td>Feb 20</td><td>Aug 20</td><td>3.4</td><td><span class="b gn">Active</span></td><td><button class="tbtn tbtn-s tbtn-sm" data-action="nav" data-target="s-crewprofile">Profile</button></td></tr>
<tr><td>7</td><td>A. Petrov</td><td>3rd Engineer</td><td>Russian</td><td>VLV-55678</td><td>Apr 15</td><td>Oct 14</td><td>1.6</td><td><span class="b gn">Active</span></td><td><button class="tbtn tbtn-s tbtn-sm" data-action="nav" data-target="s-crewprofile">Profile</button></td></tr>
<tr><td>8</td><td>J. Santos</td><td>ETO</td><td>Filipino</td><td>MNL-44321</td><td>Mar 1</td><td>Sep 1</td><td>3.1</td><td><span class="b gn">Active</span></td><td><button class="tbtn tbtn-s tbtn-sm" data-action="nav" data-target="s-crewprofile">Profile</button></td></tr>
<tr><td>9</td><td>B. Osei</td><td>Bosun</td><td>Ghanaian</td><td>ACC-77890</td><td>Jan 5</td><td>Jul 4</td><td>5.0</td><td><span class="b yl">4+ months</span></td><td><button class="tbtn tbtn-s tbtn-sm" data-action="nav" data-target="s-crewprofile">Profile</button></td></tr>
<tr><td>10</td><td>D. Kumar</td><td>Pumpman</td><td>Indian</td><td>VIS-33456</td><td>Feb 15</td><td>Aug 14</td><td>3.6</td><td><span class="b gn">Active</span></td><td><button class="tbtn tbtn-s tbtn-sm" data-action="nav" data-target="s-crewprofile">Profile</button></td></tr>
</table>
<div style="margin-top:8px;font-size:11px;color:var(--text2)">Showing 10 of 24 crew. Scroll for full list.</div>
</div>
<div class="tp" id="cob-1">
<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
<div class="card" style="margin:0"><div class="ch"><h3 style="font-size:14px"><i class="fa-solid fa-compass" style="color:var(--bl)"></i> Deck Department (12)</h3></div>
<div style="padding:12px">
<table class="tbl">
<tr><th>Rank</th><th>Name</th><th>Status</th></tr>
<tr><td>Master</td><td>Capt. V. Mehta</td><td><span class="b gn">Active</span></td></tr>
<tr><td>Chief Officer</td><td>S. Raghavan</td><td><span class="b gn">Active</span></td></tr>
<tr><td>2nd Officer</td><td>K. Tanaka</td><td><span class="b gn">Active</span></td></tr>
<tr><td>3rd Officer</td><td>R. Fernandez</td><td><span class="b gn">Active</span></td></tr>
<tr><td>Bosun</td><td>B. Osei</td><td><span class="b yl">4+ months</span></td></tr>
<tr><td>AB x 4</td><td>Various</td><td><span class="b gn">Active</span></td></tr>
<tr><td>OS x 2</td><td>Various</td><td><span class="b gn">Active</span></td></tr>
<tr><td>Pumpman</td><td>D. Kumar</td><td><span class="b gn">Active</span></td></tr>
</table></div></div>

<div class="card" style="margin:0"><div class="ch"><h3 style="font-size:14px"><i class="fa-solid fa-gears" style="color:var(--yl)"></i> Engine Department (8)</h3></div>
<div style="padding:12px">
<table class="tbl">
<tr><th>Rank</th><th>Name</th><th>Status</th></tr>
<tr><td>Chief Engineer</td><td>P. Rajendra</td><td><span class="b rd">Due Relief</span></td></tr>
<tr><td>2nd Engineer</td><td>M. Hassan</td><td><span class="b gn">Active</span></td></tr>
<tr><td>3rd Engineer</td><td>A. Petrov</td><td><span class="b gn">Active</span></td></tr>
<tr><td>ETO</td><td>J. Santos</td><td><span class="b gn">Active</span></td></tr>
<tr><td>Fitter</td><td>R. Prasad</td><td><span class="b gn">Active</span></td></tr>
<tr><td>Oiler x 2</td><td>Various</td><td><span class="b gn">Active</span></td></tr>
<tr><td>Wiper</td><td>F. Ahmed</td><td><span class="b gn">Active</span></td></tr>
</table></div></div>

<div class="card" style="margin:0"><div class="ch"><h3 style="font-size:14px"><i class="fa-solid fa-utensils" style="color:var(--pk)"></i> Catering (4)</h3></div>
<div style="padding:12px">
<table class="tbl">
<tr><th>Rank</th><th>Name</th><th>Status</th></tr>
<tr><td>Chief Cook</td><td>M. Reyes</td><td><span class="b gn">Active</span></td></tr>
<tr><td>2nd Cook</td><td>S. Lim</td><td><span class="b gn">Active</span></td></tr>
<tr><td>Steward</td><td>J. Cruz</td><td><span class="b gn">Active</span></td></tr>
<tr><td>Messman</td><td>A. Villanueva</td><td><span class="b gn">Active</span></td></tr>
</table></div></div>

<div class="card" style="margin:0"><div class="ch"><h3 style="font-size:14px"><i class="fa-solid fa-chart-pie" style="color:var(--cy)"></i> Manning Summary</h3></div>
<div style="padding:12px">
<table class="tbl">
<tr><th>Category</th><th>Required</th><th>On Board</th><th>Status</th></tr>
<tr><td>Officers (Deck)</td><td>4</td><td>4</td><td><span class="b gn">Full</span></td></tr>
<tr><td>Officers (Engine)</td><td>4</td><td>4</td><td><span class="b gn">Full</span></td></tr>
<tr><td>Ratings (Deck)</td><td>7</td><td>8</td><td><span class="b gn">+1</span></td></tr>
<tr><td>Ratings (Engine)</td><td>3</td><td>4</td><td><span class="b gn">+1</span></td></tr>
<tr><td>Catering</td><td>3</td><td>4</td><td><span class="b gn">+1</span></td></tr>
<tr><td><strong>Total</strong></td><td><strong>18</strong></td><td><strong>24</strong></td><td><span class="b gn">130%</span></td></tr>
</table></div></div>
</div>
</div>
<div class="tp" id="cob-2">
<h4 style="margin-bottom:12px">Bridge Watch Allocation</h4>
<table class="tbl">
<tr><th>Watch</th><th>OOW</th><th>Helmsman/Lookout</th><th>Hours</th><th>Status</th></tr>
<tr><td><strong>0000–0400</strong></td><td>2/O K. Tanaka</td><td>AB Singh + OS Alam</td><td>4 hrs</td><td><span class="b bl">Night Watch</span></td></tr>
<tr><td><strong>0400–0800</strong></td><td>3/O R. Fernandez</td><td>AB Mendoza + OS Chen</td><td>4 hrs</td><td><span class="b yl">Dawn Watch</span></td></tr>
<tr><td><strong>0800–1200</strong></td><td>C/O S. Raghavan</td><td>AB Osei (Bosun) + AB Diaz</td><td>4 hrs</td><td><span class="b gn">Day Watch</span></td></tr>
<tr><td><strong>1200–1600</strong></td><td>2/O K. Tanaka</td><td>AB Singh + OS Alam</td><td>4 hrs</td><td><span class="b gn">Day Watch</span></td></tr>
<tr><td><strong>1600–2000</strong></td><td>3/O R. Fernandez</td><td>AB Mendoza + OS Chen</td><td>4 hrs</td><td><span class="b yl">Evening Watch</span></td></tr>
<tr><td><strong>2000–0000</strong></td><td>C/O S. Raghavan</td><td>AB Diaz + AB Park</td><td>4 hrs</td><td><span class="b bl">Night Watch</span></td></tr>
</table>

<h4 style="margin-top:18px">Engine Watch Allocation</h4>
<table class="tbl">
<tr><th>Watch</th><th>Duty Engineer</th><th>Oiler/Wiper</th><th>Status</th></tr>
<tr><td><strong>0000–0600</strong></td><td>3/E A. Petrov</td><td>Oiler Ramos</td><td><span class="b bl">UMS Monitoring</span></td></tr>
<tr><td><strong>0600–1200</strong></td><td>2/E M. Hassan</td><td>Oiler Bakshi + Wiper Ahmed</td><td><span class="b gn">Day Watch</span></td></tr>
<tr><td><strong>1200–1800</strong></td><td>3/E A. Petrov</td><td>Oiler Ramos</td><td><span class="b gn">Day Watch</span></td></tr>
<tr><td><strong>1800–0000</strong></td><td>2/E M. Hassan</td><td>Oiler Bakshi</td><td><span class="b bl">UMS Monitoring</span></td></tr>
</table>

<h4 style="margin-top:16px">Modify Watch Allocation</h4>
<div class="form-row"><div class="fi"><label>Select Crew</label><select><option>2/O K. Tanaka</option><option>3/O R. Fernandez</option><option>C/O S. Raghavan</option><option>2/E M. Hassan</option><option>3/E A. Petrov</option></select></div>
<div class="fi"><label>New Watch Period</label><select><option>0000–0400</option><option>0400–0800</option><option>0800–1200</option><option>1200–1600</option><option>1600–2000</option><option>2000–0000</option></select></div>
<div class="fi"><label>Effective Date</label><input type="date" value="2026-06-04"></div>
<div class="fi"><label>Reason</label><select><option>Routine Rotation</option><option>Crew Change</option><option>Port Stay</option><option>Cargo Watch</option><option>Special Operation</option></select></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Remarks</label><textarea placeholder="Enter any special instructions for watch change..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-check"></i> Update Watch Schedule</button>
</div>
<div class="tp" id="cob-3">
<h4 style="margin-bottom:12px">Register Crew Sign-On / Sign-Off</h4>
<div class="info-bar" style="background:#E3F2FD;border-color:#0F2C5A"><i class="fa-solid fa-info-circle" style="color:#06122B"></i> Use this form to record crew joining or leaving the vessel. This updates the on-board roster and notifies shore office automatically.</div>
<div class="form-row">
<div class="fi"><label>Action Type</label><select><option>Sign-On (Joining)</option><option>Sign-Off (Leaving)</option><option>Supernumerary Embark</option><option>Supernumerary Disembark</option></select></div>
<div class="fi"><label>Crew Member</label><select><option>Select from shore roster...</option><option>2/E Ramesh Kumar (Expected Jun 4)</option><option>C/E Rajendra (Due Sign-Off Jun 8)</option><option>New — Manual Entry</option></select></div>
<div class="fi"><label>Rank/Position</label><select><option>Master</option><option>Chief Officer</option><option>2nd Officer</option><option>3rd Officer</option><option>Chief Engineer</option><option>2nd Engineer</option><option>3rd Engineer</option><option>ETO</option><option>Bosun</option><option>AB</option><option>OS</option><option>Oiler</option><option>Wiper</option><option>Fitter</option><option>Pumpman</option><option>Chief Cook</option><option>2nd Cook</option><option>Steward</option><option>Messman</option></select></div>
</div>
<div class="form-row">
<div class="fi"><label>Date & Time</label><input type="datetime-local"></div>
<div class="fi"><label>Port / Location</label><input type="text" placeholder="e.g., Fujairah OPL"></div>
<div class="fi"><label>Mode of Boarding</label><select><option>By Launch</option><option>Alongside (Gangway)</option><option>By Helicopter</option><option>By Tug</option></select></div>
</div>
<div class="form-row">
<div class="fi"><label>CDC / Passport Number</label><input type="text" placeholder="CDC or Passport No."></div>
<div class="fi"><label>Medical Certificate Valid Until</label><input type="date"></div>
<div class="fi"><label>Flag Endorsement</label><select><option>Valid</option><option>Pending</option><option>Expired</option><option>N/A</option></select></div>
</div>
<div class="form-row">
<div class="fi"><label>STCW Certificates Verified?</label><select><option>Yes — All Valid</option><option>No — Missing Documents</option><option>Partial — See Remarks</option></select></div>
<div class="fi"><label>Drug & Alcohol Test</label><select><option>Passed</option><option>Pending</option><option>Failed</option><option>Not Applicable</option></select></div>
<div class="fi"><label>Familiarization Required?</label><select><option>Yes — New Joiner</option><option>Yes — Returning after 3+ months</option><option>No — Re-joining within 3 months</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Remarks / Notes</label><textarea placeholder="Additional notes about this crew movement..."></textarea></div></div>
<div style="display:flex;gap:8px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-user-plus"></i> Register & Notify Shore</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-print"></i> Print Sign-On Declaration</button>
<button class="tbtn tbtn-g"><i class="fa-solid fa-chalkboard-user"></i> Start Familiarization</button>
</div>
</div>
</div>
</div>

<div class="screen" id="s-crewprofile">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-id-card" style="color:var(--bl)"></i> Crew Profile — C/O S. Raghavan</h3><div class="ca"><button class="tbtn tbtn-s tbtn-sm"><i class="fa-solid fa-arrow-left"></i> Back to List</button></div></div>
<div style="padding:20px;display:grid;grid-template-columns:200px 1fr;gap:20px">
<div style="text-align:center">
<div style="width:120px;height:120px;border-radius:50%;background:linear-gradient(135deg,var(--brand),var(--brand-light));margin:0 auto 12px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:36px;font-weight:700">SR</div>
<h4>S. Raghavan</h4>
<div style="font-size:12px;color:var(--text2)">Chief Officer</div>
<div style="margin-top:8px"><span class="b gn">Active — On Board</span></div>
<div style="margin-top:12px;font-size:12px;text-align:left">
<div style="padding:4px 0;border-bottom:1px solid #f0f0f0"><strong>Nationality:</strong> Indian</div>
<div style="padding:4px 0;border-bottom:1px solid #f0f0f0"><strong>CDC:</strong> CHN-33210</div>
<div style="padding:4px 0;border-bottom:1px solid #f0f0f0"><strong>Passport:</strong> T7654321</div>
<div style="padding:4px 0;border-bottom:1px solid #f0f0f0"><strong>Joined:</strong> Apr 2, 2026</div>
<div style="padding:4px 0;border-bottom:1px solid #f0f0f0"><strong>Contract End:</strong> Oct 1, 2026</div>
<div style="padding:4px 0"><strong>Months OB:</strong> 2.0</div>
</div>
</div>
<div>
<div class="tabs" style="padding:0">
<button class="tb active" data-action="stab" data-tabgroup="cp">Certificates</button>
<button class="tb" data-action="stab" data-tabgroup="cp">Experience</button>
<button class="tb" data-action="stab" data-tabgroup="cp">Appraisal</button>
<button class="tb" data-action="stab" data-tabgroup="cp">Master's Notes</button>
</div>

<div class="tp active" id="cp-0">
<table class="tbl">
<tr><th>Certificate</th><th>Number</th><th>Issued</th><th>Expiry</th><th>Status</th></tr>
<tr><td>COC — Chief Mate Unlimited</td><td>IND-CM-44521</td><td>Jan 2022</td><td>Jan 2027</td><td><span class="b gn">Valid</span></td></tr>
<tr><td>GMDSS — GOC</td><td>GOC-8810</td><td>Mar 2023</td><td>Mar 2028</td><td><span class="b gn">Valid</span></td></tr>
<tr><td>Medical Certificate</td><td>MED-2026-112</td><td>Mar 2026</td><td>Mar 2028</td><td><span class="b gn">Valid</span></td></tr>
<tr><td>Flag Endorsement (Marshall Is.)</td><td>MI-FE-33421</td><td>Feb 2026</td><td>Feb 2027</td><td><span class="b gn">Valid</span></td></tr>
<tr><td>Advanced Fire Fighting</td><td>AFF-5540</td><td>Aug 2023</td><td>Aug 2028</td><td><span class="b gn">Valid</span></td></tr>
<tr><td>ECDIS Type Specific</td><td>ECDIS-7721</td><td>Nov 2024</td><td>N/A</td><td><span class="b gn">Valid</span></td></tr>
<tr><td>Tanker Familiarization</td><td>TF-2200</td><td>Jun 2021</td><td>N/A</td><td><span class="b gn">Valid</span></td></tr>
</table>
</div>

<div class="tp" id="cp-1">
<h4 style="margin-bottom:10px">Sea Service Record</h4>
<table class="tbl">
<tr><th>Vessel</th><th>Type</th><th>Rank</th><th>From</th><th>To</th><th>Duration</th></tr>
<tr><td>MV CrewDex Pioneer</td><td>Oil Tanker</td><td>Chief Officer</td><td>Apr 2026</td><td>Present</td><td>2.0 mo</td></tr>
<tr><td>MT Ocean Star</td><td>Chemical Tanker</td><td>Chief Officer</td><td>Aug 2025</td><td>Feb 2026</td><td>6.0 mo</td></tr>
<tr><td>MV Sea Dragon</td><td>Bulk Carrier</td><td>2nd Officer</td><td>Jan 2024</td><td>Jul 2025</td><td>6.0 mo</td></tr>
</table>
</div>

<div class="tp" id="cp-2">
<h4 style="margin-bottom:10px">Performance Appraisal</h4>
<div class="form-row">
<div class="fi"><label>Appraisal Period</label><input type="text" value="Apr 2026 — Jun 2026"></div>
<div class="fi"><label>Overall Rating</label><select><option>Outstanding</option><option selected>Very Good</option><option>Good</option><option>Satisfactory</option><option>Below Average</option></select></div>
</div>
<table class="tbl">
<tr><th>Competency</th><th>Rating</th><th>Comments</th></tr>
<tr><td>Navigation & Watchkeeping</td><td><span class="b gn">Excellent</span></td><td>Thorough passage planning, good situational awareness</td></tr>
<tr><td>Cargo Operations</td><td><span class="b gn">Very Good</span></td><td>Efficient cargo calculations, good stability knowledge</td></tr>
<tr><td>Safety Leadership</td><td><span class="b gn">Very Good</span></td><td>Proactive in safety drills, good toolbox talk quality</td></tr>
<tr><td>Team Management</td><td><span class="b gn">Very Good</span></td><td>Good rapport with deck crew</td></tr>
<tr><td>Maintenance & Housekeeping</td><td><span class="b bl">Good</span></td><td>Deck maintenance plan on track</td></tr>
</table>
<div class="form-row" style="margin-top:14px"><div class="fi" style="grid-column:1/-1"><label>Master's Remarks</label><textarea placeholder="Enter your overall assessment...">Reliable officer with strong navigation skills. Recommended for continued employment. Ready for promotion assessment within 12 months.</textarea></div></div>
<div style="display:flex;gap:8px"><button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Save Appraisal</button><button class="tbtn tbtn-s">Submit to Shore</button></div>
</div>

<div class="tp" id="cp-3">
<h4 style="margin-bottom:10px">Master's Private Notes</h4>
<div class="info-bar" style="background:#FFF3E0;border-color:#FF9800"><i class="fa-solid fa-lock" style="color:#E65100"></i> These notes are private and visible only to the Master. They are NOT shared with shore office or the crew member.</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Notes</label><textarea rows="6" placeholder="Enter private observations...">Good officer overall. Needs to improve communication during cargo operations — sometimes assumes deck crew understood instructions without confirming. Discussed this informally. Will monitor.</textarea></div></div>
<div class="form-row"><div class="fi"><label>Recommend for Re-employment?</label><select><option selected>Yes — Recommended</option><option>Yes — With Conditions</option><option>Not Recommended</option></select></div>
<div class="fi"><label>Promotion Ready?</label><select><option>Not Yet</option><option selected>Within 12 Months</option><option>Ready Now</option></select></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Save Notes</button>
</div>
</div>
</div>
</div></div>

<div class="screen" id="s-watchschedule">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-clock-rotate-left" style="color:var(--vt)"></i> Watch Schedule & Rotation</h3><div class="ca"><button class="tbtn tbtn-p tbtn-sm"><i class="fa-solid fa-calendar-days"></i> Print Schedule</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="ws">Current Schedule</button>
<button class="tb" data-action="stab" data-tabgroup="ws">Weekly Planner</button>
<button class="tb" data-action="stab" data-tabgroup="ws">Overtime Log</button>
<button class="tb" data-action="stab" data-tabgroup="ws">Port Watch</button>
</div>
<div class="tp active" id="ws-0">
<div class="info-bar" style="background:#EDE7F6;border-color:#7E57C2"><i class="fa-solid fa-info-circle" style="color:#4527A0"></i> <strong>Watch System:</strong> 4-on / 8-off for navigation watches. 6-on / 6-off for engine (UMS mode). Port watches as per Master's orders.</div>
<h4 style="margin-bottom:10px">Bridge Watch — At Sea</h4>
<table class="tbl">
<tr><th>Period</th><th>OOW</th><th>Lookout</th><th>Helmsman</th><th>Status</th><th>Rest Compliant</th></tr>
<tr><td>0000–0400</td><td>2/O Tanaka</td><td>OS Alam</td><td>AB Singh</td><td><span class="b bl">Night</span></td><td><span class="b gn">Yes</span></td></tr>
<tr><td>0400–0800</td><td>3/O Fernandez</td><td>OS Chen</td><td>AB Mendoza</td><td><span class="b yl">Dawn</span></td><td><span class="b gn">Yes</span></td></tr>
<tr><td>0800–1200</td><td>C/O Raghavan</td><td>AB Osei</td><td>AB Diaz</td><td><span class="b gn">Day</span></td><td><span class="b gn">Yes</span></td></tr>
<tr><td>1200–1600</td><td>2/O Tanaka</td><td>OS Alam</td><td>AB Singh</td><td><span class="b gn">Day</span></td><td><span class="b gn">Yes</span></td></tr>
<tr><td>1600–2000</td><td>3/O Fernandez</td><td>OS Chen</td><td>AB Mendoza</td><td><span class="b yl">Evening</span></td><td><span class="b gn">Yes</span></td></tr>
<tr><td>2000–0000</td><td>C/O Raghavan</td><td>AB Park</td><td>AB Diaz</td><td><span class="b bl">Night</span></td><td><span class="b gn">Yes</span></td></tr>
</table>

<h4 style="margin-top:16px">Engine Room Watch — UMS Mode</h4>
<table class="tbl">
<tr><th>Period</th><th>Duty Engineer</th><th>Oiler</th><th>UMS Status</th><th>Alarms</th></tr>
<tr><td>0000–0600</td><td>3/E Petrov</td><td>Oiler Ramos</td><td><span class="b gn">Active</span></td><td>0 pending</td></tr>
<tr><td>0600–1200</td><td>2/E Hassan</td><td>Oiler Bakshi</td><td><span class="b gn">Active</span></td><td>0 pending</td></tr>
<tr><td>1200–1800</td><td>3/E Petrov</td><td>Oiler Ramos</td><td><span class="b gn">Active</span></td><td>0 pending</td></tr>
<tr><td>1800–0000</td><td>2/E Hassan</td><td>Oiler Bakshi</td><td><span class="b gn">Active</span></td><td>0 pending</td></tr>
</table>
</div>
<div class="tp" id="ws-1">
<h4 style="margin-bottom:12px">Weekly Work & Watch Planner</h4>
<table class="tbl">
<tr><th>Crew</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th><th>Sun</th></tr>
<tr><td><strong>C/O Raghavan</strong></td><td>W+Cargo</td><td>W+Maint</td><td>W+Drill</td><td>W+Cargo</td><td>W+Maint</td><td>W</td><td>W</td></tr>
<tr><td><strong>2/O Tanaka</strong></td><td>W+Nav</td><td>W+Nav</td><td>W+Drill</td><td>W+Nav</td><td>W+Nav</td><td>W</td><td>W</td></tr>
<tr><td><strong>3/O Fernandez</strong></td><td>W+Safety</td><td>W+Safety</td><td>W+Drill</td><td>W+Safety</td><td>W+Safety</td><td>W</td><td>W</td></tr>
<tr><td><strong>Bosun Osei</strong></td><td>Deck Maint</td><td>Deck Maint</td><td>Drill</td><td>Deck Maint</td><td>Deck Maint</td><td>Day Work</td><td>Rest</td></tr>
<tr><td><strong>2/E Hassan</strong></td><td>ER Watch</td><td>ER Watch</td><td>Drill+ER</td><td>ER Watch</td><td>ER Watch</td><td>ER Watch</td><td>ER Watch</td></tr>
<tr><td><strong>3/E Petrov</strong></td><td>ER Watch</td><td>ER Watch</td><td>Drill+ER</td><td>ER Watch</td><td>ER Watch</td><td>ER Watch</td><td>ER Watch</td></tr>
</table>
<div style="margin-top:8px;font-size:11px;color:var(--text2)">W = Navigation Watch | Maint = Maintenance | Nav = Navigation Duties | Drill = Scheduled Drill</div>

<h4 style="margin-top:16px">Edit Weekly Plan</h4>
<div class="form-row">
<div class="fi"><label>Select Crew</label><select><option>C/O Raghavan</option><option>2/O Tanaka</option><option>3/O Fernandez</option><option>Bosun Osei</option><option>2/E Hassan</option><option>3/E Petrov</option></select></div>
<div class="fi"><label>Day</label><select><option>Monday</option><option>Tuesday</option><option>Wednesday</option><option>Thursday</option><option>Friday</option><option>Saturday</option><option>Sunday</option></select></div>
<div class="fi"><label>Activity</label><select><option>Watch Only</option><option>Watch + Cargo</option><option>Watch + Maintenance</option><option>Watch + Navigation</option><option>Watch + Safety</option><option>Watch + Drill</option><option>Day Work</option><option>Rest Day</option></select></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Update Plan</button>
</div>
<div class="tp" id="ws-2">
<h4 style="margin-bottom:12px">Monthly Overtime Record — June 2026</h4>
<table class="tbl">
<tr><th>Crew</th><th>Rank</th><th>Regular Hrs</th><th>OT Hrs</th><th>Total Hrs</th><th>Reason</th><th>Status</th></tr>
<tr><td>S. Raghavan</td><td>C/O</td><td>240</td><td>18</td><td>258</td><td>Cargo ops + drill prep</td><td><span class="b gn">Approved</span></td></tr>
<tr><td>K. Tanaka</td><td>2/O</td><td>240</td><td>12</td><td>252</td><td>Navigation + chart corrections</td><td><span class="b gn">Approved</span></td></tr>
<tr><td>B. Osei</td><td>Bosun</td><td>240</td><td>22</td><td>262</td><td>Deck maintenance</td><td><span class="b yl">Pending</span></td></tr>
<tr><td>M. Hassan</td><td>2/E</td><td>240</td><td>16</td><td>256</td><td>Engine maintenance</td><td><span class="b gn">Approved</span></td></tr>
<tr><td>A. Petrov</td><td>3/E</td><td>240</td><td>10</td><td>250</td><td>Purifier overhaul</td><td><span class="b yl">Pending</span></td></tr>
</table>

<h4 style="margin-top:16px">Record Overtime</h4>
<div class="form-row">
<div class="fi"><label>Crew Member</label><select><option>S. Raghavan — C/O</option><option>K. Tanaka — 2/O</option><option>R. Fernandez — 3/O</option><option>B. Osei — Bosun</option><option>M. Hassan — 2/E</option><option>A. Petrov — 3/E</option><option>J. Santos — ETO</option></select></div>
<div class="fi"><label>Date</label><input type="date" value="2026-06-03"></div>
<div class="fi"><label>OT Hours</label><input type="number" step="0.5" placeholder="e.g., 2.5"></div>
<div class="fi"><label>Reason</label><select><option>Cargo Operations</option><option>Drill / Exercise</option><option>Maintenance / Repair</option><option>Navigation Duties</option><option>Arrival / Departure</option><option>Emergency</option><option>Other</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Details</label><textarea placeholder="Describe the overtime work..."></textarea></div></div>
<div style="display:flex;gap:8px"><button class="tbtn tbtn-p"><i class="fa-solid fa-check"></i> Approve & Record</button><button class="tbtn tbtn-s">Save Draft</button></div>
</div>
<div class="tp" id="ws-3">
<h4 style="margin-bottom:12px">Port Watch Schedule — Fujairah (Expected Jun 4–10)</h4>
<div class="info-bar" style="background:#FFF3E0;border-color:#FF9800"><i class="fa-solid fa-anchor" style="color:#E65100"></i> Port watches differ from sea watches. Gangway watch, cargo watch, and security watch must be maintained 24/7.</div>
<table class="tbl">
<tr><th>Watch Type</th><th>Period</th><th>Assigned</th><th>Duties</th></tr>
<tr><td rowspan="3"><strong>Gangway Watch</strong></td><td>0000–0800</td><td>AB Singh</td><td>Access control, visitor log, ISPS</td></tr>
<tr><td>0800–1600</td><td>AB Mendoza</td><td>Access control, visitor log, ISPS</td></tr>
<tr><td>1600–0000</td><td>AB Park</td><td>Access control, visitor log, ISPS</td></tr>
<tr><td rowspan="3"><strong>Cargo Watch</strong></td><td>0000–0800</td><td>3/O Fernandez + Pumpman</td><td>Cargo loading monitoring</td></tr>
<tr><td>0800–1600</td><td>C/O Raghavan + Pumpman</td><td>Cargo loading, surveys</td></tr>
<tr><td>1600–0000</td><td>2/O Tanaka + Pumpman</td><td>Cargo loading monitoring</td></tr>
<tr><td rowspan="2"><strong>Engine Duty</strong></td><td>0600–1800</td><td>2/E Hassan</td><td>Cargo pump monitoring, loading rate</td></tr>
<tr><td>1800–0600</td><td>3/E Petrov</td><td>Cargo pump monitoring</td></tr>
</table>

<h4 style="margin-top:16px">Set Port Watch Schedule</h4>
<div class="form-row">
<div class="fi"><label>Port</label><input type="text" value="Fujairah"></div>
<div class="fi"><label>Port Arrival</label><input type="datetime-local"></div>
<div class="fi"><label>Expected Departure</label><input type="datetime-local"></div>
<div class="fi"><label>Operations</label><select><option>Cargo Loading</option><option>Cargo Discharge</option><option>Bunkering Only</option><option>Dry Dock</option><option>Anchorage</option><option>STS Operations</option></select></div>
</div>
<div class="form-row">
<div class="fi"><label>ISPS Level</label><select><option selected>Level 1 — Normal</option><option>Level 2 — Heightened</option><option>Level 3 — Exceptional</option></select></div>
<div class="fi"><label>Shore Leave Permitted?</label><select><option selected>Yes</option><option>No</option><option>Restricted</option></select></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Save Port Watch Plan</button>
</div>
</div>
</div>

<div class="screen" id="s-resthours">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-bed" style="color:var(--vt)"></i> Rest Hours Monitoring — MLC 2006 / STCW</h3><div class="ca"><button class="tbtn tbtn-s tbtn-sm"><i class="fa-solid fa-file-export"></i> Export</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="rh">My Rest Hours</button>
<button class="tb" data-action="stab" data-tabgroup="rh">Daily Overview</button>
<button class="tb" data-action="stab" data-tabgroup="rh">Individual Records</button>
<button class="tb" data-action="stab" data-tabgroup="rh">Review & Approve</button>
<button class="tb" data-action="stab" data-tabgroup="rh">Violations</button>
<button class="tb" data-action="stab" data-tabgroup="rh">Monthly Summary</button>
</div>
<div class="tp active" id="rh-0">
<h4 style="margin-bottom:10px"><i class="fa-solid fa-user-clock" style="color:var(--vt)"></i> My Rest Hours — Capt. V. Mehta</h4>
<div class="info-bar" style="background:#E8F5E9;border-color:#2E7D32"><i class="fa-solid fa-info-circle" style="color:#1B5E20"></i> Fill in your own daily rest/work hours below. As Master, your record is submitted directly to shore office. MLC 2006 requires minimum 10 hours rest in any 24-hour period and 77 hours in any 7-day period.</div>

<div class="form-row" style="margin-top:14px">
<div class="fi"><label>Date <span class="req">*</span></label><input type="date" value="2026-06-06"></div>
<div class="fi"><label>Work Schedule</label><select><option>Day Work (varied hours)</option><option>Bridge Watch — as required</option><option>Port Ops — extended duty</option><option>Custom</option></select></div>
<div class="fi"><label>Current Status</label><div style="padding:8px 12px;background:#E8F5E9;border-radius:6px;font-size:12px"><i class="fa-solid fa-check-circle" style="color:#2E7D32"></i> Rest today: <strong>12.0h</strong> · Work: <strong>12.0h</strong> · <span style="color:#2E7D32;font-weight:600">Compliant</span></div></div>
</div>

<div class="rh-tracker">
<div class="rh-tracker-head">
<div>
<h4><i class="fa-solid fa-clock" style="color:var(--vt)"></i> Mark Each Hour — Rest (R) or Work (W)</h4>
<p>Click any hour to toggle between Rest and Work. Updates the 24-hour MLC 2006 / STCW totals in real-time.</p>
</div>
<div class="rh-summary">
<span class="rh-pill rest"><i class="fa-solid fa-bed"></i> Rest: <strong data-rh-sum="rest">14h</strong></span>
<span class="rh-pill work"><i class="fa-solid fa-briefcase"></i> Work: <strong data-rh-sum="work">10h</strong></span>
<span class="rh-pill status-ok" data-rh-status><i class="fa-solid fa-check-circle"></i> <span data-rh-status-text>Compliant</span></span>
</div>
</div>

<div class="rh-row">
<button type="button" class="rh-hr rh-rest" data-action="toggleRH" data-hour="0" aria-label="Hour 00"><span class="rh-hr-num">00</span><span class="rh-hr-val">R</span></button>
<button type="button" class="rh-hr rh-rest" data-action="toggleRH" data-hour="1" aria-label="Hour 01"><span class="rh-hr-num">01</span><span class="rh-hr-val">R</span></button>
<button type="button" class="rh-hr rh-rest" data-action="toggleRH" data-hour="2" aria-label="Hour 02"><span class="rh-hr-num">02</span><span class="rh-hr-val">R</span></button>
<button type="button" class="rh-hr rh-rest" data-action="toggleRH" data-hour="3" aria-label="Hour 03"><span class="rh-hr-num">03</span><span class="rh-hr-val">R</span></button>
<button type="button" class="rh-hr rh-rest" data-action="toggleRH" data-hour="4" aria-label="Hour 04"><span class="rh-hr-num">04</span><span class="rh-hr-val">R</span></button>
<button type="button" class="rh-hr rh-rest" data-action="toggleRH" data-hour="5" aria-label="Hour 05"><span class="rh-hr-num">05</span><span class="rh-hr-val">R</span></button>
<button type="button" class="rh-hr rh-rest" data-action="toggleRH" data-hour="6" aria-label="Hour 06"><span class="rh-hr-num">06</span><span class="rh-hr-val">R</span></button>
<button type="button" class="rh-hr rh-work" data-action="toggleRH" data-hour="7" aria-label="Hour 07"><span class="rh-hr-num">07</span><span class="rh-hr-val">W</span></button>
<button type="button" class="rh-hr rh-work" data-action="toggleRH" data-hour="8" aria-label="Hour 08"><span class="rh-hr-num">08</span><span class="rh-hr-val">W</span></button>
<button type="button" class="rh-hr rh-work" data-action="toggleRH" data-hour="9" aria-label="Hour 09"><span class="rh-hr-num">09</span><span class="rh-hr-val">W</span></button>
<button type="button" class="rh-hr rh-work" data-action="toggleRH" data-hour="10" aria-label="Hour 10"><span class="rh-hr-num">10</span><span class="rh-hr-val">W</span></button>
<button type="button" class="rh-hr rh-work" data-action="toggleRH" data-hour="11" aria-label="Hour 11"><span class="rh-hr-num">11</span><span class="rh-hr-val">W</span></button>
<button type="button" class="rh-hr rh-rest" data-action="toggleRH" data-hour="12" aria-label="Hour 12"><span class="rh-hr-num">12</span><span class="rh-hr-val">R</span></button>
<button type="button" class="rh-hr rh-rest" data-action="toggleRH" data-hour="13" aria-label="Hour 13"><span class="rh-hr-num">13</span><span class="rh-hr-val">R</span></button>
<button type="button" class="rh-hr rh-work" data-action="toggleRH" data-hour="14" aria-label="Hour 14"><span class="rh-hr-num">14</span><span class="rh-hr-val">W</span></button>
<button type="button" class="rh-hr rh-work" data-action="toggleRH" data-hour="15" aria-label="Hour 15"><span class="rh-hr-num">15</span><span class="rh-hr-val">W</span></button>
<button type="button" class="rh-hr rh-work" data-action="toggleRH" data-hour="16" aria-label="Hour 16"><span class="rh-hr-num">16</span><span class="rh-hr-val">W</span></button>
<button type="button" class="rh-hr rh-rest" data-action="toggleRH" data-hour="17" aria-label="Hour 17"><span class="rh-hr-num">17</span><span class="rh-hr-val">R</span></button>
<button type="button" class="rh-hr rh-rest" data-action="toggleRH" data-hour="18" aria-label="Hour 18"><span class="rh-hr-num">18</span><span class="rh-hr-val">R</span></button>
<button type="button" class="rh-hr rh-work" data-action="toggleRH" data-hour="19" aria-label="Hour 19"><span class="rh-hr-num">19</span><span class="rh-hr-val">W</span></button>
<button type="button" class="rh-hr rh-work" data-action="toggleRH" data-hour="20" aria-label="Hour 20"><span class="rh-hr-num">20</span><span class="rh-hr-val">W</span></button>
<button type="button" class="rh-hr rh-rest" data-action="toggleRH" data-hour="21" aria-label="Hour 21"><span class="rh-hr-num">21</span><span class="rh-hr-val">R</span></button>
<button type="button" class="rh-hr rh-rest" data-action="toggleRH" data-hour="22" aria-label="Hour 22"><span class="rh-hr-num">22</span><span class="rh-hr-val">R</span></button>
<button type="button" class="rh-hr rh-rest" data-action="toggleRH" data-hour="23" aria-label="Hour 23"><span class="rh-hr-num">23</span><span class="rh-hr-val">R</span></button>
</div>

<div class="rh-bar" aria-hidden="true"><div class="rh-bar-rest" data-rh-bar style="width:58.33%"></div></div>

<div class="rh-legend">
<span><span class="sw rest"></span> Rest (R)</span>
<span><span class="sw work"></span> Work (W)</span>
<span style="opacity:.7">| Adjust for bridge watches, port ops, drills, emergencies as needed.</span>
</div>
</div>

<div class="form-row" style="margin-top:12px">
<div class="fi" style="grid-column:1/-1"><label>Comments / Remarks</label><textarea placeholder="e.g. Bridge watch 0700-0800 for pilot boarding. Port operations extended duty. Emergency drill at 1930..."></textarea></div>
</div>
<div class="form-row">
<div class="fi" style="grid-column:1/-1"><label>Reason for Non-Conformity (if rest &lt; 10h)</label><textarea placeholder="Required if rest hours fall below MLC minimum. Describe reason: manoeuvring, emergency, safety of vessel..."></textarea></div>
</div>
<div style="display:flex;gap:8px;margin-top:12px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Submit Today's Record</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-save"></i> Save as Draft</button>
</div>

<h4 style="margin-top:16px">My Recent Records</h4>
<table class="tbl">
<tr><th>Date</th><th>Rest (24h)</th><th>Work (24h)</th><th>Comments</th><th>Status</th></tr>
<tr><td>05 Jun</td><td>12.0</td><td>12.0</td><td>Normal day work + bridge for departure</td><td><span class="b gn">Submitted</span></td></tr>
<tr><td>04 Jun</td><td>11.5</td><td>12.5</td><td>Arrival Singapore — pilotage 0600-0800</td><td><span class="b gn">Submitted</span></td></tr>
<tr><td>03 Jun</td><td>12.0</td><td>12.0</td><td>Sea passage — normal routine</td><td><span class="b gn">Submitted</span></td></tr>
<tr><td>02 Jun</td><td>12.0</td><td>12.0</td><td>Sea passage — safety drill 1000-1100</td><td><span class="b gn">Submitted</span></td></tr>
<tr><td>01 Jun</td><td>12.5</td><td>11.5</td><td>Sea passage — normal routine</td><td><span class="b gn">Submitted</span></td></tr>
</table>
</div>
<div class="tp" id="rh-1">
<div class="info-bar" style="background:#E3F2FD;border-color:#1565C0"><i class="fa-solid fa-gavel" style="color:#0D47A1"></i> <strong>MLC 2006 / STCW Requirements:</strong> Min 10 hrs rest in any 24-hr period (split into max 2 periods, one ≥6 hrs). Min 77 hrs rest in any 7-day period. Max work: 14 hrs in any 24-hr period, 72 hrs in any 7-day period.</div>

<h4 style="margin-bottom:10px">Today — Jun 3, 2026</h4>
<table class="tbl">
<tr><th>Crew</th><th>Rank</th><th>Rest (24h)</th><th>Rest (7d)</th><th>Work (24h)</th><th>Work (7d)</th><th>Status</th><th>Action</th></tr>
<tr><td>Capt. V. Mehta</td><td>Master</td><td>12.0</td><td>82</td><td>12.0</td><td>86</td><td><span class="b gn">Compliant</span></td><td><button class="tbtn tbtn-s tbtn-sm">Details</button></td></tr>
<tr><td>S. Raghavan</td><td>C/O</td><td>10.5</td><td>78</td><td>13.5</td><td>90</td><td><span class="b gn">Compliant</span></td><td><button class="tbtn tbtn-s tbtn-sm">Details</button></td></tr>
<tr><td>K. Tanaka</td><td>2/O</td><td>11.0</td><td>80</td><td>13.0</td><td>88</td><td><span class="b gn">Compliant</span></td><td><button class="tbtn tbtn-s tbtn-sm">Details</button></td></tr>
<tr><td>R. Fernandez</td><td>3/O</td><td>11.0</td><td>79</td><td>13.0</td><td>89</td><td><span class="b gn">Compliant</span></td><td><button class="tbtn tbtn-s tbtn-sm">Details</button></td></tr>
<tr><td>P. Rajendra</td><td>C/E</td><td>12.0</td><td>84</td><td>12.0</td><td>84</td><td><span class="b gn">Compliant</span></td><td><button class="tbtn tbtn-s tbtn-sm">Details</button></td></tr>
<tr><td>M. Hassan</td><td>2/E</td><td>10.0</td><td>77</td><td>14.0</td><td>91</td><td><span class="b yl">Marginal</span></td><td><button class="tbtn tbtn-w tbtn-sm">Review</button></td></tr>
<tr><td>A. Petrov</td><td>3/E</td><td>11.0</td><td>80</td><td>13.0</td><td>88</td><td><span class="b gn">Compliant</span></td><td><button class="tbtn tbtn-s tbtn-sm">Details</button></td></tr>
<tr><td>B. Osei</td><td>Bosun</td><td>12.0</td><td>82</td><td>12.0</td><td>86</td><td><span class="b gn">Compliant</span></td><td><button class="tbtn tbtn-s tbtn-sm">Details</button></td></tr>
</table>
<div style="margin-top:8px;font-size:11px;color:var(--text2)">Showing officers and key ratings. All 24 crew records maintained.</div>
</div>
<div class="tp" id="rh-2">
<h4 style="margin-bottom:12px">Individual Rest Hour Record</h4>
<div class="form-row">
<div class="fi"><label>Select Crew</label><select><option>C/O S. Raghavan</option><option>2/O K. Tanaka</option><option>3/O R. Fernandez</option><option>C/E P. Rajendra</option><option>2/E M. Hassan</option><option>3/E A. Petrov</option><option>Bosun B. Osei</option></select></div>
<div class="fi"><label>Month</label><select><option selected>June 2026</option><option>May 2026</option><option>April 2026</option></select></div>
<div class="fi"><label>View</label><select><option>Daily Breakdown</option><option>Weekly Summary</option><option>Monthly Overview</option></select></div>
</div>

<h4 style="margin-top:14px">C/O Raghavan — Jun 1–3 Sample</h4>
<table class="tbl">
<tr><th>Date</th><th>0-4</th><th>4-8</th><th>8-12</th><th>12-16</th><th>16-20</th><th>20-24</th><th>Rest Hrs</th><th>Work Hrs</th><th>Status</th></tr>
<tr><td>Jun 1</td><td style="background:#C8E6C9">R</td><td style="background:#C8E6C9">R</td><td style="background:#FFCDD2">W</td><td style="background:#C8E6C9">R</td><td style="background:#C8E6C9">R</td><td style="background:#FFCDD2">W</td><td>16</td><td>8</td><td><span class="b gn">OK</span></td></tr>
<tr><td>Jun 2</td><td style="background:#C8E6C9">R</td><td style="background:#C8E6C9">R</td><td style="background:#FFCDD2">W</td><td style="background:#FFCDD2">W</td><td style="background:#C8E6C9">R</td><td style="background:#FFCDD2">W</td><td>12</td><td>12</td><td><span class="b gn">OK</span></td></tr>
<tr><td>Jun 3</td><td style="background:#C8E6C9">R</td><td style="background:#C8E6C9">R</td><td style="background:#FFCDD2">W</td><td style="background:#FFCDD2">W</td><td style="background:#FFCDD2">W</td><td style="background:#FFCDD2">W</td><td>10</td><td>14</td><td><span class="b yl">Marginal</span></td></tr>
</table>
<div style="margin-top:8px;font-size:11px"><span style="display:inline-block;width:14px;height:14px;background:#C8E6C9;border-radius:2px;vertical-align:middle"></span> Rest &nbsp; <span style="display:inline-block;width:14px;height:14px;background:#FFCDD2;border-radius:2px;vertical-align:middle"></span> Work</div>
<div style="margin-top:12px;padding:10px 14px;background:#E3F2FD;border-left:4px solid #1565C0;border-radius:4px;font-size:12px;color:#0D47A1"><i class="fa-solid fa-info-circle"></i> Each crew member fills their own Hours of Rest record from their personal portal. Use the "Review & Approve" tab to verify and approve submitted records.</div>
</div>
<div class="tp" id="rh-3">
<h4 style="margin-bottom:12px">Review & Approve — All Crew Rest Records</h4>
<div style="padding:10px 14px;background:#E8F5E9;border-left:4px solid #2E7D32;border-radius:4px;margin-bottom:14px;font-size:12px;color:#1B5E20"><i class="fa-solid fa-info-circle"></i> Each crew member submits their own rest hours daily from their personal portal. As Master, you review and give final approval before records are submitted to shore office.</div>

<div class="form-row">
<div class="fi"><label>Filter by Department</label><select><option>All Departments</option><option>Deck Department</option><option>Engine Department</option><option>Catering</option></select></div>
<div class="fi"><label>Status</label><select><option>Pending Review</option><option>Approved</option><option>Rejected</option><option>All</option></select></div>
<div class="fi"><label>Date Range</label><input type="date" value="2026-06-01"></div>
<div class="fi"><label>To</label><input type="date" value="2026-06-06"></div>
</div>

<h4 style="margin-top:14px">Pending Approval (6)</h4>
<table class="tbl">
<tr><th>Crew</th><th>Rank</th><th>Dept</th><th>Date</th><th>Rest (24h)</th><th>Rest (7d)</th><th>Submitted</th><th>Status</th><th>Actions</th></tr>
<tr style="background:#FFF8E1"><td>M. Hassan</td><td>2/E</td><td>Engine</td><td>06 Jun</td><td style="color:var(--warn)">10.0h</td><td>77h</td><td>06 Jun 20:15</td><td><span class="b yl">Pending</span></td><td><button class="tbtn tbtn-p tbtn-sm">Review</button> <button class="tbtn tbtn-s tbtn-sm">Approve</button></td></tr>
<tr><td>A. Petrov</td><td>3/E</td><td>Engine</td><td>06 Jun</td><td>11.0h</td><td>80h</td><td>06 Jun 20:30</td><td><span class="b yl">Pending</span></td><td><button class="tbtn tbtn-p tbtn-sm">Review</button> <button class="tbtn tbtn-s tbtn-sm">Approve</button></td></tr>
<tr><td>S. Raghavan</td><td>C/O</td><td>Deck</td><td>06 Jun</td><td>10.5h</td><td>78h</td><td>06 Jun 19:45</td><td><span class="b yl">Pending</span></td><td><button class="tbtn tbtn-p tbtn-sm">Review</button> <button class="tbtn tbtn-s tbtn-sm">Approve</button></td></tr>
<tr><td>K. Tanaka</td><td>2/O</td><td>Deck</td><td>06 Jun</td><td>11.0h</td><td>80h</td><td>06 Jun 20:00</td><td><span class="b yl">Pending</span></td><td><button class="tbtn tbtn-p tbtn-sm">Review</button> <button class="tbtn tbtn-s tbtn-sm">Approve</button></td></tr>
<tr><td>R. Fernandez</td><td>3/O</td><td>Deck</td><td>06 Jun</td><td>11.0h</td><td>79h</td><td>06 Jun 20:10</td><td><span class="b yl">Pending</span></td><td><button class="tbtn tbtn-p tbtn-sm">Review</button> <button class="tbtn tbtn-s tbtn-sm">Approve</button></td></tr>
<tr><td>B. Osei</td><td>Bosun</td><td>Deck</td><td>06 Jun</td><td>12.0h</td><td>82h</td><td>06 Jun 19:30</td><td><span class="b yl">Pending</span></td><td><button class="tbtn tbtn-p tbtn-sm">Review</button> <button class="tbtn tbtn-s tbtn-sm">Approve</button></td></tr>
</table>
<div style="display:flex;gap:8px;margin-top:12px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-check-double"></i> Approve All Pending</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-paper-plane"></i> Submit Monthly Records to Shore</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-file-pdf"></i> Export for PSC Inspection</button>
</div>

<h4 style="margin-top:16px">Rejection Note (if rejecting a record)</h4>
<div class="form-row">
<div class="fi"><label>Select Crew Member</label><select><option>Select...</option><option>2/E M. Hassan (06 Jun)</option><option>3/E A. Petrov (06 Jun)</option><option>C/O S. Raghavan (06 Jun)</option><option>2/O K. Tanaka (06 Jun)</option><option>3/O R. Fernandez (06 Jun)</option><option>Bosun B. Osei (06 Jun)</option></select></div>
<div class="fi" style="grid-column:span 3"><label>Reason for Rejection <span class="req">*</span></label><textarea placeholder="e.g. Rest hours do not match watchkeeping schedule — please verify time blocks and resubmit..."></textarea></div>
</div>
<button class="tbtn tbtn-d"><i class="fa-solid fa-times-circle"></i> Reject & Return to Crew Member</button>
</div>
<div class="tp" id="rh-4">
<h4 style="margin-bottom:10px">Rest Hour Non-Conformances</h4>
<div class="info-bar" style="background:#E8F5E9;border-color:#4CAF50"><i class="fa-solid fa-check-circle" style="color:#2E7D32"></i> <strong>Current Month:</strong> 0 violations recorded. All crew compliant with MLC 2006 / STCW rest hour requirements.</div>

<h4 style="margin-top:14px">Historical Violations (Last 6 Months)</h4>
<table class="tbl">
<tr><th>Date</th><th>Crew</th><th>Violation Type</th><th>Details</th><th>Corrective Action</th><th>Status</th></tr>
<tr><td>Apr 22</td><td>2/E Hassan</td><td>Rest &lt; 10 hrs in 24 hrs</td><td>9.5 hrs rest — emergency repair on ME cooling water pump</td><td>Compensatory rest given next day. Documented in deviation log.</td><td><span class="b gn">Closed</span></td></tr>
<tr><td>Mar 15</td><td>Bosun Osei</td><td>Rest &lt; 77 hrs in 7 days</td><td>74 hrs — heavy deck maintenance before vetting</td><td>Extra rest day scheduled. Shore office notified.</td><td><span class="b gn">Closed</span></td></tr>
</table>

<h4 style="margin-top:16px">Record Deviation / Non-Conformance</h4>
<div class="form-row">
<div class="fi"><label>Crew Member</label><select><option>Select crew...</option><option>C/O Raghavan</option><option>2/O Tanaka</option><option>3/O Fernandez</option><option>2/E Hassan</option><option>3/E Petrov</option><option>Bosun Osei</option></select></div>
<div class="fi"><label>Date of Deviation</label><input type="date"></div>
<div class="fi"><label>Type</label><select><option>Rest < 10 hrs in 24 hrs</option><option>Rest < 77 hrs in 7 days</option><option>Work > 14 hrs in 24 hrs</option><option>Work > 72 hrs in 7 days</option><option>Rest period < 6 hrs continuous</option></select></div>
</div>
<div class="form-row">
<div class="fi"><label>Reason</label><select><option>Emergency — Safety of Ship</option><option>Emergency — Environmental Protection</option><option>Operational Necessity</option><option>Port Operations</option><option>Drill / Exercise</option><option>Other</option></select></div>
<div class="fi"><label>Actual Rest Hours</label><input type="number" step="0.5" placeholder="e.g., 9.5"></div>
<div class="fi"><label>Compensatory Rest Given?</label><select><option>Yes</option><option>Planned</option><option>No — Justify</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Master's Justification</label><textarea placeholder="Explain the circumstances requiring deviation from rest hour requirements..."></textarea></div></div>
<div style="display:flex;gap:8px"><button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Record Deviation</button><button class="tbtn tbtn-s">Notify DPA</button></div>
</div>
<div class="tp" id="rh-5">
<h4 style="margin-bottom:12px">Monthly Rest Hours Summary — June 2026</h4>
<table class="tbl">
<tr><th>Crew</th><th>Rank</th><th>Avg Rest/Day</th><th>Min Rest/Day</th><th>7-Day Min</th><th>Violations</th><th>OT Hours</th><th>Status</th></tr>
<tr><td>Capt. V. Mehta</td><td>Master</td><td>12.5</td><td>10.5</td><td>82</td><td>0</td><td>8</td><td><span class="b gn">Compliant</span></td></tr>
<tr><td>S. Raghavan</td><td>C/O</td><td>11.2</td><td>10.0</td><td>78</td><td>0</td><td>18</td><td><span class="b gn">Compliant</span></td></tr>
<tr><td>K. Tanaka</td><td>2/O</td><td>11.5</td><td>10.5</td><td>80</td><td>0</td><td>12</td><td><span class="b gn">Compliant</span></td></tr>
<tr><td>R. Fernandez</td><td>3/O</td><td>11.8</td><td>11.0</td><td>82</td><td>0</td><td>6</td><td><span class="b gn">Compliant</span></td></tr>
<tr><td>P. Rajendra</td><td>C/E</td><td>12.0</td><td>10.0</td><td>84</td><td>0</td><td>10</td><td><span class="b gn">Compliant</span></td></tr>
<tr><td>M. Hassan</td><td>2/E</td><td>10.8</td><td>9.5</td><td>77</td><td>0</td><td>16</td><td><span class="b yl">Marginal</span></td></tr>
</table>
<div style="display:flex;gap:8px;margin-top:14px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Submit to Shore Office</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-print"></i> Print Monthly Record</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-file-pdf"></i> Export PDF for PSC</button>
</div>
</div>
</div>
</div>

<div class="screen" id="s-musterlist">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-list-ol" style="color:var(--vt)"></i> Muster List</h3><div class="ca"><button class="tbtn tbtn-s tbtn-sm"><i class="fa-solid fa-print"></i> Print</button> <button class="tbtn tbtn-s tbtn-sm"><i class="fa-solid fa-check-circle"></i> Approve Revision</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="ml">Muster Stations</button>
<button class="tb" data-action="stab" data-tabgroup="ml">Fire & Emergency</button>
<button class="tb" data-action="stab" data-tabgroup="ml">Abandon Ship</button>
<button class="tb" data-action="stab" data-tabgroup="ml">MOB & Pollution</button>
<button class="tb" data-action="stab" data-tabgroup="ml">Muster List History</button>
</div>
<div class="tp active" id="ml-0">
<h4 style="margin-bottom:10px"><i class="fa-solid fa-list-ol" style="color:var(--vt)"></i> Muster Stations — Current Assignment</h4>
<div class="info-bar" style="background:#E3F2FD;border-color:#1565C0"><i class="fa-solid fa-gavel" style="color:#0D47A1"></i> <strong>SOLAS Regulation III/37:</strong> Muster list shall be prepared before the ship proceeds to sea. Updated whenever crew changes occur. Posted in conspicuous places including navigation bridge, engine room, and crew accommodation.</div>

<div class="form-row" style="margin-top:12px">
<div class="fi"><label>Muster List Revision</label><input type="text" value="Rev. 14 — 03 Jun 2026" readonly style="background:#f5f5f5"></div>
<div class="fi"><label>Last Updated By</label><input type="text" value="C/O S. Raghavan" readonly style="background:#f5f5f5"></div>
<div class="fi"><label>Approved By</label><input type="text" value="Capt. V. Mehta" readonly style="background:#f5f5f5"></div>
</div>

<table class="tbl" style="margin-top:14px">
<tr><th>No.</th><th>Name</th><th>Rank</th><th>Muster Station</th><th>Lifeboat / Raft</th><th>Fire Party</th><th>Signal / Alarm</th></tr>
<tr><td>1</td><td>V. Mehta</td><td>Master</td><td>Navigation Bridge</td><td>Overall Command</td><td>Overall Command</td><td>General Alarm</td></tr>
<tr><td>2</td><td>S. Raghavan</td><td>C/O</td><td>Muster Station A (Boat Deck P/S)</td><td>LB No.1 — In Charge</td><td>Fire Party Leader</td><td>Boundary Cooling</td></tr>
<tr><td>3</td><td>K. Tanaka</td><td>2/O</td><td>Navigation Bridge</td><td>LB No.2 — In Charge</td><td>Backup Bridge</td><td>Communications</td></tr>
<tr><td>4</td><td>R. Fernandez</td><td>3/O</td><td>Muster Station B (Main Deck)</td><td>Life Raft — In Charge</td><td>Hose Party #2</td><td>Muster Check</td></tr>
<tr><td>5</td><td>P. Rajendra</td><td>C/E</td><td>Engine Control Room</td><td>LB No.1 — Engineer</td><td>Emergency Power/Pumps</td><td>E/R Shutdown</td></tr>
<tr><td>6</td><td>M. Hassan</td><td>2/E</td><td>Engine Control Room</td><td>LB No.2 — Engineer</td><td>Fire Pump Ops</td><td>Fuel Shutoff</td></tr>
<tr><td>7</td><td>A. Petrov</td><td>3/E</td><td>Engine Room</td><td>LB No.1</td><td>Hose Party #1</td><td>Ventilation</td></tr>
<tr><td>8</td><td>B. Osei</td><td>Bosun</td><td>Muster Station A (Boat Deck P/S)</td><td>LB No.1 — Bowman</td><td>Hose Party #1</td><td>Forecastle Party</td></tr>
<tr><td>9</td><td>AB Seaman 1</td><td>AB</td><td>Muster Station A</td><td>LB No.1</td><td>Hose Party #1</td><td>Boundary Cooling</td></tr>
<tr><td>10</td><td>AB Seaman 2</td><td>AB</td><td>Muster Station A</td><td>LB No.2</td><td>Hose Party #2</td><td>Fire Door Closure</td></tr>
<tr><td>11</td><td>OS Rating 1</td><td>OS</td><td>Muster Station B</td><td>Life Raft</td><td>Backup/Messenger</td><td>Muster Runner</td></tr>
<tr><td>12</td><td>Chief Cook</td><td>Cook</td><td>Muster Station B</td><td>LB No.2</td><td>Medical/First Aid</td><td>Provisions/Water</td></tr>
</table>
<div style="font-size:11px;color:var(--text2);margin-top:8px">Showing 12 of 24 crew. Full muster list posted at Bridge, ECR, and Crew Mess.</div>
<div style="display:flex;gap:8px;margin-top:12px">
<button class="tbtn tbtn-s"><i class="fa-solid fa-print"></i> Print Muster List</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-file-pdf"></i> Export PDF</button>
</div>
</div>
<div class="tp" id="ml-1">
<h4 style="margin-bottom:10px">Fire & Emergency Duties</h4>
<table class="tbl">
<tr><th>Duty</th><th>Primary</th><th>Backup</th><th>Equipment</th><th>Location</th></tr>
<tr><td><strong>Overall Command</strong></td><td>Master</td><td>C/O</td><td>Radio, PA System</td><td>Navigation Bridge</td></tr>
<tr><td><strong>Fire Party Leader</strong></td><td>C/O</td><td>Bosun</td><td>BA Set, Axe, Torch</td><td>Scene of Fire</td></tr>
<tr><td><strong>Hose Team #1</strong></td><td>3/E + Bosun + AB1</td><td>—</td><td>Fire hose, nozzle, BA</td><td>As directed</td></tr>
<tr><td><strong>Hose Team #2</strong></td><td>3/O + AB2</td><td>OS1</td><td>Fire hose, nozzle</td><td>Boundary cooling</td></tr>
<tr><td><strong>Emergency Power</strong></td><td>C/E</td><td>2/E</td><td>Emergency generator</td><td>Engine Control Room</td></tr>
<tr><td><strong>Fire Pumps</strong></td><td>2/E</td><td>3/E</td><td>Main & emergency pumps</td><td>Engine Room</td></tr>
<tr><td><strong>Ventilation Control</strong></td><td>3/E</td><td>Oiler</td><td>Fire dampers, vents</td><td>Engine Room</td></tr>
<tr><td><strong>Medical / First Aid</strong></td><td>Chief Cook</td><td>Steward</td><td>First aid kit, stretcher</td><td>Hospital / Mess</td></tr>
<tr><td><strong>Communications</strong></td><td>2/O</td><td>3/O</td><td>VHF, GMDSS, EPIRB</td><td>Bridge</td></tr>
<tr><td><strong>Muster & Head Count</strong></td><td>3/O</td><td>OS1</td><td>Crew list, torch</td><td>Muster Station B</td></tr>
</table>
</div>
<div class="tp" id="ml-2">
<h4 style="margin-bottom:10px">Abandon Ship Duties</h4>
<table class="tbl">
<tr><th>Assignment</th><th>Personnel</th><th>Responsibility</th></tr>
<tr><td><strong>Overall Command</strong></td><td>Master</td><td>Decision to abandon, distress signals, EPIRB activation, GMDSS alert</td></tr>
<tr><td><strong>Lifeboat No.1 (P/S)</strong></td><td>C/O (In Charge), C/E, 3/E, Bosun, AB1, AB2, Oiler1</td><td>Launch, embarkation, radio/SART operation</td></tr>
<tr><td><strong>Lifeboat No.2 (P/S)</strong></td><td>2/O (In Charge), 2/E, 3/O, AB3, OS1, Cook, Oiler2</td><td>Launch, embarkation, provisions/water</td></tr>
<tr><td><strong>Life Raft (if deployed)</strong></td><td>3/O (In Charge), OS1, Wiper</td><td>Hydrostatic release, manual deploy, boarding</td></tr>
<tr><td><strong>Bridge — Comms</strong></td><td>2/O, Radio Officer (if any)</td><td>GMDSS Mayday, SART, EPIRB, VHF Ch16</td></tr>
<tr><td><strong>Documents / Cash</strong></td><td>Master + C/O</td><td>Ship's papers, crew docs, cash box</td></tr>
<tr><td><strong>Medical Supplies</strong></td><td>Chief Cook</td><td>First aid kit, medical chest, blankets</td></tr>
<tr><td><strong>Engine Room Shutdown</strong></td><td>C/E + 2/E</td><td>Emergency shutdown, fuel shutoff, ventilation close</td></tr>
</table>
<div style="margin-top:12px;padding:10px;background:#FFF3E0;border-left:4px solid #EF6C00;border-radius:4px;font-size:12px"><i class="fa-solid fa-triangle-exclamation" style="color:#EF6C00"></i> <strong>Reminder:</strong> Abandon ship drill required monthly per SOLAS. Last drill: 28 May 2026. Next due: 28 Jun 2026.</div>
</div>
<div class="tp" id="ml-3">
<h4 style="margin-bottom:10px">Man Overboard (MOB) Duties</h4>
<table class="tbl">
<tr><th>Duty</th><th>Primary</th><th>Action</th></tr>
<tr><td><strong>Bridge — Immediate</strong></td><td>OOW (whoever on watch)</td><td>Hard rudder towards casualty side, release MOB marker, 3 prolonged blasts, Williamson turn</td></tr>
<tr><td><strong>Overall Command</strong></td><td>Master</td><td>Take the conn, coordinate rescue, notify MRCC if needed</td></tr>
<tr><td><strong>Rescue Boat Crew</strong></td><td>C/O + Bosun + AB1</td><td>Launch rescue boat, recover casualty</td></tr>
<tr><td><strong>Lookout</strong></td><td>3/O + AB2</td><td>Maintain visual on MOB, point continuously</td></tr>
<tr><td><strong>Engine Standby</strong></td><td>C/E / Duty Engineer</td><td>Engines on manual standby for manoeuvring</td></tr>
<tr><td><strong>Medical</strong></td><td>Chief Cook</td><td>Prepare hospital, first aid, hypothermia kit</td></tr>
</table>

<h4 style="margin-top:16px">Pollution Response Duties (SOPEP)</h4>
<table class="tbl">
<tr><th>Duty</th><th>Primary</th><th>Action</th></tr>
<tr><td><strong>Overall Command</strong></td><td>Master</td><td>Activate SOPEP, notify Port/Flag State, P&I Club</td></tr>
<tr><td><strong>Source Control</strong></td><td>C/E + 2/E</td><td>Stop leak, close valves, contain spill at source</td></tr>
<tr><td><strong>Deck Response</strong></td><td>C/O + Bosun</td><td>Deploy sorbent booms, containment, cleanup</td></tr>
<tr><td><strong>Documentation</strong></td><td>3/O</td><td>Photographs, time log, ORB entries</td></tr>
<tr><td><strong>Communications</strong></td><td>2/O</td><td>Notify shore, port authority, flag state, class</td></tr>
</table>
</div>
<div class="tp" id="ml-4">
<h4 style="margin-bottom:10px">Muster List Revision History</h4>
<table class="tbl">
<tr><th>Revision</th><th>Date</th><th>Reason</th><th>Updated By</th><th>Approved By</th><th>Action</th></tr>
<tr><td>Rev. 14</td><td>03 Jun 2026</td><td>Crew change — 2/E M. Hassan joined</td><td>C/O</td><td>Master</td><td><span class="b gn">Current</span></td></tr>
<tr><td>Rev. 13</td><td>15 May 2026</td><td>Crew change — 3/O R. Fernandez joined</td><td>C/O</td><td>Master</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Rev. 12</td><td>01 Apr 2026</td><td>Annual review — updated fire party assignments</td><td>C/O</td><td>Master</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Rev. 11</td><td>12 Feb 2026</td><td>Crew change — 4 ratings rotated</td><td>C/O</td><td>Master</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
<div style="margin-top:12px;padding:10px;background:#E3F2FD;border-left:4px solid #1565C0;border-radius:4px;font-size:12px"><i class="fa-solid fa-info-circle" style="color:#0D47A1"></i> Muster list is updated by C/O and requires Master's approval before posting. Each revision must be posted in Bridge, ECR, Crew Mess, and all accommodation corridors.</div>
</div>
</div>
</div>

<div class="screen" id="s-cabins">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-door-open" style="color:var(--bl)"></i> Cabin Assignment</h3><div class="ca"><span style="font-size:11px;color:var(--text2);padding:6px 10px;background:#FFF3E0;border-radius:4px"><i class="fa-solid fa-eye"></i> View Only</span></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="cab">Cabin Overview</button>
<button class="tb" data-action="stab" data-tabgroup="cab">Deck Layout</button>
<button class="tb" data-action="stab" data-tabgroup="cab">Cabin History</button>
</div>
<div class="tp active" id="cab-0">
<h4 style="margin-bottom:10px"><i class="fa-solid fa-door-open" style="color:var(--bl)"></i> Cabin Assignment — Current</h4>
<div class="info-bar" style="background:#FFF3E0;border-color:#EF6C00"><i class="fa-solid fa-eye" style="color:#E65100"></i> <strong>View Only:</strong> Cabin assignments are managed by the C/O or 2/O. This screen shows the current assignment overview for Master's reference.</div>

<div class="form-row" style="margin-top:12px">
<div class="fi"><label>Last Updated</label><input type="text" value="03 Jun 2026 by C/O S. Raghavan" readonly style="background:#f5f5f5"></div>
<div class="fi"><label>Total Cabins</label><input type="text" value="28 (24 occupied · 4 vacant)" readonly style="background:#f5f5f5"></div>
</div>

<h4 style="margin-top:14px">Officers — Deck A & B</h4>
<table class="tbl">
<tr><th>Cabin No.</th><th>Deck</th><th>Type</th><th>Assigned To</th><th>Rank</th><th>Joined</th><th>Status</th></tr>
<tr><td>A-01</td><td>A Deck</td><td>Master Suite</td><td>V. Mehta</td><td>Master</td><td>15 Jan 2026</td><td><span class="b gn">Occupied</span></td></tr>
<tr><td>A-02</td><td>A Deck</td><td>Single Officer</td><td>S. Raghavan</td><td>C/O</td><td>10 Mar 2026</td><td><span class="b gn">Occupied</span></td></tr>
<tr><td>A-03</td><td>A Deck</td><td>Single Officer</td><td>P. Rajendra</td><td>C/E</td><td>01 Feb 2026</td><td><span class="b gn">Occupied</span></td></tr>
<tr><td>B-01</td><td>B Deck</td><td>Single Officer</td><td>K. Tanaka</td><td>2/O</td><td>20 Dec 2025</td><td><span class="b gn">Occupied</span></td></tr>
<tr><td>B-02</td><td>B Deck</td><td>Single Officer</td><td>M. Hassan</td><td>2/E</td><td>01 Jun 2026</td><td><span class="b gn">Occupied</span></td></tr>
<tr><td>B-03</td><td>B Deck</td><td>Single Officer</td><td>R. Fernandez</td><td>3/O</td><td>15 May 2026</td><td><span class="b gn">Occupied</span></td></tr>
<tr><td>B-04</td><td>B Deck</td><td>Single Officer</td><td>A. Petrov</td><td>3/E</td><td>28 Nov 2025</td><td><span class="b gn">Occupied</span></td></tr>
<tr><td>B-05</td><td>B Deck</td><td>Single Officer</td><td>—</td><td>ETO</td><td>—</td><td><span class="b yl">Vacant</span></td></tr>
</table>

<h4 style="margin-top:14px">Ratings — Deck C & D</h4>
<table class="tbl">
<tr><th>Cabin No.</th><th>Deck</th><th>Type</th><th>Assigned To</th><th>Rank</th><th>Joined</th><th>Status</th></tr>
<tr><td>C-01</td><td>C Deck</td><td>Single Rating</td><td>B. Osei</td><td>Bosun</td><td>05 Oct 2025</td><td><span class="b gn">Occupied</span></td></tr>
<tr><td>C-02</td><td>C Deck</td><td>Single Rating</td><td>Chief Cook</td><td>Cook</td><td>12 Jan 2026</td><td><span class="b gn">Occupied</span></td></tr>
<tr><td>C-03</td><td>C Deck</td><td>Single Rating</td><td>Fitter</td><td>Fitter</td><td>20 Mar 2026</td><td><span class="b gn">Occupied</span></td></tr>
<tr><td>D-01</td><td>D Deck</td><td>Shared (2)</td><td>AB1, AB2</td><td>AB</td><td>Various</td><td><span class="b gn">Occupied</span></td></tr>
<tr><td>D-02</td><td>D Deck</td><td>Shared (2)</td><td>Oiler1, Oiler2</td><td>Oiler</td><td>Various</td><td><span class="b gn">Occupied</span></td></tr>
<tr><td>D-03</td><td>D Deck</td><td>Shared (2)</td><td>OS1, Wiper</td><td>OS/Wiper</td><td>Various</td><td><span class="b gn">Occupied</span></td></tr>
<tr><td>D-04</td><td>D Deck</td><td>Shared (2)</td><td>—</td><td>—</td><td>—</td><td><span class="b yl">Vacant</span></td></tr>
</table>

<h4 style="margin-top:14px">Special / Spare</h4>
<table class="tbl">
<tr><th>Cabin No.</th><th>Deck</th><th>Type</th><th>Purpose</th><th>Status</th></tr>
<tr><td>A-04</td><td>A Deck</td><td>Pilot Cabin</td><td>Reserved for Pilot / Surveyor / Superintendent</td><td><span class="b yl">Available</span></td></tr>
<tr><td>A-05</td><td>A Deck</td><td>Owner's Cabin</td><td>Reserved for Owner / Rider / OCIMF Inspector</td><td><span class="b yl">Available</span></td></tr>
<tr><td>B-06</td><td>B Deck</td><td>Hospital</td><td>Medical facility — 1 bed, medical chest</td><td><span class="b gn">Ready</span></td></tr>
</table>
</div>
<div class="tp" id="cab-1">
<h4 style="margin-bottom:10px">Accommodation Deck Layout</h4>
<div style="display:grid;grid-template-columns:1fr;gap:12px">

<div style="border:2px solid var(--bl);border-radius:8px;padding:14px">
<h4 style="margin:0 0 10px;color:var(--bl)"><i class="fa-solid fa-layer-group"></i> A Deck (Officers — Senior)</h4>
<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px">
<div style="padding:10px;background:#E8F5E9;border-radius:6px;text-align:center;font-size:11px;border:1px solid #C8E6C9"><strong>A-01</strong><br>Master<br><span style="color:var(--text2)">V. Mehta</span></div>
<div style="padding:10px;background:#E8F5E9;border-radius:6px;text-align:center;font-size:11px;border:1px solid #C8E6C9"><strong>A-02</strong><br>C/O<br><span style="color:var(--text2)">S. Raghavan</span></div>
<div style="padding:10px;background:#E8F5E9;border-radius:6px;text-align:center;font-size:11px;border:1px solid #C8E6C9"><strong>A-03</strong><br>C/E<br><span style="color:var(--text2)">P. Rajendra</span></div>
<div style="padding:10px;background:#FFF8E1;border-radius:6px;text-align:center;font-size:11px;border:1px solid #FFF176"><strong>A-04</strong><br>Pilot Cabin<br><span style="color:var(--text2)">Available</span></div>
<div style="padding:10px;background:#FFF8E1;border-radius:6px;text-align:center;font-size:11px;border:1px solid #FFF176"><strong>A-05</strong><br>Owner's<br><span style="color:var(--text2)">Available</span></div>
</div>
</div>

<div style="border:2px solid var(--bl);border-radius:8px;padding:14px">
<h4 style="margin:0 0 10px;color:var(--bl)"><i class="fa-solid fa-layer-group"></i> B Deck (Officers — Junior)</h4>
<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px">
<div style="padding:10px;background:#E8F5E9;border-radius:6px;text-align:center;font-size:11px;border:1px solid #C8E6C9"><strong>B-01</strong><br>2/O<br><span style="color:var(--text2)">K. Tanaka</span></div>
<div style="padding:10px;background:#E8F5E9;border-radius:6px;text-align:center;font-size:11px;border:1px solid #C8E6C9"><strong>B-02</strong><br>2/E<br><span style="color:var(--text2)">M. Hassan</span></div>
<div style="padding:10px;background:#E8F5E9;border-radius:6px;text-align:center;font-size:11px;border:1px solid #C8E6C9"><strong>B-03</strong><br>3/O<br><span style="color:var(--text2)">R. Fernandez</span></div>
<div style="padding:10px;background:#E8F5E9;border-radius:6px;text-align:center;font-size:11px;border:1px solid #C8E6C9"><strong>B-04</strong><br>3/E<br><span style="color:var(--text2)">A. Petrov</span></div>
<div style="padding:10px;background:#FFEBEE;border-radius:6px;text-align:center;font-size:11px;border:1px solid #EF9A9A"><strong>B-05</strong><br>ETO<br><span style="color:var(--text2)">Vacant</span></div>
<div style="padding:10px;background:#E3F2FD;border-radius:6px;text-align:center;font-size:11px;border:1px solid #90CAF9"><strong>B-06</strong><br>Hospital<br><span style="color:var(--text2)">Medical</span></div>
</div>
</div>

<div style="border:2px solid #78909C;border-radius:8px;padding:14px">
<h4 style="margin:0 0 10px;color:#546E7A"><i class="fa-solid fa-layer-group"></i> C & D Deck (Ratings)</h4>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">
<div style="padding:10px;background:#E8F5E9;border-radius:6px;text-align:center;font-size:11px;border:1px solid #C8E6C9"><strong>C-01</strong><br>Bosun<br><span style="color:var(--text2)">B. Osei</span></div>
<div style="padding:10px;background:#E8F5E9;border-radius:6px;text-align:center;font-size:11px;border:1px solid #C8E6C9"><strong>C-02</strong><br>Cook<br><span style="color:var(--text2)">Occupied</span></div>
<div style="padding:10px;background:#E8F5E9;border-radius:6px;text-align:center;font-size:11px;border:1px solid #C8E6C9"><strong>C-03</strong><br>Fitter<br><span style="color:var(--text2)">Occupied</span></div>
<div style="padding:10px;background:#E8F5E9;border-radius:6px;text-align:center;font-size:11px;border:1px solid #C8E6C9"><strong>D-01</strong><br>AB x2<br><span style="color:var(--text2)">Occupied</span></div>
<div style="padding:10px;background:#E8F5E9;border-radius:6px;text-align:center;font-size:11px;border:1px solid #C8E6C9"><strong>D-02</strong><br>Oiler x2<br><span style="color:var(--text2)">Occupied</span></div>
<div style="padding:10px;background:#E8F5E9;border-radius:6px;text-align:center;font-size:11px;border:1px solid #C8E6C9"><strong>D-03</strong><br>OS/Wiper<br><span style="color:var(--text2)">Occupied</span></div>
<div style="padding:10px;background:#FFEBEE;border-radius:6px;text-align:center;font-size:11px;border:1px solid #EF9A9A"><strong>D-04</strong><br>Spare<br><span style="color:var(--text2)">Vacant</span></div>
</div>
</div>

</div>
<div style="margin-top:10px;font-size:11px;display:flex;gap:16px">
<span><span style="display:inline-block;width:14px;height:14px;background:#E8F5E9;border:1px solid #C8E6C9;border-radius:2px;vertical-align:middle"></span> Occupied</span>
<span><span style="display:inline-block;width:14px;height:14px;background:#FFEBEE;border:1px solid #EF9A9A;border-radius:2px;vertical-align:middle"></span> Vacant</span>
<span><span style="display:inline-block;width:14px;height:14px;background:#FFF8E1;border:1px solid #FFF176;border-radius:2px;vertical-align:middle"></span> Reserved/Available</span>
<span><span style="display:inline-block;width:14px;height:14px;background:#E3F2FD;border:1px solid #90CAF9;border-radius:2px;vertical-align:middle"></span> Special Purpose</span>
</div>
</div>
<div class="tp" id="cab-2">
<h4 style="margin-bottom:10px">Cabin Assignment Change Log</h4>
<table class="tbl">
<tr><th>Date</th><th>Cabin</th><th>Previous</th><th>New Occupant</th><th>Reason</th><th>Assigned By</th></tr>
<tr><td>01 Jun 2026</td><td>B-02</td><td>J. Park (2/E)</td><td>M. Hassan (2/E)</td><td>Crew rotation — contract end</td><td>C/O</td></tr>
<tr><td>15 May 2026</td><td>B-03</td><td>L. Santos (3/O)</td><td>R. Fernandez (3/O)</td><td>Crew rotation — contract end</td><td>C/O</td></tr>
<tr><td>10 Mar 2026</td><td>A-02</td><td>D. Krishnan (C/O)</td><td>S. Raghavan (C/O)</td><td>Crew rotation — promotion ashore</td><td>2/O</td></tr>
<tr><td>01 Feb 2026</td><td>A-03</td><td>T. Yamamoto (C/E)</td><td>P. Rajendra (C/E)</td><td>Crew rotation — contract end</td><td>C/O</td></tr>
</table>
<div style="margin-top:12px;padding:10px;background:#E3F2FD;border-left:4px solid #1565C0;border-radius:4px;font-size:12px"><i class="fa-solid fa-info-circle" style="color:#0D47A1"></i> Cabin assignments are managed by C/O or 2/O. Changes are logged automatically. MLC 2006 Standard A3.1 requires adequate crew accommodation — all cabins meet minimum standards for space, ventilation, and sanitary facilities.</div>
</div>
</div>
</div>

<div class="screen" id="s-crewchange">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-people-arrows" style="color:var(--yl)"></i> Crew Change Planning</h3><div class="ca"><button class="tbtn tbtn-p tbtn-sm" data-action="openModal" data-modal="modal-request-change"><i class="fa-solid fa-paper-plane"></i> Request Change</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="cc">Upcoming Changes</button>
<button class="tb" data-action="stab" data-tabgroup="cc">Handover Checklist</button>
<button class="tb" data-action="stab" data-tabgroup="cc">Familiarization Plan</button>
<button class="tb" data-action="stab" data-tabgroup="cc">Crew Change History</button>
</div>
<div class="tp active" id="cc-0">
<div class="info-bar" style="background:#FFF3E0;border-color:#FF9800"><i class="fa-solid fa-people-arrows" style="color:#E65100"></i> <strong>3 crew changes scheduled</strong> in the next 30 days. All confirmed by Crewing Office (L7).</div>
<table class="tbl">
<tr><th>Date</th><th>Port</th><th>Sign-Off</th><th>Sign-On</th><th>Rank</th><th>Itinerary</th><th>Status</th><th>Action</th></tr>
<tr><td>Jun 4</td><td>Fujairah</td><td>—</td><td>Ramesh Kumar</td><td>2nd Engineer</td><td><span class="b gn">Issued</span></td><td><span class="b gn">Confirmed</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button> <button class="tbtn tbtn-g tbtn-sm">Prep</button></td></tr>
<tr><td>Jun 8</td><td>Fujairah</td><td>P. Rajendra</td><td>C/E Prakash</td><td>Chief Engineer</td><td><span class="b gn">Issued</span></td><td><span class="b gn">Confirmed</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button> <button class="tbtn tbtn-g tbtn-sm">Prep</button></td></tr>
<tr><td>Jun 25</td><td>TBD</td><td>K. Tanaka</td><td>2/O TBD</td><td>2nd Officer</td><td><span class="b yl">Pending</span></td><td><span class="b yl">Searching</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
<div class="tp" id="cc-1">
<h4 style="margin-bottom:12px">Crew Change Handover Checklist — C/E Rajendra → C/E Prakash (Jun 8)</h4>
<div class="info-bar" style="background:#E8F5E9;border-color:#4CAF50"><i class="fa-solid fa-clipboard-check" style="color:#2E7D32"></i> Handover progress: <strong>65% complete</strong></div>
<div class="pbar" style="margin-bottom:16px"><div class="pfill" style="width:65%;background:var(--gn)"></div></div>

<ul class="checklist">
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Engine room standing orders reviewed</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> PMS status handed over — pending jobs list</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Spare parts inventory checked</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Class survey status briefed</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Bunkering records reviewed</li>
<li><div class="ck pending"><i class="fa-solid fa-clock"></i></div> Running hour logs for all machinery</li>
<li><div class="ck pending"><i class="fa-solid fa-clock"></i></div> Safety equipment status walkthrough</li>
<li><div class="ck"></div> Engine room deficiency list</li>
<li><div class="ck"></div> Port authority/class correspondence handover</li>
<li><div class="ck"></div> Final handover certificate signed by both parties</li>
</ul>

<h4 style="margin-top:16px">Update Handover Item</h4>
<div class="form-row">
<div class="fi"><label>Checklist Item</label><select><option>Running hour logs</option><option>Safety equipment walkthrough</option><option>Deficiency list</option><option>Correspondence handover</option><option>Final certificate</option></select></div>
<div class="fi"><label>Status</label><select><option>Completed</option><option>In Progress</option><option>Not Started</option></select></div>
<div class="fi"><label>Date Completed</label><input type="date"></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-check"></i> Update Status</button>
</div>
<div class="tp" id="cc-2">
<h4 style="margin-bottom:12px">Onboard Familiarization Plan — New Joiners</h4>
<div class="info-bar" style="background:#E3F2FD;border-color:#0F2C5A"><i class="fa-solid fa-chalkboard-user" style="color:#06122B"></i> ISM Code requires familiarization for every new joiner within 24 hours of boarding. Vessel-specific safety training within first week.</div>

<table class="tbl">
<tr><th>New Joiner</th><th>Rank</th><th>Joining Date</th><th>Familiarization Status</th><th>Assigned To</th><th>Action</th></tr>
<tr><td>Ramesh Kumar</td><td>2/E</td><td>Jun 4</td><td><span class="b bl">Planned</span></td><td>C/E (or relief)</td><td><button class="tbtn tbtn-s tbtn-sm">View Plan</button></td></tr>
<tr><td>C/E Prakash</td><td>C/E</td><td>Jun 8</td><td><span class="b bl">Planned</span></td><td>Master + 2/E</td><td><button class="tbtn tbtn-s tbtn-sm">View Plan</button></td></tr>
</table>

<h4 style="margin-top:16px">Standard Familiarization Checklist</h4>
<ul class="checklist">
<li><div class="ck"></div> Ship's safety plan and muster list</li>
<li><div class="ck"></div> Emergency escape routes and assembly stations</li>
<li><div class="ck"></div> Fire-fighting equipment locations</li>
<li><div class="ck"></div> LSA locations (lifeboats, rafts, life rings)</li>
<li><div class="ck"></div> SOPEP locker and oil spill equipment</li>
<li><div class="ck"></div> Bridge equipment familiarization</li>
<li><div class="ck"></div> Engine room layout (if engine officer)</li>
<li><div class="ck"></div> Ship's SMS procedures (ISM manual)</li>
<li><div class="ck"></div> Vessel-specific hazards briefing</li>
<li><div class="ck"></div> PPE requirements and locations</li>
<li><div class="ck"></div> Communication equipment operation</li>
<li><div class="ck"></div> Drug & alcohol policy acknowledgment</li>
</ul>
</div>
<div class="tp" id="cc-3">
<h4 style="margin-bottom:12px">Crew Change History — MV CrewDex Pioneer</h4>
<table class="tbl">
<tr><th>Date</th><th>Port</th><th>Off-Signer</th><th>On-Signer</th><th>Rank</th><th>Reason</th><th>Handover</th></tr>
<tr><td>May 1</td><td>Fujairah</td><td>2/O prev.</td><td>R. Fernandez</td><td>3/O</td><td>Contract</td><td><span class="b gn">Complete</span></td></tr>
<tr><td>Apr 15</td><td>Singapore</td><td>—</td><td>A. Petrov</td><td>3/E</td><td>New Assignment</td><td><span class="b gn">Complete</span></td></tr>
<tr><td>Apr 2</td><td>Jebel Ali</td><td>C/O prev.</td><td>S. Raghavan</td><td>C/O</td><td>Contract</td><td><span class="b gn">Complete</span></td></tr>
<tr><td>Mar 15</td><td>Mumbai</td><td>Master prev.</td><td>Capt. V. Mehta</td><td>Master</td><td>Promotion</td><td><span class="b gn">Complete</span></td></tr>
<tr><td>Mar 1</td><td>Singapore</td><td>—</td><td>J. Santos</td><td>ETO</td><td>New Assignment</td><td><span class="b gn">Complete</span></td></tr>
</table>
</div>
</div>
</div>

<div class="screen" id="s-familiarization">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-chalkboard-user" style="color:var(--cy)"></i> Onboard Familiarization & Training</h3><div class="ca"><button class="tbtn tbtn-p tbtn-sm"><i class="fa-solid fa-plus"></i> Record Training</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="fam">Active Familiarizations</button>
<button class="tb" data-action="stab" data-tabgroup="fam">Training Matrix</button>
<button class="tb" data-action="stab" data-tabgroup="fam">Onboard Drills Log</button>
<button class="tb" data-action="stab" data-tabgroup="fam">Record Training</button>
</div>
<div class="tp active" id="fam-0">
<h4 style="margin-bottom:12px">Active Familiarization Records</h4>
<table class="tbl">
<tr><th>Crew</th><th>Rank</th><th>Joined</th><th>Familiarization</th><th>Progress</th><th>Completed By</th><th>Action</th></tr>
<tr><td>R. Fernandez</td><td>3/O</td><td>May 1</td><td>Initial + Vessel-Specific</td><td><div class="pbar" style="width:120px;display:inline-block;vertical-align:middle"><div class="pfill" style="width:100%;background:var(--gn)"></div></div> 100%</td><td>C/O Raghavan</td><td><button class="tbtn tbtn-s tbtn-sm">View Record</button></td></tr>
<tr><td>A. Petrov</td><td>3/E</td><td>Apr 15</td><td>Initial + Engine-Specific</td><td><div class="pbar" style="width:120px;display:inline-block;vertical-align:middle"><div class="pfill" style="width:100%;background:var(--gn)"></div></div> 100%</td><td>C/E Rajendra</td><td><button class="tbtn tbtn-s tbtn-sm">View Record</button></td></tr>
<tr><td>2/E Ramesh</td><td>2/E</td><td>Jun 4 (exp)</td><td>Planned</td><td><div class="pbar" style="width:120px;display:inline-block;vertical-align:middle"><div class="pfill" style="width:0%;background:var(--bl)"></div></div> 0%</td><td>TBD</td><td><button class="tbtn tbtn-p tbtn-sm">Prepare</button></td></tr>
</table>

<h4 style="margin-top:16px">Update Familiarization Status</h4>
<div class="form-row"><div class="fi"><label>Crew Member</label><select><option>2/E Ramesh (Expected Jun 4)</option><option>C/E Prakash (Expected Jun 8)</option></select></div>
<div class="fi"><label>Status</label><select><option>Not Started</option><option>In Progress</option><option>Completed</option></select></div>
<div class="fi"><label>Assign Mentor</label><select><option>C/O Raghavan</option><option>C/E Rajendra</option><option>2/E Hassan</option></select></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-check"></i> Update</button>
</div>
<div class="tp" id="fam-1">
<h4 style="margin-bottom:12px">Crew Training Matrix — MV CrewDex Pioneer</h4>
<table class="tbl">
<tr><th>Training</th><th>Frequency</th><th>Last Done</th><th>Next Due</th><th>Status</th></tr>
<tr><td>ECDIS Proficiency</td><td>Annual</td><td>Mar 2026</td><td>Mar 2027</td><td><span class="b gn">Current</span></td></tr>
<tr><td>Enclosed Space Entry</td><td>Quarterly</td><td>Apr 2026</td><td>Jul 2026</td><td><span class="b gn">Current</span></td></tr>
<tr><td>SOPEP/SMPEP Drill</td><td>Quarterly</td><td>Apr 2026</td><td>Jul 2026</td><td><span class="b gn">Current</span></td></tr>
<tr><td>Cargo Handling (Tanker)</td><td>Annual</td><td>Jan 2026</td><td>Jan 2027</td><td><span class="b gn">Current</span></td></tr>
<tr><td>ISPS Security Training</td><td>Annual</td><td>Feb 2026</td><td>Feb 2027</td><td><span class="b gn">Current</span></td></tr>
<tr><td>First Aid Refresher</td><td>Annual</td><td>Dec 2025</td><td>Dec 2026</td><td><span class="b gn">Current</span></td></tr>
<tr><td>Bridge Team Management</td><td>Annual</td><td>May 2026</td><td>May 2027</td><td><span class="b gn">Current</span></td></tr>
<tr><td>Helicopter Operations</td><td>As Required</td><td>—</td><td>Before offshore ops</td><td><span class="b bl">Standby</span></td></tr>
</table>
</div>
<div class="tp" id="fam-2">
<h4 style="margin-bottom:12px">Onboard Drills Record</h4>
<table class="tbl">
<tr><th>Date</th><th>Drill Type</th><th>Scenario</th><th>Participants</th><th>Duration</th><th>Rating</th><th>Action</th></tr>
<tr><td>Jun 1</td><td>Fire Drill</td><td>Engine room fire — CO2 system</td><td>All Crew (24)</td><td>45 min</td><td><span class="b gn">Good</span></td><td><button class="tbtn tbtn-s tbtn-sm">Report</button></td></tr>
<tr><td>Jun 1</td><td>Abandon Ship</td><td>Abandon ship — lifeboat launch</td><td>All Crew (24)</td><td>35 min</td><td><span class="b gn">Good</span></td><td><button class="tbtn tbtn-s tbtn-sm">Report</button></td></tr>
<tr><td>May 25</td><td>Oil Spill (SOPEP)</td><td>Bunker spill during transfer</td><td>Deck + Engine (16)</td><td>30 min</td><td><span class="b gn">Satisfactory</span></td><td><button class="tbtn tbtn-s tbtn-sm">Report</button></td></tr>
<tr><td>May 15</td><td>MOB Drill</td><td>Man overboard — port side</td><td>Bridge + Deck (12)</td><td>25 min</td><td><span class="b gn">Good</span></td><td><button class="tbtn tbtn-s tbtn-sm">Report</button></td></tr>
<tr><td>May 10</td><td>Enclosed Space</td><td>Ballast tank entry rescue</td><td>Selected (8)</td><td>40 min</td><td><span class="b yl">Fair</span></td><td><button class="tbtn tbtn-s tbtn-sm">Report</button></td></tr>
</table>
</div>
<div class="tp" id="fam-3">
<h4 style="margin-bottom:12px">Record New Training / Drill</h4>
<div class="form-row">
<div class="fi"><label>Type</label><select><option>Onboard Training</option><option>Safety Drill</option><option>Familiarization</option><option>CBT Completion</option><option>Toolbox Talk</option></select></div>
<div class="fi"><label>Subject / Drill Name</label><select><option>Fire Drill</option><option>Abandon Ship</option><option>MOB Drill</option><option>Oil Spill (SOPEP)</option><option>Enclosed Space Entry</option><option>ISPS Security</option><option>Cargo Emergency</option><option>Steering Gear Failure</option><option>Helicopter Operations</option><option>Medical Emergency</option><option>Custom — Enter Below</option></select></div>
<div class="fi"><label>Date</label><input type="date" value="2026-06-03"></div>
<div class="fi"><label>Duration (minutes)</label><input type="number" placeholder="e.g., 45"></div>
</div>
<div class="form-row">
<div class="fi"><label>Conducted By</label><select><option>Master — Capt. Mehta</option><option>C/O Raghavan</option><option>C/E Rajendra</option><option>2/O Tanaka</option><option>3/O Fernandez</option><option>SSO/CSO</option></select></div>
<div class="fi"><label>Participants</label><select><option>All Crew</option><option>Officers Only</option><option>Deck Department</option><option>Engine Department</option><option>Catering</option><option>Selected — Specify Below</option></select></div>
<div class="fi"><label>Rating</label><select><option>Excellent</option><option>Good</option><option>Satisfactory</option><option>Fair</option><option>Needs Improvement</option></select></div>
</div>
<div class="form-row">
<div class="fi" style="grid-column:1/-1"><label>Scenario / Description</label><textarea placeholder="Describe the drill scenario or training content..."></textarea></div>
</div>
<div class="form-row">
<div class="fi" style="grid-column:1/-1"><label>Observations & Lessons Learned</label><textarea placeholder="Note any observations, areas for improvement, or corrective actions..."></textarea></div>
</div>
<div style="display:flex;gap:8px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Save Record</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-paper-plane"></i> Submit to Shore</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-print"></i> Print Report</button>
</div>
</div>
</div>
</div>

<div class="screen" id="s-appraisal">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-star-half-stroke" style="color:var(--yl)"></i> Crew Appraisal & Recommendations</h3></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="apr">Appraisal Overview</button>
<button class="tb" data-action="stab" data-tabgroup="apr">Write Appraisal</button>
<button class="tb" data-action="stab" data-tabgroup="apr">Promotion Recommendations</button>
<button class="tb" data-action="stab" data-tabgroup="apr">Appraisal History</button>
</div>
<div class="tp active" id="apr-0">
<h4 style="margin-bottom:12px">Crew Appraisal Status — Current Contract Period</h4>
<table class="tbl">
<tr><th>Crew</th><th>Rank</th><th>Months OB</th><th>Mid-Contract</th><th>End-Contract</th><th>Overall Rating</th><th>Action</th></tr>
<tr><td>S. Raghavan</td><td>C/O</td><td>2.0</td><td><span class="b yl">Due Aug</span></td><td><span class="b gy">Oct</span></td><td>—</td><td><button class="tbtn tbtn-s tbtn-sm">Start</button></td></tr>
<tr><td>K. Tanaka</td><td>2/O</td><td>4.8</td><td><span class="b gn">Done</span></td><td><span class="b yl">Due Jul</span></td><td><span class="b gn">Very Good</span></td><td><button class="tbtn tbtn-s tbtn-sm">Write</button></td></tr>
<tr><td>R. Fernandez</td><td>3/O</td><td>1.1</td><td><span class="b gy">Aug</span></td><td><span class="b gy">Nov</span></td><td>—</td><td><button class="tbtn tbtn-s tbtn-sm">Start</button></td></tr>
<tr><td>P. Rajendra</td><td>C/E</td><td>5.8</td><td><span class="b gn">Done</span></td><td><span class="b rd">Due Now</span></td><td><span class="b gn">Excellent</span></td><td><button class="tbtn tbtn-p tbtn-sm">Complete</button></td></tr>
<tr><td>M. Hassan</td><td>2/E</td><td>3.4</td><td><span class="b yl">Due Jun</span></td><td><span class="b gy">Aug</span></td><td>—</td><td><button class="tbtn tbtn-s tbtn-sm">Write</button></td></tr>
<tr><td>B. Osei</td><td>Bosun</td><td>5.0</td><td><span class="b gn">Done</span></td><td><span class="b yl">Due Jul</span></td><td><span class="b gn">Good</span></td><td><button class="tbtn tbtn-s tbtn-sm">Write</button></td></tr>
</table>
</div>
<div class="tp" id="apr-1">
<h4 style="margin-bottom:12px">Write Crew Appraisal</h4>
<div class="form-row">
<div class="fi"><label>Crew Member</label><select><option>Select crew...</option><option>C/O S. Raghavan</option><option>2/O K. Tanaka</option><option>3/O R. Fernandez</option><option>C/E P. Rajendra</option><option>2/E M. Hassan</option><option>3/E A. Petrov</option><option>ETO J. Santos</option><option>Bosun B. Osei</option></select></div>
<div class="fi"><label>Appraisal Type</label><select><option>Mid-Contract</option><option>End-of-Contract</option><option>Special (Early Termination)</option></select></div>
<div class="fi"><label>Period From</label><input type="date"></div>
<div class="fi"><label>Period To</label><input type="date" value="2026-06-03"></div>
</div>

<h4 style="margin-top:14px">Competency Ratings</h4>
<table class="tbl">
<tr><th>Competency Area</th><th>Rating</th><th>Comments</th></tr>
<tr><td>Professional Knowledge & Skills</td><td><select><option>Outstanding</option><option>Very Good</option><option>Good</option><option>Satisfactory</option><option>Below Average</option></select></td><td><input type="text" placeholder="Comments..."></td></tr>
<tr><td>Safety Awareness & Compliance</td><td><select><option>Outstanding</option><option>Very Good</option><option>Good</option><option>Satisfactory</option><option>Below Average</option></select></td><td><input type="text" placeholder="Comments..."></td></tr>
<tr><td>Teamwork & Communication</td><td><select><option>Outstanding</option><option>Very Good</option><option>Good</option><option>Satisfactory</option><option>Below Average</option></select></td><td><input type="text" placeholder="Comments..."></td></tr>
<tr><td>Leadership (if applicable)</td><td><select><option>Outstanding</option><option>Very Good</option><option>Good</option><option>Satisfactory</option><option>Below Average</option><option>N/A</option></select></td><td><input type="text" placeholder="Comments..."></td></tr>
<tr><td>Reliability & Discipline</td><td><select><option>Outstanding</option><option>Very Good</option><option>Good</option><option>Satisfactory</option><option>Below Average</option></select></td><td><input type="text" placeholder="Comments..."></td></tr>
<tr><td>Maintenance & Housekeeping</td><td><select><option>Outstanding</option><option>Very Good</option><option>Good</option><option>Satisfactory</option><option>Below Average</option></select></td><td><input type="text" placeholder="Comments..."></td></tr>
</table>

<div class="form-row" style="margin-top:14px">
<div class="fi"><label>Overall Rating</label><select><option>Outstanding</option><option>Very Good</option><option>Good</option><option>Satisfactory</option><option>Below Average</option></select></div>
<div class="fi"><label>Recommend for Re-employment?</label><select><option>Yes — Strongly Recommended</option><option>Yes — Recommended</option><option>Yes — With Conditions</option><option>Not Recommended</option></select></div>
<div class="fi"><label>Ready for Promotion?</label><select><option>Not Yet</option><option>Within 12 Months</option><option>Ready Now</option><option>Already Qualified</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Master's Detailed Remarks</label><textarea rows="4" placeholder="Provide detailed assessment of the crew member's performance..."></textarea></div></div>
<div style="display:flex;gap:8px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Save Appraisal</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-paper-plane"></i> Submit to Shore</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-print"></i> Print</button>
</div>
</div>
<div class="tp" id="apr-2">
<h4 style="margin-bottom:12px">Promotion Recommendations to Shore Office</h4>
<table class="tbl">
<tr><th>Crew</th><th>Current Rank</th><th>Recommended For</th><th>Sea Service</th><th>Master's Assessment</th><th>Submitted</th><th>Shore Response</th></tr>
<tr><td>S. Raghavan</td><td>C/O</td><td>Master</td><td>8 yrs as C/O</td><td><span class="b gn">Ready within 12 months</span></td><td>—</td><td>—</td></tr>
<tr><td>K. Tanaka</td><td>2/O</td><td>Chief Officer</td><td>4 yrs as 2/O</td><td><span class="b gn">Ready Now</span></td><td>May 2026</td><td><span class="b bl">Under Review</span></td></tr>
<tr><td>M. Hassan</td><td>2/E</td><td>Chief Engineer</td><td>5 yrs as 2/E</td><td><span class="b yl">Within 12 months</span></td><td>—</td><td>—</td></tr>
</table>

<h4 style="margin-top:16px">Submit Promotion Recommendation</h4>
<div class="form-row">
<div class="fi"><label>Crew Member</label><select><option>Select crew...</option><option>C/O S. Raghavan</option><option>2/O K. Tanaka</option><option>2/E M. Hassan</option><option>3/O R. Fernandez</option><option>3/E A. Petrov</option></select></div>
<div class="fi"><label>Recommended For</label><select><option>Next Senior Rank</option><option>Same Rank — Larger Vessel</option><option>Specialized Role</option></select></div>
<div class="fi"><label>Readiness</label><select><option>Ready Now</option><option>Within 6 Months</option><option>Within 12 Months</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Master's Justification</label><textarea placeholder="Provide detailed justification for promotion recommendation..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Submit Recommendation</button>
</div>
<div class="tp" id="apr-3">
<h4 style="margin-bottom:12px">Appraisal History — All Crew</h4>
<table class="tbl">
<tr><th>Date</th><th>Crew</th><th>Rank</th><th>Type</th><th>Rating</th><th>Re-employ</th><th>Action</th></tr>
<tr><td>May 2026</td><td>K. Tanaka</td><td>2/O</td><td>Mid-Contract</td><td><span class="b gn">Very Good</span></td><td>Yes</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>May 2026</td><td>B. Osei</td><td>Bosun</td><td>Mid-Contract</td><td><span class="b gn">Good</span></td><td>Yes</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Apr 2026</td><td>P. Rajendra</td><td>C/E</td><td>Mid-Contract</td><td><span class="b gn">Excellent</span></td><td>Yes — Strongly</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Apr 2026</td><td>M. Hassan</td><td>2/E</td><td>Familiarization</td><td><span class="b gn">Good</span></td><td>Yes</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
</div>
</div>

<div class="screen" id="s-emergency">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-bell" style="color:var(--rd)"></i> Emergency Plan</h3><div class="ca"><button class="tbtn tbtn-s tbtn-sm"><i class="fa-solid fa-print"></i> Print</button> <button class="tbtn tbtn-d tbtn-sm"><i class="fa-solid fa-bell"></i> Test Alarm</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="ep"><i class="fa-solid fa-clipboard-list"></i> Overview</button>
<button class="tb" data-action="stab" data-tabgroup="ep"><i class="fa-solid fa-life-ring"></i> Abandon Ship</button>
<button class="tb" data-action="stab" data-tabgroup="ep"><i class="fa-solid fa-fire"></i> Fire Alarm</button>
<button class="tb" data-action="stab" data-tabgroup="ep"><i class="fa-solid fa-person-drowning"></i> Man Overboard</button>
<button class="tb" data-action="stab" data-tabgroup="ep"><i class="fa-solid fa-people-arrows"></i> Crew Substitutes</button>
<button class="tb" data-action="stab" data-tabgroup="ep"><i class="fa-solid fa-pen-to-square"></i> Edit Plan</button>
</div>
<div class="tp active" id="ep-0">
<div style="text-align:center;padding:12px;background:linear-gradient(135deg,#B71C1C,#D32F2F);color:white;border-radius:8px;margin-bottom:16px">
<h2 style="margin:0;font-size:22px;letter-spacing:1px"><i class="fa-solid fa-bell"></i> EMERGENCY PLAN</h2>
<p style="margin:4px 0 0;font-size:14px;font-weight:600">MV CrewDex Pioneer</p>
<p style="margin:2px 0 0;font-size:12px;opacity:0.9">Call Sign: VRBT7 &nbsp;·&nbsp; IMO No.: 9876543</p>
</div>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:16px">
<div style="padding:14px;background:#FFF3E0;border:2px solid #EF6C00;border-radius:8px">
<h4 style="margin:0 0 6px;color:#E65100"><i class="fa-solid fa-bullhorn"></i> GENERAL ALARM</h4>
<p style="margin:0;font-size:13px;font-weight:600">SEVEN SHORT BLASTS FOLLOWED BY ONE LONG BLAST</p>
<p style="margin:4px 0 0;font-size:12px;color:#795548">Repeated on whistle and ship's horn</p>
</div>
<div style="padding:14px;background:#FFEBEE;border:2px solid #C62828;border-radius:8px">
<h4 style="margin:0 0 6px;color:#B71C1C"><i class="fa-solid fa-fire"></i> FIRE ALARM</h4>
<p style="margin:0;font-size:13px;font-weight:600">CONTINUOUS SOUNDING OF ALARM BELLS</p>
<p style="margin:4px 0 0;font-size:12px;color:#795548">All fire detection zones activated</p>
</div>
</div>

<div style="padding:10px 14px;background:#E3F2FD;border-left:4px solid #1565C0;border-radius:4px;margin-bottom:16px;font-size:12px;color:#0D47A1"><i class="fa-solid fa-ship"></i> <strong>THE VESSEL IS EQUIPPED WITH:</strong> Inflatable Life Rafts (Port & Starboard) and One (1) Fast Rescue Craft (FRC)</div>

<div style="display:flex;align-items:center;gap:10px;margin:20px 0 12px">
<div style="width:4px;height:22px;background:#C62828;border-radius:2px"></div>
<i class="fa-solid fa-clipboard-list" style="color:#C62828;font-size:15px"></i>
<h4 style="margin:0;font-size:14px;font-weight:700;color:#1a1a1a;letter-spacing:0.2px">Preparation Duties — General Emergency</h4>
<span style="margin-left:auto;font-size:11px;color:#757575;padding:3px 10px;background:#FAFAFA;border:1px solid #E0E0E0;border-radius:12px"><i class="fa-solid fa-users"></i> 13 roles</span>
</div>
<table class="tbl">
<tr><th style="width:150px">Rate</th><th>Preparation Duties</th></tr>
<tr style="background:#FFF3E0"><td><strong>Master</strong></td><td>On Bridge. Overall command. Decision to abandon. Activate EPIRB/GMDSS distress.</td></tr>
<tr><td><strong>Chief Officer (C/O)</strong></td><td>Team leader at muster station. Launch life rafts on Master's order. Head count of all crew.</td></tr>
<tr><td><strong>2/O (on duty)</strong></td><td>Bring emergency GMDSS equipment and pyrotechnics to the muster station.</td></tr>
<tr><td><strong>Chief Engineer</strong></td><td>Launch FRC. Engine room emergency shutdown if ordered. Report to bridge on E/R status.</td></tr>
<tr><td><strong>2/E</strong></td><td>Emergency fire pump operation. Assist C/E with FRC launch.</td></tr>
<tr><td><strong>3/E</strong></td><td>Ventilation and fuel shutoff. Assist with fire/flooding response.</td></tr>
<tr><td><strong>Bosun</strong></td><td>FRC crew. Prepare life raft boarding arrangements.</td></tr>
<tr><td><strong>AB 1</strong></td><td>Assist with launching FRC.</td></tr>
<tr><td><strong>AB 2 / AB 3</strong></td><td>Prepare life raft ladder. Assist at muster station.</td></tr>
<tr><td><strong>2/O (off duty)</strong></td><td>FRC crew — to man FRC if needed. Backup bridge communications.</td></tr>
<tr><td><strong>3/O</strong></td><td>Muster check. Account for all persons on board.</td></tr>
<tr><td><strong>ETO</strong></td><td>Muster and assist as required. Emergency power systems.</td></tr>
<tr><td><strong>Cook</strong></td><td>First aid and assist passengers/crew. Prepare hospital if casualties.</td></tr>
<tr><td><strong>Extra Crew</strong></td><td>Muster and assist as required.</td></tr>
</table>
</div>
<div class="tp" id="ep-1">
<div style="display:flex;align-items:center;gap:12px;margin:0 0 16px;padding:12px 14px;background:linear-gradient(90deg,#FFEBEE,#fff 70%);border-left:4px solid #C62828;border-radius:6px">
<div style="width:38px;height:38px;border-radius:8px;background:#C62828;color:#fff;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0"><i class="fa-solid fa-life-ring"></i></div>
<div><h4 style="margin:0;font-size:15px;font-weight:700;color:#B71C1C">General Alarm Instructions &mdash; Abandon Ship</h4><p style="margin:2px 0 0;font-size:11px;color:#795548">SOLAS Chapter III &middot; Muster &amp; survival craft procedures</p></div>
</div>
<div style="padding:14px;background:#FFEBEE;border:2px solid #C62828;border-radius:8px;margin-bottom:16px">
<p style="margin:0;font-size:13px;line-height:1.8">
<strong>1.</strong> When the alarm signal sounds, all crew muster at the muster station. All to bring their survival suits.<br>
<strong>2.</strong> Chief Mate counts if all are present and informs the bridge.<br>
<strong>3.</strong> Master commands abandon ship order through UHF or similar.<br>
<strong>4.</strong> Rafts to be launched on order from bridge. Chief Mate decides which rafts to be launched.<br>
<strong>5.</strong> Main engines to be stopped before launching.<br>
<strong>6.</strong> Release line to be kept onboard until the last person has entered the raft.<br>
<strong>7.</strong> Bring onboard all emergency equipment if possible. All crew perform according to responsibility.
</p>
</div>

<div style="display:flex;align-items:center;gap:10px;margin:20px 0 12px">
<div style="width:4px;height:22px;background:#EF6C00;border-radius:2px"></div>
<i class="fa-solid fa-map-location-dot" style="color:#EF6C00;font-size:15px"></i>
<h4 style="margin:0;font-size:14px;font-weight:700;color:#1a1a1a;letter-spacing:0.2px">Muster Station Layout</h4>
</div>
<div style="display:grid;grid-template-columns:1fr 2fr 1fr;gap:12px;align-items:center;margin-bottom:16px">
<div style="padding:14px;background:#E3F2FD;border:2px solid #1565C0;border-radius:8px;text-align:center">
<p style="font-size:11px;color:#0D47A1;margin:0"><strong>Instruction</strong></p>
<p style="font-size:12px;margin:4px 0 0">Keep ship in best possible position</p>
<div style="margin-top:8px;padding:6px;background:#BBDEFB;border-radius:4px;font-size:11px"><strong>BRIDGE</strong><br>Master</div>
</div>
<div style="padding:14px;background:#FFF3E0;border:2px solid #EF6C00;border-radius:8px;text-align:center">
<div style="width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg,#F44336,#FF9800,#4CAF50,#2196F3);margin:0 auto 8px;display:flex;align-items:center;justify-content:center">
<div style="width:50px;height:50px;border-radius:50%;background:white;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:10px;color:#333">MASTER<br>STATION</div>
</div>
<p style="font-size:14px;font-weight:700;margin:0;color:#E65100">MUSTER STATION</p>
<p style="font-size:12px;margin:4px 0 0">BRIDGE</p>
</div>
<div style="padding:14px;background:#E8F5E9;border:2px solid #2E7D32;border-radius:8px;text-align:center">
<p style="font-size:11px;color:#1B5E20;margin:0"><strong>Instructions</strong></p>
<p style="font-size:12px;margin:4px 0 0">Prepare emergency transmission</p>
<div style="margin-top:8px;padding:6px;background:#C8E6C9;border-radius:4px;font-size:11px"><strong>RADIOSTATION</strong><br>2nd Mate on duty</div>
</div>
</div>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:18px">
<div style="padding:14px;background:#F8F9FB;border:1px solid #E0E0E0;border-left:4px solid #1565C0;border-radius:6px">
<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><i class="fa-solid fa-map-pin" style="color:#1565C0;font-size:14px"></i><strong style="font-size:13px;color:#0D47A1">Location of Equipment</strong></div>
<p style="margin:0;font-size:12px;color:#444;line-height:1.6">Study the fire and safety plan. All life-saving appliances are stowed at marked stations and clearly visible on the General Arrangement.</p>
</div>
<div style="padding:14px;background:#F8F9FB;border:1px solid #E0E0E0;border-left:4px solid #2E7D32;border-radius:6px">
<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><i class="fa-solid fa-screwdriver-wrench" style="color:#2E7D32;font-size:14px"></i><strong style="font-size:13px;color:#1B5E20">Maintenance of Equipment</strong></div>
<p style="margin:0;font-size:12px;color:#444;line-height:1.6">Chief Mate is responsible for ensuring all LSA are maintained in good condition and ready for immediate use. Weekly inspections, monthly tests per <strong>SOLAS III/20</strong>.</p>
</div>
</div>
</div>
<div class="tp" id="ep-2">
<div style="display:flex;align-items:center;gap:12px;margin:0 0 16px;padding:12px 14px;background:linear-gradient(90deg,#FFEBEE,#fff 70%);border-left:4px solid #C62828;border-radius:6px">
<div style="width:38px;height:38px;border-radius:8px;background:#C62828;color:#fff;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0"><i class="fa-solid fa-fire"></i></div>
<div><h4 style="margin:0;font-size:15px;font-weight:700;color:#B71C1C">Assignment on Fire Alarm</h4><p style="margin:2px 0 0;font-size:11px;color:#795548">SOLAS Chapter II-2 &middot; Fire team organisation &amp; party leaders</p></div>
</div>
<div style="padding:14px;background:#FFEBEE;border:2px solid #C62828;border-radius:8px;margin-bottom:16px">
<h4 style="margin:0 0 6px;color:#B71C1C">Fire Alarm Instruction</h4>
<p style="font-size:13px;margin:0;line-height:1.7">
Anyone discovering a fire or other hazards shall push nearest alarm button. Notify bridge and inform about location. If possible try to put out the fire with equipment at hand.<br>
When the alarm signal sounds all crew muster at the muster station. Firefighting team is to be dressed in firefighting equipment.<br>
Chief Mate counts if all are present and informs bridge.
</p>
<p style="font-size:13px;margin:8px 0 0;line-height:1.7"><strong>Water mist alarm:</strong> Abandon immediately. Chief Engineer decides when to release full flooding. Decision is to be confirmed by Master.</p>
</div>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
<div style="border:2px solid #C62828;border-radius:8px;overflow:hidden">
<div style="padding:10px;background:#C62828;color:white;text-align:center;font-weight:700"><i class="fa-solid fa-fire-extinguisher"></i> FIRE PARTY — Chief Mate</div>
<div style="padding:12px;font-size:12px;line-height:1.7">
<strong>Team:</strong> 2nd Mate off duty, 2nd Engineer, Bosun, AB 1, AB 2, AB 3<br>
<strong>Duties:</strong> BA team donning and standby. Hose party deploy.<br>
<strong style="color:#C62828">Special Duties:</strong><br>
&bull; AB 1 to then act as BA Controller<br>
&bull; Bosun to then assist Chief Mate<br>
&bull; 2nd Mate off duty is leading BA team on main deck and above<br>
&bull; 1st Engineer is leading BA team below main deck
</div>
</div>

<div style="border:2px solid #EF6C00;border-radius:8px;overflow:hidden">
<div style="padding:10px;background:#EF6C00;color:white;text-align:center;font-weight:700"><i class="fa-solid fa-kit-medical"></i> MEDIC PARTY — Cook</div>
<div style="padding:12px;font-size:12px;line-height:1.7">
<strong>Location:</strong> Muster at muster station on main deck.<br>
<strong style="color:#EF6C00">Special Duties:</strong><br>
&bull; Prepare hospital<br>
&bull; Take care of injured persons<br>
&bull; Assist as required
</div>
</div>

<div style="border:2px solid #1565C0;border-radius:8px;overflow:hidden">
<div style="padding:10px;background:#1565C0;color:white;text-align:center;font-weight:700"><i class="fa-solid fa-bolt"></i> TECHNICAL PARTY — ETO</div>
<div style="padding:12px;font-size:12px;line-height:1.7">
<strong>Team:</strong> Motorman — assist as required<br>
<strong>Location:</strong> Muster at muster station on main deck.<br>
<strong style="color:#1565C0">Special Duties:</strong><br>
&bull; Isolate electric equipment/supply to fire zone<br>
&bull; Close all air supply to spaces on fire<br>
&bull; Fire dampers, hatches etc. on Master's orders
</div>
</div>

<div style="border:2px solid #2E7D32;border-radius:8px;overflow:hidden">
<div style="padding:10px;background:#2E7D32;color:white;text-align:center;font-weight:700"><i class="fa-solid fa-gear"></i> ENGINE CONTROL PARTY — Chief Engineer</div>
<div style="padding:12px;font-size:12px;line-height:1.7">
<strong>Team:</strong> 1st Engineer — assist as required<br>
<strong>Location:</strong> Muster at muster station on main deck.<br>
<strong style="color:#2E7D32">Special Duties:</strong><br>
&bull; Close fuel supply etc. to spaces on fire<br>
&bull; Run fire pumps<br>
&bull; Prepare engine room water mist system<br>
&bull; Prepare deck foam system<br>
&bull; Prepare water spray system<br>
&bull; Fire party leader if fire below main deck
</div>
</div>
</div>
</div>
<div class="tp" id="ep-3">
<div style="display:flex;align-items:center;gap:12px;margin:0 0 16px;padding:12px 14px;background:linear-gradient(90deg,#FFEBEE,#fff 70%);border-left:4px solid #C62828;border-radius:6px">
<div style="width:38px;height:38px;border-radius:8px;background:#C62828;color:#fff;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0"><i class="fa-solid fa-person-drowning"></i></div>
<div><h4 style="margin:0;font-size:15px;font-weight:700;color:#B71C1C">Man Overboard (MOB) Instructions</h4><p style="margin:2px 0 0;font-size:11px;color:#795548">SOLAS V/22 &middot; Williamson turn &middot; FRC launch &middot; Recovery procedures</p></div>
</div>
<div style="padding:14px;background:#FFEBEE;border:2px solid #C62828;border-radius:8px;margin-bottom:16px;line-height:1.8;font-size:13px">
<strong>1.</strong> Throw lifebuoy overboard, inform bridge and activate alarm.<br>
<strong>2.</strong> On duty ABs and Bosun on duty to dress up and man the FRC.<br>
<strong>3.</strong> On duty Engineer to remove lashings and launch the FRC.<br>
<strong>4.</strong> Mate on duty to keep permanent lookout on bridge.<br>
<strong>5.</strong> Use portable VHF for communication.<br>
<strong>6.</strong> Lower FRC on order from Master.<br>
<strong>7.</strong> Chief Mate and Cook to prepare hospital.<br>
<strong>8.</strong> Chief Engineer to relieve in ECR. Remaining crew muster and assist as ordered.<br>
<strong>9.</strong> 3 long blasts on the whistle.
</div>

<div style="display:flex;align-items:center;gap:10px;margin:20px 0 12px">
<div style="width:4px;height:22px;background:#1565C0;border-radius:2px"></div>
<i class="fa-solid fa-list-check" style="color:#1565C0;font-size:15px"></i>
<h4 style="margin:0;font-size:14px;font-weight:700;color:#1a1a1a;letter-spacing:0.2px">MOB Response Summary</h4>
<span style="margin-left:auto;font-size:11px;color:#757575;padding:3px 10px;background:#FAFAFA;border:1px solid #E0E0E0;border-radius:12px"><i class="fa-solid fa-bolt"></i> Immediate actions by role</span>
</div>
<table class="tbl">
<tr><th>Role</th><th>Immediate Action</th></tr>
<tr><td><strong>Witness / Discoverer</strong></td><td>Shout "MAN OVERBOARD PORT/STARBOARD!" — throw lifebuoy — press MOB alarm — do NOT lose sight</td></tr>
<tr><td><strong>OOW (Bridge)</strong></td><td>Hard rudder towards casualty side — release MOB marker — note GPS position — Williamson turn — 3 long blasts</td></tr>
<tr><td><strong>Master</strong></td><td>Take the conn — coordinate rescue — notify MRCC if needed</td></tr>
<tr><td><strong>C/O + Bosun + AB</strong></td><td>Dress up — man FRC — launch on Master's order</td></tr>
<tr><td><strong>Duty Engineer</strong></td><td>Remove lashings — prepare davit — launch FRC</td></tr>
<tr><td><strong>C/E</strong></td><td>ECR standby — engines on manual for manoeuvring</td></tr>
<tr><td><strong>Cook</strong></td><td>Prepare hospital — first aid — hypothermia kit</td></tr>
<tr><td><strong>Remaining Crew</strong></td><td>Muster — assist as directed — lookout duties</td></tr>
</table>
</div>
<div class="tp" id="ep-4">
<div style="display:flex;align-items:center;gap:12px;margin:0 0 16px;padding:12px 14px;background:linear-gradient(90deg,#E3F2FD,#fff 70%);border-left:4px solid #1565C0;border-radius:6px">
<div style="width:38px;height:38px;border-radius:8px;background:#1565C0;color:#fff;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0"><i class="fa-solid fa-people-arrows"></i></div>
<div><h4 style="margin:0;font-size:15px;font-weight:700;color:#0D47A1">Crew Substitute Chain</h4><p style="margin:2px 0 0;font-size:11px;color:#546E7A">Designated backup for every role if the primary is incapacitated</p></div>
</div>
<div style="padding:10px 14px;background:#E3F2FD;border-left:4px solid #1565C0;border-radius:4px;margin-bottom:14px;font-size:12px;color:#0D47A1"><i class="fa-solid fa-info-circle"></i> If any crew member is incapacitated or absent during an emergency, the designated substitute takes over their duties immediately.</div>

<table class="tbl">
<tr><th>Crew</th><th>Substitute</th><th>Crew</th><th>Substitute</th></tr>
<tr><td><strong>Master</strong></td><td>Chief Mate (C/O)</td><td><strong>Chief Engineer</strong></td><td>2nd Engineer</td></tr>
<tr><td><strong>Chief Mate</strong></td><td>2nd Mate</td><td><strong>2nd Engineer</strong></td><td>3rd Engineer</td></tr>
<tr><td><strong>2nd Mate</strong></td><td>3rd Mate</td><td><strong>3rd Engineer</strong></td><td>ETO</td></tr>
<tr><td><strong>3rd Mate</strong></td><td>Bosun</td><td><strong>ETO</strong></td><td>Motorman</td></tr>
<tr><td><strong>Bosun</strong></td><td>AB 1</td><td><strong>Motorman</strong></td><td>Oiler</td></tr>
<tr><td><strong>AB 1</strong></td><td>AB 2</td><td><strong>Oiler</strong></td><td>Wiper</td></tr>
<tr><td><strong>AB 2</strong></td><td>AB 3</td><td><strong>Cook</strong></td><td>Steward</td></tr>
<tr><td><strong>AB 3</strong></td><td>OS</td><td><strong>Steward</strong></td><td>Any available crew</td></tr>
</table>

<div style="display:flex;align-items:center;gap:10px;margin:24px 0 12px">
<div style="width:4px;height:22px;background:#C62828;border-radius:2px"></div>
<i class="fa-solid fa-phone-volume" style="color:#C62828;font-size:15px"></i>
<h4 style="margin:0;font-size:14px;font-weight:700;color:#1a1a1a;letter-spacing:0.2px">Emergency Contact Numbers</h4>
<span style="margin-left:auto;font-size:11px;color:#C62828;padding:3px 10px;background:#FFEBEE;border:1px solid #FFCDD2;border-radius:12px"><i class="fa-solid fa-circle-exclamation"></i> 24/7 — Verify before sailing</span>
</div>
<table class="tbl">
<tr><th>Contact</th><th>Number / Channel</th><th>When to Contact</th></tr>
<tr><td><strong>MRCC (nearest)</strong></td><td>VHF Ch 16 / DSC 2187.5 kHz</td><td>SAR, MOB, abandon ship, collision</td></tr>
<tr><td><strong>Port Authority</strong></td><td>VHF Ch 12/14 (port dependent)</td><td>Fire in port, pollution, collision</td></tr>
<tr><td><strong>DPA (Company)</strong></td><td>+65 6789 0123</td><td>All emergencies — ISM Code requirement</td></tr>
<tr><td><strong>P&I Club</strong></td><td>+44 20 7234 5678</td><td>Pollution, collision, injury, death, stowaway</td></tr>
<tr><td><strong>Flag State (Marshall Is.)</strong></td><td>+1 703 620 4880</td><td>Casualty report, death, pollution</td></tr>
<tr><td><strong>Class Society (DNV)</strong></td><td>+47 67 57 99 00</td><td>Structural damage, machinery failure</td></tr>
</table>
</div>
<div class="tp" id="ep-5">
<div style="display:flex;align-items:center;gap:12px;margin:0 0 16px;padding:12px 14px;background:linear-gradient(90deg,#EDE7F6,#fff 70%);border-left:4px solid #5E35B1;border-radius:6px">
<div style="width:38px;height:38px;border-radius:8px;background:#5E35B1;color:#fff;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0"><i class="fa-solid fa-pen-to-square"></i></div>
<div><h4 style="margin:0;font-size:15px;font-weight:700;color:#311B92">Edit Emergency Plan</h4><p style="margin:2px 0 0;font-size:11px;color:#5E35B1">Revision control &middot; Master approval required &middot; SOLAS posted-plan</p></div>
</div>
<div style="padding:10px 14px;background:#FFF3E0;border-left:4px solid #EF6C00;border-radius:4px;margin-bottom:14px;font-size:12px;color:#E65100"><i class="fa-solid fa-triangle-exclamation"></i> Changes to the Emergency Plan must be approved by the Master. Updated plan must be posted at Bridge, ECR, Crew Mess, and all accommodation corridors per SOLAS.</div>

<div class="form-row">
<div class="fi"><label>Plan Revision</label><input type="text" value="Rev. 8 — 03 Jun 2026" readonly style="background:#f5f5f5"></div>
<div class="fi"><label>Last Updated By</label><input type="text" value="C/O S. Raghavan" readonly style="background:#f5f5f5"></div>
<div class="fi"><label>Approved By</label><input type="text" value="Capt. V. Mehta" readonly style="background:#f5f5f5"></div>
</div>

<div style="display:flex;align-items:center;gap:10px;margin:22px 0 12px">
<div style="width:4px;height:22px;background:#5E35B1;border-radius:2px"></div>
<i class="fa-solid fa-user-pen" style="color:#5E35B1;font-size:15px"></i>
<h4 style="margin:0;font-size:14px;font-weight:700;color:#1a1a1a;letter-spacing:0.2px">Update Crew Assignment</h4>
</div>
<div class="form-row">
<div class="fi"><label>Select Role</label><select><option>Select role to update...</option><option>Fire Party Leader</option><option>FRC Crew</option><option>Medic Party</option><option>Technical Party</option><option>Engine Control Party</option><option>Bridge Team</option><option>Muster Station Lead</option></select></div>
<div class="fi"><label>Current Assignee</label><input type="text" placeholder="Auto-filled" readonly style="background:#f5f5f5"></div>
<div class="fi"><label>New Assignee</label><select><option>Select crew member...</option><option>C/O S. Raghavan</option><option>2/O K. Tanaka</option><option>3/O R. Fernandez</option><option>C/E P. Rajendra</option><option>2/E M. Hassan</option><option>3/E A. Petrov</option><option>Bosun B. Osei</option></select></div>
</div>
<div class="form-row">
<div class="fi" style="grid-column:1/-1"><label>Reason for Change</label><textarea placeholder="e.g. Crew rotation — 2/E signed off, new 2/E assigned to Engine Control Party..."></textarea></div>
</div>
<div style="display:flex;gap:8px;margin-top:12px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Save & Submit for Approval</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-print"></i> Print Updated Plan</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-file-pdf"></i> Export Emergency Plan PDF</button>
</div>

<div style="display:flex;align-items:center;gap:10px;margin:24px 0 12px">
<div style="width:4px;height:22px;background:#5E35B1;border-radius:2px"></div>
<i class="fa-solid fa-clock-rotate-left" style="color:#5E35B1;font-size:15px"></i>
<h4 style="margin:0;font-size:14px;font-weight:700;color:#1a1a1a;letter-spacing:0.2px">Revision History</h4>
</div>
<table class="tbl">
<tr><th>Rev.</th><th>Date</th><th>Change</th><th>Updated By</th><th>Approved</th></tr>
<tr><td>Rev. 8</td><td>03 Jun 2026</td><td>2/E M. Hassan assigned — Engine Control Party updated</td><td>C/O</td><td><span class="b gn">Approved</span></td></tr>
<tr><td>Rev. 7</td><td>15 May 2026</td><td>3/O R. Fernandez assigned — Muster check duties</td><td>C/O</td><td><span class="b gn">Approved</span></td></tr>
<tr><td>Rev. 6</td><td>01 Apr 2026</td><td>Annual review — all assignments verified</td><td>C/O</td><td><span class="b gn">Approved</span></td></tr>
</table>
</div>
</div>
</div>

<div class="screen" id="s-ism">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-shield-halved" style="color:var(--gn)"></i> ISM Safety Management System</h3><div class="ca"><button class="tbtn tbtn-g tbtn-sm"><i class="fa-solid fa-shield-halved"></i> SMS Manual</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="ism">SMS Overview</button>
<button class="tb" data-action="stab" data-tabgroup="ism">Non-Conformities</button>
<button class="tb" data-action="stab" data-tabgroup="ism">Safety Meetings</button>
<button class="tb" data-action="stab" data-tabgroup="ism">Management Review</button>
</div>
<div class="tp active" id="ism-0">
<div class="info-bar" style="background:#E8F5E9;border-color:#4CAF50"><i class="fa-solid fa-shield-halved" style="color:#2E7D32"></i> <strong>ISM Code Compliance:</strong> MV CrewDex Pioneer operates under the company SMS. DOC holder: CrewDex Maritime Pvt Ltd. SMC valid until Mar 2027.</div>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;margin-bottom:16px">
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--gn)">0</div><div style="font-size:11px;color:var(--text2)">Open NCRs</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--bl)">2</div><div style="font-size:11px;color:var(--text2)">Open Observations</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--gn)">95%</div><div style="font-size:11px;color:var(--text2)">SMS Compliance Score</div></div>
</div>
<h4>Key SMS Documents Status</h4>
<table class="tbl">
<tr><th>Document</th><th>Reference</th><th>Revision</th><th>Status</th><th>Action</th></tr>
<tr><td>Safety Management Manual</td><td>SMM-001</td><td>Rev 12 (Jan 2026)</td><td><span class="b gn">Current</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Emergency Procedures Manual</td><td>EPM-001</td><td>Rev 8 (Mar 2026)</td><td><span class="b gn">Current</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Shipboard Oil Pollution Emergency Plan</td><td>SOPEP-001</td><td>Rev 5 (Dec 2025)</td><td><span class="b gn">Current</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Ship Security Plan</td><td>SSP-001</td><td>Rev 4 (Nov 2025)</td><td><span class="b gn">Current</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Garbage Management Plan</td><td>GMP-001</td><td>Rev 3 (Sep 2025)</td><td><span class="b gn">Current</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>

<h4 style="margin-top:16px">Quick SMS Action</h4>
<div class="form-row"><div class="fi"><label>Document</label><select><option>Safety Management Manual</option><option>Emergency Procedures Manual</option><option>SOPEP</option><option>Ship Security Plan</option><option>Garbage Management Plan</option></select></div>
<div class="fi"><label>Action</label><select><option>View Document</option><option>Request Update from Shore</option><option>Print Copy</option><option>Distribute to Officers</option></select></div></div>
<button class="tbtn tbtn-s"><i class="fa-solid fa-eye"></i> Proceed</button>
</div>
<div class="tp" id="ism-1">
<h4 style="margin-bottom:12px">Non-Conformities & Observations</h4>
<table class="tbl">
<tr><th>NCR/OBS</th><th>Date Raised</th><th>Source</th><th>Description</th><th>Due Date</th><th>Status</th><th>Action</th></tr>
<tr><td>OBS-2024-07</td><td>May 15</td><td>Internal Audit</td><td>Enclosed space entry checklist — entry #4 not consistently filled</td><td>Jun 15</td><td><span class="b yl">Open</span></td><td><button class="tbtn tbtn-p tbtn-sm" data-action="openModal" data-modal="modal-close-ncr">Close</button></td></tr>
<tr><td>OBS-2024-06</td><td>Apr 20</td><td>DPA Review</td><td>Navigation checklist — BRM section needs update</td><td>May 30</td><td><span class="b yl">Overdue</span></td><td><button class="tbtn tbtn-d tbtn-sm" data-action="openModal" data-modal="modal-close-ncr">Action</button></td></tr>
<tr><td>NCR-2024-03</td><td>Mar 10</td><td>ISM Audit</td><td>Fire fighting equipment maintenance log gaps</td><td>Apr 10</td><td><span class="b gn">Closed</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
<div class="tp" id="ism-2">
<h4 style="margin-bottom:12px">Safety Committee Meeting Minutes</h4>
<table class="tbl">
<tr><th>Date</th><th>Meeting #</th><th>Attendees</th><th>Key Items</th><th>Actions</th><th>Status</th></tr>
<tr><td>Jun 1</td><td>SCM-06/2026</td><td>Master, C/O, C/E, Bosun, Pumpman</td><td>5 items discussed</td><td>3 open actions</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>May 1</td><td>SCM-05/2026</td><td>Master, C/O, C/E, Bosun</td><td>4 items discussed</td><td>All closed</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Apr 1</td><td>SCM-04/2026</td><td>Master, All Officers</td><td>6 items discussed</td><td>All closed</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>

<h4 style="margin-top:16px">Record New Safety Meeting</h4>
<div class="form-row">
<div class="fi"><label>Meeting Date</label><input type="date" value="2026-06-03"></div>
<div class="fi"><label>Meeting Type</label><select><option>Monthly Safety Committee</option><option>Pre-Arrival Meeting</option><option>Pre-Cargo Operations</option><option>Emergency Meeting</option><option>Toolbox Talk</option></select></div>
<div class="fi"><label>Chaired By</label><select><option>Master — Capt. Mehta</option><option>C/O Raghavan</option><option>C/E Rajendra</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Agenda / Items Discussed</label><textarea rows="4" placeholder="1. Review of last meeting actions
2. Safety observations
3. Near miss review
4. Upcoming operations safety briefing
5. AOB"></textarea></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Action Items</label><textarea placeholder="1. [Who] — [Action] — [Due Date]
2. [Who] — [Action] — [Due Date]"></textarea></div></div>
<div style="display:flex;gap:8px"><button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Save Minutes</button><button class="tbtn tbtn-s">Submit to Shore</button></div>
</div>
<div class="tp" id="ism-3">
<h4 style="margin-bottom:12px">Management Review Items from Shore</h4>
<table class="tbl">
<tr><th>Date</th><th>From</th><th>Subject</th><th>Due</th><th>Status</th><th>Action</th></tr>
<tr><td>May 20</td><td>DPA (L4)</td><td>Close NCR-2024-07 — evidence required</td><td>Jun 15</td><td><span class="b yl">Pending</span></td><td><button class="tbtn tbtn-p tbtn-sm" data-action="openModal" data-modal="modal-mr-respond">Respond</button></td></tr>
<tr><td>May 10</td><td>Fleet Dir (L2)</td><td>Q2 safety objectives — target zero LTI</td><td>Ongoing</td><td><span class="b gn">Noted</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Apr 30</td><td>Supt (L6)</td><td>Review and update bridge procedures for ECDIS</td><td>May 30</td><td><span class="b gn">Completed</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
</div>
</div>

<div class="screen" id="s-drills">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-fire-extinguisher" style="color:var(--rd)"></i> Drills & Exercises</h3></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="drl">Drill Schedule</button>
<button class="tb" data-action="stab" data-tabgroup="drl">Record Drill</button>
<button class="tb" data-action="stab" data-tabgroup="drl">Drill History</button>
<button class="tb" data-action="stab" data-tabgroup="drl">SOLAS Requirements</button>
</div>
<div class="tp active" id="drl-0">
<h4 style="margin-bottom:12px">Upcoming Drill Schedule</h4>
<div class="info-bar" style="background:#FFEBEE;border-color:#E53935"><i class="fa-solid fa-calendar-check" style="color:#C62828"></i> <strong>SOLAS Requirements:</strong> Fire drill & abandon ship — monthly. MOB — quarterly. Oil spill (SOPEP) — quarterly. Enclosed space rescue — quarterly.</div>
<table class="tbl">
<tr><th>Drill</th><th>Required By</th><th>Last Done</th><th>Next Due</th><th>Status</th><th>Action</th></tr>
<tr><td><i class="fa-solid fa-fire" style="color:var(--rd)"></i> Fire Drill</td><td>SOLAS III/19</td><td>Jun 1</td><td>Jul 1</td><td><span class="b gn">Current</span></td><td><button class="tbtn tbtn-s tbtn-sm" data-action="openModal" data-modal="modal-schedule-drill" data-prefill="Fire Drill (Jul 1)">Schedule</button></td></tr>
<tr><td><i class="fa-solid fa-life-ring" style="color:var(--yl)"></i> Abandon Ship</td><td>SOLAS III/19</td><td>Jun 1</td><td>Jul 1</td><td><span class="b gn">Current</span></td><td><button class="tbtn tbtn-s tbtn-sm" data-action="openModal" data-modal="modal-schedule-drill" data-prefill="Abandon Ship (Jul 1)">Schedule</button></td></tr>
<tr><td><i class="fa-solid fa-person-drowning" style="color:var(--bl)"></i> Man Overboard</td><td>SOLAS III/19</td><td>May 15</td><td>Jun 15</td><td><span class="b yl">Due Soon</span></td><td><button class="tbtn tbtn-p tbtn-sm" data-action="openModal" data-modal="modal-schedule-drill" data-prefill="Man Overboard (Due Jun 15)">Schedule</button></td></tr>
<tr><td><i class="fa-solid fa-oil-can" style="color:var(--cy)"></i> Oil Spill (SOPEP)</td><td>MARPOL</td><td>May 25</td><td>Aug 25</td><td><span class="b gn">Current</span></td><td><button class="tbtn tbtn-s tbtn-sm" data-action="openModal" data-modal="modal-schedule-drill" data-prefill="Oil Spill / SOPEP (Aug 25)">Schedule</button></td></tr>
<tr><td><i class="fa-solid fa-box-open" style="color:var(--vt)"></i> Enclosed Space Rescue</td><td>SOLAS XI-1/7</td><td>May 10</td><td>Aug 10</td><td><span class="b gn">Current</span></td><td><button class="tbtn tbtn-s tbtn-sm" data-action="openModal" data-modal="modal-schedule-drill" data-prefill="Enclosed Space Rescue (Aug 10)">Schedule</button></td></tr>
<tr><td><i class="fa-solid fa-ship" style="color:var(--bl)"></i> Steering Gear Failure</td><td>SOLAS V/26</td><td>Apr 20</td><td>Jul 20</td><td><span class="b gn">Current</span></td><td><button class="tbtn tbtn-s tbtn-sm" data-action="openModal" data-modal="modal-schedule-drill" data-prefill="Steering Gear Failure (Jul 20)">Schedule</button></td></tr>
<tr><td><i class="fa-solid fa-lock" style="color:var(--yl)"></i> ISPS Security Drill</td><td>ISPS Code</td><td>May 5</td><td>Aug 5</td><td><span class="b gn">Current</span></td><td><button class="tbtn tbtn-s tbtn-sm" data-action="openModal" data-modal="modal-schedule-drill" data-prefill="ISPS Security Drill (Aug 5)">Schedule</button></td></tr>
<tr><td><i class="fa-solid fa-helicopter" style="color:var(--pk)"></i> Helicopter Operations</td><td>As Required</td><td>—</td><td>Before ops</td><td><span class="b gy">N/A</span></td><td><button class="tbtn tbtn-s tbtn-sm" data-action="openModal" data-modal="modal-schedule-drill" data-prefill="Helicopter Operations (Before ops)">Schedule</button></td></tr>
</table>
</div>
<div class="tp" id="drl-1">
<h4 style="margin-bottom:12px">Record Drill / Exercise</h4>
<div class="form-row">
<div class="fi"><label>Drill Type</label><select><option>Fire Drill</option><option>Abandon Ship Drill</option><option>Man Overboard (MOB)</option><option>Oil Spill (SOPEP/SMPEP)</option><option>Enclosed Space Rescue</option><option>Steering Gear Failure</option><option>ISPS Security Drill</option><option>Helicopter Operations</option><option>Cargo Emergency</option><option>Medical Emergency</option><option>Collision / Grounding</option><option>Blackout Recovery</option><option>Custom Drill</option></select></div>
<div class="fi"><label>Date & Time</label><input type="datetime-local"></div>
<div class="fi"><label>Duration (min)</label><input type="number" placeholder="e.g., 45"></div>
</div>
<div class="form-row">
<div class="fi"><label>Scenario Description</label><input type="text" placeholder="e.g., Fire in engine room - CO2 release"></div>
<div class="fi"><label>Conducted By</label><select><option>Master</option><option>C/O</option><option>C/E</option><option>2/O</option><option>SSO</option></select></div>
<div class="fi"><label>Participants</label><select><option>All Crew</option><option>Officers Only</option><option>Deck Department</option><option>Engine Department</option><option>Selected Crew</option></select></div>
</div>
<h4 style="margin-top:14px">Drill Assessment</h4>
<table class="tbl">
<tr><th>Item</th><th>Rating</th><th>Comment</th></tr>
<tr><td>Muster time (target &lt;4 min)</td><td><select><option>Excellent</option><option>Good</option><option>Satisfactory</option><option>Needs Improvement</option></select></td><td><input type="text" placeholder="Actual time..."></td></tr>
<tr><td>Equipment readiness</td><td><select><option>Excellent</option><option>Good</option><option>Satisfactory</option><option>Needs Improvement</option></select></td><td><input type="text" placeholder="Comments..."></td></tr>
<tr><td>Communication effectiveness</td><td><select><option>Excellent</option><option>Good</option><option>Satisfactory</option><option>Needs Improvement</option></select></td><td><input type="text" placeholder="Comments..."></td></tr>
<tr><td>Crew response & knowledge</td><td><select><option>Excellent</option><option>Good</option><option>Satisfactory</option><option>Needs Improvement</option></select></td><td><input type="text" placeholder="Comments..."></td></tr>
<tr><td>Overall drill rating</td><td><select><option>Excellent</option><option>Good</option><option>Satisfactory</option><option>Needs Improvement</option></select></td><td><input type="text" placeholder="Comments..."></td></tr>
</table>
<div class="form-row" style="margin-top:14px"><div class="fi" style="grid-column:1/-1"><label>Observations & Lessons Learned</label><textarea rows="4" placeholder="Record any observations, deficiencies, or lessons learned..."></textarea></div></div>
<div style="display:flex;gap:8px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Save Drill Record</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-paper-plane"></i> Submit to Shore</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-print"></i> Print Report</button>
</div>
</div>
<div class="tp" id="drl-2">
<h4 style="margin-bottom:12px">Drill History — Last 6 Months</h4>
<table class="tbl">
<tr><th>Date</th><th>Drill Type</th><th>Scenario</th><th>Crew</th><th>Duration</th><th>Rating</th><th>Action</th></tr>
<tr><td>Jun 1</td><td>Fire Drill</td><td>ER fire — CO2</td><td>24</td><td>45 min</td><td><span class="b gn">Good</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Jun 1</td><td>Abandon Ship</td><td>Lifeboat launch</td><td>24</td><td>35 min</td><td><span class="b gn">Good</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>May 25</td><td>SOPEP</td><td>Bunker spill</td><td>16</td><td>30 min</td><td><span class="b gn">Satisfactory</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>May 15</td><td>MOB</td><td>Port side MOB</td><td>12</td><td>25 min</td><td><span class="b gn">Good</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>May 10</td><td>Enclosed Space</td><td>Ballast tank rescue</td><td>8</td><td>40 min</td><td><span class="b yl">Fair</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>May 5</td><td>ISPS Security</td><td>Unauthorized boarding</td><td>12</td><td>30 min</td><td><span class="b gn">Good</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>May 1</td><td>Fire Drill</td><td>Accommodation fire</td><td>24</td><td>40 min</td><td><span class="b gn">Good</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>May 1</td><td>Abandon Ship</td><td>Liferaft deploy</td><td>24</td><td>30 min</td><td><span class="b gn">Good</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
<div class="tp" id="drl-3">
<h4 style="margin-bottom:12px">SOLAS / Regulatory Drill Requirements</h4>
<table class="tbl">
<tr><th>Drill / Exercise</th><th>Regulation</th><th>Frequency</th><th>Participants</th><th>Our Status</th></tr>
<tr><td>Fire Drill</td><td>SOLAS III/19.3</td><td>Monthly</td><td>All crew</td><td><span class="b gn">Compliant</span></td></tr>
<tr><td>Abandon Ship</td><td>SOLAS III/19.3</td><td>Monthly</td><td>All crew</td><td><span class="b gn">Compliant</span></td></tr>
<tr><td>Man Overboard</td><td>SOLAS III/19.3</td><td>Quarterly</td><td>Bridge + Deck</td><td><span class="b gn">Compliant</span></td></tr>
<tr><td>SOPEP / Oil Spill</td><td>MARPOL I/26</td><td>Quarterly</td><td>Deck + Engine</td><td><span class="b gn">Compliant</span></td></tr>
<tr><td>Enclosed Space</td><td>SOLAS XI-1/7</td><td>Quarterly</td><td>Selected</td><td><span class="b gn">Compliant</span></td></tr>
<tr><td>Steering Gear Failure</td><td>SOLAS V/26</td><td>Quarterly</td><td>Bridge + Engine</td><td><span class="b gn">Compliant</span></td></tr>
<tr><td>Blackout Recovery</td><td>ISM Code</td><td>Semi-Annual</td><td>Engine</td><td><span class="b gn">Compliant</span></td></tr>
<tr><td>ISPS Security</td><td>ISPS Code A/13</td><td>Quarterly</td><td>All crew</td><td><span class="b gn">Compliant</span></td></tr>
</table>
<div class="info-bar" style="background:#E8F5E9;border-color:#4CAF50;margin-top:14px"><i class="fa-solid fa-check-circle" style="color:#2E7D32"></i> All SOLAS drill requirements are current and compliant for MV CrewDex Pioneer.</div>
</div>
</div>
</div>

<div class="screen" id="s-ptw">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-helmet-safety" style="color:var(--yl)"></i> Permit to Work System</h3></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="ptw">Active Permits</button>
<button class="tb" data-action="stab" data-tabgroup="ptw">Issue New Permit</button>
<button class="tb" data-action="stab" data-tabgroup="ptw">Closed Permits</button>
<button class="tb" data-action="stab" data-tabgroup="ptw">PTW Statistics</button>
</div>
<div class="tp active" id="ptw-0">
<h4 style="margin-bottom:12px">Active Permits</h4>
<div class="info-bar" style="background:#FFF3E0;border-color:#FF9800"><i class="fa-solid fa-exclamation-triangle" style="color:#E65100"></i> <strong>2 active permits.</strong> All permits must be signed by the Master before work commences. Permits expire at end of watch or as stated.</div>
<table class="tbl">
<tr><th>Permit #</th><th>Type</th><th>Location</th><th>Issued To</th><th>Valid Until</th><th>Status</th><th>Action</th></tr>
<tr><td>PTW-2026-042</td><td><span class="b rd">Hot Work</span></td><td>Engine Room — Purifier platform</td><td>3/E Petrov + Fitter</td><td>Jun 3, 1800</td><td><span class="b gn">Active</span></td><td><button class="tbtn tbtn-w tbtn-sm">Monitor</button> <button class="tbtn tbtn-d tbtn-sm">Cancel</button></td></tr>
<tr><td>PTW-2026-041</td><td><span class="b vt">Enclosed Space</span></td><td>Ballast Tank 4P</td><td>Bosun + 2 ABs</td><td>Jun 3, 1600</td><td><span class="b gn">Active</span></td><td><button class="tbtn tbtn-w tbtn-sm">Monitor</button> <button class="tbtn tbtn-d tbtn-sm">Cancel</button></td></tr>
</table>

<h4 style="margin-top:16px">Quick Permit Action</h4>
<div class="form-row"><div class="fi"><label>Permit</label><select><option>PTW-042 — Hot Work (ER Purifier)</option><option>PTW-041 — Enclosed Space (BT 4P)</option></select></div>
<div class="fi"><label>Action</label><select><option>Extend Duration</option><option>Close Permit</option><option>Suspend — Safety Concern</option><option>Cancel</option></select></div>
<div class="fi"><label>Remarks</label><input type="text" placeholder="Notes..."></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-check"></i> Process</button>
</div>
<div class="tp" id="ptw-1">
<h4 style="margin-bottom:12px">Issue New Permit to Work</h4>
<div class="info-bar"><i class="fa-solid fa-circle-info"></i> <strong>Permit Issuance:</strong> All Permits to Work require Master's approval before commencement. Complete every section accurately — the permit is only valid for the time, location and personnel stated.</div>

<h5 style="margin:14px 0 8px;font-size:11px;font-weight:700;color:var(--text2);text-transform:uppercase;letter-spacing:.5px">1. Permit Details</h5>
<div class="form-row">
<div class="fi"><label>Permit Type</label><select><option>Hot Work (Welding/Cutting/Grinding)</option><option>Enclosed Space Entry</option><option>Working Aloft</option><option>Working Over Side</option><option>Electrical Isolation</option><option>Cold Work</option><option>Diving Operations</option><option>Helicopter Operations</option><option>Use of Open Flame</option></select></div>
<div class="fi"><label>Location</label><input type="text" placeholder="e.g., Engine Room, Ballast Tank 3S"></div>
</div>
<div class="form-row">
<div class="fi"><label>Date &amp; Start Time</label><input type="datetime-local"></div>
<div class="fi"><label>Valid Until</label><input type="datetime-local"></div>
</div>

<h5 style="margin:18px 0 8px;font-size:11px;font-weight:700;color:var(--text2);text-transform:uppercase;letter-spacing:.5px">2. Personnel</h5>
<div class="form-row">
<div class="fi"><label>Responsible Person</label><select><option>C/O Raghavan</option><option>C/E Rajendra</option><option>2/O Tanaka</option><option>3/O Fernandez</option><option>2/E Hassan</option><option>3/E Petrov</option><option>Bosun Osei</option></select></div>
<div class="fi"><label>Workers Involved</label><input type="text" placeholder="e.g., Fitter R. Prasad, Oiler Ramos"></div>
<div class="fi"><label>Number of Persons</label><input type="number" min="1" value="2"></div>
</div>

<h5 style="margin:18px 0 8px;font-size:11px;font-weight:700;color:var(--text2);text-transform:uppercase;letter-spacing:.5px">3. Risk Assessment &amp; Precautions</h5>
<div class="form-row">
<div class="fi" style="grid-column:1/-1"><label>Hazards Identified</label>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px 14px;padding:12px 14px;border:1px solid var(--border);border-radius:6px;background:#fafbfc">
<label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:400;letter-spacing:0;text-transform:none;color:var(--text);margin:0"><input type="checkbox"> Fire / Explosion</label>
<label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:400;letter-spacing:0;text-transform:none;color:var(--text);margin:0"><input type="checkbox"> Oxygen Deficiency</label>
<label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:400;letter-spacing:0;text-transform:none;color:var(--text);margin:0"><input type="checkbox"> Toxic Gases</label>
<label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:400;letter-spacing:0;text-transform:none;color:var(--text);margin:0"><input type="checkbox"> Fall from Height</label>
<label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:400;letter-spacing:0;text-transform:none;color:var(--text);margin:0"><input type="checkbox"> Electrical Shock</label>
<label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:400;letter-spacing:0;text-transform:none;color:var(--text);margin:0"><input type="checkbox"> Falling Objects</label>
<label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:400;letter-spacing:0;text-transform:none;color:var(--text);margin:0"><input type="checkbox"> Confined Space</label>
<label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:400;letter-spacing:0;text-transform:none;color:var(--text);margin:0"><input type="checkbox"> Hot Surfaces</label>
</div>
</div>
</div>
<div class="form-row">
<div class="fi"><label>Risk Level</label><select><option>Low</option><option selected>Medium</option><option>High</option><option>Critical</option></select></div>
<div class="fi"><label>Risk Assessment Ref</label><input type="text" placeholder="e.g., RA-2026-018"></div>
</div>

<h5 style="margin:18px 0 8px;font-size:11px;font-weight:700;color:var(--text2);text-transform:uppercase;letter-spacing:.5px">4. Atmosphere / Gas Test Readings <span style="font-weight:400;text-transform:none;letter-spacing:0;color:var(--text2)">(if enclosed space or hot work)</span></h5>
<div class="form-row">
<div class="fi"><label>O&#8322; (%)</label><input type="number" step="0.1" placeholder="20.9"></div>
<div class="fi"><label>LEL (%)</label><input type="number" step="0.1" placeholder="0"></div>
<div class="fi"><label>H&#8322;S (ppm)</label><input type="number" step="1" placeholder="0"></div>
<div class="fi"><label>CO (ppm)</label><input type="number" step="1" placeholder="0"></div>
</div>

<h5 style="margin:18px 0 8px;font-size:11px;font-weight:700;color:var(--text2);text-transform:uppercase;letter-spacing:.5px">5. Pre-Work Checklist</h5>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:6px 24px;padding:12px 14px;border:1px solid var(--border);border-radius:6px;background:#fafbfc">
<label style="display:flex;align-items:center;gap:10px;font-size:13px;padding:6px 0;cursor:pointer;margin:0"><input type="checkbox"> Area inspected and safe</label>
<label style="display:flex;align-items:center;gap:10px;font-size:13px;padding:6px 0;cursor:pointer;margin:0"><input type="checkbox"> Gas testing completed (if enclosed space / hot work)</label>
<label style="display:flex;align-items:center;gap:10px;font-size:13px;padding:6px 0;cursor:pointer;margin:0"><input type="checkbox"> PPE verified and issued</label>
<label style="display:flex;align-items:center;gap:10px;font-size:13px;padding:6px 0;cursor:pointer;margin:0"><input type="checkbox"> Fire watch posted (if hot work)</label>
<label style="display:flex;align-items:center;gap:10px;font-size:13px;padding:6px 0;cursor:pointer;margin:0"><input type="checkbox"> Communication equipment tested</label>
<label style="display:flex;align-items:center;gap:10px;font-size:13px;padding:6px 0;cursor:pointer;margin:0"><input type="checkbox"> Rescue equipment at standby</label>
<label style="display:flex;align-items:center;gap:10px;font-size:13px;padding:6px 0;cursor:pointer;margin:0"><input type="checkbox"> Toolbox talk conducted</label>
<label style="display:flex;align-items:center;gap:10px;font-size:13px;padding:6px 0;cursor:pointer;margin:0"><input type="checkbox"> Adjacent spaces checked</label>
</div>

<div class="form-row" style="margin-top:14px"><div class="fi" style="grid-column:1/-1"><label>Additional Precautions / Special Instructions</label><textarea rows="3" placeholder="List any additional precautions or special instructions..."></textarea></div></div>

<div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid var(--border)">
<button type="reset" class="tbtn">Reset</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-print"></i> Print Permit</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-save"></i> Save Draft</button>
<button class="tbtn tbtn-p"><i class="fa-solid fa-file-signature"></i> Issue Permit (Master Approval)</button>
</div>
</div>
<div class="tp" id="ptw-2">
<h4 style="margin-bottom:12px">Closed Permits — Last 30 Days</h4>
<table class="tbl">
<tr><th>Permit #</th><th>Type</th><th>Location</th><th>Date</th><th>Duration</th><th>Incidents</th><th>Action</th></tr>
<tr><td>PTW-2026-040</td><td>Working Aloft</td><td>Forecastle crane</td><td>Jun 1</td><td>4 hrs</td><td><span class="b gn">None</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>PTW-2026-039</td><td>Hot Work</td><td>Bosun store pipe repair</td><td>May 28</td><td>6 hrs</td><td><span class="b gn">None</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>PTW-2026-038</td><td>Electrical</td><td>Cargo pump motor</td><td>May 25</td><td>3 hrs</td><td><span class="b gn">None</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>PTW-2026-037</td><td>Enclosed Space</td><td>FP tank inspection</td><td>May 20</td><td>5 hrs</td><td><span class="b gn">None</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>PTW-2026-036</td><td>Working Over Side</td><td>Hull marking painting</td><td>May 18</td><td>4 hrs</td><td><span class="b gn">None</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
<div class="tp" id="ptw-3">
<h4 style="margin-bottom:12px">Permit to Work Statistics</h4>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:14px;margin-bottom:16px">
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--bl)">42</div><div style="font-size:11px;color:var(--text2)">Total Permits (2026)</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--rd)">12</div><div style="font-size:11px;color:var(--text2)">Hot Work</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--vt)">8</div><div style="font-size:11px;color:var(--text2)">Enclosed Space</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--gn)">0</div><div style="font-size:11px;color:var(--text2)">Incidents</div></div>
</div>
<table class="tbl">
<tr><th>Month</th><th>Hot Work</th><th>Enclosed Space</th><th>Working Aloft</th><th>Electrical</th><th>Other</th><th>Total</th><th>Incidents</th></tr>
<tr><td>June</td><td>2</td><td>1</td><td>0</td><td>0</td><td>0</td><td>3</td><td>0</td></tr>
<tr><td>May</td><td>4</td><td>2</td><td>2</td><td>1</td><td>1</td><td>10</td><td>0</td></tr>
<tr><td>April</td><td>3</td><td>2</td><td>1</td><td>1</td><td>2</td><td>9</td><td>0</td></tr>
<tr><td>March</td><td>3</td><td>3</td><td>1</td><td>0</td><td>1</td><td>8</td><td>0</td></tr>
</table>
</div>
</div>
</div>

<div class="screen" id="s-risk">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-triangle-exclamation" style="color:var(--yl)"></i> Risk Assessment & Toolbox Talks</h3></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="rsk">Active Assessments</button>
<button class="tb" data-action="stab" data-tabgroup="rsk">New Assessment</button>
<button class="tb" data-action="stab" data-tabgroup="rsk">Toolbox Talks</button>
<button class="tb" data-action="stab" data-tabgroup="rsk">Risk Register</button>
</div>
<div class="tp active" id="rsk-0">
<h4 style="margin-bottom:12px">Active Risk Assessments</h4>
<table class="tbl">
<tr><th>RA #</th><th>Activity</th><th>Risk Level</th><th>Controls</th><th>Approved By</th><th>Valid</th><th>Action</th></tr>
<tr><td>RA-062</td><td>Cargo loading — HSFO at Fujairah</td><td><span class="b yl">Medium</span></td><td>Scupper plugs, fire watch, SOPEP ready</td><td>Master</td><td>Jun 4–6</td><td><button class="tbtn tbtn-s tbtn-sm">Review</button></td></tr>
<tr><td>RA-061</td><td>Purifier overhaul — hot work</td><td><span class="b rd">High</span></td><td>PTW, gas free, fire watch, ventilation</td><td>C/E</td><td>Jun 3</td><td><button class="tbtn tbtn-s tbtn-sm">Review</button></td></tr>
<tr><td>RA-060</td><td>Ballast tank inspection</td><td><span class="b rd">High</span></td><td>Enclosed space PTW, standby man, gas test</td><td>C/O</td><td>Jun 3</td><td><button class="tbtn tbtn-s tbtn-sm">Review</button></td></tr>
</table>
</div>
<div class="tp" id="rsk-1">
<h4 style="margin-bottom:12px">Create New Risk Assessment</h4>
<div class="form-row">
<div class="fi"><label>Activity / Task</label><input type="text" placeholder="e.g., Cargo tank cleaning"></div>
<div class="fi"><label>Category</label><select><option>Deck Operations</option><option>Cargo Operations</option><option>Engine Room Work</option><option>Navigation</option><option>Mooring / Anchoring</option><option>Maintenance</option><option>Enclosed Space</option><option>Hot Work</option><option>Working at Height</option><option>Bunkering</option><option>STS Operations</option></select></div>
<div class="fi"><label>Location</label><input type="text" placeholder="e.g., Cargo tank 2C"></div>
<div class="fi"><label>Date</label><input type="date" value="2026-06-03"></div>
</div>

<h4 style="margin-top:14px">Hazard Identification & Risk Matrix</h4>
<table class="tbl">
<tr><th>Hazard</th><th>Consequence</th><th>Likelihood</th><th>Severity</th><th>Risk Level</th><th>Control Measures</th></tr>
<tr><td><input type="text" placeholder="Hazard 1"></td><td><select><option>Injury</option><option>Fatality</option><option>Pollution</option><option>Property Damage</option><option>Fire/Explosion</option></select></td><td><select><option>Rare</option><option>Unlikely</option><option>Possible</option><option>Likely</option><option>Almost Certain</option></select></td><td><select><option>Negligible</option><option>Minor</option><option>Moderate</option><option>Major</option><option>Catastrophic</option></select></td><td><span class="b yl">Auto-calc</span></td><td><input type="text" placeholder="Control measures..."></td></tr>
<tr><td><input type="text" placeholder="Hazard 2"></td><td><select><option>Injury</option><option>Fatality</option><option>Pollution</option><option>Property Damage</option><option>Fire/Explosion</option></select></td><td><select><option>Rare</option><option>Unlikely</option><option>Possible</option><option>Likely</option><option>Almost Certain</option></select></td><td><select><option>Negligible</option><option>Minor</option><option>Moderate</option><option>Major</option><option>Catastrophic</option></select></td><td><span class="b yl">Auto-calc</span></td><td><input type="text" placeholder="Control measures..."></td></tr>
<tr><td><input type="text" placeholder="Hazard 3"></td><td><select><option>Injury</option><option>Fatality</option><option>Pollution</option><option>Property Damage</option><option>Fire/Explosion</option></select></td><td><select><option>Rare</option><option>Unlikely</option><option>Possible</option><option>Likely</option><option>Almost Certain</option></select></td><td><select><option>Negligible</option><option>Minor</option><option>Moderate</option><option>Major</option><option>Catastrophic</option></select></td><td><span class="b yl">Auto-calc</span></td><td><input type="text" placeholder="Control measures..."></td></tr>
</table>

<div class="form-row" style="margin-top:14px">
<div class="fi"><label>Overall Risk Level</label><select><option>Low</option><option>Medium</option><option>High</option><option>Critical — Master Must Approve</option></select></div>
<div class="fi"><label>PPE Required</label><input type="text" placeholder="e.g., Hard hat, safety shoes, gloves, goggles"></div>
<div class="fi"><label>Approved By</label><select><option>Master</option><option>C/O</option><option>C/E</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Residual Risk & Additional Notes</label><textarea placeholder="Describe any residual risks and additional precautions..."></textarea></div></div>
<div style="display:flex;gap:8px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-check"></i> Approve & Issue</button>
<button class="tbtn tbtn-s">Save Draft</button>
</div>
</div>
<div class="tp" id="rsk-2">
<h4 style="margin-bottom:12px">Toolbox Talk Records</h4>
<table class="tbl">
<tr><th>Date</th><th>Topic</th><th>Conducted By</th><th>Attendees</th><th>Before Activity</th><th>Action</th></tr>
<tr><td>Jun 3</td><td>Enclosed Space Entry — Ballast Tank 4P</td><td>C/O Raghavan</td><td>Bosun, 2 ABs</td><td>Tank inspection</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Jun 3</td><td>Hot Work Safety — Purifier Overhaul</td><td>C/E Rajendra</td><td>3/E, Fitter</td><td>Purifier repair</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Jun 2</td><td>Working Aloft — Crane Maintenance</td><td>Bosun Osei</td><td>2 ABs</td><td>Crane work</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>

<h4 style="margin-top:16px">Record Toolbox Talk</h4>
<div class="form-row">
<div class="fi"><label>Topic</label><input type="text" placeholder="e.g., Mooring operations safety"></div>
<div class="fi"><label>Date & Time</label><input type="datetime-local"></div>
<div class="fi"><label>Conducted By</label><select><option>Master</option><option>C/O</option><option>C/E</option><option>2/O</option><option>3/O</option><option>Bosun</option></select></div>
<div class="fi"><label>Attendees Count</label><input type="number" placeholder="e.g., 6"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Key Points Discussed</label><textarea placeholder="List the key safety points discussed..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Save Record</button>
</div>
<div class="tp" id="rsk-3">
<h4 style="margin-bottom:12px">Vessel Risk Register</h4>
<table class="tbl">
<tr><th>Risk Area</th><th>Description</th><th>Current Level</th><th>Controls in Place</th><th>Last Review</th><th>Action</th></tr>
<tr><td>Navigation</td><td>Restricted waters — Persian Gulf traffic</td><td><span class="b yl">Medium</span></td><td>ECDIS monitoring, extra lookout, UKC calc</td><td>Jun 1</td><td><button class="tbtn tbtn-s tbtn-sm">Review</button></td></tr>
<tr><td>Cargo</td><td>HSFO loading — flash point monitoring</td><td><span class="b yl">Medium</span></td><td>Cargo procedures, gas detection, IG system</td><td>Jun 1</td><td><button class="tbtn tbtn-s tbtn-sm">Review</button></td></tr>
<tr><td>Engineering</td><td>ME running hours — cylinder liner wear</td><td><span class="b bl">Low</span></td><td>PMS schedule, oil analysis</td><td>May 28</td><td><button class="tbtn tbtn-s tbtn-sm">Review</button></td></tr>
<tr><td>Security</td><td>Gulf region — ISPS Level 1</td><td><span class="b bl">Low</span></td><td>ISPS procedures, gangway watch</td><td>May 25</td><td><button class="tbtn tbtn-s tbtn-sm">Review</button></td></tr>
<tr><td>Environmental</td><td>Ballast water management</td><td><span class="b bl">Low</span></td><td>BWMS operational, exchange records</td><td>May 20</td><td><button class="tbtn tbtn-s tbtn-sm">Review</button></td></tr>
</table>
</div>
</div>
</div>

<div class="screen" id="s-incidents">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-burst" style="color:var(--rd)"></i> Incidents & Near Miss Reporting</h3></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="inc">Report Incident</button>
<button class="tb" data-action="stab" data-tabgroup="inc">Active Reports</button>
<button class="tb" data-action="stab" data-tabgroup="inc">Near Miss Log</button>
<button class="tb" data-action="stab" data-tabgroup="inc">Investigation</button>
</div>
<div class="tp active" id="inc-0">
<h4 style="margin-bottom:12px">Report New Incident / Near Miss</h4>
<div class="info-bar" style="background:#FFEBEE;border-color:#E53935"><i class="fa-solid fa-exclamation-circle" style="color:#C62828"></i> <strong>Report immediately:</strong> Any injury, illness, property damage, pollution, or near miss event. Near misses are critical learning opportunities — no blame policy in effect.</div>
<div class="form-row">
<div class="fi"><label>Report Type</label><select><option>Near Miss</option><option>First Aid Case</option><option>Medical Treatment Case</option><option>Lost Time Injury (LTI)</option><option>Property Damage</option><option>Environmental (Spill)</option><option>Security Incident</option><option>Collision / Grounding</option><option>Fire / Explosion</option></select></div>
<div class="fi"><label>Date & Time</label><input type="datetime-local"></div>
<div class="fi"><label>Location</label><input type="text" placeholder="e.g., Main deck, Engine Room, Bridge"></div>
<div class="fi"><label>Severity</label><select><option>Negligible</option><option>Minor</option><option>Moderate</option><option>Serious</option><option>Critical</option></select></div>
</div>
<div class="form-row">
<div class="fi"><label>Person(s) Involved</label><input type="text" placeholder="Name(s) and rank(s)"></div>
<div class="fi"><label>Activity at Time</label><select><option>Routine Duties</option><option>Maintenance Work</option><option>Cargo Operations</option><option>Navigation</option><option>Mooring / Unmooring</option><option>Drilling / Exercise</option><option>Recreation</option><option>Other</option></select></div>
<div class="fi"><label>Weather / Sea Conditions</label><select><option>Calm</option><option>Moderate</option><option>Rough</option><option>Heavy Weather</option><option>Night</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Description of Incident / Near Miss</label><textarea rows="4" placeholder="Describe what happened, what could have happened, and the immediate actions taken..."></textarea></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Immediate Corrective Action Taken</label><textarea placeholder="What was done immediately to address the situation..."></textarea></div></div>
<div class="form-row">
<div class="fi"><label>Root Cause Category</label><select><option>Human Error</option><option>Procedural Gap</option><option>Equipment Failure</option><option>Environmental</option><option>Design Deficiency</option><option>Training Gap</option><option>Communication Failure</option><option>Management System</option></select></div>
<div class="fi"><label>Injury Type (if applicable)</label><select><option>N/A — Near Miss</option><option>Cut / Laceration</option><option>Bruise / Contusion</option><option>Fracture</option><option>Burn</option><option>Sprain / Strain</option><option>Eye Injury</option><option>Chemical Exposure</option><option>Other</option></select></div>
<div class="fi"><label>Body Part (if injury)</label><select><option>N/A</option><option>Head</option><option>Eyes</option><option>Hand / Fingers</option><option>Arm</option><option>Back</option><option>Leg</option><option>Foot</option><option>Multiple</option></select></div>
</div>
<div style="display:flex;gap:8px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Submit Report</button>
<button class="tbtn tbtn-d"><i class="fa-solid fa-exclamation-triangle"></i> Emergency — Notify DPA Immediately</button>
<button class="tbtn tbtn-s">Save Draft</button>
</div>
</div>
<div class="tp" id="inc-1">
<h4 style="margin-bottom:12px">Active Incident Reports</h4>
<div class="info-bar" style="background:#E8F5E9;border-color:#4CAF50"><i class="fa-solid fa-check-circle" style="color:#2E7D32"></i> <strong>Safety Record:</strong> 0 LTIs in 2026. Last LTI: None. Near misses reported: 5 (good reporting culture).</div>
<table class="tbl">
<tr><th>Report #</th><th>Date</th><th>Type</th><th>Description</th><th>Severity</th><th>Status</th><th>Action</th></tr>
<tr><td>INC-2026-05</td><td>May 28</td><td><span class="b yl">Near Miss</span></td><td>Loose shackle fell from crane during maintenance</td><td><span class="b yl">Moderate</span></td><td><span class="b bl">Under Investigation</span></td><td><button class="tbtn tbtn-p tbtn-sm">Investigate</button></td></tr>
<tr><td>INC-2026-04</td><td>May 20</td><td><span class="b bl">Near Miss</span></td><td>Slip on wet deck during washing — no injury</td><td><span class="b bl">Minor</span></td><td><span class="b gn">Closed</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>INC-2026-03</td><td>Apr 15</td><td><span class="b gn">First Aid</span></td><td>Minor cut — AB hand injury during mooring</td><td><span class="b bl">Minor</span></td><td><span class="b gn">Closed</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>

<h4 style="margin-top:16px">Quick Incident Action</h4>
<div class="form-row"><div class="fi"><label>Report</label><select><option>INC-2026-05 — Loose shackle from crane</option></select></div>
<div class="fi"><label>Action</label><select><option>Start Investigation</option><option>Update Status</option><option>Escalate to DPA</option><option>Close Report</option></select></div>
<div class="fi"><label>Notes</label><input type="text" placeholder="Action notes..."></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-check"></i> Process</button>
</div>
<div class="tp" id="inc-2">
<h4 style="margin-bottom:12px">Near Miss Log — 2026</h4>
<table class="tbl">
<tr><th>#</th><th>Date</th><th>Location</th><th>Description</th><th>Root Cause</th><th>Action Taken</th><th>Status</th></tr>
<tr><td>NM-05</td><td>May 28</td><td>Main deck crane</td><td>Loose shackle dropped from 8m height</td><td>Inspection gap</td><td>Pre-use crane inspection enforced</td><td><span class="b bl">Investigation</span></td></tr>
<tr><td>NM-04</td><td>May 20</td><td>Main deck</td><td>Slip on wet surface — no injury</td><td>Housekeeping</td><td>Non-skid mats placed, safety briefing</td><td><span class="b gn">Closed</span></td></tr>
<tr><td>NM-03</td><td>Apr 22</td><td>Engine Room</td><td>Steam leak from valve gland</td><td>Wear & tear</td><td>Valve repacked, PMS updated</td><td><span class="b gn">Closed</span></td></tr>
<tr><td>NM-02</td><td>Mar 15</td><td>Bridge</td><td>Small target not detected on radar — ARPA</td><td>Equipment</td><td>Radar performance check, lookout alert</td><td><span class="b gn">Closed</span></td></tr>
<tr><td>NM-01</td><td>Feb 10</td><td>Cargo manifold</td><td>Minor drip at manifold connection</td><td>Gasket wear</td><td>Gasket replaced, connection procedure reviewed</td><td><span class="b gn">Closed</span></td></tr>
</table>
</div>
<div class="tp" id="inc-3">
<h4 style="margin-bottom:12px">Incident Investigation Form</h4>
<div class="form-row">
<div class="fi"><label>Incident Reference</label><select><option>INC-2026-05 — Loose shackle dropped from crane</option></select></div>
<div class="fi"><label>Investigation Team</label><input type="text" placeholder="e.g., Master, C/O, Bosun"></div>
<div class="fi"><label>Investigation Date</label><input type="date" value="2026-06-03"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Investigation Findings</label><textarea rows="4" placeholder="Detail the findings of the investigation including root cause analysis..."></textarea></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Root Cause Analysis (5-Why)</label><textarea rows="3" placeholder="Why 1: ...
Why 2: ...
Why 3: ...
Why 4: ...
Why 5: (Root cause)"></textarea></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Corrective Actions</label><textarea placeholder="1. [Action] — [Responsible] — [Due Date]
2. [Action] — [Responsible] — [Due Date]"></textarea></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Preventive Actions</label><textarea placeholder="Actions to prevent recurrence..."></textarea></div></div>
<div style="display:flex;gap:8px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Save Investigation</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-paper-plane"></i> Submit to DPA</button>
<button class="tbtn tbtn-s">Share with Fleet</button>
</div>
</div>
</div>
</div>

<div class="screen" id="s-psc">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-clipboard-check" style="color:var(--bl)"></i> Port State Control Readiness</h3><div class="ca"><button class="tbtn tbtn-p tbtn-sm"><i class="fa-solid fa-list-check"></i> Run Checklist</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="psc">Readiness Score</button>
<button class="tb" data-action="stab" data-tabgroup="psc">Checklist</button>
<button class="tb" data-action="stab" data-tabgroup="psc">Deficiency Tracker</button>
<button class="tb" data-action="stab" data-tabgroup="psc">PSC History</button>
</div>
<div class="tp active" id="psc-0">
<div class="info-bar" style="background:#E3F2FD;border-color:#0F2C5A"><i class="fa-solid fa-clipboard-check" style="color:#06122B"></i> <strong>PSC Readiness Score: 92%</strong> — Target: 95%. Next likely inspection port: Fujairah (Jun 4). Last PSC: Singapore, Apr 12 — 0 deficiencies.</div>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:14px;margin-bottom:16px">
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--gn)">92%</div><div style="font-size:11px;color:var(--text2)">Overall Score</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--gn)">0</div><div style="font-size:11px;color:var(--text2)">Open Deficiencies</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--bl)">3</div><div style="font-size:11px;color:var(--text2)">Inspections (2026)</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--gn)">0</div><div style="font-size:11px;color:var(--text2)">Detentions</div></div>
</div>

<h4>Readiness by Category</h4>
<table class="tbl">
<tr><th>Category</th><th>Score</th><th>Status</th><th>Key Items</th></tr>
<tr><td>Certificates & Documents</td><td>95%</td><td><span class="b gn">Good</span></td><td>All valid. 2/O GMDSS expiring Jun 15 — renewing.</td></tr>
<tr><td>Safety Equipment (LSA)</td><td>90%</td><td><span class="b gn">Good</span></td><td>All inspected. Liferaft next service Aug 2026.</td></tr>
<tr><td>Fire Fighting (FFA)</td><td>95%</td><td><span class="b gn">Good</span></td><td>All extinguishers in date. CO2 bottles checked.</td></tr>
<tr><td>Navigation Equipment</td><td>90%</td><td><span class="b gn">Good</span></td><td>All equipment operational. Charts corrected.</td></tr>
<tr><td>Crew Competency</td><td>88%</td><td><span class="b yl">Fair</span></td><td>2/O GMDSS cert expiring — otherwise all valid.</td></tr>
<tr><td>MARPOL / Environmental</td><td>95%</td><td><span class="b gn">Good</span></td><td>ORB, GRB current. BWMS operational.</td></tr>
<tr><td>ISM / SMS</td><td>90%</td><td><span class="b gn">Good</span></td><td>SMC valid. 2 open observations.</td></tr>
<tr><td>MLC 2006</td><td>95%</td><td><span class="b gn">Good</span></td><td>All rest hours compliant. Wages current.</td></tr>
</table>
</div>
<div class="tp" id="psc-1">
<h4 style="margin-bottom:12px">Pre-PSC Inspection Checklist</h4>
<ul class="checklist">
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> All statutory certificates valid and displayed</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Crew certificates verified and available</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Muster list posted and updated</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Fire control plan posted at gangway</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> SOPEP / SMPEP available on bridge</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Bridge equipment operational (ECDIS, radar, AIS, VHF)</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Navigation lights tested</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Emergency generator tested</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Fire pumps tested</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Lifeboat engine started</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Oil Record Book (ORB) Part I & II up to date</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Garbage Record Book (GRB) up to date</li>
<li><div class="ck pending"><i class="fa-solid fa-clock"></i></div> Rest hour records — verify Jun 1-3</li>
<li><div class="ck"></div> Crew familiarization with emergency procedures (spot check)</li>
<li><div class="ck"></div> Gangway and deck walkthrough — housekeeping</li>
</ul>
<div style="margin-top:14px"><button class="tbtn tbtn-p"><i class="fa-solid fa-check"></i> Mark Complete & Generate Report</button></div>
</div>
<div class="tp" id="psc-2">
<h4 style="margin-bottom:12px">PSC Deficiency Tracker</h4>
<div class="info-bar" style="background:#E8F5E9;border-color:#4CAF50"><i class="fa-solid fa-check-circle" style="color:#2E7D32"></i> No open PSC deficiencies. All previous deficiencies have been closed and verified.</div>
<table class="tbl">
<tr><th>Inspection</th><th>Port</th><th>Date</th><th>Deficiency</th><th>Code</th><th>Closed</th><th>Status</th></tr>
<tr><td>PSC-2025-12</td><td>Jebel Ali</td><td>Dec 2025</td><td>Fire hose nozzle damaged — foredeck</td><td>07115</td><td>Dec 22</td><td><span class="b gn">Closed</span></td></tr>
<tr><td>PSC-2025-09</td><td>Singapore</td><td>Sep 2025</td><td>Crew rest hour record — minor discrepancy</td><td>18202</td><td>Sep 20</td><td><span class="b gn">Closed</span></td></tr>
</table>
</div>
<div class="tp" id="psc-3">
<h4 style="margin-bottom:12px">PSC Inspection History</h4>
<table class="tbl">
<tr><th>Date</th><th>Port</th><th>Authority</th><th>Type</th><th>Deficiencies</th><th>Detention</th><th>Action</th></tr>
<tr><td>Apr 12, 2026</td><td>Singapore</td><td>MPA</td><td>Initial</td><td>0</td><td>No</td><td><button class="tbtn tbtn-s tbtn-sm">View Report</button></td></tr>
<tr><td>Dec 15, 2025</td><td>Jebel Ali</td><td>UAE FTA</td><td>Initial</td><td>1</td><td>No</td><td><button class="tbtn tbtn-s tbtn-sm">View Report</button></td></tr>
<tr><td>Sep 10, 2025</td><td>Singapore</td><td>MPA</td><td>Follow-up</td><td>1</td><td>No</td><td><button class="tbtn tbtn-s tbtn-sm">View Report</button></td></tr>
<tr><td>Jun 5, 2025</td><td>Fujairah</td><td>UAE FTA</td><td>Initial</td><td>0</td><td>No</td><td><button class="tbtn tbtn-s tbtn-sm">View Report</button></td></tr>
</table>
</div>
</div>
</div>

<div class="screen" id="s-sire">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-magnifying-glass-chart" style="color:var(--vt)"></i> SIRE / CDI / Vetting Readiness</h3><div class="ca"><button class="tbtn tbtn-p tbtn-sm"><i class="fa-solid fa-list-check"></i> VIQ Prep</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="sir">Vetting Status</button>
<button class="tb" data-action="stab" data-tabgroup="sir">VIQ Prep</button>
<button class="tb" data-action="stab" data-tabgroup="sir">Inspection History</button>
<button class="tb" data-action="stab" data-tabgroup="sir">Pre-Vetting Checklist</button>
</div>
<div class="tp active" id="sir-0">
<div class="info-bar" style="background:#EDE7F6;border-color:#7E57C2"><i class="fa-solid fa-magnifying-glass-chart" style="color:#4527A0"></i> <strong>Next SIRE Inspection:</strong> Jun 20 (17 days away). VIQ 8 preparation in progress. Target: Zero negative observations.</div>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;margin-bottom:16px">
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--yl)">Jun 20</div><div style="font-size:11px;color:var(--text2)">Next SIRE</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--gn)">78%</div><div style="font-size:11px;color:var(--text2)">VIQ Prep Complete</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--gn)">2</div><div style="font-size:11px;color:var(--text2)">Open Obs from Last</div></div>
</div>
<h4>VIQ 8 Chapter Readiness</h4>
<table class="tbl">
<tr><th>Chapter</th><th>Subject</th><th>Ready</th><th>Open Items</th><th>Owner</th><th>Action</th></tr>
<tr><td>Ch 1</td><td>General Information</td><td><span class="b gn">95%</span></td><td>0</td><td>Master</td><td><button class="tbtn tbtn-s tbtn-sm">Review</button></td></tr>
<tr><td>Ch 2</td><td>Certification & Documentation</td><td><span class="b gn">90%</span></td><td>1</td><td>Master</td><td><button class="tbtn tbtn-s tbtn-sm">Review</button></td></tr>
<tr><td>Ch 3</td><td>Crew Management</td><td><span class="b gn">85%</span></td><td>1</td><td>C/O</td><td><button class="tbtn tbtn-s tbtn-sm">Review</button></td></tr>
<tr><td>Ch 4</td><td>Navigation & Communications</td><td><span class="b yl">70%</span></td><td>3</td><td>Master</td><td><button class="tbtn tbtn-p tbtn-sm" data-action="openModal" data-modal="modal-viq-prep" data-prefill="Ch 4 — Navigation (70%)">Action</button></td></tr>
<tr><td>Ch 5</td><td>Safety Management</td><td><span class="b gn">85%</span></td><td>1</td><td>C/O</td><td><button class="tbtn tbtn-s tbtn-sm">Review</button></td></tr>
<tr><td>Ch 6</td><td>Pollution Prevention</td><td><span class="b gn">90%</span></td><td>0</td><td>C/O</td><td><button class="tbtn tbtn-s tbtn-sm">Review</button></td></tr>
<tr><td>Ch 7</td><td>Structural Condition</td><td><span class="b gn">80%</span></td><td>1</td><td>C/O</td><td><button class="tbtn tbtn-s tbtn-sm">Review</button></td></tr>
<tr><td>Ch 8</td><td>Cargo & Ballast</td><td><span class="b yl">75%</span></td><td>2</td><td>C/O</td><td><button class="tbtn tbtn-p tbtn-sm" data-action="openModal" data-modal="modal-viq-prep" data-prefill="Ch 8 — Cargo & Ballast (75%)">Action</button></td></tr>
<tr><td>Ch 9</td><td>Mooring</td><td><span class="b gn">85%</span></td><td>0</td><td>C/O</td><td><button class="tbtn tbtn-s tbtn-sm">Review</button></td></tr>
<tr><td>Ch 10</td><td>Engine & Steering</td><td><span class="b gn">80%</span></td><td>1</td><td>C/E</td><td><button class="tbtn tbtn-s tbtn-sm">Review</button></td></tr>
</table>
</div>
<div class="tp" id="sir-1">
<h4 style="margin-bottom:12px">VIQ Preparation Notes</h4>
<div class="form-row">
<div class="fi"><label>VIQ Chapter</label><select><option>Ch 1 — General Information</option><option>Ch 2 — Certification & Documentation</option><option>Ch 3 — Crew Management</option><option>Ch 4 — Navigation & Communications</option><option>Ch 5 — Safety Management</option><option>Ch 6 — Pollution Prevention</option><option>Ch 7 — Structural Condition</option><option>Ch 8 — Cargo & Ballast</option><option>Ch 9 — Mooring</option><option>Ch 10 — Engine & Steering</option></select></div>
<div class="fi"><label>Question Ref</label><input type="text" placeholder="e.g., 4.12, 8.5"></div>
<div class="fi"><label>Status</label><select><option>Ready</option><option>Action Required</option><option>In Progress</option><option>N/A</option></select></div>
<div class="fi"><label>Responsible</label><select><option>Master</option><option>C/O</option><option>C/E</option><option>2/O</option><option>3/O</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Expected Response / Evidence</label><textarea placeholder="Describe the expected response and evidence to present to the inspector..."></textarea></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Action Required (if any)</label><textarea placeholder="What needs to be done before the inspection..."></textarea></div></div>
<div style="display:flex;gap:8px"><button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Save Prep Notes</button><button class="tbtn tbtn-s">Share with Officers</button></div>
</div>
<div class="tp" id="sir-2">
<h4 style="margin-bottom:12px">Vetting Inspection History</h4>
<table class="tbl">
<tr><th>Date</th><th>Type</th><th>Port</th><th>Inspector</th><th>Observations</th><th>Negative</th><th>Status</th><th>Action</th></tr>
<tr><td>Feb 2026</td><td>SIRE</td><td>Jebel Ali</td><td>OCIMF</td><td>8</td><td>2</td><td><span class="b yl">2 Open</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Oct 2025</td><td>CDI</td><td>Singapore</td><td>CDI Inspector</td><td>5</td><td>0</td><td><span class="b gn">All Closed</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Jul 2025</td><td>SIRE</td><td>Fujairah</td><td>OCIMF</td><td>12</td><td>3</td><td><span class="b gn">All Closed</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
<div class="tp" id="sir-3">
<h4 style="margin-bottom:12px">Pre-Vetting Checklist — SIRE Jun 20</h4>
<ul class="checklist">
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> All previous observations reviewed and closed</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Certificates and documents organized</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Bridge equipment tested and calibrated</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Navigation procedures and checklists current</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Safety equipment inspected and tagged</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Cargo operations procedures reviewed</li>
<li><div class="ck pending"><i class="fa-solid fa-clock"></i></div> Mooring arrangement review — snap-back zones marked</li>
<li><div class="ck pending"><i class="fa-solid fa-clock"></i></div> Engine room walkthrough with C/E</li>
<li><div class="ck"></div> Brief all officers on expected interview questions</li>
<li><div class="ck"></div> Deck walkthrough — housekeeping final check</li>
<li><div class="ck"></div> Pre-vetting meeting with all officers</li>
</ul>
<div style="display:flex;gap:8px;margin-top:14px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-check"></i> Update Checklist</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-paper-plane"></i> Send Status to Supt</button>
</div>
</div>
</div>
</div>

<div class="screen" id="s-deficiency">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-list-check" style="color:var(--rd)"></i> Deficiency Tracker</h3><div class="ca"><button class="tbtn tbtn-p tbtn-sm"><i class="fa-solid fa-plus"></i> Log Deficiency</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="def">Open Deficiencies</button>
<button class="tb" data-action="stab" data-tabgroup="def">Close Deficiency</button>
<button class="tb" data-action="stab" data-tabgroup="def">Statistics</button>
<button class="tb" data-action="stab" data-tabgroup="def">All Records</button>
</div>
<div class="tp active" id="def-0">
<h4 style="margin-bottom:12px">Open Deficiencies</h4>
<div class="info-bar" style="background:#FFF3E0;border-color:#FF9800"><i class="fa-solid fa-exclamation-triangle" style="color:#E65100"></i> <strong>4 open deficiencies</strong> across all sources (PSC, SIRE, Class, Internal). 2 overdue.</div>
<table class="tbl">
<tr><th>Ref</th><th>Source</th><th>Description</th><th>Raised</th><th>Due</th><th>Owner</th><th>Status</th><th>Action</th></tr>
<tr><td>DEF-042</td><td><span class="b vt">SIRE</span></td><td>BRM checklist missing night order acknowledgment</td><td>Feb 15</td><td>Jun 10</td><td>Master</td><td><span class="b yl">In Progress</span></td><td><button class="tbtn tbtn-p tbtn-sm">Close</button></td></tr>
<tr><td>DEF-041</td><td><span class="b vt">SIRE</span></td><td>Cargo hose markings faded on manifold</td><td>Feb 15</td><td>Jun 10</td><td>C/O</td><td><span class="b yl">In Progress</span></td><td><button class="tbtn tbtn-p tbtn-sm">Close</button></td></tr>
<tr><td>DEF-040</td><td><span class="b bl">Internal</span></td><td>ER bilge alarm sensor sensitivity — recalibrate</td><td>May 20</td><td>Jun 20</td><td>C/E</td><td><span class="b yl">Planned</span></td><td><button class="tbtn tbtn-s tbtn-sm">Update</button></td></tr>
<tr><td>DEF-039</td><td><span class="b bl">Class</span></td><td>Ballast tank coating deterioration — FP tank</td><td>Apr 10</td><td>Jul 30</td><td>C/O</td><td><span class="b bl">Monitoring</span></td><td><button class="tbtn tbtn-s tbtn-sm">Update</button></td></tr>
</table>

<h4 style="margin-top:16px">Quick Deficiency Action</h4>
<div class="form-row"><div class="fi"><label>Deficiency</label><select><option>DEF-042 — SIRE: BRM checklist</option><option>DEF-041 — SIRE: Cargo hose markings</option><option>DEF-040 — Internal: Bilge alarm</option><option>DEF-039 — Class: FP tank coating</option></select></div>
<div class="fi"><label>Action</label><select><option>Update Progress</option><option>Request Parts</option><option>Escalate to Supt</option><option>Mark Completed</option></select></div>
<div class="fi"><label>Notes</label><input type="text" placeholder="Progress notes..."></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-check"></i> Update</button>
</div>
<div class="tp" id="def-1">
<h4 style="margin-bottom:12px">Close Deficiency</h4>
<div class="form-row">
<div class="fi"><label>Deficiency Reference</label><select><option>DEF-042 — SIRE: BRM checklist</option><option>DEF-041 — SIRE: Cargo hose markings</option><option>DEF-040 — Internal: Bilge alarm sensor</option><option>DEF-039 — Class: Ballast tank coating</option></select></div>
<div class="fi"><label>Corrective Action</label><select><option>Repaired / Fixed</option><option>Replaced</option><option>Procedure Updated</option><option>Training Conducted</option><option>Class Approved Plan</option><option>Shore Intervention Required</option></select></div>
<div class="fi"><label>Date Closed</label><input type="date" value="2026-06-03"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Closure Details & Evidence</label><textarea placeholder="Describe what was done to close this deficiency. Include photo references if applicable..."></textarea></div></div>
<div class="form-row">
<div class="fi"><label>Verified By</label><select><option>Master</option><option>C/O</option><option>C/E</option></select></div>
<div class="fi"><label>Effectiveness Verified?</label><select><option>Yes</option><option>Pending Verification</option></select></div>
</div>
<div style="display:flex;gap:8px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-check"></i> Close Deficiency</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-paper-plane"></i> Notify Shore</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-camera"></i> Attach Photo</button>
</div>
</div>
<div class="tp" id="def-2">
<h4 style="margin-bottom:12px">Deficiency Statistics — 2026</h4>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:14px;margin-bottom:16px">
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--bl)">42</div><div style="font-size:11px;color:var(--text2)">Total (2026)</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--gn)">38</div><div style="font-size:11px;color:var(--text2)">Closed</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--yl)">4</div><div style="font-size:11px;color:var(--text2)">Open</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--gn)">14 days</div><div style="font-size:11px;color:var(--text2)">Avg Close Time</div></div>
</div>
<table class="tbl">
<tr><th>Source</th><th>Total</th><th>Closed</th><th>Open</th><th>Avg Close (days)</th></tr>
<tr><td>SIRE / CDI</td><td>15</td><td>13</td><td>2</td><td>18</td></tr>
<tr><td>PSC</td><td>2</td><td>2</td><td>0</td><td>7</td></tr>
<tr><td>Class Survey</td><td>5</td><td>4</td><td>1</td><td>25</td></tr>
<tr><td>Internal Audit</td><td>12</td><td>11</td><td>1</td><td>10</td></tr>
<tr><td>Superintendent</td><td>8</td><td>8</td><td>0</td><td>12</td></tr>
</table>
</div>
<div class="tp" id="def-3">
<h4 style="margin-bottom:12px">All Deficiency Records — Last 12 Months</h4>
<table class="tbl">
<tr><th>Ref</th><th>Source</th><th>Description</th><th>Raised</th><th>Closed</th><th>Days</th><th>Status</th><th>Action</th></tr>
<tr><td>DEF-042</td><td>SIRE</td><td>BRM checklist night order ack</td><td>Feb 15</td><td>—</td><td>108</td><td><span class="b yl">Open</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>DEF-041</td><td>SIRE</td><td>Cargo hose markings</td><td>Feb 15</td><td>—</td><td>108</td><td><span class="b yl">Open</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>DEF-040</td><td>Internal</td><td>Bilge alarm sensor</td><td>May 20</td><td>—</td><td>14</td><td><span class="b yl">Open</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>DEF-039</td><td>Class</td><td>FP tank coating</td><td>Apr 10</td><td>—</td><td>54</td><td><span class="b bl">Monitoring</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>DEF-038</td><td>PSC</td><td>Fire hose nozzle</td><td>Dec 15</td><td>Dec 22</td><td>7</td><td><span class="b gn">Closed</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>DEF-037</td><td>Internal</td><td>Deck scupper plug condition</td><td>Nov 10</td><td>Nov 15</td><td>5</td><td><span class="b gn">Closed</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
</div>
</div>

<div class="screen" id="s-voyage">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-route" style="color:var(--bl)"></i> Voyage Planning & Port Rotation</h3><div class="ca"><button class="tbtn tbtn-p tbtn-sm"><i class="fa-solid fa-plus"></i> New Voyage</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="voy">Current Voyage</button>
<button class="tb" data-action="stab" data-tabgroup="voy">Port Rotation</button>
<button class="tb" data-action="stab" data-tabgroup="voy">Passage Plan</button>
<button class="tb" data-action="stab" data-tabgroup="voy">Charterer Instructions</button>
</div>
<div class="tp active" id="voy-0">
<div class="info-bar" style="background:#E3F2FD;border-color:#0F2C5A"><i class="fa-solid fa-route" style="color:#06122B"></i> <strong>Voyage V-2026/14:</strong> Jebel Ali → Fujairah OPL | Dep: Jun 2, 1400 | ETA: Jun 4, 0600 | Distance: 65 NM | Cargo: Ballast to load HSFO</div>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:14px">
<div>
<h4 style="margin-bottom:10px">Voyage Details</h4>
<table class="tbl">
<tr><td style="font-weight:600">Voyage No</td><td>V-2026/14</td></tr>
<tr><td style="font-weight:600">From</td><td>Jebel Ali, UAE</td></tr>
<tr><td style="font-weight:600">To</td><td>Fujairah OPL, UAE</td></tr>
<tr><td style="font-weight:600">Departed</td><td>Jun 2, 1400 LT</td></tr>
<tr><td style="font-weight:600">ETA</td><td>Jun 4, 0600 LT</td></tr>
<tr><td style="font-weight:600">Distance</td><td>65 NM</td></tr>
<tr><td style="font-weight:600">Avg Speed</td><td>12.4 kts</td></tr>
<tr><td style="font-weight:600">Charter Party</td><td>Time Charter — Shell Trading</td></tr>
<tr><td style="font-weight:600">Cargo</td><td>To Load: 45,000 MT HSFO</td></tr>
</table>
</div>
<div>
<h4 style="margin-bottom:10px">Bunker Status</h4>
<table class="tbl">
<tr><th>Type</th><th>ROB (MT)</th><th>Capacity</th><th>% Full</th></tr>
<tr><td>HFO (380 cSt)</td><td>1,245</td><td>2,500</td><td>50%</td></tr>
<tr><td>LSMGO</td><td>180</td><td>350</td><td>51%</td></tr>
<tr><td>VLSFO</td><td>320</td><td>800</td><td>40%</td></tr>
<tr><td>Lube Oil (ME)</td><td>12.5</td><td>25</td><td>50%</td></tr>
<tr><td>Fresh Water</td><td>85</td><td>150</td><td>57%</td></tr>
</table>
</div>
</div>
</div>
<div class="tp" id="voy-1">
<h4 style="margin-bottom:12px">Port Rotation — V-2026/14 Onwards</h4>
<table class="tbl">
<tr><th>#</th><th>Port</th><th>Country</th><th>ETA</th><th>ETD</th><th>Operations</th><th>Agent</th><th>Status</th></tr>
<tr><td>1</td><td>Jebel Ali</td><td>UAE</td><td>May 28</td><td>Jun 2</td><td>Discharge + Repairs</td><td>Gulf Agency Co.</td><td><span class="b gn">Completed</span></td></tr>
<tr><td>2</td><td><strong>Fujairah OPL</strong></td><td>UAE</td><td>Jun 4</td><td>Jun 10</td><td>Load HSFO 45K MT</td><td>Sharaf Shipping</td><td><span class="b bl">Next Port</span></td></tr>
<tr><td>3</td><td>Khalifa Port</td><td>UAE</td><td>Jun 12</td><td>Jun 15</td><td>Part Discharge</td><td>TBD</td><td><span class="b gy">Planned</span></td></tr>
<tr><td>4</td><td>Ruwais</td><td>UAE</td><td>Jun 16</td><td>Jun 18</td><td>Final Discharge</td><td>TBD</td><td><span class="b gy">Planned</span></td></tr>
</table>

<h4 style="margin-top:16px">Update Port Rotation</h4>
<div class="form-row">
<div class="fi"><label>Port</label><input type="text" placeholder="e.g., Singapore"></div>
<div class="fi"><label>Country</label><input type="text" placeholder="e.g., Singapore"></div>
<div class="fi"><label>ETA</label><input type="datetime-local"></div>
<div class="fi"><label>ETD</label><input type="datetime-local"></div>
</div>
<div class="form-row">
<div class="fi"><label>Operations</label><select><option>Load</option><option>Discharge</option><option>Load + Discharge</option><option>Bunkering</option><option>STS</option><option>Repairs</option><option>Crew Change</option><option>Survey</option></select></div>
<div class="fi"><label>Agent</label><input type="text" placeholder="Agent name"></div>
<div class="fi"><label>Agent Contact</label><input type="text" placeholder="Phone / Email"></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-plus"></i> Add Port to Rotation</button>
</div>
<div class="tp" id="voy-2">
<h4 style="margin-bottom:12px">Passage Plan — Jebel Ali to Fujairah OPL</h4>
<table class="tbl">
<tr><th>WP</th><th>Position</th><th>Course</th><th>Dist (NM)</th><th>Speed</th><th>ETA</th><th>Notes</th></tr>
<tr><td>1</td><td>25°04.0'N 055°06.0'E</td><td>—</td><td>0</td><td>—</td><td>Jun 2, 1400</td><td>Departure Jebel Ali fairway buoy</td></tr>
<tr><td>2</td><td>25°10.0'N 055°20.0'E</td><td>060°T</td><td>12.5</td><td>12 kts</td><td>Jun 2, 1500</td><td>Clear of Jebel Ali anchorage</td></tr>
<tr><td>3</td><td>25°18.0'N 055°40.0'E</td><td>070°T</td><td>17.0</td><td>12 kts</td><td>Jun 2, 1630</td><td>Approaching Sharjah waters</td></tr>
<tr><td>4</td><td>25°20.0'N 056°10.0'E</td><td>085°T</td><td>24.5</td><td>12 kts</td><td>Jun 2, 1830</td><td>Khor Fakkan approach</td></tr>
<tr><td>5</td><td>25°12.0'N 056°20.0'E</td><td>145°T</td><td>11.0</td><td>12 kts</td><td>Jun 2, 1930</td><td>Strait of Hormuz TSS entry</td></tr>
<tr><td>6</td><td>25°12.0'N 056°22.0'E</td><td>145°T</td><td>—</td><td>—</td><td>Jun 4, 0600</td><td>Fujairah OPL — pilot boarding</td></tr>
</table>

<h4 style="margin-top:16px">Add Waypoint</h4>
<div class="form-row">
<div class="fi"><label>WP #</label><input type="number"></div>
<div class="fi"><label>Latitude</label><input type="text" placeholder="e.g., 25°12.0'N"></div>
<div class="fi"><label>Longitude</label><input type="text" placeholder="e.g., 056°22.0'E"></div>
<div class="fi"><label>Course (°T)</label><input type="number" placeholder="e.g., 145"></div>
</div>
<div class="form-row">
<div class="fi"><label>Speed (kts)</label><input type="number" step="0.1"></div>
<div class="fi"><label>UKC Min (m)</label><input type="number" step="0.1"></div>
<div class="fi"><label>Notes</label><input type="text" placeholder="Navigation notes..."></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-plus"></i> Add Waypoint</button>
</div>
<div class="tp" id="voy-3">
<h4 style="margin-bottom:12px">Charterer Instructions</h4>
<table class="tbl">
<tr><th>Date</th><th>From</th><th>Subject</th><th>Instructions</th><th>Status</th><th>Action</th></tr>
<tr><td>Jun 2</td><td>Shell Trading</td><td>Loading Orders — Fujairah</td><td>Load 45,000 MT HSFO. Max loading rate 2,500 MT/hr. Specific gravity 0.98.</td><td><span class="b gn">Acknowledged</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Jun 1</td><td>Shell Trading</td><td>Voyage Orders</td><td>Proceed Fujairah OPL at economical speed. ETA not before Jun 4.</td><td><span class="b gn">Acknowledged</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>

<h4 style="margin-top:16px">Reply to Charterer Instructions</h4>
<div class="form-row">
<div class="fi"><label>Reference</label><select><option>Shell Trading — Loading Orders Jun 2</option><option>Shell Trading — Voyage Orders Jun 1</option></select></div>
<div class="fi"><label>Response Type</label><select><option>Acknowledged & Complying</option><option>Noted — Clarification Required</option><option>Cannot Comply — Safety Concern</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Response / Remarks</label><textarea placeholder="Your response to charterer..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Send Reply</button>
</div>
</div>
</div>

<div class="screen" id="s-portops">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-anchor" style="color:var(--cy)"></i> Port Operations</h3><div class="ca"><button class="tbtn tbtn-p tbtn-sm"><i class="fa-solid fa-clipboard-list"></i> Arrival Prep</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="pop">Arrival Checklist</button>
<button class="tb" data-action="stab" data-tabgroup="pop">Departure Checklist</button>
<button class="tb" data-action="stab" data-tabgroup="pop">Cargo Operations</button>
<button class="tb" data-action="stab" data-tabgroup="pop">Port Contacts</button>
</div>
<div class="tp active" id="pop-0">
<h4 style="margin-bottom:12px">Pre-Arrival Checklist — Fujairah (Jun 4)</h4>
<ul class="checklist">
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Port entry docs prepared (crew list, stores list, arms & ammo)</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Pilot card updated</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Wheelhouse poster current</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Engine on standby time confirmed with C/E</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Mooring plan confirmed with C/O</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> ISPS pre-arrival notification sent</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Agent confirmed — Sharaf Shipping</li>
<li><div class="ck pending"><i class="fa-solid fa-clock"></i></div> Night orders issued for approach</li>
<li><div class="ck"></div> Anchoring equipment tested (if anchorage)</li>
<li><div class="ck"></div> Fenders and mooring lines ready</li>
<li><div class="ck"></div> Gangway prepared</li>
</ul>

<h4 style="margin-top:14px">Arrival Details</h4>
<div class="form-row">
<div class="fi"><label>Port</label><input type="text" value="Fujairah OPL"></div>
<div class="fi"><label>ETA</label><input type="datetime-local"></div>
<div class="fi"><label>Pilot Boarding Time</label><input type="time" value="05:30"></div>
<div class="fi"><label>Berth / Anchorage</label><input type="text" placeholder="e.g., Berth Alpha-3"></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-check"></i> Complete Arrival Checklist</button>
</div>
<div class="tp" id="pop-1">
<h4 style="margin-bottom:12px">Pre-Departure Checklist</h4>
<ul class="checklist">
<li><div class="ck"></div> All cargo operations completed</li>
<li><div class="ck"></div> Loading/discharge documents signed</li>
<li><div class="ck"></div> Draft survey completed</li>
<li><div class="ck"></div> Stability calculations verified</li>
<li><div class="ck"></div> All crew on board (head count)</li>
<li><div class="ck"></div> Stores/provisions received and secured</li>
<li><div class="ck"></div> Port clearance obtained</li>
<li><div class="ck"></div> Navigation equipment tested</li>
<li><div class="ck"></div> Engine room ready for sea</li>
<li><div class="ck"></div> Weather forecast reviewed</li>
<li><div class="ck"></div> Passage plan briefed</li>
<li><div class="ck"></div> Gangway secured / pilot ladder rigged</li>
</ul>

<div class="form-row" style="margin-top:14px">
<div class="fi"><label>Port</label><input type="text" value="Fujairah"></div>
<div class="fi"><label>ETD</label><input type="datetime-local"></div>
<div class="fi"><label>Next Port</label><input type="text" placeholder="e.g., Khalifa Port"></div>
<div class="fi"><label>Draft F/A (m)</label><input type="text" placeholder="e.g., 12.5 / 13.2"></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-check"></i> Complete & Depart</button>
</div>
<div class="tp" id="pop-2">
<h4 style="margin-bottom:12px">Cargo Operations Log</h4>
<table class="tbl">
<tr><th>Date/Time</th><th>Operation</th><th>Cargo</th><th>Quantity (MT)</th><th>Tank</th><th>Rate</th><th>Status</th></tr>
<tr><td colspan="7" style="text-align:center;color:var(--text2)">Cargo operations will begin at Fujairah on Jun 4.</td></tr>
</table>

<h4 style="margin-top:16px">Record Cargo Operation</h4>
<div class="form-row">
<div class="fi"><label>Operation Type</label><select><option>Loading</option><option>Discharging</option><option>STS Transfer</option><option>Tank Cleaning</option><option>Gas Freeing</option><option>Inerting</option><option>Crude Oil Washing</option></select></div>
<div class="fi"><label>Cargo Type</label><input type="text" placeholder="e.g., HSFO, Crude, ULSD"></div>
<div class="fi"><label>Start Time</label><input type="datetime-local"></div>
<div class="fi"><label>End Time</label><input type="datetime-local"></div>
</div>
<div class="form-row">
<div class="fi"><label>Quantity (MT)</label><input type="number" placeholder="e.g., 45000"></div>
<div class="fi"><label>Loading Rate (MT/hr)</label><input type="number" placeholder="e.g., 2500"></div>
<div class="fi"><label>Tanks Used</label><input type="text" placeholder="e.g., 1C, 2P, 2S, 3C"></div>
<div class="fi"><label>Specific Gravity</label><input type="number" step="0.001" placeholder="e.g., 0.980"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Remarks</label><textarea placeholder="Operation notes, stoppages, incidents..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Save Cargo Log Entry</button>
</div>
<div class="tp" id="pop-3">
<h4 style="margin-bottom:12px">Port Contacts — Fujairah</h4>
<table class="tbl">
<tr><th>Role</th><th>Name</th><th>Company</th><th>Phone</th><th>Email</th></tr>
<tr><td><strong>Agent</strong></td><td>Ahmed Al-Rashid</td><td>Sharaf Shipping</td><td>+971-50-1234567</td><td>ahmed@sharafshipping.ae</td></tr>
<tr><td><strong>Pilot Station</strong></td><td>VTS Fujairah</td><td>Port Authority</td><td>+971-9-2222000</td><td>vts@fujport.ae</td></tr>
<tr><td><strong>Terminal</strong></td><td>VOPAK Terminal</td><td>VOPAK Fujairah</td><td>+971-9-2223000</td><td>ops@vopak.ae</td></tr>
<tr><td><strong>Surveyor</strong></td><td>TBD</td><td>SGS</td><td>TBD</td><td>TBD</td></tr>
</table>

<h4 style="margin-top:16px">Add Port Contact</h4>
<div class="form-row">
<div class="fi"><label>Port</label><input type="text" value="Fujairah"></div>
<div class="fi"><label>Role</label><select><option>Agent</option><option>Terminal</option><option>Pilot Station</option><option>Surveyor</option><option>Bunker Supplier</option><option>Immigration</option><option>Customs</option><option>Port Health</option><option>Ship Chandler</option></select></div>
<div class="fi"><label>Name</label><input type="text" placeholder="Contact name"></div>
</div>
<div class="form-row">
<div class="fi"><label>Company</label><input type="text" placeholder="Company name"></div>
<div class="fi"><label>Phone</label><input type="text" placeholder="+971-..."></div>
<div class="fi"><label>Email</label><input type="email" placeholder="email@company.com"></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Save Contact</button>
</div>
</div>
</div>

<div class="screen" id="s-noon">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-sun" style="color:var(--yl)"></i> Noon Reports</h3><div class="ca"><button class="tbtn tbtn-p tbtn-sm"><i class="fa-solid fa-paper-plane"></i> Submit Report</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="noon">Submit Report</button>
<button class="tb" data-action="stab" data-tabgroup="noon">Report History</button>
<button class="tb" data-action="stab" data-tabgroup="noon">Bunker Tracking</button>
<button class="tb" data-action="stab" data-tabgroup="noon">Performance</button>
</div>
<div class="tp active" id="noon-0">
<h4 style="margin-bottom:12px">Daily Noon Position Report</h4>
<div class="info-bar" style="background:#FFF3E0;border-color:#FF9800"><i class="fa-solid fa-clock" style="color:#E65100"></i> Noon report due by 1200 LT daily. Transmitted to shore office and charterers.</div>
<div class="form-row">
<div class="fi"><label>Date</label><input type="date" value="2026-06-03"></div>
<div class="fi"><label>Time (LT)</label><input type="time" value="12:00"></div>
<div class="fi"><label>Time Zone (UTC±)</label><select><option selected>UTC+4</option><option>UTC+3</option><option>UTC+5</option><option>UTC+5:30</option><option>UTC+8</option></select></div>
</div>
<h4 style="margin-top:14px">Position & Navigation</h4>
<div class="form-row">
<div class="fi"><label>Latitude</label><input type="text" value="25°12.3'N"></div>
<div class="fi"><label>Longitude</label><input type="text" value="55°16.8'E"></div>
<div class="fi"><label>Course (°T)</label><input type="number" value="145"></div>
<div class="fi"><label>Speed Made Good (kts)</label><input type="number" step="0.1" value="12.4"></div>
</div>
<div class="form-row">
<div class="fi"><label>Distance Run (NM)</label><input type="number" value="298"></div>
<div class="fi"><label>Distance to Go (NM)</label><input type="number" value="62"></div>
<div class="fi"><label>Slip (%)</label><input type="number" step="0.1" value="3.2"></div>
<div class="fi"><label>RPM</label><input type="number" value="85"></div>
</div>
<h4 style="margin-top:14px">Weather & Sea</h4>
<div class="form-row">
<div class="fi"><label>Wind Direction</label><select><option>N</option><option>NE</option><option>E</option><option>SE</option><option selected>S</option><option>SW</option><option>W</option><option>NW</option></select></div>
<div class="fi"><label>Wind Force (BF)</label><select><option>0</option><option>1</option><option>2</option><option selected>3</option><option>4</option><option>5</option><option>6</option><option>7</option><option>8+</option></select></div>
<div class="fi"><label>Sea State (Douglas)</label><select><option>0 — Calm</option><option>1 — Smooth</option><option selected>2 — Slight</option><option>3 — Moderate</option><option>4 — Rough</option><option>5 — Very Rough</option></select></div>
<div class="fi"><label>Swell Direction</label><select><option>N</option><option>NE</option><option selected>E</option><option>SE</option><option>S</option><option>SW</option><option>W</option><option>NW</option></select></div>
</div>
<div class="form-row">
<div class="fi"><label>Swell Height (m)</label><input type="number" step="0.1" value="1.2"></div>
<div class="fi"><label>Current Dir</label><input type="text" value="SE"></div>
<div class="fi"><label>Current Speed (kts)</label><input type="number" step="0.1" value="0.5"></div>
<div class="fi"><label>Visibility (NM)</label><input type="number" value="10"></div>
</div>
<h4 style="margin-top:14px">Bunker ROB</h4>
<div class="form-row">
<div class="fi"><label>HFO ROB (MT)</label><input type="number" value="1245"></div>
<div class="fi"><label>LSMGO ROB (MT)</label><input type="number" value="180"></div>
<div class="fi"><label>VLSFO ROB (MT)</label><input type="number" value="320"></div>
<div class="fi"><label>FW ROB (MT)</label><input type="number" value="85"></div>
</div>
<div class="form-row">
<div class="fi"><label>HFO Consumption (MT/day)</label><input type="number" step="0.1" value="22.5"></div>
<div class="fi"><label>MGO Consumption (MT/day)</label><input type="number" step="0.1" value="2.1"></div>
<div class="fi"><label>Draft F (m)</label><input type="number" step="0.01" value="6.80"></div>
<div class="fi"><label>Draft A (m)</label><input type="number" step="0.01" value="7.20"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Master's Remarks</label><textarea placeholder="Any remarks about weather, routing, machinery, events..."></textarea></div></div>
<div style="display:flex;gap:8px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Submit Noon Report</button>
<button class="tbtn tbtn-s">Save Draft</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-print"></i> Print</button>
</div>
</div>
<div class="tp" id="noon-1">
<h4 style="margin-bottom:12px">Noon Report History — V-2026/14</h4>
<table class="tbl">
<tr><th>Date</th><th>Position</th><th>Course</th><th>Speed</th><th>Dist Run</th><th>Weather</th><th>HFO ROB</th><th>Action</th></tr>
<tr><td>Jun 3</td><td>25°12'N 55°17'E</td><td>145°T</td><td>12.4</td><td>298</td><td>BF 3, Slight</td><td>1,245</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Jun 2</td><td>25°04'N 55°06'E</td><td>—</td><td>—</td><td>0</td><td>BF 2, Calm</td><td>1,268</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Jun 1</td><td>25°04'N 55°05'E</td><td>—</td><td>—</td><td>0</td><td>BF 2, Calm</td><td>1,282</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
<div class="tp" id="noon-2">
<h4 style="margin-bottom:12px">Bunker Consumption Tracker</h4>
<table class="tbl">
<tr><th>Date</th><th>HFO (MT)</th><th>LSMGO (MT)</th><th>VLSFO (MT)</th><th>Total (MT)</th><th>Mode</th></tr>
<tr><td>Jun 3</td><td>22.5</td><td>2.1</td><td>0</td><td>24.6</td><td>Sea Passage</td></tr>
<tr><td>Jun 2</td><td>14.0</td><td>1.8</td><td>0</td><td>15.8</td><td>Port + Departure</td></tr>
<tr><td>Jun 1</td><td>8.0</td><td>1.5</td><td>0</td><td>9.5</td><td>In Port</td></tr>
<tr><td>May 31</td><td>8.5</td><td>1.5</td><td>0</td><td>10.0</td><td>In Port</td></tr>
</table>

<h4 style="margin-top:16px">Record Bunkering</h4>
<div class="form-row">
<div class="fi"><label>Date</label><input type="date"></div>
<div class="fi"><label>Port</label><input type="text" placeholder="e.g., Fujairah"></div>
<div class="fi"><label>Fuel Type</label><select><option>HFO 380</option><option>LSMGO</option><option>VLSFO</option><option>Lube Oil</option></select></div>
<div class="fi"><label>Quantity Received (MT)</label><input type="number" step="0.1"></div>
</div>
<div class="form-row">
<div class="fi"><label>Supplier</label><input type="text" placeholder="Supplier name"></div>
<div class="fi"><label>BDN Number</label><input type="text" placeholder="Bunker Delivery Note #"></div>
<div class="fi"><label>Sulphur Content (%)</label><input type="number" step="0.01" placeholder="e.g., 0.50"></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Record Bunkering</button>
</div>
<div class="tp" id="noon-3">
<h4 style="margin-bottom:12px">Vessel Performance Summary</h4>
<table class="tbl">
<tr><th>Metric</th><th>This Voyage</th><th>Month Avg</th><th>Quarter Avg</th><th>Target</th></tr>
<tr><td>Avg Speed (kts)</td><td>12.4</td><td>12.2</td><td>12.0</td><td>12.0</td></tr>
<tr><td>HFO Consumption (MT/day)</td><td>22.5</td><td>23.0</td><td>23.5</td><td>24.0</td></tr>
<tr><td>Slip (%)</td><td>3.2</td><td>3.5</td><td>3.8</td><td>&lt;5.0</td></tr>
<tr><td>ME RPM</td><td>85</td><td>84</td><td>83</td><td>85</td></tr>
<tr><td>CII Rating</td><td>B</td><td>B</td><td>B</td><td>B or better</td></tr>
</table>
</div>
</div>
</div>

<div class="screen" id="s-shipcerts">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-certificate" style="color:var(--gn)"></i> Ship Certificates & Statutory Documents</h3><div class="ca"><button class="tbtn tbtn-s tbtn-sm"><i class="fa-solid fa-file-export"></i> Export List</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="sc">Certificate Register</button>
<button class="tb" data-action="stab" data-tabgroup="sc">Expiring Soon</button>
<button class="tb" data-action="stab" data-tabgroup="sc">Survey Schedule</button>
<button class="tb" data-action="stab" data-tabgroup="sc">Upload Document</button>
</div>
<div class="tp active" id="sc-0">
<h4 style="margin-bottom:12px">Ship Certificate Register — MV CrewDex Pioneer</h4>
<table class="tbl">
<tr><th>Certificate</th><th>Issuing Authority</th><th>Number</th><th>Issued</th><th>Expiry</th><th>Status</th><th>Action</th></tr>
<tr><td>Safety Management Certificate (SMC)</td><td>DNV GL</td><td>SMC-2024-1234</td><td>Mar 2024</td><td>Mar 2027</td><td><span class="b gn">Valid</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Safety Equipment Certificate</td><td>Marshall Islands</td><td>SE-2023-567</td><td>Jun 2023</td><td>Jun 2028</td><td><span class="b gn">Valid</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Safety Radio Certificate</td><td>Marshall Islands</td><td>SR-2023-890</td><td>Jun 2023</td><td>Jun 2028</td><td><span class="b gn">Valid</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Safety Construction Certificate</td><td>Marshall Islands</td><td>SC-2023-432</td><td>Jun 2023</td><td>Jun 2028</td><td><span class="b gn">Valid</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>IOPP Certificate</td><td>DNV GL</td><td>IOPP-2024-765</td><td>May 2024</td><td>May 2029</td><td><span class="b gn">Valid</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>ISPP Certificate</td><td>Marshall Islands</td><td>ISPP-2024-321</td><td>May 2024</td><td>May 2029</td><td><span class="b gn">Valid</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Class Certificate</td><td>DNV GL</td><td>CL-2023-888</td><td>Jun 2023</td><td>Jun 2028</td><td><span class="b gn">Valid</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>MLC Certificate (DMLC Part I & II)</td><td>Marshall Islands</td><td>MLC-2024-456</td><td>Jan 2024</td><td>Jan 2029</td><td><span class="b gn">Valid</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>ISSC Certificate (ISPS)</td><td>Marshall Islands</td><td>ISSC-2024-789</td><td>Feb 2024</td><td>Feb 2029</td><td><span class="b gn">Valid</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>BWM Certificate</td><td>DNV GL</td><td>BWM-2024-111</td><td>Apr 2024</td><td>Apr 2029</td><td><span class="b gn">Valid</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>

<h4 style="margin-top:16px">Quick Certificate Action</h4>
<div class="form-row"><div class="fi"><label>Certificate</label><select><option>Select certificate...</option><option>SMC — Safety Management Certificate</option><option>Safety Equipment Certificate</option><option>Class Certificate</option></select></div>
<div class="fi"><label>Action</label><select><option>View Document</option><option>Request Renewal</option><option>Print Copy</option><option>Flag to Shore Office</option></select></div></div>
<button class="tbtn tbtn-s"><i class="fa-solid fa-eye"></i> Proceed</button>
</div>
<div class="tp" id="sc-1">
<h4 style="margin-bottom:12px">Certificates Expiring Within 6 Months</h4>
<div class="info-bar" style="background:#E8F5E9;border-color:#4CAF50"><i class="fa-solid fa-check-circle" style="color:#2E7D32"></i> No ship certificates expiring within 6 months. All statutory documents are current.</div>
<table class="tbl">
<tr><th>Certificate</th><th>Expiry</th><th>Days Left</th><th>Action Required</th><th>Status</th></tr>
<tr><td colspan="5" style="text-align:center;color:var(--text2)">No certificates expiring within 6 months.</td></tr>
</table>

<h4 style="margin-top:14px">Crew Certificate Alerts</h4>
<table class="tbl">
<tr><th>Crew</th><th>Certificate</th><th>Expiry</th><th>Days Left</th><th>Status</th></tr>
<tr><td>2/O K. Tanaka</td><td>GMDSS GOC</td><td>Jun 15, 2026</td><td>12</td><td><span class="b rd">Critical — Renewal Pending</span></td></tr>
</table>
</div>
<div class="tp" id="sc-2">
<h4 style="margin-bottom:12px">Survey Schedule</h4>
<table class="tbl">
<tr><th>Survey</th><th>Type</th><th>Authority</th><th>Due Date</th><th>Status</th><th>Action</th></tr>
<tr><td>Annual Safety Equipment</td><td>Annual</td><td>DNV GL</td><td>Jun 2026</td><td><span class="b yl">Due This Month</span></td><td><button class="tbtn tbtn-p tbtn-sm">Schedule</button></td></tr>
<tr><td>Bottom Survey</td><td>Intermediate</td><td>DNV GL</td><td>Dec 2026</td><td><span class="b bl">Planned</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Dry Dock</td><td>Special</td><td>DNV GL</td><td>Jun 2028</td><td><span class="b gn">Current</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>

<h4 style="margin-top:16px">Request Survey</h4>
<div class="form-row">
<div class="fi"><label>Survey Type</label><select><option>Annual — Safety Equipment</option><option>Annual — Safety Construction</option><option>Intermediate — Bottom Survey</option><option>Special Survey</option><option>Class Condition of Class</option><option>Flag State Audit</option></select></div>
<div class="fi"><label>Preferred Port</label><input type="text" placeholder="e.g., Fujairah"></div>
<div class="fi"><label>Preferred Date</label><input type="date"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Remarks</label><textarea placeholder="Any specific items to be covered during survey..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Request to Shore Office</button>
</div>
<div class="tp" id="sc-3">
<h4 style="margin-bottom:12px">Upload / Update Document</h4>
<div class="form-row">
<div class="fi"><label>Document Type</label><select><option>Ship Certificate</option><option>Class Survey Report</option><option>Flag State Endorsement</option><option>Insurance Document</option><option>P&I Certificate</option><option>Cargo Worthiness</option><option>Other</option></select></div>
<div class="fi"><label>Document Name</label><input type="text" placeholder="e.g., Safety Equipment Certificate"></div>
<div class="fi"><label>Reference Number</label><input type="text" placeholder="Certificate/Document number"></div>
</div>
<div class="form-row">
<div class="fi"><label>Issued Date</label><input type="date"></div>
<div class="fi"><label>Expiry Date</label><input type="date"></div>
<div class="fi"><label>Issuing Authority</label><input type="text" placeholder="e.g., DNV GL, Marshall Islands"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>File Upload</label><input type="file" accept=".pdf,.jpg,.png"></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-upload"></i> Upload Document</button>
</div>
</div>
</div>

<div class="screen" id="s-crewdocs">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-folder-open" style="color:var(--bl)"></i> Crew Documents Verification</h3><div class="ca"><button class="tbtn tbtn-s tbtn-sm"><i class="fa-solid fa-file-export"></i> Export</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="cd">Document Status</button>
<button class="tb" data-action="stab" data-tabgroup="cd">Verify Documents</button>
<button class="tb" data-action="stab" data-tabgroup="cd">Expiry Alerts</button>
<button class="tb" data-action="stab" data-tabgroup="cd">Submit to Shore</button>
</div>
<div class="tp active" id="cd-0">
<h4 style="margin-bottom:12px">Crew Document Status — On Board</h4>
<table class="tbl">
<tr><th>Crew</th><th>Rank</th><th>Passport</th><th>CDC</th><th>COC</th><th>GMDSS</th><th>Medical</th><th>Flag End.</th><th>Action</th></tr>
<tr><td>Capt. V. Mehta</td><td>Master</td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><button class="tbtn tbtn-s tbtn-sm">View All</button></td></tr>
<tr><td>S. Raghavan</td><td>C/O</td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><button class="tbtn tbtn-s tbtn-sm">View All</button></td></tr>
<tr><td>K. Tanaka</td><td>2/O</td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><span class="b rd">⚠ Jun 15</span></td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><button class="tbtn tbtn-s tbtn-sm">View All</button></td></tr>
<tr><td>R. Fernandez</td><td>3/O</td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><button class="tbtn tbtn-s tbtn-sm">View All</button></td></tr>
<tr><td>P. Rajendra</td><td>C/E</td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><span class="b gy">N/A</span></td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><button class="tbtn tbtn-s tbtn-sm">View All</button></td></tr>
<tr><td>M. Hassan</td><td>2/E</td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><span class="b gy">N/A</span></td><td><span class="b gn">✓</span></td><td><span class="b gn">✓</span></td><td><button class="tbtn tbtn-s tbtn-sm">View All</button></td></tr>
</table>

<h4 style="margin-top:16px">Quick Document Check</h4>
<div class="form-row"><div class="fi"><label>Crew</label><select><option>All Crew — Generate Summary</option><option>2/O K. Tanaka — GMDSS Issue</option></select></div>
<div class="fi"><label>Action</label><select><option>Generate Doc Status Report</option><option>Flag Expiring to Shore</option><option>Print Doc Matrix</option></select></div></div>
<button class="tbtn tbtn-s"><i class="fa-solid fa-file-export"></i> Generate</button>
</div>
<div class="tp" id="cd-1">
<h4 style="margin-bottom:12px">Verify Crew Document</h4>
<div class="form-row">
<div class="fi"><label>Crew Member</label><select><option>Select crew...</option><option>Capt. V. Mehta</option><option>C/O S. Raghavan</option><option>2/O K. Tanaka</option><option>3/O R. Fernandez</option><option>C/E P. Rajendra</option><option>2/E M. Hassan</option></select></div>
<div class="fi"><label>Document Type</label><select><option>Passport</option><option>CDC / Seaman Book</option><option>COC</option><option>GMDSS</option><option>Medical Certificate</option><option>Flag Endorsement</option><option>STCW Certificate</option><option>Tanker Endorsement</option><option>Drug & Alcohol Test</option></select></div>
<div class="fi"><label>Document Number</label><input type="text" placeholder="Document reference number"></div>
</div>
<div class="form-row">
<div class="fi"><label>Issued Date</label><input type="date"></div>
<div class="fi"><label>Expiry Date</label><input type="date"></div>
<div class="fi"><label>Issuing Authority</label><input type="text" placeholder="e.g., DG Shipping, MARINA"></div>
<div class="fi"><label>Verification Status</label><select><option>Verified — Original Sighted</option><option>Copy Verified — Original Pending</option><option>Not Yet Verified</option><option>Discrepancy Found</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Master's Remarks</label><textarea placeholder="Any observations on document authenticity or condition..."></textarea></div></div>
<div style="display:flex;gap:8px"><button class="tbtn tbtn-p"><i class="fa-solid fa-check"></i> Verify & Record</button><button class="tbtn tbtn-s">Flag Discrepancy to Shore</button></div>
</div>
<div class="tp" id="cd-2">
<h4 style="margin-bottom:12px">Crew Document Expiry Alerts</h4>
<table class="tbl">
<tr><th>Alert Level</th><th>Crew</th><th>Document</th><th>Expiry</th><th>Days Left</th><th>Action Required</th></tr>
<tr><td><span class="b rd">Critical</span></td><td>2/O K. Tanaka</td><td>GMDSS GOC</td><td>Jun 15</td><td>12</td><td>Shore office processing renewal. Monitor.</td></tr>
</table>
<div class="info-bar" style="background:#E8F5E9;border-color:#4CAF50;margin-top:14px"><i class="fa-solid fa-check-circle" style="color:#2E7D32"></i> No other crew documents expiring within 90 days.</div>
</div>
<div class="tp" id="cd-3">
<h4 style="margin-bottom:12px">Submit Document Scan to Shore</h4>
<div class="form-row">
<div class="fi"><label>Crew Member</label><select><option>Select crew...</option><option>Capt. V. Mehta</option><option>C/O S. Raghavan</option><option>2/O K. Tanaka</option></select></div>
<div class="fi"><label>Document Type</label><select><option>Passport</option><option>CDC</option><option>COC</option><option>Medical Certificate</option><option>Flag Endorsement</option><option>STCW Certificate</option></select></div>
<div class="fi"><label>Recipient</label><select><option>Crewing Coordinator (L9) — Rajesh Kumar</option><option>Crewing Officer (L7) — Priya Sharma</option><option>Superintendent (L6) — Capt. Nair</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Scan / Photo Upload</label><input type="file" accept=".pdf,.jpg,.png" multiple></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Notes</label><textarea placeholder="Any notes about the document..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Send to Shore Office</button>
</div>
</div>
</div>

<div class="screen" id="s-officiallog">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-book" style="color:var(--bl)"></i> Official Log Book</h3><div class="ca"><button class="tbtn tbtn-p tbtn-sm"><i class="fa-solid fa-plus"></i> New Entry</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="olb">Log Entries</button>
<button class="tb" data-action="stab" data-tabgroup="olb">New Entry</button>
<button class="tb" data-action="stab" data-tabgroup="olb">Births, Deaths & Discipline</button>
<button class="tb" data-action="stab" data-tabgroup="olb">Stowaways & Castaways</button>
<button class="tb" data-action="stab" data-tabgroup="olb">Monthly Summary</button>
</div>
<div class="tp active" id="olb-0">
<h4 style="margin-bottom:10px"><i class="fa-solid fa-book" style="color:var(--bl)"></i> Official Log Book — Part I (Deck)</h4>
<div class="info-bar" style="background:#E3F2FD;border-color:#1565C0"><i class="fa-solid fa-gavel" style="color:#0D47A1"></i> <strong>Merchant Shipping Act / Flag State Requirements:</strong> The Official Log Book is a legal document. All entries must be signed by the Master and witnessed. Entries cannot be altered — corrections must be made by new entries referencing the original.</div>

<div class="form-row" style="margin-top:12px">
<div class="fi"><label>Filter by Category</label><select><option>All Entries</option><option>Arrivals & Departures</option><option>Crew Changes</option><option>Births, Deaths & Illness</option><option>Discipline & Misconduct</option><option>Casualties & Incidents</option><option>Drills & Musters</option><option>Official Inspections</option><option>General Entries</option></select></div>
<div class="fi"><label>Date Range</label><input type="date" value="2026-06-01"></div>
<div class="fi"><label>To</label><input type="date" value="2026-06-06"></div>
</div>

<table class="tbl" style="margin-top:12px">
<tr><th>Entry No.</th><th>Date/Time</th><th>Category</th><th>Entry</th><th>Signed By</th><th>Witnessed</th></tr>
<tr><td style="font-weight:600">OLB/2026/247</td><td>06 Jun 09:00</td><td><span class="b bl">Arrival</span></td><td>Arrived Singapore anchorage. Anchor down pos 01°18.2'N 103°47.5'E. Pilot disembarked 0845. Draft F: 12.2m A: 12.8m. All fast.</td><td>Master</td><td>C/O</td></tr>
<tr><td style="font-weight:600">OLB/2026/246</td><td>05 Jun 22:00</td><td><span class="b gn">Drill</span></td><td>Fire drill conducted as per SOLAS. All crew mustered. Fire party deployed to simulated fire in galley. Time to muster: 3 min 45 sec. Satisfactory.</td><td>Master</td><td>C/O, C/E</td></tr>
<tr><td style="font-weight:600">OLB/2026/245</td><td>04 Jun 06:15</td><td><span class="b bl">Departure</span></td><td>Departed Port Klang berth WW4. Pilot onboard 0545, lines let go 0600, pilot disembarked 0615. Draft F: 11.8m A: 12.5m. Bound Singapore.</td><td>Master</td><td>C/O</td></tr>
<tr><td style="font-weight:600">OLB/2026/244</td><td>03 Jun 14:00</td><td><span class="b yl">Crew</span></td><td>2/E M. Hassan signed on articles. CDC No. IND/CDC/2024/45678. Replacing 2/E J. Park (contract completed). Familiarization started.</td><td>Master</td><td>C/O</td></tr>
<tr><td style="font-weight:600">OLB/2026/243</td><td>03 Jun 14:00</td><td><span class="b yl">Crew</span></td><td>2/E J. Park signed off articles. Contract completed. Repatriation arranged via KUL-ICN. Service: satisfactory.</td><td>Master</td><td>C/O</td></tr>
<tr><td style="font-weight:600">OLB/2026/242</td><td>01 Jun 12:00</td><td><span class="b">General</span></td><td>Clocks advanced 1 hour to UTC+8. Ship's time now Singapore Time. Crew notified.</td><td>Master</td><td>C/O</td></tr>
</table>
<div style="display:flex;gap:8px;margin-top:12px">
<button class="tbtn tbtn-s"><i class="fa-solid fa-print"></i> Print Log</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-file-pdf"></i> Export for Flag State</button>
</div>
</div>
<div class="tp" id="olb-1">
<h4 style="margin-bottom:10px">Create New Official Log Entry</h4>
<div class="form-row">
<div class="fi"><label>Entry Number</label><input type="text" value="OLB/2026/248" readonly style="background:#f5f5f5"></div>
<div class="fi"><label>Date <span class="req">*</span></label><input type="date" value="2026-06-06"></div>
<div class="fi"><label>Time <span class="req">*</span></label><input type="time" value="12:00"></div>
</div>
<div class="form-row">
<div class="fi"><label>Category <span class="req">*</span></label><select>
<option>Select category...</option>
<option>Arrival at Port / Anchorage</option>
<option>Departure from Port / Anchorage</option>
<option>Crew Sign On Articles</option>
<option>Crew Sign Off Articles</option>
<option>Birth on Board</option>
<option>Death on Board</option>
<option>Illness / Injury</option>
<option>Discipline / Misconduct</option>
<option>Casualty / Incident</option>
<option>Drill / Muster Conducted</option>
<option>Official Inspection (PSC/Flag/Class)</option>
<option>Stowaway Found</option>
<option>Castaway / Rescue at Sea</option>
<option>Change of Master</option>
<option>Time Zone Change</option>
<option>Protest — Weather / Cargo</option>
<option>General Entry</option>
</select></div>
<div class="fi"><label>Position (if applicable)</label><input type="text" placeholder="e.g., 01°18.2'N 103°47.5'E"></div>
</div>
<div class="form-row">
<div class="fi" style="grid-column:1/-1"><label>Entry Text <span class="req">*</span></label><textarea rows="5" placeholder="Provide full details of the event. Include names, times, positions, draft readings, and all relevant particulars. This is a legal document — be precise and factual."></textarea></div>
</div>
<div class="form-row">
<div class="fi"><label>Draft Forward (m)</label><input type="number" step="0.1" placeholder="e.g., 12.2"></div>
<div class="fi"><label>Draft Aft (m)</label><input type="number" step="0.1" placeholder="e.g., 12.8"></div>
<div class="fi"><label>Weather</label><select><option>Fair</option><option>Overcast</option><option>Rain</option><option>Rough Seas</option><option>Fog</option><option>Storm</option></select></div>
</div>
<div class="form-row">
<div class="fi"><label>Witnessed By <span class="req">*</span></label><select><option>C/O S. Raghavan</option><option>2/O K. Tanaka</option><option>3/O R. Fernandez</option><option>C/E P. Rajendra</option></select></div>
<div class="fi"><label>Attachments</label><input type="file" style="font-size:12px"></div>
</div>
<div style="display:flex;gap:8px;margin-top:12px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Sign & Record Entry</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-save"></i> Save Draft</button>
</div>
</div>
<div class="tp" id="olb-2">
<h4 style="margin-bottom:10px">Special Entries — Births, Deaths & Disciplinary</h4>
<div class="info-bar" style="background:#FFF3E0;border-color:#EF6C00"><i class="fa-solid fa-exclamation-triangle" style="color:#E65100"></i> <strong>Legal Requirement:</strong> These entries have specific statutory requirements. Deaths must be reported to Flag State immediately. Disciplinary entries must include the crew member's right to reply. All must be witnessed by an officer.</div>

<h4 style="margin-top:14px">Deaths & Serious Illness</h4>
<table class="tbl">
<tr><th>Date</th><th>Type</th><th>Person</th><th>Details</th><th>Reported To</th><th>Entry Ref</th></tr>
<tr><td colspan="6" style="text-align:center;color:var(--text2);padding:20px">No entries in current voyage period.</td></tr>
</table>

<h4 style="margin-top:16px">Disciplinary Entries</h4>
<table class="tbl">
<tr><th>Date</th><th>Crew Member</th><th>Offence</th><th>Master's Record</th><th>Crew Reply</th><th>Action</th><th>Entry Ref</th></tr>
<tr><td colspan="7" style="text-align:center;color:var(--text2);padding:20px">No disciplinary entries in current voyage period.</td></tr>
</table>

<h4 style="margin-top:16px">Record Special Entry</h4>
<div class="form-row">
<div class="fi"><label>Type <span class="req">*</span></label><select><option>Select...</option><option>Birth on Board</option><option>Death on Board</option><option>Serious Illness</option><option>Misconduct — Absence without Leave</option><option>Misconduct — Insubordination</option><option>Misconduct — Intoxication</option><option>Misconduct — Damage to Property</option><option>Misconduct — Other</option></select></div>
<div class="fi"><label>Crew Member <span class="req">*</span></label><select><option>Select crew member...</option><option>C/O S. Raghavan</option><option>2/O K. Tanaka</option><option>3/O R. Fernandez</option><option>C/E P. Rajendra</option><option>2/E M. Hassan</option><option>3/E A. Petrov</option><option>Bosun B. Osei</option></select></div>
<div class="fi"><label>Date/Time</label><input type="datetime-local"></div>
</div>
<div class="form-row">
<div class="fi" style="grid-column:1/-1"><label>Master's Statement <span class="req">*</span></label><textarea rows="3" placeholder="Detailed factual account of the event..."></textarea></div>
</div>
<div class="form-row">
<div class="fi" style="grid-column:1/-1"><label>Crew Member's Reply (right to respond)</label><textarea rows="3" placeholder="Crew member's statement in response. They have the right to add their own account."></textarea></div>
</div>
<div class="form-row">
<div class="fi"><label>Witnessed By</label><select><option>C/O S. Raghavan</option><option>2/O K. Tanaka</option></select></div>
<div class="fi"><label>Action Taken</label><select><option>Verbal Warning</option><option>Written Warning</option><option>Logged in OLB</option><option>Referred to Company</option><option>Wages Deduction</option><option>Repatriation</option></select></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Record Special Entry</button>
</div>
<div class="tp" id="olb-3">
<h4 style="margin-bottom:10px">Stowaways & Castaways / Rescued Persons</h4>
<div class="info-bar" style="background:#E3F2FD;border-color:#1565C0"><i class="fa-solid fa-gavel" style="color:#0D47A1"></i> <strong>IMO FAL Convention / SOLAS:</strong> All stowaways found and persons rescued at sea must be recorded in the Official Log Book. Immediate notification required to Flag State, P&I Club, and next port authorities.</div>

<h4 style="margin-top:14px">Stowaway Records</h4>
<table class="tbl">
<tr><th>Date Found</th><th>Name</th><th>Nationality</th><th>Location Found</th><th>Disembarked</th><th>Authorities Notified</th><th>Entry Ref</th></tr>
<tr><td colspan="7" style="text-align:center;color:var(--text2);padding:20px">No stowaway incidents recorded.</td></tr>
</table>

<h4 style="margin-top:16px">Persons Rescued at Sea</h4>
<table class="tbl">
<tr><th>Date</th><th>Position</th><th>Persons</th><th>Circumstances</th><th>Condition</th><th>Handed Over To</th><th>Entry Ref</th></tr>
<tr><td colspan="7" style="text-align:center;color:var(--text2);padding:20px">No rescue at sea incidents recorded.</td></tr>
</table>
</div>
<div class="tp" id="olb-4">
<h4 style="margin-bottom:10px">Monthly Entry Summary — June 2026</h4>
<div class="form-row">
<div class="fi"><label>Month</label><select><option selected>June 2026</option><option>May 2026</option><option>April 2026</option><option>March 2026</option></select></div>
</div>
<table class="tbl" style="margin-top:12px">
<tr><th>Category</th><th>Count</th><th>Last Entry</th></tr>
<tr><td>Arrivals / Departures</td><td>4</td><td>06 Jun — Arrival Singapore</td></tr>
<tr><td>Crew Changes</td><td>2</td><td>03 Jun — 2/E sign on/off</td></tr>
<tr><td>Drills & Musters</td><td>3</td><td>05 Jun — Fire drill</td></tr>
<tr><td>Time Zone Changes</td><td>1</td><td>01 Jun — UTC+8</td></tr>
<tr><td>General Entries</td><td>2</td><td>Various</td></tr>
<tr><td>Disciplinary</td><td>0</td><td>—</td></tr>
<tr><td>Deaths / Births</td><td>0</td><td>—</td></tr>
<tr><td>Stowaways / Castaways</td><td>0</td><td>—</td></tr>
<tr style="font-weight:600;background:#E3F2FD"><td>Total Entries</td><td>12</td><td></td></tr>
</table>
<div style="display:flex;gap:8px;margin-top:12px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Submit Monthly Log to Shore</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-print"></i> Print Monthly Summary</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-file-pdf"></i> Export Full Log (PDF)</button>
</div>
</div>
</div>
</div>

<div class="screen" id="s-orders">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-scroll" style="color:var(--bl)"></i> Master's Standing Orders</h3><div class="ca"><button class="tbtn tbtn-p tbtn-sm"><i class="fa-solid fa-pen"></i> Night Order</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="ord">Standing Orders</button>
<button class="tb" data-action="stab" data-tabgroup="ord">Night Orders</button>
<button class="tb" data-action="stab" data-tabgroup="ord">Issue Night Order</button>
<button class="tb" data-action="stab" data-tabgroup="ord">Order History</button>
</div>
<div class="tp active" id="ord-0">
<h4 style="margin-bottom:12px">Master's Standing Orders — Current</h4>
<div class="info-bar" style="background:#E3F2FD;border-color:#0F2C5A"><i class="fa-solid fa-scroll" style="color:#06122B"></i> Standing orders must be read and signed by all watchkeeping officers. Updated: Jun 1, 2026.</div>
<table class="tbl">
<tr><th>Section</th><th>Subject</th><th>Last Updated</th><th>Read By All</th><th>Action</th></tr>
<tr><td>1</td><td>General Navigation Orders</td><td>Jun 1</td><td><span class="b gn">Yes</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>2</td><td>Restricted Waters & Traffic Separation</td><td>Jun 1</td><td><span class="b gn">Yes</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>3</td><td>Heavy Weather Precautions</td><td>Jun 1</td><td><span class="b gn">Yes</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>4</td><td>Cargo Operations</td><td>Jun 1</td><td><span class="b gn">Yes</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>5</td><td>Engine Room Orders</td><td>Jun 1</td><td><span class="b gn">Yes</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>6</td><td>Anchoring & Mooring</td><td>Jun 1</td><td><span class="b gn">Yes</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>7</td><td>Emergency Procedures</td><td>Jun 1</td><td><span class="b gn">Yes</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
<div class="tp" id="ord-1">
<h4 style="margin-bottom:12px">Current Night Order — Jun 3, 2026</h4>
<div class="card" style="margin:0;border:2px solid var(--brand);padding:16px">
<h4 style="color:var(--brand);margin-bottom:10px"><i class="fa-solid fa-moon"></i> Night Order #V14-003</h4>
<div style="font-size:13px;line-height:1.8">
<p><strong>Voyage:</strong> V-2026/14 — Jebel Ali to Fujairah OPL</p>
<p><strong>Expected Position at 0600:</strong> Approaching Fujairah OPL</p>
<p><strong>Course:</strong> 145°T | <strong>Speed:</strong> 12 kts | <strong>UKC Min:</strong> 15m</p>
<p style="margin-top:10px"><strong>Special Instructions:</strong></p>
<p>1. Maintain sharp lookout for small craft and fishing vessels — heavy traffic area.</p>
<p>2. Call me when Fujairah VTS is raised on VHF Ch 16 / Ch 10.</p>
<p>3. Call me for any vessel within 5 NM CPA.</p>
<p>4. Reduce speed to 8 kts when within 10 NM of pilot boarding ground.</p>
<p>5. Call C/E at 0400 for engine standby preparation.</p>
<p>6. Have anchoring equipment ready by 0500.</p>
<p style="margin-top:10px"><strong>Weather Forecast:</strong> Wind S 10-15 kts, sea slight, visibility good.</p>
<p style="margin-top:10px"><strong>Signed:</strong> Capt. V. Mehta, Master</p>
</div>
<div style="margin-top:12px;border-top:1px solid var(--border);padding-top:10px">
<table class="tbl">
<tr><th>Officer</th><th>Read</th><th>Time</th></tr>
<tr><td>C/O Raghavan</td><td><span class="b gn">Read & Signed</span></td><td>Jun 3, 1830</td></tr>
<tr><td>2/O Tanaka</td><td><span class="b gn">Read & Signed</span></td><td>Jun 3, 1900</td></tr>
<tr><td>3/O Fernandez</td><td><span class="b gn">Read & Signed</span></td><td>Jun 3, 1845</td></tr>
</table>
</div>
</div>
</div>
<div class="tp" id="ord-2">
<h4 style="margin-bottom:12px">Issue New Night Order</h4>
<div class="form-row">
<div class="fi"><label>Date</label><input type="date" value="2026-06-04"></div>
<div class="fi"><label>Night Order #</label><input type="text" value="V14-004"></div>
<div class="fi"><label>Voyage</label><input type="text" value="V-2026/14"></div>
</div>
<div class="form-row">
<div class="fi"><label>Expected Position at 0600</label><input type="text" placeholder="e.g., Alongside Fujairah Berth A-3"></div>
<div class="fi"><label>Course</label><input type="text" placeholder="e.g., N/A (alongside)"></div>
<div class="fi"><label>Speed</label><input type="text" placeholder="e.g., N/A"></div>
<div class="fi"><label>UKC Min (m)</label><input type="number" step="0.1" placeholder="e.g., 2.5"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Special Instructions</label><textarea rows="6" placeholder="1. [Instruction]
2. [Instruction]
3. Call Master if...
4. ..."></textarea></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Weather Forecast</label><textarea placeholder="Wind, sea state, visibility, tidal info..."></textarea></div></div>
<div style="display:flex;gap:8px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-file-signature"></i> Issue Night Order</button>
<button class="tbtn tbtn-s">Save Draft</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-print"></i> Print</button>
</div>
</div>
<div class="tp" id="ord-3">
<h4 style="margin-bottom:12px">Night Order History</h4>
<table class="tbl">
<tr><th>Date</th><th>Order #</th><th>Key Instructions</th><th>Read by All</th><th>Action</th></tr>
<tr><td>Jun 3</td><td>V14-003</td><td>Approach Fujairah, sharp lookout, call at 5NM CPA</td><td><span class="b gn">Yes</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Jun 2</td><td>V14-002</td><td>Departure Jebel Ali, TSS crossing</td><td><span class="b gn">Yes</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Jun 1</td><td>V14-001</td><td>In port — cargo watch, gangway security</td><td><span class="b gn">Yes</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
</div>
</div>

<div class="screen" id="s-marpol">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-leaf" style="color:var(--gn)"></i> MARPOL / Environmental Logs</h3><div class="ca"><button class="tbtn tbtn-g tbtn-sm"><i class="fa-solid fa-leaf"></i> Compliance Report</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="mrp">Oil Record Book</button>
<button class="tb" data-action="stab" data-tabgroup="mrp">Garbage Record</button>
<button class="tb" data-action="stab" data-tabgroup="mrp">Ballast Water</button>
<button class="tb" data-action="stab" data-tabgroup="mrp">MARPOL Compliance</button>
</div>
<div class="tp active" id="mrp-0">
<h4 style="margin-bottom:12px">Oil Record Book (ORB) — Part I & II</h4>
<div class="info-bar" style="background:#E8F5E9;border-color:#4CAF50"><i class="fa-solid fa-leaf" style="color:#2E7D32"></i> ORB is a mandatory document under MARPOL Annex I. All oil operations must be recorded immediately.</div>
<table class="tbl">
<tr><th>Date</th><th>Code</th><th>Operation</th><th>Details</th><th>Signed By</th><th>Action</th></tr>
<tr><td>Jun 3</td><td>C.12.1</td><td>Bilge water transfer to holding tank</td><td>1.2 m³ from ER bilge to slop tank</td><td>C/E</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Jun 2</td><td>D.15</td><td>OWS operation</td><td>0.8 m³ processed through OWS. Discharge <15ppm confirmed.</td><td>C/E</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Jun 1</td><td>C.11.3</td><td>Fuel oil transfer</td><td>Transfer HFO from storage to settling tank — 25 MT</td><td>2/E</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>

<h4 style="margin-top:16px">New ORB Entry</h4>
<div class="form-row">
<div class="fi"><label>Date & Time</label><input type="datetime-local"></div>
<div class="fi"><label>ORB Code</label><select><option>C.11 — Fuel Oil Transfer</option><option>C.12 — Bilge Water</option><option>D.13 — Oily Water Separator</option><option>D.14 — Sludge Disposal</option><option>D.15 — OWS Discharge</option><option>I — Ballast/Cleaning (Part II)</option><option>J — Cargo Loading</option><option>K — Cargo Transfer</option></select></div>
<div class="fi"><label>Operation Description</label><input type="text" placeholder="Brief description"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Details</label><textarea placeholder="Full details of the oil operation including quantities, tank numbers, and disposal method..."></textarea></div></div>
<div class="form-row">
<div class="fi"><label>Quantity (m³ or MT)</label><input type="number" step="0.1"></div>
<div class="fi"><label>Signed By</label><select><option>C/E Rajendra</option><option>2/E Hassan</option><option>3/E Petrov</option></select></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Record Entry</button>
</div>
<div class="tp" id="mrp-1">
<h4 style="margin-bottom:12px">Garbage Record Book (GRB)</h4>
<table class="tbl">
<tr><th>Date</th><th>Category</th><th>Description</th><th>Quantity</th><th>Disposal Method</th><th>Action</th></tr>
<tr><td>Jun 2</td><td>A — Plastics</td><td>Domestic plastic waste</td><td>0.3 m³</td><td>Retained on board</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Jun 2</td><td>C — Domestic waste</td><td>Food waste, paper</td><td>0.5 m³</td><td>Landed to reception — Jebel Ali</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Jun 2</td><td>F — Operational waste</td><td>Oily rags, filters</td><td>0.2 m³</td><td>Landed to reception — Jebel Ali</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>

<h4 style="margin-top:16px">New Garbage Record Entry</h4>
<div class="form-row">
<div class="fi"><label>Date</label><input type="date" value="2026-06-03"></div>
<div class="fi"><label>Category</label><select><option>A — Plastics</option><option>B — Food waste</option><option>C — Domestic waste</option><option>D — Cooking oil</option><option>E — Incinerator ash</option><option>F — Operational waste</option><option>I — E-waste</option><option>J — Cargo residues (HME)</option></select></div>
<div class="fi"><label>Quantity (m³)</label><input type="number" step="0.01"></div>
<div class="fi"><label>Disposal Method</label><select><option>Landed to port reception</option><option>Retained on board</option><option>Discharged to sea (permitted)</option><option>Incinerated</option></select></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Record Entry</button>
</div>
<div class="tp" id="mrp-2">
<h4 style="margin-bottom:12px">Ballast Water Management</h4>
<div class="info-bar" style="background:#E3F2FD;border-color:#0F2C5A"><i class="fa-solid fa-water" style="color:#06122B"></i> <strong>BWM Convention:</strong> BWMS Type: UV Treatment System | Status: Operational | Last Performance Test: May 15, 2026</div>
<table class="tbl">
<tr><th>Date</th><th>Operation</th><th>Tank</th><th>Volume (m³)</th><th>Position</th><th>Method</th><th>Action</th></tr>
<tr><td>Jun 2</td><td>De-ballasting</td><td>WBT 2P, 2S</td><td>5,200</td><td>Jebel Ali berth</td><td>BWMS Treated</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>May 28</td><td>Ballasting</td><td>WBT 1P, 1S, 2P, 2S</td><td>12,500</td><td>24°55'N 54°58'E</td><td>BWMS Treated</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>

<h4 style="margin-top:16px">Record Ballast Operation</h4>
<div class="form-row">
<div class="fi"><label>Operation</label><select><option>Ballasting</option><option>De-ballasting</option><option>Internal Transfer</option><option>Exchange (Sequential)</option><option>Exchange (Flow-through)</option></select></div>
<div class="fi"><label>Tanks</label><input type="text" placeholder="e.g., WBT 1P, 1S"></div>
<div class="fi"><label>Volume (m³)</label><input type="number"></div>
<div class="fi"><label>Position</label><input type="text" placeholder="Lat/Lon or Port name"></div>
</div>
<div class="form-row">
<div class="fi"><label>Treatment Method</label><select><option>BWMS — UV Treatment</option><option>Exchange — Sequential</option><option>Exchange — Flow-through</option><option>Port Reception</option></select></div>
<div class="fi"><label>BWMS Status</label><select><option>Operational — Treated</option><option>Bypass — Approval Required</option></select></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Record Entry</button>
</div>
<div class="tp" id="mrp-3">
<h4 style="margin-bottom:12px">MARPOL Compliance Summary</h4>
<table class="tbl">
<tr><th>MARPOL Annex</th><th>Subject</th><th>Status</th><th>Last Audit</th><th>Notes</th></tr>
<tr><td>Annex I</td><td>Oil Pollution Prevention</td><td><span class="b gn">Compliant</span></td><td>May 2026</td><td>ORB current, OWS operational, IOPP valid</td></tr>
<tr><td>Annex II</td><td>Noxious Liquid Substances</td><td><span class="b gy">N/A</span></td><td>—</td><td>Not carrying NLS cargo</td></tr>
<tr><td>Annex IV</td><td>Sewage</td><td><span class="b gn">Compliant</span></td><td>May 2026</td><td>STP operational</td></tr>
<tr><td>Annex V</td><td>Garbage</td><td><span class="b gn">Compliant</span></td><td>May 2026</td><td>GRB current, GMP posted</td></tr>
<tr><td>Annex VI</td><td>Air Pollution</td><td><span class="b gn">Compliant</span></td><td>May 2026</td><td>IAPP valid, fuel 0.5% S compliant</td></tr>
<tr><td>BWM Conv.</td><td>Ballast Water</td><td><span class="b gn">Compliant</span></td><td>May 2026</td><td>BWMS operational, BWM cert valid</td></tr>
</table>
</div>
</div>
</div>

<div class="screen" id="s-medical">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-kit-medical" style="color:var(--pk)"></i> Medical Log & Inventory</h3><div class="ca"><button class="tbtn tbtn-p tbtn-sm"><i class="fa-solid fa-plus"></i> Record Case</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="med">Medical Cases</button>
<button class="tb" data-action="stab" data-tabgroup="med">Medical Chest</button>
<button class="tb" data-action="stab" data-tabgroup="med">Record Treatment</button>
<button class="tb" data-action="stab" data-tabgroup="med">Telemedicine</button>
</div>
<div class="tp active" id="med-0">
<h4 style="margin-bottom:12px">Active Medical Cases</h4>
<div class="info-bar" style="background:#E8F5E9;border-color:#4CAF50"><i class="fa-solid fa-kit-medical" style="color:#2E7D32"></i> No active medical cases. All crew medically fit for duty.</div>
<table class="tbl">
<tr><th>Date</th><th>Crew</th><th>Complaint</th><th>Treatment</th><th>Status</th><th>Action</th></tr>
<tr><td>May 20</td><td>AB Singh</td><td>Minor cut — left hand</td><td>Cleaned, dressed, tetanus check</td><td><span class="b gn">Resolved</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Apr 10</td><td>OS Alam</td><td>Headache / seasickness</td><td>Medication administered</td><td><span class="b gn">Resolved</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>

<h4 style="margin-top:16px">Quick Medical Action</h4>
<div class="form-row"><div class="fi"><label>Crew</label><select><option>Select crew member...</option></select></div>
<div class="fi"><label>Action</label><select><option>Record New Case</option><option>Follow-up Previous Case</option><option>Request Telemedicine</option><option>Order Medical Supplies</option></select></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-kit-medical"></i> Proceed</button>
</div>
<div class="tp" id="med-1">
<h4 style="margin-bottom:12px">Medical Chest Inventory</h4>
<div class="info-bar" style="background:#FFF3E0;border-color:#FF9800"><i class="fa-solid fa-exclamation-triangle" style="color:#E65100"></i> <strong>Next quarterly check due Jun 5.</strong> Medical chest contents per MLC 2006 Guideline B4.1.1.</div>
<table class="tbl">
<tr><th>Category</th><th>Items</th><th>Status</th><th>Expiring</th><th>Action</th></tr>
<tr><td>Medicines — Analgesics</td><td>Paracetamol, Ibuprofen, Morphine</td><td><span class="b gn">Adequate</span></td><td>0</td><td><button class="tbtn tbtn-s tbtn-sm">Detail</button></td></tr>
<tr><td>Medicines — Antibiotics</td><td>Amoxicillin, Ciprofloxacin</td><td><span class="b gn">Adequate</span></td><td>0</td><td><button class="tbtn tbtn-s tbtn-sm">Detail</button></td></tr>
<tr><td>Wound Care</td><td>Bandages, sutures, dressings</td><td><span class="b gn">Adequate</span></td><td>0</td><td><button class="tbtn tbtn-s tbtn-sm">Detail</button></td></tr>
<tr><td>Resuscitation Equipment</td><td>AED, oxygen, bag-valve mask</td><td><span class="b gn">Operational</span></td><td>0</td><td><button class="tbtn tbtn-s tbtn-sm">Detail</button></td></tr>
<tr><td>Immobilization</td><td>Stretcher, neck collar, splints</td><td><span class="b gn">Good</span></td><td>0</td><td><button class="tbtn tbtn-s tbtn-sm">Detail</button></td></tr>
</table>

<h4 style="margin-top:16px">Request Medical Supplies</h4>
<div class="form-row">
<div class="fi"><label>Item</label><input type="text" placeholder="e.g., Amoxicillin 500mg"></div>
<div class="fi"><label>Quantity</label><input type="number" placeholder="e.g., 2 boxes"></div>
<div class="fi"><label>Priority</label><select><option>Routine — Next Port</option><option>Urgent — ASAP</option><option>Emergency</option></select></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Request from Shore</button>
</div>
<div class="tp" id="med-2">
<h4 style="margin-bottom:12px">Record Medical Treatment</h4>
<div class="form-row">
<div class="fi"><label>Date & Time</label><input type="datetime-local"></div>
<div class="fi"><label>Crew Member</label><select><option>Select crew...</option><option>Capt. V. Mehta</option><option>C/O S. Raghavan</option><option>2/O K. Tanaka</option><option>3/O R. Fernandez</option><option>AB Singh</option><option>AB Mendoza</option><option>Bosun Osei</option></select></div>
<div class="fi"><label>Case Type</label><select><option>Illness</option><option>Injury — Work Related</option><option>Injury — Non-Work</option><option>Dental</option><option>Skin Condition</option><option>Mental Health</option><option>Seasickness</option><option>Other</option></select></div>
</div>
<div class="form-row">
<div class="fi"><label>Complaint / Symptoms</label><input type="text" placeholder="Describe symptoms..."></div>
<div class="fi"><label>Severity</label><select><option>Minor</option><option>Moderate</option><option>Serious</option><option>Critical — Evacuate</option></select></div>
<div class="fi"><label>Fit for Duty?</label><select><option>Yes — Full Duty</option><option>Yes — Light Duty</option><option>No — Off Duty</option><option>Medical Evacuation Required</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Treatment Given</label><textarea placeholder="Describe treatment provided..."></textarea></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Medication Administered</label><textarea placeholder="List medications, dosage, frequency..."></textarea></div></div>
<div class="form-row"><div class="fi"><label>Follow-up Required?</label><select><option>No</option><option>Yes — On Board</option><option>Yes — Shore Medical Facility</option></select></div>
<div class="fi"><label>Telemedicine Consulted?</label><select><option>No</option><option>Yes</option><option>Pending</option></select></div></div>
<div style="display:flex;gap:8px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Save Record</button>
<button class="tbtn tbtn-d"><i class="fa-solid fa-phone"></i> Request Telemedicine</button>
<button class="tbtn tbtn-s">Notify Shore Office</button>
</div>
</div>
<div class="tp" id="med-3">
<h4 style="margin-bottom:12px">Telemedicine Consultation Log</h4>
<table class="tbl">
<tr><th>Date</th><th>Crew</th><th>Issue</th><th>Doctor</th><th>Advice</th><th>Outcome</th></tr>
<tr><td>Apr 10</td><td>OS Alam</td><td>Persistent headaches</td><td>Dr. Patel — TMAS</td><td>Rest, hydration, monitor. Evacuate if worsens.</td><td><span class="b gn">Resolved</span></td></tr>
</table>

<h4 style="margin-top:16px">Request Telemedicine Consultation</h4>
<div class="form-row">
<div class="fi"><label>Patient</label><select><option>Select crew...</option></select></div>
<div class="fi"><label>Urgency</label><select><option>Routine</option><option>Urgent</option><option>Emergency</option></select></div>
<div class="fi"><label>Preferred Time</label><input type="datetime-local"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Symptoms / Case Summary</label><textarea placeholder="Describe the case for the telemedicine doctor..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-phone"></i> Request Consultation</button>
</div>
</div>
</div>

<div class="screen" id="s-welfare">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-heart" style="color:var(--pk)"></i> Crew Welfare & Recreation</h3><div class="ca"><button class="tbtn tbtn-s tbtn-sm"><i class="fa-solid fa-plus"></i> Record</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="wlf">Welfare Overview</button>
<button class="tb" data-action="stab" data-tabgroup="wlf">Activities Log</button>
<button class="tb" data-action="stab" data-tabgroup="wlf">Ship's Fund</button>
<button class="tb" data-action="stab" data-tabgroup="wlf">Welfare Requests</button>
</div>
<div class="tp active" id="wlf-0">
<div class="info-bar" style="background:#FCE4EC;border-color:#EC407A"><i class="fa-solid fa-heart" style="color:#AD1457"></i> <strong>MLC 2006 Standard A4.4:</strong> Recreational facilities, mail services, shore leave, and internet access must be provided to all seafarers.</div>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:14px;margin-bottom:16px">
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--gn)">Good</div><div style="font-size:11px;color:var(--text2)">Crew Morale</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--bl)">$1,250</div><div style="font-size:11px;color:var(--text2)">Ship's Fund Balance</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--gn)">Yes</div><div style="font-size:11px;color:var(--text2)">Internet Available</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--gn)">Yes</div><div style="font-size:11px;color:var(--text2)">Shore Leave (Fujairah)</div></div>
</div>
<h4>Welfare Facilities Status</h4>
<table class="tbl">
<tr><th>Facility</th><th>Status</th><th>Notes</th></tr>
<tr><td>Crew Recreation Room</td><td><span class="b gn">Operational</span></td><td>TV, DVD, books, games available</td></tr>
<tr><td>Gym / Exercise</td><td><span class="b gn">Operational</span></td><td>Treadmill, weights, bench</td></tr>
<tr><td>Internet / Wi-Fi</td><td><span class="b gn">Available</span></td><td>250 MB/month per crew (company policy)</td></tr>
<tr><td>Laundry</td><td><span class="b gn">Operational</span></td><td>2 washing machines, 1 dryer</td></tr>
<tr><td>Library</td><td><span class="b gn">Available</span></td><td>Books updated Apr 2026</td></tr>
</table>
</div>
<div class="tp" id="wlf-1">
<h4 style="margin-bottom:12px">Welfare Activities Log</h4>
<table class="tbl">
<tr><th>Date</th><th>Activity</th><th>Participants</th><th>Notes</th></tr>
<tr><td>Jun 1</td><td>BBQ on deck (Sunday)</td><td>All crew — 24</td><td>Good turnout, positive feedback</td></tr>
<tr><td>May 25</td><td>Movie night</td><td>18</td><td>Crew recreation room</td></tr>
<tr><td>May 20</td><td>Cricket match (in port)</td><td>14</td><td>Shore leave activity at Jebel Ali</td></tr>
</table>

<h4 style="margin-top:16px">Record Activity</h4>
<div class="form-row">
<div class="fi"><label>Activity</label><input type="text" placeholder="e.g., BBQ, movie night, sports"></div>
<div class="fi"><label>Date</label><input type="date" value="2026-06-03"></div>
<div class="fi"><label>Participants</label><input type="number" placeholder="Number"></div>
<div class="fi"><label>Cost from Ship's Fund</label><input type="number" step="0.01" placeholder="USD"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Notes</label><textarea placeholder="Activity details and crew feedback..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Record Activity</button>
</div>
<div class="tp" id="wlf-2">
<h4 style="margin-bottom:12px">Ship's Welfare Fund</h4>
<table class="tbl">
<tr><th>Date</th><th>Description</th><th>Credit</th><th>Debit</th><th>Balance</th></tr>
<tr><td>Jun 1</td><td>Monthly company contribution</td><td>$500</td><td>—</td><td>$1,250</td></tr>
<tr><td>Jun 1</td><td>BBQ supplies</td><td>—</td><td>$120</td><td>$750</td></tr>
<tr><td>May 25</td><td>Movie night snacks</td><td>—</td><td>$30</td><td>$870</td></tr>
<tr><td>May 1</td><td>Monthly company contribution</td><td>$500</td><td>—</td><td>$900</td></tr>
</table>

<h4 style="margin-top:16px">Record Fund Transaction</h4>
<div class="form-row">
<div class="fi"><label>Date</label><input type="date" value="2026-06-03"></div>
<div class="fi"><label>Type</label><select><option>Expense</option><option>Company Contribution</option><option>Crew Contribution</option></select></div>
<div class="fi"><label>Amount (USD)</label><input type="number" step="0.01"></div>
<div class="fi"><label>Description</label><input type="text" placeholder="e.g., BBQ supplies"></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Record Transaction</button>
</div>
<div class="tp" id="wlf-3">
<h4 style="margin-bottom:12px">Crew Welfare Requests</h4>
<table class="tbl">
<tr><th>Date</th><th>From</th><th>Request</th><th>Status</th><th>Action</th></tr>
<tr><td>Jun 2</td><td>Bosun Osei</td><td>Request additional Wi-Fi data for family video calls</td><td><span class="b yl">Pending</span></td><td><button class="tbtn tbtn-p tbtn-sm">Review</button></td></tr>
<tr><td>May 28</td><td>Cook Reyes</td><td>Request new recipes and ingredients from next port</td><td><span class="b gn">Approved</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>

<h4 style="margin-top:16px">Process Welfare Request</h4>
<div class="form-row">
<div class="fi"><label>Request</label><select><option>Bosun Osei — Additional Wi-Fi data</option></select></div>
<div class="fi"><label>Decision</label><select><option>Approved</option><option>Approved — Modified</option><option>Denied — Explain Below</option><option>Forwarded to Shore</option></select></div>
<div class="fi"><label>Cost (if any)</label><input type="number" step="0.01" placeholder="USD"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Master's Remarks</label><textarea placeholder="Your decision and reasoning..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-check"></i> Process Request</button>
</div>
</div>
</div>

<div class="screen" id="s-grievance">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-comments" style="color:var(--yl)"></i> Crew Grievance Handling</h3><div class="ca"><button class="tbtn tbtn-p tbtn-sm"><i class="fa-solid fa-plus"></i> File Grievance</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="grv">Active Grievances</button>
<button class="tb" data-action="stab" data-tabgroup="grv">File Grievance</button>
<button class="tb" data-action="stab" data-tabgroup="grv">Resolution Log</button>
<button class="tb" data-action="stab" data-tabgroup="grv">MLC Requirements</button>
</div>
<div class="tp active" id="grv-0">
<div class="info-bar" style="background:#E8F5E9;border-color:#4CAF50"><i class="fa-solid fa-check-circle" style="color:#2E7D32"></i> No active grievances. All previous grievances resolved satisfactorily.</div>
<table class="tbl">
<tr><th>Ref</th><th>Date</th><th>From</th><th>Category</th><th>Summary</th><th>Status</th><th>Action</th></tr>
<tr><td>GRV-03</td><td>Apr 15</td><td>Confidential</td><td>Working Hours</td><td>Request for more equitable overtime distribution</td><td><span class="b gn">Resolved</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>GRV-02</td><td>Mar 10</td><td>Confidential</td><td>Food Quality</td><td>Request for better fresh food provisions</td><td><span class="b gn">Resolved</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
<div class="tp" id="grv-1">
<h4 style="margin-bottom:12px">File / Record Crew Grievance</h4>
<div class="info-bar" style="background:#E3F2FD;border-color:#0F2C5A"><i class="fa-solid fa-info-circle" style="color:#06122B"></i> <strong>MLC 2006 Standard A5.1.5:</strong> Every seafarer has the right to submit a complaint through the onboard grievance procedure. Confidentiality must be maintained.</div>
<div class="form-row">
<div class="fi"><label>Complainant</label><select><option>Confidential Entry</option><option>Named — Select Crew</option></select></div>
<div class="fi"><label>Category</label><select><option>Working Hours / Rest</option><option>Wages / Payment</option><option>Food / Provisions</option><option>Accommodation</option><option>Working Conditions</option><option>Bullying / Harassment</option><option>Discrimination</option><option>Health & Safety</option><option>Shore Leave</option><option>Communication Facilities</option><option>Other</option></select></div>
<div class="fi"><label>Date Received</label><input type="date" value="2026-06-03"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Description of Grievance</label><textarea rows="4" placeholder="Record the details of the grievance as reported..."></textarea></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Initial Master's Response</label><textarea placeholder="Your initial response and planned action..."></textarea></div></div>
<div class="form-row">
<div class="fi"><label>Escalation Required?</label><select><option>No — Can be resolved on board</option><option>Yes — Escalate to Superintendent (L6)</option><option>Yes — Escalate to DPA (L4)</option><option>Yes — Escalate to HR Director (L3)</option></select></div>
<div class="fi"><label>Target Resolution Date</label><input type="date"></div>
</div>
<div style="display:flex;gap:8px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Record Grievance</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-paper-plane"></i> Escalate to Shore</button>
</div>
</div>
<div class="tp" id="grv-2">
<h4 style="margin-bottom:12px">Grievance Resolution Log</h4>
<table class="tbl">
<tr><th>Ref</th><th>Category</th><th>Raised</th><th>Resolved</th><th>Days</th><th>Resolution</th><th>Satisfaction</th></tr>
<tr><td>GRV-03</td><td>Working Hours</td><td>Apr 15</td><td>Apr 22</td><td>7</td><td>OT schedule revised for fair distribution</td><td><span class="b gn">Satisfied</span></td></tr>
<tr><td>GRV-02</td><td>Food Quality</td><td>Mar 10</td><td>Mar 20</td><td>10</td><td>Additional fresh provisions ordered at next port</td><td><span class="b gn">Satisfied</span></td></tr>
<tr><td>GRV-01</td><td>Communication</td><td>Feb 5</td><td>Feb 10</td><td>5</td><td>Wi-Fi hours extended to 2200 daily</td><td><span class="b gn">Satisfied</span></td></tr>
</table>
</div>
<div class="tp" id="grv-3">
<h4 style="margin-bottom:12px">MLC 2006 Grievance Requirements</h4>
<ul class="checklist">
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Onboard complaint procedure posted in crew areas</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Complaints can be submitted directly to Master</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Shore-side escalation path available (DPA, Company HR)</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Confidentiality of complainants maintained</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> No retaliation policy communicated to all crew</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Records of complaints maintained on board</li>
<li><div class="ck done"><i class="fa-solid fa-check"></i></div> Contact details of flag state authority posted (for external complaints)</li>
</ul>
</div>
</div>
</div>

<div class="screen" id="s-shorecomm">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-satellite-dish" style="color:var(--bl)"></i> Shore Communication Hub</h3><div class="ca"><button class="tbtn tbtn-p tbtn-sm"><i class="fa-solid fa-pen"></i> Compose</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="shr">All Messages</button>
<button class="tb" data-action="stab" data-tabgroup="shr">Send Message</button>
<button class="tb" data-action="stab" data-tabgroup="shr">Company Broadcasts</button>
<button class="tb" data-action="stab" data-tabgroup="shr">Communication Log</button>
</div>
<div class="tp active" id="shr-0">
<h4 style="margin-bottom:12px">Shore Communication — Inbox</h4>
<table class="tbl">
<tr><th>Date</th><th>From</th><th>Role/Level</th><th>Subject</th><th>Priority</th><th>Status</th><th>Action</th></tr>
<tr><td>Jun 3, 09:15</td><td>Capt. Nair</td><td>Superintendent (L6)</td><td>SIRE VIQ 8 Navigation audit prep</td><td><span class="b yl">Medium</span></td><td><span class="b yl">Unread</span></td><td><button class="tbtn tbtn-p tbtn-sm">Read</button></td></tr>
<tr><td>Jun 3, 08:30</td><td>Priya Sharma</td><td>Crewing Officer (L7)</td><td>2/E Ramesh joining docs confirmed</td><td><span class="b bl">Normal</span></td><td><span class="b gn">Read</span></td><td><button class="tbtn tbtn-s tbtn-sm">Reply</button></td></tr>
<tr><td>Jun 2</td><td>Capt. Rao</td><td>DPA (L4)</td><td>ISM Audit follow-up NC-2024-07</td><td><span class="b rd">High</span></td><td><span class="b gn">Read</span></td><td><button class="tbtn tbtn-s tbtn-sm">Reply</button></td></tr>
<tr><td>Jun 2</td><td>Rajesh Kumar</td><td>Coordinator (L9)</td><td>Crew document scan batch uploaded</td><td><span class="b bl">Normal</span></td><td><span class="b gn">Read</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Jun 1</td><td>Fleet HQ</td><td>Fleet Director (L2)</td><td>Q2 fleet safety bulletin</td><td><span class="b bl">Info</span></td><td><span class="b gn">Read</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Jun 1</td><td>V. Iyer</td><td>Crewing Manager (L5)</td><td>Q3 manning plan review</td><td><span class="b bl">Normal</span></td><td><span class="b gn">Read</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>

<h4 style="margin-top:16px">Quick Reply</h4>
<div class="form-row"><div class="fi"><label>Reply To</label><select><option>Capt. Nair — Superintendent</option><option>Priya Sharma — CO</option><option>Capt. Rao — DPA</option></select></div>
<div class="fi"><label>Message</label><input type="text" placeholder="Quick reply..."></div>
<div class="fi"><label>Priority</label><select><option>Normal</option><option>High</option></select></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-reply"></i> Send Reply</button>
</div>
<div class="tp" id="shr-1">
<h4 style="margin-bottom:12px">Send Message to Shore</h4>
<div class="form-row">
<div class="fi"><label>To</label><select><option>Capt. Nair — Superintendent (L6)</option><option>Priya Sharma — Crewing Officer (L7)</option><option>Capt. Rao — DPA (L4)</option><option>V. Iyer — Crewing Manager (L5)</option><option>Rajesh Kumar — Coordinator (L9)</option><option>R. Menon — Fleet Director (L2)</option><option>S. Pillai — HR Director (L3)</option><option>A. Krishnan — MD (L1)</option><option>All Shore Departments</option></select></div>
<div class="fi"><label>CC</label><select><option>None</option><option>Superintendent</option><option>DPA</option><option>Crewing Manager</option><option>Fleet Director</option></select></div>
</div>
<div class="form-row">
<div class="fi"><label>Category</label><select><option>General</option><option>Crew Change</option><option>Safety / ISM</option><option>Technical</option><option>Stores / Supplies</option><option>Medical</option><option>Voyage / Cargo</option><option>Certificates</option><option>Budget / Finance</option><option>Emergency</option></select></div>
<div class="fi"><label>Priority</label><select><option>Normal</option><option>High</option><option>Urgent</option></select></div>
<div class="fi"><label>Subject</label><input type="text" placeholder="Message subject"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Message</label><textarea rows="5" placeholder="Type your message..."></textarea></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Attachment</label><input type="file" multiple></div></div>
<div style="display:flex;gap:8px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Send Message</button>
<button class="tbtn tbtn-s">Save Draft</button>
</div>
</div>
<div class="tp" id="shr-2">
<h4 style="margin-bottom:12px">Company Broadcasts & Circulars</h4>
<table class="tbl">
<tr><th>Date</th><th>From</th><th>Circular</th><th>Subject</th><th>Status</th><th>Action</th></tr>
<tr><td>Jun 1</td><td>Fleet HQ</td><td>CIRC-2026-024</td><td>Q2 Fleet Safety Performance Bulletin</td><td><span class="b gn">Read</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>May 25</td><td>DPA</td><td>CIRC-2026-023</td><td>Updated SIRE VIQ 8 preparation guide</td><td><span class="b gn">Read</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>May 20</td><td>HR Director</td><td>CIRC-2026-022</td><td>Revised crew welfare policy — Wi-Fi allocation</td><td><span class="b gn">Read</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>May 15</td><td>Fleet Director</td><td>CIRC-2026-021</td><td>CII Rating improvement measures for fleet</td><td><span class="b gn">Read</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
<div class="tp" id="shr-3">
<h4 style="margin-bottom:12px">Communication Log</h4>
<table class="tbl">
<tr><th>Date/Time</th><th>Direction</th><th>To/From</th><th>Subject</th><th>Method</th><th>Action</th></tr>
<tr><td>Jun 3, 09:15</td><td><span class="b bl">Inbound</span></td><td>Superintendent</td><td>SIRE prep list</td><td>Email/Portal</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Jun 3, 08:30</td><td><span class="b bl">Inbound</span></td><td>CO (L7)</td><td>2/E joining docs</td><td>Email/Portal</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Jun 2, 18:00</td><td><span class="b gn">Outbound</span></td><td>Agent Fujairah</td><td>ETA confirmation</td><td>Email</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Jun 2, 14:30</td><td><span class="b gn">Outbound</span></td><td>Superintendent</td><td>Departure Jebel Ali report</td><td>Email/Portal</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
</div>
</div>

<div class="screen" id="s-suptlink">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-link" style="color:var(--bl)"></i> Superintendent Direct Link — Capt. Nair (L6)</h3></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="spt">Messages</button>
<button class="tb" data-action="stab" data-tabgroup="spt">Monthly Report Submission</button>
<button class="tb" data-action="stab" data-tabgroup="spt">Technical Issues</button>
<button class="tb" data-action="stab" data-tabgroup="spt">Vessel Performance</button>
</div>
<div class="tp active" id="spt-0">
<h4 style="margin-bottom:12px">Direct Communication with Superintendent</h4>
<div class="info-bar" style="background:#E3F2FD;border-color:#0F2C5A"><i class="fa-solid fa-user-tie" style="color:#06122B"></i> <strong>Superintendent:</strong> Capt. Arun Nair (L6) — Technical & Operational Oversight | Fleet: 6 vessels | Email: a.nair@crewdex.com</div>
<table class="tbl">
<tr><th>Date</th><th>Direction</th><th>Subject</th><th>Status</th><th>Action</th></tr>
<tr><td>Jun 3</td><td><span class="b bl">Received</span></td><td>SIRE VIQ 8 — Navigation audit prep list</td><td><span class="b yl">Reply Pending</span></td><td><button class="tbtn tbtn-p tbtn-sm">Reply</button></td></tr>
<tr><td>Jun 1</td><td><span class="b gn">Sent</span></td><td>Monthly Master's Report — May 2026</td><td><span class="b gn">Acknowledged</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>May 28</td><td><span class="b bl">Received</span></td><td>C/E relief arrangements confirmed for Jun 8</td><td><span class="b gn">Acknowledged</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>

<h4 style="margin-top:16px">Reply / Send Message</h4>
<div class="form-row"><div class="fi"><label>Subject</label><input type="text" placeholder="Subject"></div>
<div class="fi"><label>Priority</label><select><option>Normal</option><option>High</option><option>Urgent</option></select></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Message</label><textarea rows="4" placeholder="Message to Superintendent..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Send to Superintendent</button>
</div>
<div class="tp" id="spt-1">
<h4 style="margin-bottom:12px">Monthly Master's Report Submission</h4>
<div class="form-row">
<div class="fi"><label>Report Month</label><select><option selected>June 2026</option><option>May 2026</option><option>April 2026</option></select></div>
<div class="fi"><label>Report Type</label><select><option>Monthly Master's Report</option><option>Quarterly Safety Review</option><option>Budget Summary</option><option>PMS Status</option></select></div>
</div>
<h4 style="margin-top:14px">Report Sections</h4>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Operations Summary</label><textarea placeholder="Voyages completed, cargo handled, ports visited..."></textarea></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Safety Summary</label><textarea placeholder="Drills conducted, incidents/near misses, PSC/SIRE status..."></textarea></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Crew Matters</label><textarea placeholder="Crew changes, performance, welfare, training..."></textarea></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Technical / Maintenance</label><textarea placeholder="PMS status, repairs done, outstanding issues..."></textarea></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Master's Comments</label><textarea placeholder="General observations, recommendations, concerns..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Submit Report to Superintendent</button>
</div>
<div class="tp" id="spt-2">
<h4 style="margin-bottom:12px">Technical Issues Reported to Superintendent</h4>
<table class="tbl">
<tr><th>Date</th><th>Issue</th><th>Priority</th><th>Supt Response</th><th>Status</th></tr>
<tr><td>May 28</td><td>ME cylinder liner wear — need assessment</td><td><span class="b yl">Medium</span></td><td>Oil analysis ordered. Monitor until next port.</td><td><span class="b bl">Monitoring</span></td></tr>
<tr><td>May 20</td><td>Bilge alarm sensor recalibration needed</td><td><span class="b bl">Low</span></td><td>Service engineer arranged at Fujairah</td><td><span class="b gn">Planned</span></td></tr>
</table>

<h4 style="margin-top:16px">Report Technical Issue</h4>
<div class="form-row">
<div class="fi"><label>Equipment / System</label><input type="text" placeholder="e.g., Main Engine, Steering Gear"></div>
<div class="fi"><label>Priority</label><select><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select></div>
<div class="fi"><label>Class Impact?</label><select><option>No</option><option>Yes — Condition of Class</option><option>Possible</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Issue Description</label><textarea placeholder="Describe the technical issue..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Report to Superintendent</button>
</div>
<div class="tp" id="spt-3">
<h4 style="margin-bottom:12px">Vessel Performance Review from Superintendent</h4>
<table class="tbl">
<tr><th>Area</th><th>Rating</th><th>Supt Comments</th><th>Last Review</th></tr>
<tr><td>Safety Culture</td><td><span class="b gn">Excellent</span></td><td>Good near-miss reporting. Continue promoting safety culture.</td><td>May 2026</td></tr>
<tr><td>Maintenance (PMS)</td><td><span class="b gn">Very Good</span></td><td>PMS compliance at 94%. Target 95%.</td><td>May 2026</td></tr>
<tr><td>Fuel Efficiency</td><td><span class="b gn">Good</span></td><td>Below charter party allowance. CII rating B — maintain.</td><td>May 2026</td></tr>
<tr><td>Crew Retention</td><td><span class="b gn">Very Good</span></td><td>Low crew turnover. Good feedback from appraisals.</td><td>May 2026</td></tr>
</table>
</div>
</div>
</div>

<div class="screen" id="s-dpalink">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-shield" style="color:var(--rd)"></i> DPA Safety Channel — Capt. Rao (L4)</h3></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="dpa">Safety Messages</button>
<button class="tb" data-action="stab" data-tabgroup="dpa">Report Safety Concern</button>
<button class="tb" data-action="stab" data-tabgroup="dpa">ISM Follow-ups</button>
<button class="tb" data-action="stab" data-tabgroup="dpa">Emergency Contact</button>
</div>
<div class="tp active" id="dpa-0">
<div class="info-bar" style="background:#FFEBEE;border-color:#E53935"><i class="fa-solid fa-shield" style="color:#C62828"></i> <strong>DPA:</strong> Capt. S.K. Rao (L4) — Designated Person Ashore under ISM Code. Direct line for safety matters. Available 24/7 for emergencies.</div>
<table class="tbl">
<tr><th>Date</th><th>Direction</th><th>Subject</th><th>Priority</th><th>Status</th><th>Action</th></tr>
<tr><td>Jun 2</td><td><span class="b bl">Received</span></td><td>Close NC-2024-07 — evidence required</td><td><span class="b rd">High</span></td><td><span class="b yl">Reply Due</span></td><td><button class="tbtn tbtn-p tbtn-sm">Respond</button></td></tr>
<tr><td>May 20</td><td><span class="b gn">Sent</span></td><td>Near miss report — crane shackle drop</td><td><span class="b yl">Medium</span></td><td><span class="b gn">Acknowledged</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>

<h4 style="margin-top:16px">Message DPA</h4>
<div class="form-row"><div class="fi"><label>Subject</label><input type="text" placeholder="Safety-related subject"></div>
<div class="fi"><label>Priority</label><select><option>Normal</option><option>High</option><option>Urgent — Emergency</option></select></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Message</label><textarea rows="4" placeholder="Safety report / ISM matter..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Send to DPA</button>
</div>
<div class="tp" id="dpa-1">
<h4 style="margin-bottom:12px">Report Safety Concern to DPA</h4>
<div class="form-row">
<div class="fi"><label>Concern Category</label><select><option>Near Miss / Incident</option><option>Unsafe Condition</option><option>Equipment Failure — Safety Critical</option><option>Procedure Gap</option><option>Crew Competency Concern</option><option>Environmental Risk</option><option>Security Concern</option><option>Fatigue / Rest Hour Issue</option><option>Other Safety Concern</option></select></div>
<div class="fi"><label>Severity</label><select><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select></div>
<div class="fi"><label>Date</label><input type="date" value="2026-06-03"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Description</label><textarea rows="4" placeholder="Describe the safety concern in detail..."></textarea></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Immediate Action Taken</label><textarea placeholder="What actions have been taken on board..."></textarea></div></div>
<div class="form-row"><div class="fi"><label>Shore Support Required?</label><select><option>No — Managed on board</option><option>Yes — Technical support</option><option>Yes — Survey/Inspection</option><option>Yes — Class attendance</option><option>Yes — Emergency response</option></select></div></div>
<button class="tbtn tbtn-d"><i class="fa-solid fa-exclamation-triangle"></i> Submit Safety Report to DPA</button>
</div>
<div class="tp" id="dpa-2">
<h4 style="margin-bottom:12px">ISM Audit Follow-ups</h4>
<table class="tbl">
<tr><th>Ref</th><th>Source</th><th>Finding</th><th>Due</th><th>Status</th><th>Action</th></tr>
<tr><td>NC-2024-07</td><td>ISM Internal Audit</td><td>Fire fighting equipment log gaps</td><td>Jun 15</td><td><span class="b yl">Evidence Due</span></td><td><button class="tbtn tbtn-p tbtn-sm">Submit Evidence</button></td></tr>
</table>

<h4 style="margin-top:16px">Submit Audit Evidence</h4>
<div class="form-row">
<div class="fi"><label>NCR Reference</label><select><option>NC-2024-07 — Fire fighting log gaps</option></select></div>
<div class="fi"><label>Action Type</label><select><option>Evidence of Closure</option><option>Status Update</option><option>Request Extension</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Evidence Description</label><textarea placeholder="Describe the corrective actions taken and evidence..."></textarea></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Attachments</label><input type="file" multiple></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Submit to DPA</button>
</div>
<div class="tp" id="dpa-3">
<h4 style="margin-bottom:12px">Emergency Contact — DPA</h4>
<div class="card" style="margin:0;border:2px solid var(--rd);padding:16px">
<h4 style="color:var(--rd);margin-bottom:10px"><i class="fa-solid fa-phone-volume"></i> 24/7 Emergency Contact</h4>
<table class="tbl">
<tr><td style="font-weight:600">DPA Name</td><td>Capt. S.K. Rao</td></tr>
<tr><td style="font-weight:600">Direct Phone</td><td>+91-22-XXXX-1234</td></tr>
<tr><td style="font-weight:600">Mobile (24/7)</td><td>+91-98XXXXXXX</td></tr>
<tr><td style="font-weight:600">Email</td><td>dpa@crewdex.com</td></tr>
<tr><td style="font-weight:600">Alternate DPA</td><td>Capt. Menon — +91-22-XXXX-5678</td></tr>
<tr><td style="font-weight:600">MRCC</td><td>+91-22-2431-6558 (Mumbai MRCC)</td></tr>
</table>
<div style="margin-top:14px"><button class="tbtn tbtn-d"><i class="fa-solid fa-phone"></i> Emergency Call — Contact DPA Now</button></div>
</div>
</div>
</div>
</div>

<div class="screen" id="s-crewinglink">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-headset" style="color:var(--vt)"></i> Crewing Office Link — Priya Sharma (L7)</h3></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="col">Crew Change Messages</button>
<button class="tb" data-action="stab" data-tabgroup="col">Document Requests</button>
<button class="tb" data-action="stab" data-tabgroup="col">Travel Coordination</button>
<button class="tb" data-action="stab" data-tabgroup="col">Manning Queries</button>
</div>
<div class="tp active" id="col-0">
<h4 style="margin-bottom:12px">Communication with Crewing Office</h4>
<div class="info-bar" style="background:#EDE7F6;border-color:#7E57C2"><i class="fa-solid fa-headset" style="color:#4527A0"></i> <strong>Crewing Officer:</strong> Priya Sharma (L7) | Coordinator: Rajesh Kumar (L9) | For crew change, documents, travel coordination.</div>
<table class="tbl">
<tr><th>Date</th><th>From</th><th>Subject</th><th>Status</th><th>Action</th></tr>
<tr><td>Jun 3</td><td>Priya Sharma (L7)</td><td>2/E Ramesh joining docs — all confirmed</td><td><span class="b gn">Read</span></td><td><button class="tbtn tbtn-s tbtn-sm">Reply</button></td></tr>
<tr><td>Jun 1</td><td>Rajesh Kumar (L9)</td><td>Crew doc scan batch — 12 documents uploaded</td><td><span class="b gn">Read</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>May 28</td><td>Priya Sharma (L7)</td><td>C/E Prakash relief — itinerary issued</td><td><span class="b gn">Acknowledged</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>

<h4 style="margin-top:16px">Send Message to Crewing Office</h4>
<div class="form-row">
<div class="fi"><label>To</label><select><option>Priya Sharma — Crewing Officer (L7)</option><option>Rajesh Kumar — Coordinator (L9)</option><option>V. Iyer — Crewing Manager (L5)</option></select></div>
<div class="fi"><label>Subject</label><input type="text" placeholder="Subject"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Message</label><textarea placeholder="Message to crewing office..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Send</button>
</div>
<div class="tp" id="col-1">
<h4 style="margin-bottom:12px">Document Requests from/to Shore</h4>
<table class="tbl">
<tr><th>Date</th><th>Direction</th><th>Document</th><th>Crew</th><th>Status</th><th>Action</th></tr>
<tr><td>Jun 2</td><td><span class="b bl">Requested by Shore</span></td><td>2/O Tanaka — GMDSS renewal application</td><td>K. Tanaka</td><td><span class="b yl">Pending Scan</span></td><td><button class="tbtn tbtn-p tbtn-sm">Upload</button></td></tr>
<tr><td>Jun 1</td><td><span class="b gn">Sent to Shore</span></td><td>C/E Rajendra — sign-off report</td><td>P. Rajendra</td><td><span class="b gn">Received</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>

<h4 style="margin-top:16px">Upload Document to Shore</h4>
<div class="form-row">
<div class="fi"><label>Crew Member</label><select><option>Select crew...</option><option>2/O K. Tanaka</option><option>C/E P. Rajendra</option></select></div>
<div class="fi"><label>Document Type</label><select><option>Certificate Scan</option><option>Sign-on/off Report</option><option>Appraisal</option><option>Medical Report</option><option>Other</option></select></div>
<div class="fi"><label>Send To</label><select><option>Coordinator (L9)</option><option>Crewing Officer (L7)</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>File</label><input type="file" accept=".pdf,.jpg,.png" multiple></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-upload"></i> Upload & Send</button>
</div>
<div class="tp" id="col-2">
<h4 style="margin-bottom:12px">Crew Travel Coordination</h4>
<table class="tbl">
<tr><th>Crew</th><th>Movement</th><th>Date</th><th>Route</th><th>Itinerary</th><th>Port Agent</th></tr>
<tr><td>2/E Ramesh Kumar</td><td>Sign-On</td><td>Jun 4</td><td>Mumbai → Dubai → Fujairah</td><td><span class="b gn">Issued</span></td><td>Ahmed — Sharaf Shipping</td></tr>
<tr><td>C/E P. Rajendra</td><td>Sign-Off</td><td>Jun 8</td><td>Fujairah → Dubai → Mumbai</td><td><span class="b gn">Issued</span></td><td>Ahmed — Sharaf Shipping</td></tr>
<tr><td>C/E Prakash</td><td>Sign-On</td><td>Jun 8</td><td>Chennai → Dubai → Fujairah</td><td><span class="b gn">Issued</span></td><td>Ahmed — Sharaf Shipping</td></tr>
</table>
</div>
<div class="tp" id="col-3">
<h4 style="margin-bottom:12px">Manning Queries</h4>
<h4 style="margin-top:16px">Submit Manning Request / Query</h4>
<div class="form-row">
<div class="fi"><label>Query Type</label><select><option>Relief Request</option><option>Additional Manning</option><option>Rank Change</option><option>Contract Extension</option><option>Special Requirement</option><option>General Query</option></select></div>
<div class="fi"><label>Regarding Crew</label><select><option>General — All Crew</option><option>C/E Rajendra — Relief Due</option><option>Bosun Osei — 5 months OB</option><option>2/O Tanaka — GMDSS Issue</option></select></div>
<div class="fi"><label>Priority</label><select><option>Normal</option><option>High</option><option>Urgent</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Details</label><textarea placeholder="Describe your manning query or request..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Submit to Crewing Office</button>
</div>
</div>
</div>

<div class="screen" id="s-circulars">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-bullhorn" style="color:var(--cy)"></i> Company Circulars & Policies</h3></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="cir">Recent Circulars</button>
<button class="tb" data-action="stab" data-tabgroup="cir">Policy Documents</button>
<button class="tb" data-action="stab" data-tabgroup="cir">Acknowledge Circular</button>
<button class="tb" data-action="stab" data-tabgroup="cir">Archive</button>
</div>
<div class="tp active" id="cir-0">
<h4 style="margin-bottom:12px">Recent Company Circulars</h4>
<table class="tbl">
<tr><th>Date</th><th>Circular #</th><th>From</th><th>Subject</th><th>Priority</th><th>Status</th><th>Action</th></tr>
<tr><td>Jun 1</td><td>CIRC-024</td><td>Fleet Director</td><td>Q2 Fleet Safety Performance Bulletin</td><td><span class="b bl">Info</span></td><td><span class="b gn">Read</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>May 25</td><td>CIRC-023</td><td>DPA</td><td>Updated SIRE VIQ 8 Preparation Guide</td><td><span class="b yl">Important</span></td><td><span class="b gn">Read</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>May 20</td><td>CIRC-022</td><td>HR Director</td><td>Revised Crew Welfare Policy</td><td><span class="b bl">Normal</span></td><td><span class="b gn">Read</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>May 15</td><td>CIRC-021</td><td>Fleet Director</td><td>CII Rating Improvement Measures</td><td><span class="b yl">Important</span></td><td><span class="b gn">Read</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
<div class="tp" id="cir-1">
<h4 style="margin-bottom:12px">Company Policy Documents</h4>
<table class="tbl">
<tr><th>Document</th><th>Category</th><th>Version</th><th>Updated</th><th>Action</th></tr>
<tr><td>Drug & Alcohol Policy</td><td>HR/Safety</td><td>Rev 4</td><td>Jan 2026</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Anti-Harassment Policy</td><td>HR</td><td>Rev 3</td><td>Mar 2026</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Environmental Policy</td><td>Environment</td><td>Rev 5</td><td>Dec 2025</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Fatigue Management Policy</td><td>Safety</td><td>Rev 2</td><td>Feb 2026</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Cyber Security Policy</td><td>IT/Security</td><td>Rev 1</td><td>Apr 2026</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
<div class="tp" id="cir-2">
<h4 style="margin-bottom:12px">Acknowledge Circular / Policy</h4>
<div class="form-row">
<div class="fi"><label>Document</label><select><option>CIRC-024 — Q2 Fleet Safety Bulletin</option><option>CIRC-023 — SIRE VIQ 8 Guide</option><option>CIRC-022 — Crew Welfare Policy</option></select></div>
<div class="fi"><label>Acknowledged By</label><select><option>Master — Capt. Mehta</option><option>All Officers</option></select></div>
<div class="fi"><label>Date</label><input type="date" value="2026-06-03"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Comments</label><textarea placeholder="Any comments or clarifications needed..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-check"></i> Acknowledge & Confirm</button>
</div>
<div class="tp" id="cir-3">
<h4 style="margin-bottom:12px">Circular Archive — 2026</h4>
<table class="tbl">
<tr><th>Circular #</th><th>Date</th><th>Subject</th><th>From</th><th>Action</th></tr>
<tr><td>CIRC-020</td><td>May 10</td><td>Fleet bunker procurement policy update</td><td>Fleet Director</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>CIRC-019</td><td>Apr 25</td><td>PSC detention analysis — lessons learned</td><td>DPA</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>CIRC-018</td><td>Apr 15</td><td>Updated crew appraisal form</td><td>HR Director</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
</div>
</div>

<div class="screen" id="s-pms">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-gears" style="color:var(--yl)"></i> Planned Maintenance System (PMS)</h3><div class="ca"><button class="tbtn tbtn-s tbtn-sm"><i class="fa-solid fa-file-export"></i> Export</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="pms">PMS Dashboard</button>
<button class="tb" data-action="stab" data-tabgroup="pms">Overdue Jobs</button>
<button class="tb" data-action="stab" data-tabgroup="pms">Create Job</button>
<button class="tb" data-action="stab" data-tabgroup="pms">Class Surveys</button>
</div>
<div class="tp active" id="pms-0">
<div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:14px;margin-bottom:16px">
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--gn)">94%</div><div style="font-size:11px;color:var(--text2)">PMS Compliance</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--rd)">3</div><div style="font-size:11px;color:var(--text2)">Overdue Jobs</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--yl)">12</div><div style="font-size:11px;color:var(--text2)">Due This Month</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:24px;font-weight:700;color:var(--gn)">156</div><div style="font-size:11px;color:var(--text2)">Completed (2026)</div></div>
</div>
<h4>PMS Status by Department</h4>
<table class="tbl">
<tr><th>Department</th><th>Total Jobs</th><th>Completed</th><th>Due</th><th>Overdue</th><th>Compliance</th></tr>
<tr><td>Deck</td><td>85</td><td>80</td><td>4</td><td>1</td><td><span class="b gn">94%</span></td></tr>
<tr><td>Engine</td><td>120</td><td>112</td><td>6</td><td>2</td><td><span class="b gn">93%</span></td></tr>
<tr><td>Safety Equipment</td><td>45</td><td>44</td><td>1</td><td>0</td><td><span class="b gn">98%</span></td></tr>
<tr><td>Navigation</td><td>30</td><td>29</td><td>1</td><td>0</td><td><span class="b gn">97%</span></td></tr>
<tr><td><strong>Total</strong></td><td><strong>280</strong></td><td><strong>265</strong></td><td><strong>12</strong></td><td><strong>3</strong></td><td><span class="b gn"><strong>94%</strong></span></td></tr>
</table>

<h4 style="margin-top:16px">Quick PMS Action</h4>
<div class="form-row"><div class="fi"><label>Department</label><select><option>All</option><option>Deck</option><option>Engine</option><option>Safety Equipment</option><option>Navigation</option></select></div>
<div class="fi"><label>Filter</label><select><option>All Jobs</option><option>Overdue Only</option><option>Due This Week</option><option>Due This Month</option></select></div>
<div class="fi"><label>Action</label><select><option>View Jobs</option><option>Export Report</option><option>Send Status to Shore</option></select></div></div>
<button class="tbtn tbtn-s"><i class="fa-solid fa-filter"></i> Apply</button>
</div>
<div class="tp" id="pms-1">
<h4 style="margin-bottom:12px">Overdue PMS Jobs</h4>
<table class="tbl">
<tr><th>Job #</th><th>Equipment</th><th>Task</th><th>Due</th><th>Days Overdue</th><th>Dept</th><th>Action</th></tr>
<tr><td>PMS-1245</td><td>ME Cylinder Lube Oil</td><td>Analysis & top-up</td><td>May 31</td><td>3</td><td>Engine</td><td><button class="tbtn tbtn-p tbtn-sm">Complete</button></td></tr>
<tr><td>PMS-1238</td><td>FO Purifier #2</td><td>Overhaul — bowl assembly</td><td>May 28</td><td>6</td><td>Engine</td><td><button class="tbtn tbtn-p tbtn-sm">Complete</button></td></tr>
<tr><td>PMS-1230</td><td>Fore Peak Tank</td><td>Internal inspection</td><td>May 25</td><td>9</td><td>Deck</td><td><button class="tbtn tbtn-p tbtn-sm">Complete</button></td></tr>
</table>

<h4 style="margin-top:16px">Complete PMS Job</h4>
<div class="form-row">
<div class="fi"><label>Job Reference</label><select><option>PMS-1245 — ME Cylinder Lube</option><option>PMS-1238 — FO Purifier #2</option><option>PMS-1230 — FP Tank Inspection</option></select></div>
<div class="fi"><label>Completion Date</label><input type="date" value="2026-06-03"></div>
<div class="fi"><label>Done By</label><select><option>C/E Rajendra</option><option>2/E Hassan</option><option>3/E Petrov</option><option>C/O Raghavan</option><option>Bosun Osei</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Work Done Description</label><textarea placeholder="Describe work done, readings taken, parts used..."></textarea></div></div>
<div class="form-row"><div class="fi"><label>Running Hours (if applicable)</label><input type="number" placeholder="e.g., 12450"></div>
<div class="fi"><label>Next Due</label><input type="date"></div>
<div class="fi"><label>Spare Parts Used</label><input type="text" placeholder="Part numbers..."></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-check"></i> Mark Completed</button>
</div>
<div class="tp" id="pms-2">
<h4 style="margin-bottom:12px">Create New PMS Job</h4>
<div class="form-row">
<div class="fi"><label>Equipment</label><input type="text" placeholder="e.g., Main Engine, Cargo Pump #1"></div>
<div class="fi"><label>Department</label><select><option>Deck</option><option>Engine</option><option>Safety Equipment</option><option>Navigation</option><option>Electrical</option></select></div>
<div class="fi"><label>Task Type</label><select><option>Inspection</option><option>Overhaul</option><option>Replacement</option><option>Testing</option><option>Calibration</option><option>Lubrication</option><option>Cleaning</option></select></div>
<div class="fi"><label>Frequency</label><select><option>Monthly</option><option>Quarterly</option><option>Semi-Annual</option><option>Annual</option><option>Running Hours Based</option><option>One-Time</option></select></div>
</div>
<div class="form-row">
<div class="fi"><label>Due Date</label><input type="date"></div>
<div class="fi"><label>Assigned To</label><select><option>C/O</option><option>C/E</option><option>2/O</option><option>2/E</option><option>3/E</option><option>Bosun</option><option>ETO</option></select></div>
<div class="fi"><label>Priority</label><select><option>Normal</option><option>High</option><option>Critical</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Job Description</label><textarea placeholder="Describe the maintenance task..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-plus"></i> Create Job</button>
</div>
<div class="tp" id="pms-3">
<h4 style="margin-bottom:12px">Class Survey Status</h4>
<table class="tbl">
<tr><th>Survey</th><th>Type</th><th>Window</th><th>Status</th><th>Notes</th></tr>
<tr><td>Annual Survey</td><td>Safety Equipment</td><td>Jun 2026</td><td><span class="b yl">Due This Month</span></td><td>Arranged at Fujairah — surveyor confirmed</td></tr>
<tr><td>Intermediate Survey</td><td>Bottom/Underwater</td><td>Nov-Dec 2026</td><td><span class="b bl">Upcoming</span></td><td>Planning for Singapore or Fujairah</td></tr>
<tr><td>Special Survey</td><td>SS #4 (5-yearly)</td><td>Jun 2028</td><td><span class="b gn">Current</span></td><td>2+ years remaining</td></tr>
<tr><td>Condition of Class</td><td>—</td><td>—</td><td><span class="b gn">None</span></td><td>No outstanding COC items</td></tr>
</table>
</div>
</div>
</div>

<div class="screen" id="s-stores">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-boxes-stacked" style="color:var(--cy)"></i> Stores & Provisions</h3><div class="ca"><button class="tbtn tbtn-p tbtn-sm"><i class="fa-solid fa-plus"></i> New Requisition</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="str">Requisitions</button>
<button class="tb" data-action="stab" data-tabgroup="str">Provision Status</button>
<button class="tb" data-action="stab" data-tabgroup="str">Spare Parts</button>
<button class="tb" data-action="stab" data-tabgroup="str">Submit Requisition</button>
</div>
<div class="tp active" id="str-0">
<h4 style="margin-bottom:12px">Active Requisitions</h4>
<table class="tbl">
<tr><th>Req #</th><th>Type</th><th>Items</th><th>Submitted</th><th>For Port</th><th>Status</th><th>Action</th></tr>
<tr><td>REQ-2026-045</td><td>Provisions</td><td>Fresh vegetables, fruits, meat</td><td>Jun 1</td><td>Fujairah</td><td><span class="b gn">Confirmed</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>REQ-2026-044</td><td>Spare Parts</td><td>FO purifier bowl gaskets</td><td>May 28</td><td>Fujairah</td><td><span class="b gn">Delivered</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>REQ-2026-043</td><td>Deck Stores</td><td>Paint, ropes, shackles</td><td>May 25</td><td>Fujairah</td><td><span class="b yl">Processing</span></td><td><button class="tbtn tbtn-s tbtn-sm">Track</button></td></tr>
</table>

<h4 style="margin-top:16px">Quick Requisition Action</h4>
<div class="form-row"><div class="fi"><label>Requisition</label><select><option>REQ-045 — Provisions</option><option>REQ-044 — Spare Parts</option><option>REQ-043 — Deck Stores</option></select></div>
<div class="fi"><label>Action</label><select><option>Track Status</option><option>Confirm Receipt</option><option>Report Discrepancy</option><option>Cancel</option></select></div></div>
<button class="tbtn tbtn-s"><i class="fa-solid fa-check"></i> Process</button>
</div>
<div class="tp" id="str-1">
<h4 style="margin-bottom:12px">Provision Status</h4>
<table class="tbl">
<tr><th>Category</th><th>Stock Level</th><th>Days Remaining</th><th>Status</th></tr>
<tr><td>Dry Provisions (Rice, Flour, etc.)</td><td>Adequate</td><td>45+ days</td><td><span class="b gn">Good</span></td></tr>
<tr><td>Fresh Vegetables</td><td>Low</td><td>3 days</td><td><span class="b yl">Order Placed</span></td></tr>
<tr><td>Fresh Fruits</td><td>Low</td><td>2 days</td><td><span class="b yl">Order Placed</span></td></tr>
<tr><td>Meat / Poultry</td><td>Adequate</td><td>20 days</td><td><span class="b gn">Good</span></td></tr>
<tr><td>Dairy Products</td><td>Adequate</td><td>10 days</td><td><span class="b gn">Good</span></td></tr>
<tr><td>Cleaning Supplies</td><td>Adequate</td><td>30+ days</td><td><span class="b gn">Good</span></td></tr>
</table>
</div>
<div class="tp" id="str-2">
<h4 style="margin-bottom:12px">Critical Spare Parts Status</h4>
<table class="tbl">
<tr><th>Equipment</th><th>Part</th><th>Stock</th><th>Min Qty</th><th>Status</th><th>Action</th></tr>
<tr><td>Main Engine</td><td>Cylinder liner</td><td>1</td><td>1</td><td><span class="b yl">At Minimum</span></td><td><button class="tbtn tbtn-p tbtn-sm">Order</button></td></tr>
<tr><td>FO Purifier</td><td>Bowl gasket set</td><td>2</td><td>1</td><td><span class="b gn">OK</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Cargo Pump</td><td>Mechanical seal</td><td>2</td><td>2</td><td><span class="b yl">At Minimum</span></td><td><button class="tbtn tbtn-p tbtn-sm">Order</button></td></tr>
<tr><td>Emergency Generator</td><td>Injector nozzle</td><td>1</td><td>1</td><td><span class="b yl">At Minimum</span></td><td><button class="tbtn tbtn-p tbtn-sm">Order</button></td></tr>
</table>

<h4 style="margin-top:16px">Quick Spare Part Order</h4>
<div class="form-row"><div class="fi"><label>Part</label><select><option>ME Cylinder liner — At Minimum</option><option>Cargo Pump mechanical seal — At Minimum</option><option>Emergency Gen injector nozzle — At Minimum</option></select></div>
<div class="fi"><label>Qty Required</label><input type="number" value="1"></div>
<div class="fi"><label>Required At</label><input type="text" placeholder="Port name"></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-cart-plus"></i> Order from Shore</button>
</div>
<div class="tp" id="str-3">
<h4 style="margin-bottom:12px">Submit New Requisition</h4>
<div class="form-row">
<div class="fi"><label>Requisition Type</label><select><option>Provisions — Fresh</option><option>Provisions — Dry/Frozen</option><option>Deck Stores</option><option>Engine Stores</option><option>Spare Parts</option><option>Safety Equipment</option><option>Medical Supplies</option><option>Stationery / Office</option></select></div>
<div class="fi"><label>Required At Port</label><input type="text" placeholder="e.g., Fujairah"></div>
<div class="fi"><label>Required By Date</label><input type="date"></div>
<div class="fi"><label>Priority</label><select><option>Routine</option><option>Urgent</option><option>Emergency</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Items Required</label><textarea rows="4" placeholder="List items with quantities:
1. Item — Qty — Unit
2. Item — Qty — Unit
3. ..."></textarea></div></div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Justification</label><textarea placeholder="Reason for requisition..."></textarea></div></div>
<div style="display:flex;gap:8px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Submit to Shore</button>
<button class="tbtn tbtn-s">Save Draft</button>
</div>
</div>
</div>
</div>

<div class="screen" id="s-budget">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-wallet" style="color:var(--gn)"></i> Vessel Operating Budget</h3><div class="ca"><button class="tbtn tbtn-s tbtn-sm"><i class="fa-solid fa-file-export"></i> Export</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="bgt">Budget Overview</button>
<button class="tb" data-action="stab" data-tabgroup="bgt">Expense Tracking</button>
<button class="tb" data-action="stab" data-tabgroup="bgt">Purchase Orders</button>
<button class="tb" data-action="stab" data-tabgroup="bgt">Monthly Summary</button>
</div>
<div class="tp active" id="bgt-0">
<div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:14px;margin-bottom:16px">
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:20px;font-weight:700;color:var(--gn)">$385K</div><div style="font-size:11px;color:var(--text2)">Annual Budget</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:20px;font-weight:700;color:var(--bl)">$162K</div><div style="font-size:11px;color:var(--text2)">Spent YTD</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:20px;font-weight:700;color:var(--gn)">$223K</div><div style="font-size:11px;color:var(--text2)">Remaining</div></div>
<div class="card" style="margin:0;padding:14px;text-align:center"><div style="font-size:20px;font-weight:700;color:var(--gn)">42%</div><div style="font-size:11px;color:var(--text2)">Utilization</div></div>
</div>
<h4>Budget by Category</h4>
<table class="tbl">
<tr><th>Category</th><th>Annual Budget</th><th>Spent YTD</th><th>Remaining</th><th>%</th><th>Status</th></tr>
<tr><td>Stores & Spares</td><td>$120,000</td><td>$52,000</td><td>$68,000</td><td>43%</td><td><span class="b gn">On Track</span></td></tr>
<tr><td>Provisions</td><td>$65,000</td><td>$28,000</td><td>$37,000</td><td>43%</td><td><span class="b gn">On Track</span></td></tr>
<tr><td>Repairs & Maintenance</td><td>$80,000</td><td>$38,000</td><td>$42,000</td><td>48%</td><td><span class="b gn">On Track</span></td></tr>
<tr><td>Lubricants</td><td>$45,000</td><td>$18,000</td><td>$27,000</td><td>40%</td><td><span class="b gn">On Track</span></td></tr>
<tr><td>Communication</td><td>$15,000</td><td>$6,500</td><td>$8,500</td><td>43%</td><td><span class="b gn">On Track</span></td></tr>
<tr><td>Miscellaneous</td><td>$60,000</td><td>$19,500</td><td>$40,500</td><td>33%</td><td><span class="b gn">On Track</span></td></tr>
</table>

<h4 style="margin-top:16px">Quick Budget Query</h4>
<div class="form-row"><div class="fi"><label>Category</label><select><option>All Categories</option><option>Stores & Spares</option><option>Provisions</option><option>Repairs</option><option>Lubricants</option></select></div>
<div class="fi"><label>Period</label><select><option>YTD</option><option>This Month</option><option>Last Month</option><option>This Quarter</option></select></div>
<div class="fi"><label>Export</label><select><option>View Summary</option><option>Export PDF</option><option>Send to Shore</option></select></div></div>
<button class="tbtn tbtn-s"><i class="fa-solid fa-chart-bar"></i> Generate</button>
</div>
<div class="tp" id="bgt-1">
<h4 style="margin-bottom:12px">Recent Expenses</h4>
<table class="tbl">
<tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th><th>PO</th><th>Status</th></tr>
<tr><td>Jun 2</td><td>Fresh provisions — Jebel Ali</td><td>Provisions</td><td>$2,800</td><td>PO-2026-089</td><td><span class="b gn">Paid</span></td></tr>
<tr><td>Jun 1</td><td>Deck paint — 20 drums</td><td>Stores</td><td>$4,200</td><td>PO-2026-088</td><td><span class="b gn">Paid</span></td></tr>
<tr><td>May 28</td><td>FO Purifier spare parts</td><td>Spares</td><td>$6,500</td><td>PO-2026-087</td><td><span class="b gn">Delivered</span></td></tr>
</table>

<h4 style="margin-top:16px">Record Expense</h4>
<div class="form-row">
<div class="fi"><label>Date</label><input type="date" value="2026-06-03"></div>
<div class="fi"><label>Category</label><select><option>Stores & Spares</option><option>Provisions</option><option>Repairs</option><option>Lubricants</option><option>Communication</option><option>Miscellaneous</option></select></div>
<div class="fi"><label>Amount (USD)</label><input type="number" step="0.01" placeholder="e.g., 2500.00"></div>
<div class="fi"><label>PO Reference</label><input type="text" placeholder="PO-2026-xxx"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Description</label><textarea placeholder="Expense description..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Record Expense</button>
</div>
<div class="tp" id="bgt-2">
<h4 style="margin-bottom:12px">Purchase Orders</h4>
<table class="tbl">
<tr><th>PO #</th><th>Date</th><th>Vendor</th><th>Items</th><th>Amount</th><th>Status</th><th>Action</th></tr>
<tr><td>PO-090</td><td>Jun 3</td><td>TBD</td><td>ME cylinder liner</td><td>$12,500</td><td><span class="b yl">Pending Approval</span></td><td><button class="tbtn tbtn-s tbtn-sm">Track</button></td></tr>
<tr><td>PO-089</td><td>Jun 2</td><td>Gulf Provisions LLC</td><td>Fresh provisions</td><td>$2,800</td><td><span class="b gn">Delivered</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>PO-088</td><td>Jun 1</td><td>Jotun Marine</td><td>Deck paint</td><td>$4,200</td><td><span class="b gn">Delivered</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
<div class="tp" id="bgt-3">
<h4 style="margin-bottom:12px">Monthly Budget Summary — May 2026</h4>
<table class="tbl">
<tr><th>Category</th><th>Budget (Monthly)</th><th>Actual</th><th>Variance</th><th>Status</th></tr>
<tr><td>Stores & Spares</td><td>$10,000</td><td>$9,200</td><td style="color:var(--gn)">-$800</td><td><span class="b gn">Under Budget</span></td></tr>
<tr><td>Provisions</td><td>$5,400</td><td>$5,100</td><td style="color:var(--gn)">-$300</td><td><span class="b gn">Under Budget</span></td></tr>
<tr><td>Repairs</td><td>$6,700</td><td>$8,200</td><td style="color:var(--rd)">+$1,500</td><td><span class="b yl">Over Budget</span></td></tr>
<tr><td>Lubricants</td><td>$3,750</td><td>$3,500</td><td style="color:var(--gn)">-$250</td><td><span class="b gn">Under Budget</span></td></tr>
<tr><td>Communication</td><td>$1,250</td><td>$1,100</td><td style="color:var(--gn)">-$150</td><td><span class="b gn">Under Budget</span></td></tr>
<tr><td><strong>Total</strong></td><td><strong>$32,100</strong></td><td><strong>$31,100</strong></td><td style="color:var(--gn)"><strong>-$1,000</strong></td><td><span class="b gn"><strong>Under Budget</strong></span></td></tr>
</table>
<div style="margin-top:14px"><button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Submit Monthly Summary to Shore</button></div>
</div>
</div>
</div>

<div class="screen" id="s-monthlyreport">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-file-lines" style="color:var(--bl)"></i> Monthly Master's Report</h3><div class="ca"><button class="tbtn tbtn-p tbtn-sm"><i class="fa-solid fa-pen"></i> Generate</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="mnr">Generate Report</button>
<button class="tb" data-action="stab" data-tabgroup="mnr">Report History</button>
<button class="tb" data-action="stab" data-tabgroup="mnr">KPI Dashboard</button>
<button class="tb" data-action="stab" data-tabgroup="mnr">Submit to Shore</button>
</div>
<div class="tp active" id="mnr-0">
<h4 style="margin-bottom:12px">Generate Monthly Report — June 2026</h4>
<div class="info-bar" style="background:#E3F2FD;border-color:#0F2C5A"><i class="fa-solid fa-file-lines" style="color:#06122B"></i> Monthly Master's Report summarizes vessel operations, safety, crew matters, and maintenance for the Superintendent (L6) and Fleet Director (L2).</div>

<div class="form-row">
<div class="fi"><label>Report Month</label><select><option selected>June 2026</option><option>May 2026</option></select></div>
<div class="fi"><label>Vessel</label><input type="text" value="MV CrewDex Pioneer" readonly></div>
<div class="fi"><label>Master</label><input type="text" value="Capt. Vikram Mehta" readonly></div>
</div>

<h4 style="margin-top:14px">1. Operations Summary</h4>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Voyages & Port Calls</label><textarea rows="3" placeholder="Voyages completed, ports visited, cargo handled..."></textarea></div></div>
<div class="form-row">
<div class="fi"><label>Sea Days</label><input type="number" placeholder="e.g., 18"></div>
<div class="fi"><label>Port Days</label><input type="number" placeholder="e.g., 12"></div>
<div class="fi"><label>Total Cargo (MT)</label><input type="number" placeholder="e.g., 90000"></div>
<div class="fi"><label>Bunker Consumed (MT)</label><input type="number" placeholder="e.g., 450"></div>
</div>

<h4 style="margin-top:14px">2. Safety & Compliance</h4>
<div class="form-row">
<div class="fi"><label>LTIs</label><input type="number" value="0"></div>
<div class="fi"><label>Near Misses Reported</label><input type="number" value="2"></div>
<div class="fi"><label>Drills Conducted</label><input type="number" value="8"></div>
<div class="fi"><label>PSC Inspections</label><input type="number" value="0"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Safety Highlights / Concerns</label><textarea placeholder="Notable safety events, observations, improvements..."></textarea></div></div>

<h4 style="margin-top:14px">3. Crew Matters</h4>
<div class="form-row">
<div class="fi"><label>Crew Changes</label><input type="number" value="1"></div>
<div class="fi"><label>Medical Cases</label><input type="number" value="0"></div>
<div class="fi"><label>Grievances</label><input type="number" value="0"></div>
<div class="fi"><label>Crew Morale</label><select><option selected>Good</option><option>Very Good</option><option>Fair</option><option>Poor</option></select></div>
</div>

<h4 style="margin-top:14px">4. Technical / Maintenance</h4>
<div class="form-row">
<div class="fi"><label>PMS Compliance (%)</label><input type="number" value="94"></div>
<div class="fi"><label>Overdue Jobs</label><input type="number" value="3"></div>
<div class="fi"><label>Class Surveys</label><input type="text" value="Annual SE due this month"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Technical Issues / Repairs</label><textarea placeholder="Major repairs, equipment issues, spare parts needed..."></textarea></div></div>

<h4 style="margin-top:14px">5. Master's Comments</h4>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>General Observations & Recommendations</label><textarea rows="4" placeholder="Overall assessment, concerns, recommendations for shore management..."></textarea></div></div>

<div style="display:flex;gap:8px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-file-export"></i> Generate Report</button>
<button class="tbtn tbtn-s">Save Draft</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-print"></i> Print Preview</button>
</div>
</div>
<div class="tp" id="mnr-1">
<h4 style="margin-bottom:12px">Report History</h4>
<table class="tbl">
<tr><th>Month</th><th>Submitted</th><th>To</th><th>Status</th><th>Action</th></tr>
<tr><td>May 2026</td><td>Jun 1</td><td>Superintendent + Fleet Dir</td><td><span class="b gn">Acknowledged</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>April 2026</td><td>May 1</td><td>Superintendent + Fleet Dir</td><td><span class="b gn">Acknowledged</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>March 2026</td><td>Apr 1</td><td>Superintendent + Fleet Dir</td><td><span class="b gn">Acknowledged</span></td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
<div class="tp" id="mnr-2">
<h4 style="margin-bottom:12px">Monthly KPI Dashboard</h4>
<table class="tbl">
<tr><th>KPI</th><th>Mar</th><th>Apr</th><th>May</th><th>Jun (MTD)</th><th>Target</th><th>Trend</th></tr>
<tr><td>LTI Frequency Rate</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><span class="b gn">✓ On Target</span></td></tr>
<tr><td>Near Miss Reports</td><td>1</td><td>2</td><td>2</td><td>0</td><td>≥2/mo</td><td><span class="b gn">✓ Good Culture</span></td></tr>
<tr><td>PMS Compliance (%)</td><td>92</td><td>93</td><td>94</td><td>94</td><td>≥95%</td><td><span class="b yl">↗ Improving</span></td></tr>
<tr><td>Fuel Efficiency (MT/day)</td><td>24.0</td><td>23.5</td><td>23.0</td><td>22.5</td><td>≤24</td><td><span class="b gn">✓ Below Target</span></td></tr>
<tr><td>CII Rating</td><td>B</td><td>B</td><td>B</td><td>B</td><td>B or better</td><td><span class="b gn">✓ On Target</span></td></tr>
<tr><td>PSC Deficiencies</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><span class="b gn">✓ Clean</span></td></tr>
<tr><td>Crew Retention (%)</td><td>95</td><td>95</td><td>96</td><td>96</td><td>≥90%</td><td><span class="b gn">✓ Excellent</span></td></tr>
</table>
</div>
<div class="tp" id="mnr-3">
<h4 style="margin-bottom:12px">Submit Report to Shore</h4>
<div class="form-row">
<div class="fi"><label>Report</label><select><option>Monthly Master's Report — June 2026</option><option>Monthly Master's Report — May 2026 (Resubmit)</option></select></div>
<div class="fi"><label>Submit To</label><select><option>Superintendent (L6) + Fleet Director (L2)</option><option>Superintendent (L6) Only</option><option>All Shore Management</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Cover Note</label><textarea placeholder="Brief note to accompany the report..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Submit Report</button>
</div>
</div>
</div>

<div class="screen" id="s-voyagereport">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-file-export" style="color:var(--cy)"></i> Voyage Reports</h3><div class="ca"><button class="tbtn tbtn-p tbtn-sm"><i class="fa-solid fa-file-export"></i> Generate</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="vr">Arrival Report</button>
<button class="tb" data-action="stab" data-tabgroup="vr">Departure Report</button>
<button class="tb" data-action="stab" data-tabgroup="vr">Voyage Summary</button>
<button class="tb" data-action="stab" data-tabgroup="vr">SoF (Statement of Facts)</button>
</div>
<div class="tp active" id="vr-0">
<h4 style="margin-bottom:12px">Arrival Report</h4>
<div class="form-row">
<div class="fi"><label>Port</label><input type="text" placeholder="e.g., Fujairah"></div>
<div class="fi"><label>Arrival Date/Time (LT)</label><input type="datetime-local"></div>
<div class="fi"><label>Arrival Date/Time (UTC)</label><input type="datetime-local"></div>
<div class="fi"><label>Berth / Anchorage</label><input type="text" placeholder="e.g., Berth A-3"></div>
</div>
<div class="form-row">
<div class="fi"><label>Pilot On Board Time</label><input type="time"></div>
<div class="fi"><label>First Line Ashore</label><input type="time"></div>
<div class="fi"><label>All Fast Time</label><input type="time"></div>
<div class="fi"><label>Gangway Down Time</label><input type="time"></div>
</div>
<div class="form-row">
<div class="fi"><label>Draft Fwd (m)</label><input type="number" step="0.01"></div>
<div class="fi"><label>Draft Aft (m)</label><input type="number" step="0.01"></div>
<div class="fi"><label>Displacement (MT)</label><input type="number"></div>
</div>
<h4 style="margin-top:14px">Bunker ROB at Arrival</h4>
<div class="form-row">
<div class="fi"><label>HFO (MT)</label><input type="number" step="0.1"></div>
<div class="fi"><label>LSMGO (MT)</label><input type="number" step="0.1"></div>
<div class="fi"><label>VLSFO (MT)</label><input type="number" step="0.1"></div>
<div class="fi"><label>FW (MT)</label><input type="number" step="0.1"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Master's Remarks</label><textarea placeholder="Arrival conditions, weather, any notable events..."></textarea></div></div>
<div style="display:flex;gap:8px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Submit Arrival Report</button>
<button class="tbtn tbtn-s">Save Draft</button>
</div>
</div>
<div class="tp" id="vr-1">
<h4 style="margin-bottom:12px">Departure Report</h4>
<div class="form-row">
<div class="fi"><label>Port</label><input type="text" placeholder="e.g., Jebel Ali"></div>
<div class="fi"><label>Departure Date/Time (LT)</label><input type="datetime-local"></div>
<div class="fi"><label>Next Port</label><input type="text" placeholder="e.g., Fujairah OPL"></div>
<div class="fi"><label>ETA Next Port</label><input type="datetime-local"></div>
</div>
<div class="form-row">
<div class="fi"><label>Pilot Off Time</label><input type="time"></div>
<div class="fi"><label>Last Line Away</label><input type="time"></div>
<div class="fi"><label>Full Away Time</label><input type="time"></div>
</div>
<div class="form-row">
<div class="fi"><label>Draft Fwd (m)</label><input type="number" step="0.01"></div>
<div class="fi"><label>Draft Aft (m)</label><input type="number" step="0.01"></div>
<div class="fi"><label>Cargo On Board (MT)</label><input type="number"></div>
</div>
<h4 style="margin-top:14px">Bunker ROB at Departure</h4>
<div class="form-row">
<div class="fi"><label>HFO (MT)</label><input type="number" step="0.1"></div>
<div class="fi"><label>LSMGO (MT)</label><input type="number" step="0.1"></div>
<div class="fi"><label>VLSFO (MT)</label><input type="number" step="0.1"></div>
<div class="fi"><label>FW (MT)</label><input type="number" step="0.1"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Master's Remarks</label><textarea placeholder="Departure conditions, operations summary, cargo details..."></textarea></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-paper-plane"></i> Submit Departure Report</button>
</div>
<div class="tp" id="vr-2">
<h4 style="margin-bottom:12px">Voyage Summary — V-2026/13 (Last Completed)</h4>
<table class="tbl">
<tr><td style="font-weight:600">Voyage</td><td>V-2026/13</td><td style="font-weight:600">Vessel</td><td>MV CrewDex Pioneer</td></tr>
<tr><td style="font-weight:600">From</td><td>Singapore</td><td style="font-weight:600">To</td><td>Jebel Ali, UAE</td></tr>
<tr><td style="font-weight:600">Departed</td><td>May 20, 2026</td><td style="font-weight:600">Arrived</td><td>May 28, 2026</td></tr>
<tr><td style="font-weight:600">Distance (NM)</td><td>3,280</td><td style="font-weight:600">Sea Days</td><td>8.0</td></tr>
<tr><td style="font-weight:600">Avg Speed (kts)</td><td>12.2</td><td style="font-weight:600">Weather Loss (hrs)</td><td>4</td></tr>
<tr><td style="font-weight:600">HFO Consumed</td><td>186 MT</td><td style="font-weight:600">MGO Consumed</td><td>16.8 MT</td></tr>
<tr><td style="font-weight:600">Cargo (Discharge)</td><td>42,500 MT Crude</td><td style="font-weight:600">Cargo Ops Duration</td><td>48 hrs</td></tr>
</table>
<div style="margin-top:14px"><button class="tbtn tbtn-s"><i class="fa-solid fa-print"></i> Print Voyage Summary</button></div>
</div>
<div class="tp" id="vr-3">
<h4 style="margin-bottom:12px">Statement of Facts (SoF)</h4>
<div class="form-row">
<div class="fi"><label>Port</label><input type="text" placeholder="e.g., Jebel Ali"></div>
<div class="fi"><label>Voyage</label><input type="text" placeholder="e.g., V-2026/13"></div>
</div>
<h4 style="margin-top:14px">Timeline of Events</h4>
<table class="tbl">
<tr><th>Date/Time</th><th>Event</th><th>Remarks</th></tr>
<tr><td><input type="datetime-local"></td><td><input type="text" placeholder="e.g., NOR Tendered"></td><td><input type="text" placeholder="Remarks"></td></tr>
<tr><td><input type="datetime-local"></td><td><input type="text" placeholder="e.g., Pilot On Board"></td><td><input type="text" placeholder="Remarks"></td></tr>
<tr><td><input type="datetime-local"></td><td><input type="text" placeholder="e.g., All Fast"></td><td><input type="text" placeholder="Remarks"></td></tr>
<tr><td><input type="datetime-local"></td><td><input type="text" placeholder="e.g., Cargo Commenced"></td><td><input type="text" placeholder="Remarks"></td></tr>
<tr><td><input type="datetime-local"></td><td><input type="text" placeholder="e.g., Cargo Completed"></td><td><input type="text" placeholder="Remarks"></td></tr>
<tr><td><input type="datetime-local"></td><td><input type="text" placeholder="e.g., Departure"></td><td><input type="text" placeholder="Remarks"></td></tr>
</table>
<div style="display:flex;gap:8px;margin-top:14px">
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Save SoF</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-plus"></i> Add Row</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-print"></i> Print SoF</button>
</div>
</div>
</div>
</div>

<div class="screen" id="s-aialerts">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-robot" style="color:var(--bl)"></i> AI Smart Alerts & Predictions</h3><div class="ca"><button class="tbtn tbtn-s tbtn-sm"><i class="fa-solid fa-gear"></i> Configure</button></div></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="aia">Active Alerts</button>
<button class="tb" data-action="stab" data-tabgroup="aia">Predictions</button>
<button class="tb" data-action="stab" data-tabgroup="aia">Alert History</button>
<button class="tb" data-action="stab" data-tabgroup="aia">Configure Alerts</button>
</div>
<div class="tp active" id="aia-0">
<div class="info-bar" style="background:#E3F2FD;border-color:#0F2C5A"><i class="fa-solid fa-robot" style="color:#06122B"></i> <strong>CrewDex AI</strong> analyzes vessel data, crew patterns, and regulatory requirements to generate smart alerts and predictions.</div>

<h4 style="margin-bottom:10px">Active AI Alerts</h4>
<table class="tbl">
<tr><th>Priority</th><th>Category</th><th>Alert</th><th>Confidence</th><th>Action</th></tr>
<tr><td><span class="b rd">High</span></td><td>Document</td><td>2/O Tanaka GMDSS GOC expires Jun 15 — renewal not yet confirmed by shore. Risk of non-compliance at next PSC.</td><td>98%</td><td><button class="tbtn tbtn-p tbtn-sm">Act</button></td></tr>
<tr><td><span class="b yl">Medium</span></td><td>Crew</td><td>C/E Rajendra at 5.8 months — fatigue risk elevated. Relief confirmed Jun 8. Monitor workload.</td><td>85%</td><td><button class="tbtn tbtn-s tbtn-sm">Note</button></td></tr>
<tr><td><span class="b yl">Medium</span></td><td>Maintenance</td><td>ME cylinder liner wear trend suggests replacement needed within 2,000 running hours.</td><td>78%</td><td><button class="tbtn tbtn-s tbtn-sm">Plan</button></td></tr>
<tr><td><span class="b bl">Low</span></td><td>Safety</td><td>SIRE inspection Jun 20 — Ch.4 Navigation readiness at 70%. Recommend focused prep session.</td><td>92%</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td><span class="b bl">Info</span></td><td>Weather</td><td>Possible wind shift to NW 20-25 kts at Fujairah anchorage Jun 5-6. Plan mooring accordingly.</td><td>72%</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>

<h4 style="margin-top:16px">Bulk Alert Action</h4>
<div class="form-row"><div class="fi"><label>Filter Alerts</label><select><option>All Active</option><option>High Priority Only</option><option>Document Alerts</option><option>Maintenance Alerts</option><option>Crew Alerts</option></select></div>
<div class="fi"><label>Bulk Action</label><select><option>Acknowledge All</option><option>Escalate Selected</option><option>Dismiss Low Priority</option></select></div></div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-check-double"></i> Apply</button>
</div>
<div class="tp" id="aia-1">
<h4 style="margin-bottom:12px">AI Predictions</h4>
<table class="tbl">
<tr><th>Category</th><th>Prediction</th><th>Timeframe</th><th>Confidence</th><th>Recommendation</th></tr>
<tr><td><i class="fa-solid fa-gears" style="color:var(--yl)"></i> PMS</td><td>FO Purifier #1 may require overhaul based on running hours and vibration trend</td><td>Next 60 days</td><td>75%</td><td>Schedule during next port call with spare parts</td></tr>
<tr><td><i class="fa-solid fa-users" style="color:var(--bl)"></i> Crew</td><td>Bosun Osei approaching 6-month mark — performance may decline per fleet data</td><td>Jul 2026</td><td>70%</td><td>Plan relief or discuss contract extension</td></tr>
<tr><td><i class="fa-solid fa-leaf" style="color:var(--gn)"></i> CII</td><td>Current trajectory maintains CII Rating B through Q3. Speed reduction to 11.5 kts could achieve A rating.</td><td>Q3 2026</td><td>82%</td><td>Discuss with charterer for slow steaming</td></tr>
<tr><td><i class="fa-solid fa-clipboard-check" style="color:var(--vt)"></i> PSC</td><td>Fujairah PSC probability: 35% based on vessel age, flag, and port targeting</td><td>Jun 4-10</td><td>68%</td><td>Maintain readiness score above 90%</td></tr>
</table>
</div>
<div class="tp" id="aia-2">
<h4 style="margin-bottom:12px">Alert History — Last 30 Days</h4>
<table class="tbl">
<tr><th>Date</th><th>Alert</th><th>Priority</th><th>Action Taken</th><th>Outcome</th></tr>
<tr><td>May 28</td><td>Near miss trend: 2 crane-related incidents in 30 days</td><td><span class="b yl">Medium</span></td><td>Pre-use crane inspection enforced</td><td><span class="b gn">Resolved</span></td></tr>
<tr><td>May 20</td><td>2/E Hassan rest hours approaching marginal</td><td><span class="b yl">Medium</span></td><td>Watch schedule adjusted</td><td><span class="b gn">Resolved</span></td></tr>
<tr><td>May 15</td><td>ORB entry gap detected — May 12-14</td><td><span class="b bl">Low</span></td><td>Entries backdated with explanation</td><td><span class="b gn">Resolved</span></td></tr>
</table>
</div>
<div class="tp" id="aia-3">
<h4 style="margin-bottom:12px">Configure AI Alert Preferences</h4>
<div class="form-row">
<div class="fi"><label>Certificate Expiry Warning (days)</label><select><option>30 days</option><option>60 days</option><option selected>90 days</option><option>120 days</option></select></div>
<div class="fi"><label>Rest Hour Marginal Threshold</label><select><option>At limit (10 hrs)</option><option selected>Within 0.5 hrs of limit</option><option>Within 1 hr of limit</option></select></div>
<div class="fi"><label>PMS Overdue Tolerance (days)</label><select><option>0 (Immediate)</option><option selected>3 days</option><option>7 days</option></select></div>
</div>
<div class="form-row">
<div class="fi"><label>Weather Alert Threshold</label><select><option>BF 5+</option><option selected>BF 6+</option><option>BF 7+</option></select></div>
<div class="fi"><label>Crew Fatigue Monitoring</label><select><option selected>Enabled</option><option>Disabled</option></select></div>
<div class="fi"><label>AI Daily Briefing</label><select><option selected>Enabled — 0600 daily</option><option>Disabled</option></select></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Save Preferences</button>
</div>
</div>
</div>

<div class="screen" id="s-aiassist">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-wand-magic-sparkles" style="color:var(--vt)"></i> AI Assistant — CrewDex Copilot</h3></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="aias">Ask AI</button>
<button class="tb" data-action="stab" data-tabgroup="aias">Quick Reports</button>
<button class="tb" data-action="stab" data-tabgroup="aias">Regulatory Lookup</button>
<button class="tb" data-action="stab" data-tabgroup="aias">AI Log</button>
</div>
<div class="tp active" id="aias-0">
<div class="info-bar" style="background:#EDE7F6;border-color:#7E57C2"><i class="fa-solid fa-wand-magic-sparkles" style="color:#4527A0"></i> <strong>CrewDex AI Copilot</strong> can help you draft reports, look up regulations, analyze vessel data, and answer maritime questions.</div>

<h4 style="margin-bottom:12px">Ask AI Assistant</h4>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Your Question or Request</label><textarea rows="3" placeholder="e.g., Draft a pre-arrival message to Fujairah agent, or What are the MLC rest hour requirements?"></textarea></div></div>
<div class="form-row">
<div class="fi"><label>Context</label><select><option>General Maritime</option><option>This Vessel's Data</option><option>Regulations (SOLAS/MARPOL/MLC)</option><option>SIRE VIQ Preparation</option><option>PSC Readiness</option><option>Report Drafting</option></select></div>
<div class="fi"><label>Output Format</label><select><option>Text Response</option><option>Draft Document</option><option>Checklist</option><option>Table/Data</option></select></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-wand-magic-sparkles"></i> Ask AI</button>

<div style="margin-top:16px;padding:16px;background:#F5F7FA;border-radius:8px">
<h4 style="margin-bottom:8px"><i class="fa-solid fa-lightbulb" style="color:var(--yl)"></i> Suggested Queries</h4>
<div style="display:flex;flex-wrap:wrap;gap:8px">
<button class="tbtn tbtn-s tbtn-sm">Draft night order for Fujairah approach</button>
<button class="tbtn tbtn-s tbtn-sm">Summarize SIRE Ch.4 requirements</button>
<button class="tbtn tbtn-s tbtn-sm">Pre-arrival checklist for tanker at Fujairah</button>
<button class="tbtn tbtn-s tbtn-sm">MLC rest hour deviation justification template</button>
<button class="tbtn tbtn-s tbtn-sm">Draft noon report for today</button>
<button class="tbtn tbtn-s tbtn-sm">PSC interview prep — common questions</button>
</div>
</div>
</div>
<div class="tp" id="aias-1">
<h4 style="margin-bottom:12px">AI Quick Report Generator</h4>
<div class="form-row">
<div class="fi"><label>Report Type</label><select><option>Pre-Arrival Report</option><option>Departure Report</option><option>Noon Report (Auto-fill)</option><option>Drill Report Template</option><option>Incident Report Template</option><option>Monthly Master's Report Draft</option><option>SoF Template</option><option>Voyage Summary</option></select></div>
<div class="fi"><label>For</label><input type="text" placeholder="e.g., Fujairah, V-2026/14"></div>
<div class="fi"><label>Generate</label><button class="tbtn tbtn-p"><i class="fa-solid fa-wand-magic-sparkles"></i> Generate</button></div>
</div>

<div style="margin-top:14px;padding:16px;background:#F5F7FA;border-radius:8px;font-size:13px">
<h4 style="margin-bottom:8px">AI Generated — Pre-Arrival Report (Fujairah)</h4>
<p><em>This is a sample AI-generated output. In production, this would be populated with real vessel data.</em></p>
<p style="margin-top:8px"><strong>To:</strong> Agent — Sharaf Shipping, Fujairah</p>
<p><strong>Subject:</strong> Pre-Arrival Notification — MV CrewDex Pioneer</p>
<p style="margin-top:8px">Dear Sir, Please be advised that MV CrewDex Pioneer (IMO 9876543) expects to arrive at Fujairah OPL on Jun 4, 2026 at approximately 0600 LT for loading operations...</p>
</div>
</div>
<div class="tp" id="aias-2">
<h4 style="margin-bottom:12px">Regulatory Quick Lookup</h4>
<div class="form-row">
<div class="fi"><label>Regulation</label><select><option>SOLAS</option><option>MARPOL</option><option>MLC 2006</option><option>STCW</option><option>ISM Code</option><option>ISPS Code</option><option>BWM Convention</option><option>COLREG</option></select></div>
<div class="fi"><label>Chapter / Standard</label><input type="text" placeholder="e.g., Chapter III Reg 19, Standard A2.3"></div>
<div class="fi"><label>Search</label><button class="tbtn tbtn-p"><i class="fa-solid fa-search"></i> Lookup</button></div>
</div>

<div style="margin-top:14px;padding:16px;background:#F5F7FA;border-radius:8px;font-size:13px">
<h4 style="margin-bottom:8px">Sample: MLC 2006 — Standard A2.3 (Hours of Rest)</h4>
<p><strong>Minimum rest hours:</strong> 10 hours in any 24-hour period, 77 hours in any 7-day period.</p>
<p><strong>Rest periods:</strong> May be divided into no more than 2 periods, one of which must be at least 6 hours.</p>
<p><strong>Exceptions:</strong> Master may require immediate duty for safety of ship, persons on board, or cargo. Musters, drills, and emergency operations may interrupt rest.</p>
<p><strong>Documentation:</strong> Records must be maintained in a standardized format and available for PSC inspection.</p>
</div>
</div>
<div class="tp" id="aias-3">
<h4 style="margin-bottom:12px">AI Interaction Log</h4>
<table class="tbl">
<tr><th>Date</th><th>Query</th><th>Type</th><th>Result</th></tr>
<tr><td>Jun 2</td><td>Draft pre-arrival message to Fujairah agent</td><td>Report</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>Jun 1</td><td>SIRE VIQ Ch.4 key questions summary</td><td>Regulatory</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
<tr><td>May 28</td><td>Rest hour deviation justification for 2/E</td><td>Document</td><td><button class="tbtn tbtn-s tbtn-sm">View</button></td></tr>
</table>
</div>
</div>
</div>

<div class="screen" id="s-settings">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-gear" style="color:var(--text2)"></i> Settings & Preferences</h3></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="set">Profile</button>
<button class="tb" data-action="stab" data-tabgroup="set">Notifications</button>
<button class="tb" data-action="stab" data-tabgroup="set">System</button>
<button class="tb" data-action="stab" data-tabgroup="set">About</button>
</div>
<div class="tp active" id="set-0">
<h4 style="margin-bottom:12px">Master Profile</h4>
<div class="form-row">
<div class="fi"><label>Name</label><input type="text" value="Capt. Vikram Mehta" readonly></div>
<div class="fi"><label>Rank</label><input type="text" value="Master" readonly></div>
<div class="fi"><label>CDC Number</label><input type="text" value="MUM-45672" readonly></div>
<div class="fi"><label>Email</label><input type="email" value="v.mehta@crewdex.com"></div>
</div>
<div class="form-row">
<div class="fi"><label>Vessel</label><input type="text" value="MV CrewDex Pioneer" readonly></div>
<div class="fi"><label>IMO</label><input type="text" value="9876543" readonly></div>
<div class="fi"><label>Flag</label><input type="text" value="Marshall Islands" readonly></div>
<div class="fi"><label>RBAC Role</label><input type="text" value="Vessel Master" readonly></div>
</div>
<div class="form-row">
<div class="fi"><label>Language</label><select><option selected>English</option><option>Hindi</option><option>Japanese</option><option>Filipino</option></select></div>
<div class="fi"><label>Time Format</label><select><option selected>24-Hour</option><option>12-Hour</option></select></div>
<div class="fi"><label>Date Format</label><select><option selected>DD/MM/YYYY</option><option>MM/DD/YYYY</option><option>YYYY-MM-DD</option></select></div>
<div class="fi"><label>Units</label><select><option selected>Metric (MT, meters)</option><option>Imperial</option></select></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-save"></i> Save Profile</button>
</div>
<div class="tp" id="set-1">
<h4 style="margin-bottom:12px">Notification Preferences</h4>
<table class="tbl">
<tr><th>Alert Type</th><th>On Screen</th><th>Email</th><th>Sound</th></tr>
<tr><td>Shore Messages (High Priority)</td><td><select><option selected>Yes</option><option>No</option></select></td><td><select><option selected>Yes</option><option>No</option></select></td><td><select><option selected>Yes</option><option>No</option></select></td></tr>
<tr><td>Shore Messages (Normal)</td><td><select><option selected>Yes</option><option>No</option></select></td><td><select><option>Yes</option><option selected>No</option></select></td><td><select><option>Yes</option><option selected>No</option></select></td></tr>
<tr><td>Certificate Expiry Alerts</td><td><select><option selected>Yes</option><option>No</option></select></td><td><select><option selected>Yes</option><option>No</option></select></td><td><select><option selected>Yes</option><option>No</option></select></td></tr>
<tr><td>PMS Overdue</td><td><select><option selected>Yes</option><option>No</option></select></td><td><select><option selected>Yes</option><option>No</option></select></td><td><select><option>Yes</option><option selected>No</option></select></td></tr>
<tr><td>Rest Hour Warnings</td><td><select><option selected>Yes</option><option>No</option></select></td><td><select><option selected>Yes</option><option>No</option></select></td><td><select><option selected>Yes</option><option>No</option></select></td></tr>
<tr><td>AI Predictions</td><td><select><option selected>Yes</option><option>No</option></select></td><td><select><option>Yes</option><option selected>No</option></select></td><td><select><option>Yes</option><option selected>No</option></select></td></tr>
</table>
<button class="tbtn tbtn-p" style="margin-top:14px"><i class="fa-solid fa-save"></i> Save Preferences</button>
</div>
<div class="tp" id="set-2">
<h4 style="margin-bottom:12px">System Information</h4>
<table class="tbl">
<tr><td style="font-weight:600">Portal Version</td><td>CrewDex Vessel Master Portal v3.0</td></tr>
<tr><td style="font-weight:600">Database Sync</td><td><span class="b gn">Connected</span> — Last sync: Jun 3, 2026 09:30</td></tr>
<tr><td style="font-weight:600">Satellite Link</td><td><span class="b gn">Active</span> — VSAT 512 Kbps</td></tr>
<tr><td style="font-weight:600">Offline Mode</td><td><span class="b bl">Available</span> — Data cached locally</td></tr>
<tr><td style="font-weight:600">Storage Used</td><td>2.4 GB of 10 GB</td></tr>
<tr><td style="font-weight:600">Connected Portals</td><td>Superintendent (L6), DPA (L4), CO (L7), Coordinator (L9), Fleet Dir (L2)</td></tr>
</table>
<div style="display:flex;gap:8px;margin-top:14px">
<button class="tbtn tbtn-s"><i class="fa-solid fa-sync"></i> Force Sync</button>
<button class="tbtn tbtn-s"><i class="fa-solid fa-download"></i> Download Offline Data</button>
</div>
</div>
<div class="tp" id="set-3">
<h4 style="margin-bottom:12px">About CrewDex</h4>
<div style="padding:16px;background:#F5F7FA;border-radius:8px">
<h3 style="color:var(--brand)"><i class="fa-solid fa-ship"></i> CrewDex Maritime Crew Management System</h3>
<p style="margin-top:8px;font-size:13px;color:var(--text2)">Comprehensive maritime crew management platform connecting shore offices with vessel operations. RBAC-enabled with 10-level hierarchy from MD to Vessel Master.</p>
<table class="tbl" style="margin-top:12px">
<tr><td style="font-weight:600">Version</td><td>3.0.0</td></tr>
<tr><td style="font-weight:600">Build</td><td>2026.06.03</td></tr>
<tr><td style="font-weight:600">License</td><td>CrewDex Maritime Pvt Ltd</td></tr>
<tr><td style="font-weight:600">Standards</td><td>ISM Code, STCW, MLC 2006, SOLAS, MARPOL, SIRE 2.0</td></tr>
<tr><td style="font-weight:600">Vessel Type Support</td><td>Tankers, Offshore (AHTS/PSV), Bulk, Container — Universal</td></tr>
</table>
</div>
</div>
</div>
</div>

<div class="screen" id="s-auditlog">
<div class="card">
<div class="ch"><h3><i class="fa-solid fa-clock-rotate-left" style="color:var(--text2)"></i> System Audit Log</h3></div>
<div class="tabs">
<button class="tb active" data-action="stab" data-tabgroup="al">Recent Activity</button>
<button class="tb" data-action="stab" data-tabgroup="al">Search Log</button>
<button class="tb" data-action="stab" data-tabgroup="al">Export</button>
</div>
<div class="tp active" id="al-0">
<h4 style="margin-bottom:12px">Recent Activity — Last 48 Hours</h4>
<table class="tbl">
<tr><th>Timestamp</th><th>User</th><th>Action</th><th>Module</th><th>Details</th></tr>
<tr><td>Jun 3, 09:30</td><td>Capt. Mehta</td><td>Read Message</td><td>Shore Comm</td><td>Opened message from Superintendent</td></tr>
<tr><td>Jun 3, 08:00</td><td>Capt. Mehta</td><td>Login</td><td>System</td><td>Portal session started</td></tr>
<tr><td>Jun 2, 18:00</td><td>Capt. Mehta</td><td>Issued Night Order</td><td>Standing Orders</td><td>Night Order V14-003</td></tr>
<tr><td>Jun 2, 14:30</td><td>Capt. Mehta</td><td>Sent Message</td><td>Shore Comm</td><td>Departure report to Superintendent</td></tr>
<tr><td>Jun 2, 14:00</td><td>Capt. Mehta</td><td>Updated Voyage</td><td>Voyage Planning</td><td>V-2026/14 departure recorded</td></tr>
<tr><td>Jun 2, 12:00</td><td>Capt. Mehta</td><td>Submitted Noon Report</td><td>Noon Reports</td><td>Daily noon position report</td></tr>
<tr><td>Jun 2, 10:00</td><td>Capt. Mehta</td><td>Approved PTW</td><td>Permit to Work</td><td>PTW-2026-040 — Working Aloft</td></tr>
<tr><td>Jun 1, 16:00</td><td>Capt. Mehta</td><td>Recorded Drill</td><td>Drills</td><td>Fire drill + Abandon ship</td></tr>
<tr><td>Jun 1, 14:00</td><td>Capt. Mehta</td><td>Updated Rest Hours</td><td>Rest Hours</td><td>May monthly records finalized</td></tr>
<tr><td>Jun 1, 10:00</td><td>Capt. Mehta</td><td>Submitted Report</td><td>Monthly Report</td><td>Master's monthly report — May 2026</td></tr>
</table>
</div>
<div class="tp" id="al-1">
<h4 style="margin-bottom:12px">Search Audit Log</h4>
<div class="form-row">
<div class="fi"><label>Date From</label><input type="date" value="2026-06-01"></div>
<div class="fi"><label>Date To</label><input type="date" value="2026-06-03"></div>
<div class="fi"><label>User</label><select><option selected>All Users</option><option>Capt. Mehta</option></select></div>
<div class="fi"><label>Module</label><select><option selected>All Modules</option><option>Shore Comm</option><option>Voyage Planning</option><option>Noon Reports</option><option>Drills</option><option>Rest Hours</option><option>Permit to Work</option><option>Standing Orders</option><option>Crew Change</option><option>Documents</option><option>PMS</option></select></div>
</div>
<div class="form-row">
<div class="fi"><label>Action Type</label><select><option selected>All Actions</option><option>Create</option><option>Update</option><option>Delete</option><option>Submit</option><option>Approve</option><option>Login/Logout</option></select></div>
<div class="fi"><label>Search Text</label><input type="text" placeholder="Search in details..."></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-search"></i> Search</button>
</div>
<div class="tp" id="al-2">
<h4 style="margin-bottom:12px">Export Audit Log</h4>
<div class="form-row">
<div class="fi"><label>Date Range</label><select><option>Last 7 Days</option><option selected>Last 30 Days</option><option>Last 90 Days</option><option>Custom Range</option></select></div>
<div class="fi"><label>Format</label><select><option>PDF</option><option>Excel (XLSX)</option><option>CSV</option></select></div>
<div class="fi"><label>Include</label><select><option>All Actions</option><option>Safety-Related Only</option><option>Document Changes Only</option><option>Login/Access Only</option></select></div>
</div>
<button class="tbtn tbtn-p"><i class="fa-solid fa-download"></i> Export Log</button>
</div>
</div>
</div>


<!-- MODAL: Quick Message -->
<div class="modal-overlay" id="modal-message">
<div class="modal">
<div class="mh"><h3><i class="fa-solid fa-paper-plane"></i> Quick Message to Shore</h3><span class="mx" data-action="closeModal" data-modal="modal-message">&times;</span></div>
<div class="mb">
<div class="form-row">
<div class="fi"><label>To</label><select><option>Superintendent (L6)</option><option>DPA (L4)</option><option>Crewing Officer (L7)</option><option>Fleet Director (L2)</option><option>All</option></select></div>
<div class="fi"><label>Priority</label><select><option>Normal</option><option>High</option><option>Urgent</option></select></div>
</div>
<div class="form-row"><div class="fi"><label>Subject</label><input type="text" placeholder="Subject"></div></div>
<div class="form-row"><div class="fi"><label>Message</label><textarea rows="4" placeholder="Type message..."></textarea></div></div>
<div style="display:flex;gap:8px"><button class="tbtn tbtn-p" data-action="closeModal" data-modal="modal-message"><i class="fa-solid fa-paper-plane"></i> Send</button><button class="tbtn" data-action="closeModal" data-modal="modal-message">Cancel</button></div>
</div>
</div>
</div>

<!-- MODAL: Emergency -->
<div class="modal-overlay" id="modal-emergency">
<div class="modal">
<div class="mh"><h3 style="color:var(--rd)"><i class="fa-solid fa-exclamation-triangle"></i> Emergency Report</h3><span class="mx" data-action="closeModal" data-modal="modal-emergency">&times;</span></div>
<div class="mb">
<div class="info-bar" style="background:#FFEBEE;border-color:#E53935"><i class="fa-solid fa-exclamation-circle" style="color:#C62828"></i> This will immediately notify the DPA, Superintendent, and Fleet Director.</div>
<div class="form-row">
<div class="fi"><label>Emergency Type</label><select><option>Fire / Explosion</option><option>Collision / Grounding</option><option>Man Overboard</option><option>Pollution Incident</option><option>Piracy / Security</option><option>Medical Emergency</option><option>Flooding</option><option>Structural Failure</option><option>Other</option></select></div>
<div class="fi"><label>Position</label><input type="text" placeholder="Current position"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Situation Report</label><textarea rows="4" placeholder="Describe the emergency situation..."></textarea></div></div>
<div class="form-row">
<div class="fi"><label>Assistance Required?</label><select><option>No — Managing On Board</option><option>Yes — Tug Required</option><option>Yes — Medical Evacuation</option><option>Yes — Salvage</option><option>Yes — Coast Guard</option></select></div>
<div class="fi"><label>Persons at Risk</label><input type="number" placeholder="Number"></div>
</div>
<div style="display:flex;gap:8px"><button class="tbtn tbtn-d" data-action="closeModal" data-modal="modal-emergency"><i class="fa-solid fa-exclamation-triangle"></i> Send Emergency Alert</button><button class="tbtn" data-action="closeModal" data-modal="modal-emergency">Cancel</button></div>
</div>
</div>
</div>

<!-- MODAL: Crew Sign-On Quick -->
<div class="modal-overlay" id="modal-signon">
<div class="modal">
<div class="mh"><h3><i class="fa-solid fa-user-plus"></i> Quick Crew Sign-On</h3><span class="mx" data-action="closeModal" data-modal="modal-signon">&times;</span></div>
<div class="mb">
<div class="form-row">
<div class="fi"><label>Crew Name</label><input type="text" placeholder="Full name"></div>
<div class="fi"><label>Rank</label><select><option>2nd Engineer</option><option>Chief Engineer</option><option>AB</option><option>Other</option></select></div>
</div>
<div class="form-row">
<div class="fi"><label>Date & Time</label><input type="datetime-local"></div>
<div class="fi"><label>Port</label><input type="text" placeholder="e.g., Fujairah"></div>
</div>
<div class="form-row">
<div class="fi"><label>Documents Verified?</label><select><option>Yes — All Valid</option><option>Partial</option><option>Pending</option></select></div>
<div class="fi"><label>D&A Test</label><select><option>Passed</option><option>Pending</option></select></div>
</div>
<div style="display:flex;gap:8px"><button class="tbtn tbtn-p" data-action="closeModal" data-modal="modal-signon"><i class="fa-solid fa-check"></i> Register Sign-On</button><button class="tbtn" data-action="closeModal" data-modal="modal-signon">Cancel</button></div>
</div>
</div>
</div>

<!-- MODAL: Confirm Action -->
<div class="modal-overlay" id="modal-confirm">
<div class="modal" style="max-width:400px">
<div class="mh"><h3><i class="fa-solid fa-question-circle"></i> Confirm Action</h3><span class="mx" data-action="closeModal" data-modal="modal-confirm">&times;</span></div>
<div class="mb">
<p style="font-size:14px;margin-bottom:16px">Are you sure you want to proceed with this action? This will be recorded in the audit log.</p>
<div style="display:flex;gap:8px;justify-content:flex-end"><button class="tbtn tbtn-p" data-action="closeModal" data-modal="modal-confirm">Confirm</button><button class="tbtn" data-action="closeModal" data-modal="modal-confirm">Cancel</button></div>
</div>
</div>
</div>

<!-- MODAL: Write Crew Appraisal -->
<div class="modal-overlay" id="modal-quick-appraisal">
<div class="modal" style="max-width:900px">
<div class="mh"><h3><i class="fa-solid fa-pen" style="color:var(--yl)"></i> Write Crew Appraisal</h3><span class="mx" data-action="closeModal" data-modal="modal-quick-appraisal">&times;</span></div>
<div class="mb">
<div class="form-row">
<div class="fi"><label>Crew Member</label><select><option>Select crew...</option><option>C/O S. Raghavan</option><option>2/O K. Tanaka</option><option>3/O R. Fernandez</option><option>C/E P. Rajendra</option><option>2/E M. Hassan</option><option>3/E A. Petrov</option><option>ETO J. Santos</option><option>Bosun B. Osei</option></select></div>
<div class="fi"><label>Appraisal Type</label><select><option>Mid-Contract</option><option>End-of-Contract</option><option>Special (Early Termination)</option></select></div>
<div class="fi"><label>Period From</label><input type="date"></div>
<div class="fi"><label>Period To</label><input type="date" value="2026-06-03"></div>
</div>

<h4 style="margin-top:14px">Competency Ratings</h4>
<table class="tbl">
<tr><th>Competency Area</th><th>Rating</th><th>Comments</th></tr>
<tr><td>Professional Knowledge & Skills</td><td><select><option>Outstanding</option><option>Very Good</option><option>Good</option><option>Satisfactory</option><option>Below Average</option></select></td><td><input type="text" placeholder="Comments..."></td></tr>
<tr><td>Safety Awareness & Compliance</td><td><select><option>Outstanding</option><option>Very Good</option><option>Good</option><option>Satisfactory</option><option>Below Average</option></select></td><td><input type="text" placeholder="Comments..."></td></tr>
<tr><td>Teamwork & Communication</td><td><select><option>Outstanding</option><option>Very Good</option><option>Good</option><option>Satisfactory</option><option>Below Average</option></select></td><td><input type="text" placeholder="Comments..."></td></tr>
<tr><td>Leadership (if applicable)</td><td><select><option>Outstanding</option><option>Very Good</option><option>Good</option><option>Satisfactory</option><option>Below Average</option><option>N/A</option></select></td><td><input type="text" placeholder="Comments..."></td></tr>
<tr><td>Reliability & Discipline</td><td><select><option>Outstanding</option><option>Very Good</option><option>Good</option><option>Satisfactory</option><option>Below Average</option></select></td><td><input type="text" placeholder="Comments..."></td></tr>
<tr><td>Maintenance & Housekeeping</td><td><select><option>Outstanding</option><option>Very Good</option><option>Good</option><option>Satisfactory</option><option>Below Average</option></select></td><td><input type="text" placeholder="Comments..."></td></tr>
</table>

<div class="form-row" style="margin-top:14px">
<div class="fi"><label>Overall Rating</label><select><option>Outstanding</option><option>Very Good</option><option>Good</option><option>Satisfactory</option><option>Below Average</option></select></div>
<div class="fi"><label>Recommend for Re-employment?</label><select><option>Yes — Strongly Recommended</option><option>Yes — Recommended</option><option>Yes — With Conditions</option><option>Not Recommended</option></select></div>
<div class="fi"><label>Ready for Promotion?</label><select><option>Not Yet</option><option>Within 12 Months</option><option>Ready Now</option><option>Already Qualified</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Master's Detailed Remarks</label><textarea rows="4" placeholder="Provide detailed assessment of the crew member's performance..."></textarea></div></div>
<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px">
<button class="tbtn tbtn-p" data-action="closeModal" data-modal="modal-quick-appraisal"><i class="fa-solid fa-save"></i> Save Appraisal</button>
<button class="tbtn tbtn-s" data-action="closeModal" data-modal="modal-quick-appraisal"><i class="fa-solid fa-paper-plane"></i> Submit to Shore</button>
<button class="tbtn" data-action="closeModal" data-modal="modal-quick-appraisal">Cancel</button>
</div>
</div>
</div>
</div>

<!-- MODAL: Request Crew Change -->
<div class="modal-overlay" id="modal-request-change">
<div class="modal" style="max-width:760px">
<div class="mh"><h3><i class="fa-solid fa-paper-plane" style="color:var(--yl)"></i> Request Crew Change</h3><span class="mx" data-action="closeModal" data-modal="modal-request-change">&times;</span></div>
<div class="mb">
<div class="info-bar"><i class="fa-solid fa-circle-info"></i> Submit a new crew change request to the Crewing Office (L7) for review and scheduling.</div>
<div class="form-row">
<div class="fi"><label>Crew to be Relieved</label><select><option>Select crew member...</option><option>C/E P. Rajendra — 5.8 months OB</option><option>Bosun B. Osei — 5.0 months OB</option><option>2/O K. Tanaka — 4.8 months OB</option><option>2/E M. Hassan — 3.4 months OB</option><option>C/O S. Raghavan — 2.0 months OB</option></select></div>
<div class="fi"><label>Preferred Port</label><input type="text" placeholder="e.g., Fujairah, Singapore"></div>
</div>
<div class="form-row">
<div class="fi"><label>Preferred Date</label><input type="date"></div>
<div class="fi"><label>Reason</label><select><option>Contract Completion</option><option>Medical</option><option>Family Emergency</option><option>Performance</option><option>Company Decision</option><option>Crew Request</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Master's Remarks</label><textarea rows="4" placeholder="Any specific requirements or recommendations..."></textarea></div></div>
<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px">
<button class="tbtn tbtn-p" data-action="closeModal" data-modal="modal-request-change"><i class="fa-solid fa-paper-plane"></i> Submit Request to Shore</button>
<button class="tbtn tbtn-s" data-action="closeModal" data-modal="modal-request-change"><i class="fa-solid fa-save"></i> Save Draft</button>
<button class="tbtn" data-action="closeModal" data-modal="modal-request-change">Cancel</button>
</div>
</div>
</div>
</div>

<!-- MODAL: Close Non-Conformity / Observation -->
<div class="modal-overlay" id="modal-close-ncr">
<div class="modal" style="max-width:760px">
<div class="mh"><h3><i class="fa-solid fa-clipboard-check" style="color:var(--yl)"></i> Close Non-Conformity / Observation</h3><span class="mx" data-action="closeModal" data-modal="modal-close-ncr">&times;</span></div>
<div class="mb">
<div class="form-row">
<div class="fi"><label>NCR/OBS Reference</label><select><option>OBS-2024-07 — Enclosed space checklist</option><option>OBS-2024-06 — Navigation checklist BRM</option></select></div>
<div class="fi"><label>Corrective Action Taken</label><select><option>Procedure Updated</option><option>Training Conducted</option><option>Checklist Revised</option><option>Equipment Repaired</option><option>System Improved</option></select></div>
<div class="fi"><label>Date Completed</label><input type="date"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Evidence / Details</label><textarea rows="4" placeholder="Describe corrective action taken and provide evidence of effectiveness..."></textarea></div></div>
<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px">
<button class="tbtn tbtn-p" data-action="closeModal" data-modal="modal-close-ncr"><i class="fa-solid fa-check"></i> Submit Closure</button>
<button class="tbtn tbtn-s" data-action="closeModal" data-modal="modal-close-ncr">Notify DPA</button>
<button class="tbtn" data-action="closeModal" data-modal="modal-close-ncr">Cancel</button>
</div>
</div>
</div>
</div>

<!-- MODAL: Quick VIQ Prep Action -->
<div class="modal-overlay" id="modal-viq-prep">
<div class="modal" style="max-width:620px">
<div class="mh"><h3><i class="fa-solid fa-magnifying-glass-chart" style="color:var(--yl)"></i> Quick VIQ Prep Action</h3><span class="mx" data-action="closeModal" data-modal="modal-viq-prep">&times;</span></div>
<div class="mb">
<div class="info-bar"><i class="fa-solid fa-circle-info"></i> Assign an action against this VIQ 8 chapter to bring it to inspection-ready status.</div>
<div class="form-row">
<div class="fi" style="grid-column:1/-1"><label>Chapter</label><select data-prefill-select><option>Ch 1 — General Information (95%)</option><option>Ch 2 — Certification (90%)</option><option>Ch 3 — Crew Management (85%)</option><option>Ch 4 — Navigation (70%)</option><option>Ch 5 — Safety Management (85%)</option><option>Ch 6 — Pollution Prevention (90%)</option><option>Ch 7 — Structural Condition (80%)</option><option>Ch 8 — Cargo &amp; Ballast (75%)</option><option>Ch 9 — Mooring (85%)</option><option>Ch 10 — Engine &amp; Steering (80%)</option></select></div>
</div>
<div class="form-row">
<div class="fi"><label>Action</label><select><option>Assign to Officer</option><option>Mark Ready</option><option>Schedule Review Session</option><option>Request Shore Support</option></select></div>
<div class="fi"><label>Assign To</label><select><option>Master</option><option>C/O Raghavan</option><option>C/E Rajendra</option><option>2/O Tanaka</option><option>3/O Fernandez</option></select></div>
<div class="fi"><label>Due Date</label><input type="date" value="2026-06-18"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Notes (optional)</label><textarea rows="3" placeholder="Specific items, evidence needed, follow-up..."></textarea></div></div>
<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px">
<button class="tbtn tbtn-p" data-action="closeModal" data-modal="modal-viq-prep"><i class="fa-solid fa-check"></i> Update</button>
<button class="tbtn" data-action="closeModal" data-modal="modal-viq-prep">Cancel</button>
</div>
</div>
</div>
</div>

<!-- MODAL: Quick Schedule Drill -->
<div class="modal-overlay" id="modal-schedule-drill">
<div class="modal" style="max-width:620px">
<div class="mh"><h3><i class="fa-solid fa-calendar-plus" style="color:var(--bl)"></i> Quick Schedule Drill</h3><span class="mx" data-action="closeModal" data-modal="modal-schedule-drill">&times;</span></div>
<div class="mb">
<div class="info-bar"><i class="fa-solid fa-circle-info"></i> Select the drill, pick a date and time, and confirm to add it to the upcoming schedule.</div>
<div class="form-row">
<div class="fi" style="grid-column:1/-1"><label>Drill</label><select data-prefill-select><option>Fire Drill (Jul 1)</option><option>Abandon Ship (Jul 1)</option><option>Man Overboard (Due Jun 15)</option><option>Oil Spill / SOPEP (Aug 25)</option><option>Enclosed Space Rescue (Aug 10)</option><option>Steering Gear Failure (Jul 20)</option><option>ISPS Security Drill (Aug 5)</option><option>Helicopter Operations (Before ops)</option></select></div>
</div>
<div class="form-row">
<div class="fi"><label>Date</label><input type="date" value="2026-06-07"></div>
<div class="fi"><label>Time</label><input type="time" value="10:00"></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Notes (optional)</label><textarea rows="3" placeholder="Scenario, participants, location, etc."></textarea></div></div>
<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px">
<button class="tbtn tbtn-p" data-action="closeModal" data-modal="modal-schedule-drill"><i class="fa-solid fa-calendar-plus"></i> Schedule Drill</button>
<button class="tbtn" data-action="closeModal" data-modal="modal-schedule-drill">Cancel</button>
</div>
</div>
</div>
</div>

<!-- MODAL: Submit Response to Shore (Management Review) -->
<div class="modal-overlay" id="modal-mr-respond">
<div class="modal" style="max-width:760px">
<div class="mh"><h3><i class="fa-solid fa-paper-plane" style="color:var(--yl)"></i> Submit Response to Shore</h3><span class="mx" data-action="closeModal" data-modal="modal-mr-respond">&times;</span></div>
<div class="mb">
<div class="form-row">
<div class="fi"><label>Reference</label><select><option>DPA — Close NCR-2024-07</option><option>Fleet Dir — Q2 Safety Objectives</option><option>Supt — Bridge procedures ECDIS</option></select></div>
<div class="fi"><label>Response Type</label><select><option>Corrective Action Report</option><option>Status Update</option><option>Evidence Submission</option><option>Request Extension</option></select></div>
</div>
<div class="form-row"><div class="fi" style="grid-column:1/-1"><label>Response Details</label><textarea rows="4" placeholder="Provide your response..."></textarea></div></div>
<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px">
<button class="tbtn tbtn-p" data-action="closeModal" data-modal="modal-mr-respond"><i class="fa-solid fa-paper-plane"></i> Submit Response</button>
<button class="tbtn" data-action="closeModal" data-modal="modal-mr-respond">Cancel</button>
</div>
</div>
</div>
</div>

<!-- MODAL: Quick Crew Search -->
<div class="modal-overlay" id="modal-crew-search">
<div class="modal" style="max-width:720px">
<div class="mh"><h3><i class="fa-solid fa-magnifying-glass" style="color:var(--bl)"></i> Quick Crew Search</h3><span class="mx" data-action="closeModal" data-modal="modal-crew-search">&times;</span></div>
<div class="mb">
<div class="info-bar"><i class="fa-solid fa-circle-info"></i> Search across all 24 crew on board by name, rank, department, or status.</div>
<div class="form-row">
<div class="fi" style="grid-column:1/-1"><label>Search by Name/Rank</label><input type="text" placeholder="e.g., Tanaka or 2/O" autofocus></div>
</div>
<div class="form-row">
<div class="fi"><label>Department</label><select><option>All</option><option>Deck</option><option>Engine</option><option>Catering</option></select></div>
<div class="fi"><label>Status</label><select><option>All</option><option>Active</option><option>Due Relief</option><option>On Leave</option></select></div>
<div class="fi"><label>Nationality</label><select><option>All</option><option>Indian</option><option>Filipino</option><option>Japanese</option><option>Russian</option><option>Egyptian</option><option>Ghanaian</option></select></div>
</div>
<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px">
<button class="tbtn tbtn-p" data-action="closeModal" data-modal="modal-crew-search"><i class="fa-solid fa-search"></i> Search</button>
<button class="tbtn" data-action="closeModal" data-modal="modal-crew-search">Cancel</button>
</div>
</div>
</div>
</div>

</div></div>
<!-- END content + main -->`;

const SCREEN_TITLES = {
  's-dashboard': 'Dashboard',
  's-crewonboard': 'Crew On Board',
  's-crewprofile': 'Crew Profile',
  's-watchschedule': 'Watch Schedule',
  's-resthours': 'Rest Hours (MLC)',
  's-musterlist': 'Muster List',
  's-cabins': 'Cabin Assignment',
  's-crewchange': 'Crew Change Planning',
  's-familiarization': 'Familiarization',
  's-appraisal': 'Crew Appraisal',
  's-emergency': 'Emergency Plan',
  's-ism': 'ISM / SMS',
  's-drills': 'Drills & Exercises',
  's-ptw': 'Permit to Work',
  's-risk': 'Risk Assessment',
  's-incidents': 'Incidents & Near Miss',
  's-psc': 'PSC Readiness',
  's-sire': 'SIRE / CDI / Vetting',
  's-deficiency': 'Deficiency Tracker',
  's-voyage': 'Voyage Planning',
  's-portops': 'Port Operations',
  's-noon': 'Noon Reports',
  's-shipcerts': 'Ship Certificates',
  's-crewdocs': 'Crew Documents',
  's-officiallog': 'Official Log Book',
  's-orders': 'Standing Orders',
  's-marpol': 'MARPOL / Env Logs',
  's-medical': 'Medical Log',
  's-welfare': 'Crew Welfare',
  's-grievance': 'Grievance',
  's-shorecomm': 'Shore Comm Hub',
  's-suptlink': 'Superintendent Link',
  's-dpalink': 'DPA Channel',
  's-crewinglink': 'Crewing Office Link',
  's-circulars': 'Company Circulars',
  's-pms': 'PMS Overview',
  's-stores': 'Stores & Provisions',
  's-budget': 'Vessel Budget',
  's-monthlyreport': 'Monthly Report',
  's-voyagereport': 'Voyage Reports',
  's-aialerts': 'AI Smart Alerts',
  's-aiassist': 'AI Assistant',
  's-settings': 'Settings',
  's-auditlog': 'Audit Log'
};

const FONT_AWESOME_HREF = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';

/* ---------------------------------------------------------------------------
 * Split the embedded mockup into "sidebar nav" and "main area" pieces so the
 * sidebar can be rebuilt in JSX (logo + collapse toggle + common logout
 * button) while the rest of the portal continues to render via
 * dangerouslySetInnerHTML.
 * ------------------------------------------------------------------------- */
const NAV_START_MARKER = '<div class="sbl">';
const MAIN_START_MARKER = '<!-- MAIN AREA -->';

const _navStartIdx = MASTER_PORTAL_HTML.indexOf(NAV_START_MARKER);
const _mainStartIdx = MASTER_PORTAL_HTML.indexOf(MAIN_START_MARKER);
const _sbCloseIdx = MASTER_PORTAL_HTML.lastIndexOf('</div>', _mainStartIdx);

const _rawSidebarNav = _navStartIdx >= 0 && _sbCloseIdx >= 0
  ? MASTER_PORTAL_HTML.substring(_navStartIdx, _sbCloseIdx)
  : '';
const _rawMain = _mainStartIdx >= 0
  ? MASTER_PORTAL_HTML.substring(_mainStartIdx)
  : MASTER_PORTAL_HTML;

// Wrap the trailing label text inside each nav item with a <span> so it can
// be hidden in the collapsed state without losing the icon.
const SIDEBAR_NAV_HTML = _rawSidebarNav.replace(
  /<div class="ni([^"]*)"([^>]*)><i class="([^"]+)"><\/i>\s*([^<]*?)<\/div>/g,
  '<div class="ni$1"$2><i class="$3"></i><span>$4</span></div>'
);
const MAIN_AREA_HTML = _rawMain;

const MasterPortal = ({ onSignOut }) => {
  const rootRef = useRef(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const toggleSidebar = () => setIsMinimized((v) => !v);

  // Load Font Awesome once (icons used throughout the mockup)
  useEffect(() => {
    const id = 'mp-fontawesome-cdn';
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href = FONT_AWESOME_HREF;
      document.head.appendChild(link);
    }
  }, []);

  // Drive nav / tabs / modals via a single click delegate
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const SCREEN_KEY = 'mp:activeScreen';
    const TABS_KEY = 'mp:activeTabs';

    const readTabsState = () => {
      try {
        const raw = window.localStorage.getItem(TABS_KEY);
        return raw ? JSON.parse(raw) : {};
      } catch (_) {
        return {};
      }
    };

    const writeTabsState = (state) => {
      try {
        window.localStorage.setItem(TABS_KEY, JSON.stringify(state));
      } catch (_) {
        /* ignore quota / privacy errors */
      }
    };

    const setActiveScreen = (id, { persist = true } = {}) => {
      root.querySelectorAll('.screen').forEach((el) => el.classList.remove('active'));
      const target = root.querySelector('#' + CSS.escape(id));
      if (target) target.classList.add('active');

      root.querySelectorAll('.ni').forEach((el) => el.classList.remove('active'));
      const navItem = root.querySelector('.ni[data-target="' + id + '"]');
      if (navItem) navItem.classList.add('active');

      const titleEl = root.querySelector('#page-title');
      if (titleEl && SCREEN_TITLES[id]) {
        titleEl.textContent = SCREEN_TITLES[id];
      }
      const main = root.querySelector('.main');
      if (main) main.scrollTop = 0;

      if (persist) {
        try {
          window.localStorage.setItem(SCREEN_KEY, id);
        } catch (_) {
          /* ignore */
        }
      }
    };

    const applyTab = (prefix, idx) => {
      const panels = root.querySelectorAll('.tp[id^="' + prefix + '-"]');
      if (!panels.length) return false;
      let found = false;
      let tabsContainer = null;
      panels.forEach((p) => {
        p.classList.remove('active');
        const card = p.closest('.card');
        if (card && !tabsContainer) tabsContainer = card.querySelector('.tabs');
      });
      const targetPanel = root.querySelector('#' + CSS.escape(prefix + '-' + idx));
      if (targetPanel) {
        targetPanel.classList.add('active');
        found = true;
      }
      if (tabsContainer) {
        const tabButtons = Array.from(tabsContainer.children).filter(
          (c) => c.classList && c.classList.contains('tb')
        );
        tabButtons.forEach((t) => t.classList.remove('active'));
        if (tabButtons[idx]) tabButtons[idx].classList.add('active');
      }
      return found;
    };

    const switchTab = (btn, prefix, { persist = true } = {}) => {
      const tabs = btn.parentElement;
      if (!tabs) return;
      tabs.querySelectorAll('.tb').forEach((t) => t.classList.remove('active'));
      btn.classList.add('active');
      const idx = Array.from(tabs.children)
        .filter((c) => c.classList && c.classList.contains('tb'))
        .indexOf(btn);
      const card = tabs.closest('.card') || tabs.parentElement;
      if (!card) return;
      card.querySelectorAll('.tp').forEach((p) => {
        if (p.id && p.id.startsWith(prefix + '-')) p.classList.remove('active');
      });
      const panel = card.querySelector('#' + CSS.escape(prefix + '-' + idx));
      if (panel) panel.classList.add('active');

      if (persist) {
        const state = readTabsState();
        state[prefix] = idx;
        writeTabsState(state);
      }
    };

    // Restore screen + tabs from previous session
    try {
      const savedScreen = window.localStorage.getItem(SCREEN_KEY);
      if (savedScreen && root.querySelector('#' + CSS.escape(savedScreen))) {
        setActiveScreen(savedScreen, { persist: false });
      }
    } catch (_) {
      /* ignore */
    }
    const savedTabs = readTabsState();
    Object.keys(savedTabs).forEach((prefix) => {
      const idx = savedTabs[prefix];
      if (typeof idx === 'number') applyTab(prefix, idx);
    });

    const setModal = (id, open) => {
      const overlay = root.querySelector('#' + CSS.escape(id));
      if (overlay) overlay.classList.toggle('active', open);
    };

    const handleClick = (e) => {
      // Close modal when clicking on backdrop
      const backdrop = e.target.classList && e.target.classList.contains('modal-overlay');
      if (backdrop) {
        e.target.classList.remove('active');
        return;
      }
      const el = e.target.closest('[data-action]');
      if (!el || !root.contains(el)) return;
      const action = el.getAttribute('data-action');
      if (action === 'nav') {
        const target = el.getAttribute('data-target');
        if (target) setActiveScreen(target);
      } else if (action === 'stab') {
        const group = el.getAttribute('data-tabgroup');
        if (group) switchTab(el, group);
      } else if (action === 'openModal') {
        const id = el.getAttribute('data-modal');
        if (id) {
          setModal(id, true);
          const prefill = el.getAttribute('data-prefill');
          if (prefill) {
            const overlay = root.querySelector('#' + CSS.escape(id));
            const targetSelect =
              overlay && overlay.querySelector('select[data-prefill-select]');
            if (targetSelect) {
              const match = Array.from(targetSelect.options).find(
                (o) => o.value === prefill || o.textContent.trim() === prefill,
              );
              if (match) targetSelect.value = match.value;
            }
          }
        }
      } else if (action === 'closeModal') {
        const id = el.getAttribute('data-modal');
        if (id) setModal(id, false);
      } else if (action === 'toggleRH') {
        const isRest = el.classList.contains('rh-rest');
        el.classList.toggle('rh-rest', !isRest);
        el.classList.toggle('rh-work', isRest);
        const valEl = el.querySelector('.rh-hr-val');
        if (valEl) valEl.textContent = isRest ? 'W' : 'R';
        // Update totals + compliance pill on the parent tracker
        const tracker = el.closest('.rh-tracker');
        if (tracker) {
          const restCount = tracker.querySelectorAll('.rh-hr.rh-rest').length;
          const workCount = tracker.querySelectorAll('.rh-hr.rh-work').length;
          const restEl = tracker.querySelector('[data-rh-sum="rest"]');
          const workEl = tracker.querySelector('[data-rh-sum="work"]');
          if (restEl) restEl.textContent = restCount + 'h';
          if (workEl) workEl.textContent = workCount + 'h';
          const bar = tracker.querySelector('[data-rh-bar]');
          if (bar) bar.style.width = ((restCount / 24) * 100).toFixed(2) + '%';
          const statusPill = tracker.querySelector('[data-rh-status]');
          const statusText = tracker.querySelector('[data-rh-status-text]');
          if (statusPill && statusText) {
            statusPill.classList.remove('status-ok', 'status-warn', 'status-bad');
            const iconEl = statusPill.querySelector('i');
            if (restCount >= 10) {
              statusPill.classList.add('status-ok');
              statusText.textContent = 'Compliant';
              if (iconEl) iconEl.className = 'fa-solid fa-check-circle';
            } else if (restCount >= 8) {
              statusPill.classList.add('status-warn');
              statusText.textContent = 'Marginal — ' + restCount + 'h rest';
              if (iconEl) iconEl.className = 'fa-solid fa-triangle-exclamation';
            } else {
              statusPill.classList.add('status-bad');
              statusText.textContent = 'Non-compliant — ' + restCount + 'h rest';
              if (iconEl) iconEl.className = 'fa-solid fa-circle-xmark';
            }
          }
        }
      } else if (action === 'signOut') {
        if (typeof onSignOut === 'function') onSignOut();
      }
    };

    root.addEventListener('click', handleClick);
    return () => root.removeEventListener('click', handleClick);
  }, [onSignOut]);

  return (
    <div
      ref={rootRef}
      className={`mp-shell${isMinimized ? ' minimized' : ''}`}
      style={{
        position: 'fixed',
        inset: 0,
        background: '#F5F7FA',
        overflow: 'hidden',
        zIndex: 50
      }}
    >
      <nav id="sb" className="sb">
        <button
          type="button"
          className="sb-toggle"
          onClick={toggleSidebar}
          title={isMinimized ? 'Expand Sidebar' : 'Collapse Sidebar'}
          aria-label={isMinimized ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          <i
            className={`fa-solid ${
              isMinimized ? 'fa-chevron-right' : 'fa-chevron-left'
            }`}
          />
        </button>

        <PortalSidebarLogo
          isLightMode={false}
          portalTitle="Vessel Master Portal"
          collapsed={isMinimized}
        />

        <div className="vessel-badge-wrap">
          {!isMinimized && (
            <div className="vessel-badge">
              <i className="fa-solid fa-anchor" />
              <div>
                <strong>MV CrewDex Pioneer</strong>
                <br />
                IMO 9876543 &bull; Marshall Islands
              </div>
            </div>
          )}
        </div>

        <div
          className="sb-content"
          dangerouslySetInnerHTML={{ __html: SIDEBAR_NAV_HTML }}
        />

        <div className="user-block">
          <div className="user-ava" aria-hidden>
            M
          </div>
          {!isMinimized && (
            <div className="user-info">
              <div className="un">Master</div>
              <div className="ur">Vessel Command</div>
            </div>
          )}
          <PortalLogoutButton onClick={onSignOut} />
        </div>
      </nav>

      <div
        className="mp-main-host"
        dangerouslySetInnerHTML={{ __html: MAIN_AREA_HTML }}
      />
    </div>
  );
};

export default MasterPortal;
