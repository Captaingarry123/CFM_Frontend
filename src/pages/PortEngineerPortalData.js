/* Auto-generated from Techportengineer_Portal_UI_Reference.html */
/* eslint-disable */

export function buildContentMap({ reviewPanel, historyTable, vesselCards }) {
  const contentMap = {
// ======================== TO-PORTAL ========================
'to-portal': {
'My Tasks': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v">23</div><div class="kpi-l">Open Tasks</div></div>
  <div class="kpi"><div class="kpi-v red">4</div><div class="kpi-l">Overdue Tasks</div></div>
  <div class="kpi"><div class="kpi-v">17</div><div class="kpi-l">Completed This Week</div></div>
  <div class="kpi"><div class="kpi-v amber">6</div><div class="kpi-l">Pending Approval</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-clipboard-list pe-card-icon" aria-hidden="true"></i> My Task Queue</div>
<table><thead><tr><th>Task ID</th><th>Vessel</th><th>Type</th><th>Description</th><th>Priority</th><th>Due Date</th><th>Status</th></tr></thead><tbody>
<tr><td>TSK-2601</td><td>MV Pacific Dawn</td><td><span class="badge badge-blue">PMS</span></td><td>ME Cylinder Liner Inspection — Unit 3</td><td><span class="badge badge-red">CRITICAL</span></td><td>2026-08-01</td><td><span class="badge badge-red">Overdue</span></td></tr>
<tr><td>TSK-2602</td><td>MV Atlantic Star</td><td><span class="badge badge-amb">Defect</span></td><td>Cargo Pump #2 Seal Replacement</td><td><span class="badge badge-red">HIGH</span></td><td>2026-08-05</td><td><span class="badge badge-amb">In Progress</span></td></tr>
<tr><td>TSK-2603</td><td>MV Nordic Spirit</td><td><span class="badge badge-pur">PR</span></td><td>Turbocharger Spare Parts Requisition</td><td><span class="badge badge-amb">MEDIUM</span></td><td>2026-08-08</td><td><span class="badge badge-blue">Pending</span></td></tr>
<tr><td>TSK-2604</td><td>MV Gulf Pioneer</td><td><span class="badge badge-grn">NCR</span></td><td>Bilge Alarm Sensor Calibration</td><td><span class="badge badge-amb">MEDIUM</span></td><td>2026-08-10</td><td><span class="badge badge-blue">Pending</span></td></tr>
<tr><td>TSK-2605</td><td>MV Pacific Dawn</td><td><span class="badge badge-blue">PMS</span></td><td>Emergency Generator Load Test</td><td><span class="badge badge-grn">LOW</span></td><td>2026-08-12</td><td><span class="badge badge-grn">Scheduled</span></td></tr>
<tr><td>TSK-2606</td><td>MV Atlantic Star</td><td><span class="badge badge-amb">Defect</span></td><td>Steering Gear Hydraulic Leak</td><td><span class="badge badge-red">HIGH</span></td><td>2026-08-03</td><td><span class="badge badge-red">Overdue</span></td></tr>
<tr><td>TSK-2607</td><td>MV Nordic Spirit</td><td><span class="badge badge-blue">PMS</span></td><td>Aux Boiler Safety Valve Test</td><td><span class="badge badge-amb">MEDIUM</span></td><td>2026-08-14</td><td><span class="badge badge-grn">Scheduled</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'tsk-review',title:'Overdue Critical Task Review',item:'TSK-2601 — ME Cylinder Liner Inspection Unit 3',finding:'Task overdue by 3 days. Chief Engineer reports vessel awaiting specialist tooling.',details:[['Vessel','MV Pacific Dawn'],['Due Date','2026-08-01'],['Category','PMS — Main Engine'],['Assigned To','Chief Engineer']]})}
${historyTable([['2026-08-03','Task Escalated','MV Pacific Dawn','TSK-2601 escalated — overdue critical PMS','Tech Superintendent','Escalated'],['2026-08-02','PR Submitted','MV Nordic Spirit','PR-4521 Turbocharger spares submitted','Tech Superintendent','Pending'],['2026-08-01','Job Created','MV Atlantic Star','JO-3341 Cargo pump seal replacement','Chief Engineer','Active'],['2026-07-31','Defect Reported','MV Gulf Pioneer','DEF-892 Bilge alarm sensor malfunction','2nd Engineer','Open'],['2026-07-30','NCR Raised','MV Atlantic Star','NCR-156 Steering gear maintenance gap','Tech Superintendent','Submitted']])}`,

'Job Orders': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v">31</div><div class="kpi-l">Active Job Orders</div></div>
  <div class="kpi"><div class="kpi-v red">5</div><div class="kpi-l">Delayed Jobs</div></div>
  <div class="kpi"><div class="kpi-v blue">12</div><div class="kpi-l">Awaiting Parts</div></div>
  <div class="kpi"><div class="kpi-v">89</div><div class="kpi-l">Completed (Q3)</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-pen-to-square pe-card-icon" aria-hidden="true"></i> Active Job Orders Summary</div>
<table><thead><tr><th>Job Order</th><th>Vessel</th><th>Equipment</th><th>Type</th><th>Priority</th><th>Started</th><th>Est. Completion</th><th>Status</th></tr></thead><tbody>
<tr><td>JO-3341</td><td>MV Atlantic Star</td><td>Cargo Pump #2</td><td>Corrective</td><td><span class="badge badge-red">HIGH</span></td><td>2026-08-01</td><td>2026-08-06</td><td><span class="badge badge-amb">In Progress</span></td></tr>
<tr><td>JO-3342</td><td>MV Pacific Dawn</td><td>ME Cylinder Unit 3</td><td>Planned</td><td><span class="badge badge-red">CRITICAL</span></td><td>2026-07-28</td><td>2026-08-04</td><td><span class="badge badge-red">Delayed</span></td></tr>
<tr><td>JO-3343</td><td>MV Nordic Spirit</td><td>Aux Boiler #1</td><td>Planned</td><td><span class="badge badge-amb">MEDIUM</span></td><td>2026-08-02</td><td>2026-08-09</td><td><span class="badge badge-grn">On Track</span></td></tr>
<tr><td>JO-3344</td><td>MV Gulf Pioneer</td><td>Purifier #2</td><td>Corrective</td><td><span class="badge badge-amb">MEDIUM</span></td><td>2026-08-03</td><td>2026-08-07</td><td><span class="badge badge-amb">Awaiting Parts</span></td></tr>
<tr><td>JO-3345</td><td>MV Atlantic Star</td><td>Steering Gear</td><td>Emergency</td><td><span class="badge badge-red">CRITICAL</span></td><td>2026-08-03</td><td>2026-08-05</td><td><span class="badge badge-amb">In Progress</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'jo-delay',title:'Delayed Job Order Review',item:'JO-3342 — ME Cylinder Unit 3 Liner Inspection',finding:'Job delayed 4 days. Specialist gauge kit not available onboard. Service engineer required.',details:[['Vessel','MV Pacific Dawn'],['Original Due','2026-08-01'],['Equipment','Main Engine — Unit 3 Cylinder'],['Root Cause','Tooling shortage — calibration gauge unavailable']]})}
${historyTable([['2026-08-03','Job Created','MV Atlantic Star','JO-3345 Steering gear emergency repair','Chief Engineer','Active'],['2026-08-02','Job Updated','MV Pacific Dawn','JO-3342 status changed to Delayed','Tech Superintendent','Notified'],['2026-08-01','Job Created','MV Atlantic Star','JO-3341 Cargo pump seal replacement','Chief Engineer','Active'],['2026-07-31','Job Completed','MV Nordic Spirit','JO-3338 Fuel injector overhaul','Chief Engineer','Closed'],['2026-07-30','Job Created','MV Gulf Pioneer','JO-3344 Purifier corrective maintenance','2nd Engineer','Active']])}`,

'PO Tracker': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v">14</div><div class="kpi-l">My Active PRs</div></div>
  <div class="kpi"><div class="kpi-v amber">3</div><div class="kpi-l">Pending TS Approval</div></div>
  <div class="kpi"><div class="kpi-v blue">8</div><div class="kpi-l">Orders in Transit</div></div>
  <div class="kpi"><div class="kpi-v red">2</div><div class="kpi-l">Urgent / Overdue</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-box pe-card-icon" aria-hidden="true"></i> Purchase Requisition Tracker</div>
<table><thead><tr><th>PR No.</th><th>Vessel</th><th>Description</th><th>Category</th><th>Amount (USD)</th><th>Submitted</th><th>Status</th></tr></thead><tbody>
<tr><td>PR-4521</td><td>MV Nordic Spirit</td><td>Turbocharger rotor bearings (set)</td><td>Engine Spares</td><td>12,400</td><td>2026-08-02</td><td><span class="badge badge-amb">Pending Approval</span></td></tr>
<tr><td>PR-4518</td><td>MV Pacific Dawn</td><td>ME Cylinder liner gauge kit</td><td>Tools</td><td>3,200</td><td>2026-07-30</td><td><span class="badge badge-red">Urgent</span></td></tr>
<tr><td>PR-4515</td><td>MV Atlantic Star</td><td>Cargo pump mechanical seal</td><td>Deck Spares</td><td>8,750</td><td>2026-07-28</td><td><span class="badge badge-grn">Approved — PO Issued</span></td></tr>
<tr><td>PR-4512</td><td>MV Gulf Pioneer</td><td>Purifier disc stack</td><td>Engine Spares</td><td>5,600</td><td>2026-07-25</td><td><span class="badge badge-blue">In Transit</span></td></tr>
<tr><td>PR-4510</td><td>MV Nordic Spirit</td><td>Hydraulic hoses — steering gear</td><td>Deck Spares</td><td>2,100</td><td>2026-07-24</td><td><span class="badge badge-grn">Delivered</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'pr-urgent',title:'Urgent Spare Part Requisition',item:'PR-4518 — ME Cylinder Liner Gauge Kit',finding:'Critical tooling needed for overdue PMS job JO-3342. Vendor confirms 48-hr express delivery available.',details:[['Vessel','MV Pacific Dawn'],['Amount','USD 3,200'],['Vendor','MAN Energy Solutions'],['Linked Job','JO-3342 — ME Cylinder Inspection']]})}
${historyTable([['2026-08-02','PR Submitted','MV Nordic Spirit','PR-4521 Turbocharger bearings — USD 12,400','Tech Superintendent','Pending'],['2026-07-30','PR Submitted','MV Pacific Dawn','PR-4518 Gauge kit — urgent','Tech Superintendent','Pending'],['2026-07-28','PR Approved','MV Atlantic Star','PR-4515 Cargo pump seal — PO issued','Vendor','Processing'],['2026-07-25','PR Approved','MV Gulf Pioneer','PR-4512 Purifier disc stack','Vendor','Shipped'],['2026-07-24','Delivered','MV Nordic Spirit','PR-4510 Hydraulic hoses received','Chief Engineer','Closed']])}`,

'Document Submissions': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v">8</div><div class="kpi-l">Pending Submissions</div></div>
  <div class="kpi"><div class="kpi-v red">2</div><div class="kpi-l">Overdue Reports</div></div>
  <div class="kpi"><div class="kpi-v">34</div><div class="kpi-l">Submitted This Month</div></div>
  <div class="kpi"><div class="kpi-v blue">5</div><div class="kpi-l">Under TS Review</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-file-lines pe-card-icon" aria-hidden="true"></i> Pending Document Submissions</div>
<table><thead><tr><th>Document</th><th>Vessel</th><th>Type</th><th>Due Date</th><th>Status</th></tr></thead><tbody>
<tr><td>Monthly Technical Report — July 2026</td><td>MV Pacific Dawn</td><td>Report</td><td>2026-08-02</td><td><span class="badge badge-red">Overdue</span></td></tr>
<tr><td>PMS Compliance Summary Q3</td><td>Fleet-wide</td><td>Report</td><td>2026-08-05</td><td><span class="badge badge-amb">Due Soon</span></td></tr>
<tr><td>Defect Closure Report — DEF-881</td><td>MV Nordic Spirit</td><td>Technical</td><td>2026-08-07</td><td><span class="badge badge-blue">In Progress</span></td></tr>
<tr><td>Aux Boiler Inspection Report</td><td>MV Nordic Spirit</td><td>Survey</td><td>2026-08-10</td><td><span class="badge badge-blue">Draft</span></td></tr>
<tr><td>ORB Entry — July 2026</td><td>MV Gulf Pioneer</td><td>Environmental</td><td>2026-08-03</td><td><span class="badge badge-red">Overdue</span></td></tr>
<tr><td>Class Survey Preparation Report</td><td>MV Atlantic Star</td><td>Survey</td><td>2026-08-15</td><td><span class="badge badge-grn">Scheduled</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'doc-overdue',title:'Overdue Report Submission',item:'Monthly Technical Report — July 2026 — MV Pacific Dawn',finding:'Report 2 days overdue. Chief Engineer has submitted vessel data but shore-side analysis pending.',details:[['Vessel','MV Pacific Dawn'],['Report Type','Monthly Technical Report'],['Due Date','2026-08-02'],['Submitted By','Chief Engineer (vessel data only)']]})}
${historyTable([['2026-08-03','Report Overdue','MV Pacific Dawn','Monthly Technical Report July 2026','Tech Superintendent','Flagged'],['2026-08-01','Document Submitted','MV Atlantic Star','Class survey prep checklist','Class Surveyor','Under Review'],['2026-07-31','Report Submitted','MV Nordic Spirit','Defect analysis report Q2','Tech Superintendent','Approved'],['2026-07-30','Document Updated','MV Gulf Pioneer','SMS Manual rev. 12','Tech Superintendent','Under Review'],['2026-07-28','Report Submitted','Fleet-wide','Fleet PMS compliance June 2026','Tech Superintendent','Approved']])}`
},

// ======================== PMS ========================
'pms': {
'Due Jobs': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v red">7</div><div class="kpi-l">Due Within 7 Days</div></div>
  <div class="kpi"><div class="kpi-v amber">22</div><div class="kpi-l">Due Within 30 Days</div></div>
  <div class="kpi"><div class="kpi-v red">4</div><div class="kpi-l">Overdue Items</div></div>
  <div class="kpi"><div class="kpi-v">94.2%</div><div class="kpi-l">PMS Compliance Rate</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-calendar-days pe-card-icon" aria-hidden="true"></i> PMS Jobs Due — Next 30 Days</div>
<table><thead><tr><th>PMS Code</th><th>Vessel</th><th>Equipment</th><th>Job Description</th><th>Interval</th><th>Due Date</th><th>Status</th></tr></thead><tbody>
<tr><td>PMS-ME-301</td><td>MV Pacific Dawn</td><td>Main Engine Unit 3</td><td>Cylinder liner measurement</td><td>6,000 hrs</td><td>2026-08-01</td><td><span class="badge badge-red">Overdue</span></td></tr>
<tr><td>PMS-AE-102</td><td>MV Atlantic Star</td><td>Aux Engine #1</td><td>Fuel injector overhaul</td><td>4,000 hrs</td><td>2026-08-06</td><td><span class="badge badge-amb">Due Soon</span></td></tr>
<tr><td>PMS-BLR-201</td><td>MV Nordic Spirit</td><td>Aux Boiler #1</td><td>Safety valve test & calibration</td><td>12 months</td><td>2026-08-09</td><td><span class="badge badge-blue">Scheduled</span></td></tr>
<tr><td>PMS-PUR-401</td><td>MV Gulf Pioneer</td><td>FO Purifier #2</td><td>Disc stack inspection</td><td>3,000 hrs</td><td>2026-08-07</td><td><span class="badge badge-amb">Due Soon</span></td></tr>
<tr><td>PMS-SG-101</td><td>MV Atlantic Star</td><td>Steering Gear</td><td>Hydraulic system test</td><td>3 months</td><td>2026-08-11</td><td><span class="badge badge-blue">Scheduled</span></td></tr>
<tr><td>PMS-EG-501</td><td>MV Pacific Dawn</td><td>Emergency Generator</td><td>Full load test</td><td>6 months</td><td>2026-08-12</td><td><span class="badge badge-blue">Scheduled</span></td></tr>
<tr><td>PMS-CRN-301</td><td>MV Nordic Spirit</td><td>Deck Crane #1</td><td>Wire rope inspection</td><td>6 months</td><td>2026-08-15</td><td><span class="badge badge-blue">Scheduled</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'pms-critical',title:'Critical Overdue PMS Item',item:'PMS-ME-301 — ME Unit 3 Cylinder Liner Measurement',finding:'3 days overdue. Class-critical item — continued operation without measurement risks class condition.',details:[['Vessel','MV Pacific Dawn'],['Running Hours','23,850 hrs (limit 24,000)'],['Last Done','2026-02-15'],['Class Requirement','Lloyd\'s Register — continuous survey']]})}
${historyTable([['2026-08-03','PMS Overdue Alert','MV Pacific Dawn','PMS-ME-301 flagged as class-critical overdue','Tech Superintendent','Escalated'],['2026-08-02','PMS Completed','MV Nordic Spirit','PMS-FW-201 Fresh water generator service','Chief Engineer','Closed'],['2026-08-01','PMS Scheduled','MV Atlantic Star','PMS-AE-102 Fuel injector overhaul planned','Chief Engineer','Scheduled'],['2026-07-31','PMS Completed','MV Gulf Pioneer','PMS-ME-101 Crankcase inspection','Chief Engineer','Closed'],['2026-07-29','PMS Updated','Fleet-wide','Monthly PMS compliance report generated','Tech Superintendent','Submitted']])}`,

'Overdue': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v red">4</div><div class="kpi-l">Total Overdue</div></div>
  <div class="kpi"><div class="kpi-v red">2</div><div class="kpi-l">Class-Critical Overdue</div></div>
  <div class="kpi"><div class="kpi-v amber">1</div><div class="kpi-l">Awaiting Parts</div></div>
  <div class="kpi"><div class="kpi-v blue">1</div><div class="kpi-l">Service Eng Required</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-triangle-exclamation pe-card-icon" aria-hidden="true"></i> Overdue PMS Jobs</div>
<table><thead><tr><th>PMS Code</th><th>Vessel</th><th>Equipment</th><th>Description</th><th>Due Date</th><th>Days Overdue</th><th>Class Critical</th><th>Reason</th></tr></thead><tbody>
<tr><td>PMS-ME-301</td><td>MV Pacific Dawn</td><td>ME Unit 3</td><td>Cylinder liner measurement</td><td>2026-08-01</td><td><span class="badge badge-red">3</span></td><td><span class="badge badge-red">YES</span></td><td>Tooling unavailable</td></tr>
<tr><td>PMS-TG-201</td><td>MV Nordic Spirit</td><td>Turbogenerator #1</td><td>Governor calibration</td><td>2026-07-28</td><td><span class="badge badge-red">7</span></td><td><span class="badge badge-red">YES</span></td><td>Service engineer scheduling</td></tr>
<tr><td>PMS-IG-101</td><td>MV Gulf Pioneer</td><td>Inert Gas System</td><td>Scrubber tower inspection</td><td>2026-07-30</td><td><span class="badge badge-amb">5</span></td><td><span class="badge badge-gray">NO</span></td><td>Vessel at sea — next port Aug 08</td></tr>
<tr><td>PMS-FP-301</td><td>MV Atlantic Star</td><td>Fire Pump #2</td><td>Performance test</td><td>2026-07-31</td><td><span class="badge badge-amb">4</span></td><td><span class="badge badge-gray">NO</span></td><td>Parts on order</td></tr>
</tbody></table></div>
${reviewPanel({id:'pms-class-overdue',title:'Class-Critical Overdue PMS Review',item:'PMS-TG-201 — Turbogenerator #1 Governor Calibration',finding:'7 days overdue. DNV class requirement. Service engineer from Woodward needed. Risk of class condition if not completed within 14 days.',details:[['Vessel','MV Nordic Spirit'],['Class Society','DNV'],['Service Provider','Woodward Governor'],['Estimated Cost','USD 4,500 + travel']]})}
${historyTable([['2026-08-03','Overdue Alert','MV Pacific Dawn','PMS-ME-301 — 3 days overdue','Tech Superintendent','Escalated'],['2026-08-01','Overdue Alert','MV Nordic Spirit','PMS-TG-201 — 5 days overdue','Tech Superintendent','Escalated'],['2026-07-31','Overdue Alert','MV Atlantic Star','PMS-FP-301 — parts ordered','External Vendor','Awaiting'],['2026-07-30','Overdue Cleared','MV Gulf Pioneer','PMS-ME-101 completed after 2-day delay','Chief Engineer','Closed'],['2026-07-28','Overdue Alert','MV Nordic Spirit','PMS-TG-201 governor calibration due','Service Engineer','Pending']])}`,

'Completed': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v">47</div><div class="kpi-l">Completed This Month</div></div>
  <div class="kpi"><div class="kpi-v">89%</div><div class="kpi-l">On-Time Completion Rate</div></div>
  <div class="kpi"><div class="kpi-v">312</div><div class="kpi-l">YTD Completed</div></div>
  <div class="kpi"><div class="kpi-v blue">94.2%</div><div class="kpi-l">Fleet PMS Compliance</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-circle-check pe-card-icon" aria-hidden="true"></i> Recently Completed PMS Jobs</div>
<table><thead><tr><th>PMS Code</th><th>Vessel</th><th>Equipment</th><th>Description</th><th>Completed</th><th>By</th><th>On Time</th></tr></thead><tbody>
<tr><td>PMS-FW-201</td><td>MV Nordic Spirit</td><td>FW Generator</td><td>Plate heat exchanger service</td><td>2026-08-02</td><td>Chief Engineer</td><td><span class="badge badge-grn">Yes</span></td></tr>
<tr><td>PMS-ME-101</td><td>MV Gulf Pioneer</td><td>Main Engine</td><td>Crankcase inspection</td><td>2026-07-31</td><td>Chief Engineer</td><td><span class="badge badge-amb">2 days late</span></td></tr>
<tr><td>PMS-AC-301</td><td>MV Atlantic Star</td><td>AC Plant</td><td>Compressor overhaul</td><td>2026-07-30</td><td>2nd Engineer</td><td><span class="badge badge-grn">Yes</span></td></tr>
<tr><td>PMS-LO-201</td><td>MV Pacific Dawn</td><td>LO Purifier</td><td>Disc stack cleaning</td><td>2026-07-29</td><td>2nd Engineer</td><td><span class="badge badge-grn">Yes</span></td></tr>
<tr><td>PMS-SW-101</td><td>MV Nordic Spirit</td><td>Sea Water Cooling</td><td>Pump impeller inspection</td><td>2026-07-28</td><td>Chief Engineer</td><td><span class="badge badge-grn">Yes</span></td></tr>
</tbody></table></div>
${historyTable([['2026-08-02','PMS Completed','MV Nordic Spirit','PMS-FW-201 FW generator service','Chief Engineer','Verified'],['2026-07-31','PMS Completed','MV Gulf Pioneer','PMS-ME-101 Crankcase inspection','Chief Engineer','Verified'],['2026-07-30','PMS Completed','MV Atlantic Star','PMS-AC-301 AC compressor overhaul','2nd Engineer','Verified'],['2026-07-29','PMS Completed','MV Pacific Dawn','PMS-LO-201 LO purifier disc stack','2nd Engineer','Verified'],['2026-07-28','PMS Completed','MV Nordic Spirit','PMS-SW-101 SW pump impeller','Chief Engineer','Verified']])}`,

'Class Items': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v">18</div><div class="kpi-l">Total Class PMS Items</div></div>
  <div class="kpi"><div class="kpi-v red">2</div><div class="kpi-l">Overdue Class Items</div></div>
  <div class="kpi"><div class="kpi-v amber">4</div><div class="kpi-l">Due Within 30 Days</div></div>
  <div class="kpi"><div class="kpi-v">88.9%</div><div class="kpi-l">Class PMS Compliance</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-landmark pe-card-icon" aria-hidden="true"></i> Class-Related PMS Items</div>
<table><thead><tr><th>PMS Code</th><th>Vessel</th><th>Class Society</th><th>Equipment</th><th>Description</th><th>Survey Type</th><th>Due Date</th><th>Status</th></tr></thead><tbody>
<tr><td>PMS-ME-301</td><td>MV Pacific Dawn</td><td>Lloyd's Register</td><td>ME Unit 3</td><td>Cylinder liner measurement</td><td>Continuous</td><td>2026-08-01</td><td><span class="badge badge-red">Overdue</span></td></tr>
<tr><td>PMS-TG-201</td><td>MV Nordic Spirit</td><td>DNV</td><td>Turbogenerator #1</td><td>Governor calibration</td><td>Annual</td><td>2026-07-28</td><td><span class="badge badge-red">Overdue</span></td></tr>
<tr><td>PMS-BLR-201</td><td>MV Nordic Spirit</td><td>DNV</td><td>Aux Boiler #1</td><td>Safety valve test</td><td>Annual</td><td>2026-08-09</td><td><span class="badge badge-amb">Due Soon</span></td></tr>
<tr><td>PMS-SG-101</td><td>MV Atlantic Star</td><td>Bureau Veritas</td><td>Steering Gear</td><td>Hydraulic system test</td><td>Quarterly</td><td>2026-08-11</td><td><span class="badge badge-blue">Scheduled</span></td></tr>
<tr><td>PMS-LP-101</td><td>MV Gulf Pioneer</td><td>DNV</td><td>Lifeboat Engine</td><td>Start & run test</td><td>Monthly</td><td>2026-08-15</td><td><span class="badge badge-blue">Scheduled</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'class-pms',title:'Class PMS Compliance Risk',item:'Fleet Class PMS Compliance at 88.9%',finding:'Below 90% threshold. Two overdue class items risk triggering class conditions. Immediate action required on PMS-ME-301 and PMS-TG-201.',details:[['Target','≥ 95% compliance'],['Current','88.9% (below threshold)'],['Risk','Class conditions / detention'],['Action Required','Expedite both overdue items']]})}
${historyTable([['2026-08-03','Class Alert','Fleet-wide','Class PMS compliance dropped below 90%','Tech Superintendent','Flagged'],['2026-08-01','Class Item Overdue','MV Pacific Dawn','PMS-ME-301 class-critical overdue','Class Surveyor','Notified'],['2026-07-30','Class Item Done','MV Atlantic Star','PMS-BLR-101 Boiler safety valve — BV verified','Class Surveyor','Verified'],['2026-07-28','Class Item Overdue','MV Nordic Spirit','PMS-TG-201 governor calibration','Class Surveyor','Notified'],['2026-07-25','Class Item Done','MV Gulf Pioneer','PMS-ME-201 ME continuous survey item','Class Surveyor','Verified']])}`
},

// ======================== JOBS ========================
'jobs': {
'Create Job': `
<div class="card"><div class="card-t"><i class="fa-solid fa-pen-to-square pe-card-icon" aria-hidden="true"></i> Create New Job Order</div>
<div class="form-row"><div class="fg"><label>Vessel</label><select><option>— Select Vessel —</option><option>MV Pacific Dawn</option><option>MV Atlantic Star</option><option>MV Nordic Spirit</option><option>MV Gulf Pioneer</option></select></div>
<div class="fg"><label>Equipment / Component</label><select><option>— Select Equipment —</option><option>Main Engine</option><option>Aux Engine #1</option><option>Aux Engine #2</option><option>Aux Boiler</option><option>Cargo Pump</option><option>Steering Gear</option><option>Emergency Generator</option><option>Purifier</option><option>Deck Crane</option></select></div></div>
<div class="form-row"><div class="fg"><label>Job Type</label><select><option>Planned Maintenance</option><option>Corrective Maintenance</option><option>Emergency Repair</option><option>Condition-Based</option><option>Class Requirement</option></select></div>
<div class="fg"><label>Priority</label><select><option>Low</option><option>Medium</option><option selected>High</option><option>Critical</option></select></div></div>
<div class="fg"><label>Job Description</label><textarea placeholder="Detailed description of work to be carried out..."></textarea></div>
<div class="form-row"><div class="fg"><label>Estimated Hours</label><input type="number" placeholder="e.g. 24"></div>
<div class="fg"><label>Target Completion Date</label><input type="date" value="2026-08-15"></div></div>
<div class="fg"><label>Parts Required</label><textarea placeholder="List required spare parts, materials, and consumables..."></textarea></div>
<div class="form-row"><div class="fg"><label>Special Tools Required</label><input type="text" placeholder="e.g. Hydraulic torque wrench, alignment laser"></div>
<div class="fg"><label>Service Engineer Required</label><select><option>No</option><option>Yes — OEM</option><option>Yes — Third Party</option></select></div></div>
<div class="fg"><label>Safety Precautions</label><textarea placeholder="Risk assessment, permits required, isolation procedures..."></textarea></div>
<div class="form-actions"><button class="btn-to" onclick="alert('Job order created and submitted')">Create Job Order</button><button class="btn-sec">Save as Draft</button><button class="btn-sec">Attach Documents</button></div>
</div>
${historyTable([['2026-08-03','Job Created','MV Atlantic Star','JO-3345 Steering gear emergency repair','Chief Engineer','Active'],['2026-08-01','Job Created','MV Atlantic Star','JO-3341 Cargo pump seal replacement','Chief Engineer','Active'],['2026-07-30','Job Created','MV Gulf Pioneer','JO-3344 Purifier corrective','2nd Engineer','Active'],['2026-07-28','Job Created','MV Pacific Dawn','JO-3342 ME cylinder inspection','Chief Engineer','Active'],['2026-07-25','Job Created','MV Nordic Spirit','JO-3338 Fuel injector overhaul','Chief Engineer','Completed']])}`,

'Active Jobs': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v">31</div><div class="kpi-l">Active Job Orders</div></div>
  <div class="kpi"><div class="kpi-v red">5</div><div class="kpi-l">Behind Schedule</div></div>
  <div class="kpi"><div class="kpi-v amber">12</div><div class="kpi-l">Awaiting Parts</div></div>
  <div class="kpi"><div class="kpi-v blue">3</div><div class="kpi-l">Awaiting Service Eng</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-wrench pe-card-icon" aria-hidden="true"></i> Active Job Orders</div>
<table><thead><tr><th>Job No.</th><th>Vessel</th><th>Equipment</th><th>Type</th><th>Priority</th><th>Progress</th><th>Status</th></tr></thead><tbody>
<tr><td>JO-3345</td><td>MV Atlantic Star</td><td>Steering Gear</td><td>Emergency</td><td><span class="badge badge-red">CRITICAL</span></td><td><div class="progress-bar"><div class="progress-fill" style="width:40%"></div></div></td><td><span class="badge badge-amb">In Progress</span></td></tr>
<tr><td>JO-3342</td><td>MV Pacific Dawn</td><td>ME Unit 3</td><td>Planned</td><td><span class="badge badge-red">CRITICAL</span></td><td><div class="progress-bar"><div class="progress-fill" style="width:15%"></div></div></td><td><span class="badge badge-red">Delayed</span></td></tr>
<tr><td>JO-3341</td><td>MV Atlantic Star</td><td>Cargo Pump #2</td><td>Corrective</td><td><span class="badge badge-red">HIGH</span></td><td><div class="progress-bar"><div class="progress-fill" style="width:60%"></div></div></td><td><span class="badge badge-amb">In Progress</span></td></tr>
<tr><td>JO-3344</td><td>MV Gulf Pioneer</td><td>Purifier #2</td><td>Corrective</td><td><span class="badge badge-amb">MEDIUM</span></td><td><div class="progress-bar"><div class="progress-fill" style="width:30%"></div></div></td><td><span class="badge badge-amb">Awaiting Parts</span></td></tr>
<tr><td>JO-3343</td><td>MV Nordic Spirit</td><td>Aux Boiler #1</td><td>Planned</td><td><span class="badge badge-amb">MEDIUM</span></td><td><div class="progress-bar"><div class="progress-fill" style="width:50%"></div></div></td><td><span class="badge badge-grn">On Track</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'jo-active',title:'Active Job — Emergency Steering Gear Repair',item:'JO-3345 — MV Atlantic Star Steering Gear',finding:'Emergency hydraulic leak repair in progress. Vessel at anchor in Singapore. BV surveyor attendance requested for return to service.',details:[['Vessel','MV Atlantic Star'],['Location','Singapore Anchorage'],['Class Society','Bureau Veritas'],['Est. Completion','2026-08-05']]})}
${historyTable([['2026-08-03','Job Started','MV Atlantic Star','JO-3345 Emergency steering gear repair','Chief Engineer','Active'],['2026-08-02','Job Updated','MV Pacific Dawn','JO-3342 marked Delayed — tooling issue','Tech Superintendent','Notified'],['2026-08-01','Job Started','MV Atlantic Star','JO-3341 Cargo pump seal replacement','Chief Engineer','Active'],['2026-07-31','Job Updated','MV Gulf Pioneer','JO-3344 awaiting purifier disc stack','External Vendor','Pending'],['2026-07-30','Job Completed','MV Nordic Spirit','JO-3338 Fuel injector overhaul done','Chief Engineer','Closed']])}`,

'History': `
<div class="card"><div class="card-t"><i class="fa-solid fa-scroll pe-card-icon" aria-hidden="true"></i> Completed Job Orders — Last 30 Days</div>
<table><thead><tr><th>Job No.</th><th>Vessel</th><th>Equipment</th><th>Type</th><th>Completed</th><th>Duration</th><th>On Time</th><th>Verified By</th></tr></thead><tbody>
<tr><td>JO-3338</td><td>MV Nordic Spirit</td><td>Fuel Injector #4</td><td>Planned</td><td>2026-07-30</td><td>3 days</td><td><span class="badge badge-grn">Yes</span></td><td>Tech Officer</td></tr>
<tr><td>JO-3335</td><td>MV Gulf Pioneer</td><td>ME Crankcase</td><td>Planned</td><td>2026-07-28</td><td>2 days</td><td><span class="badge badge-amb">1 day late</span></td><td>Tech Officer</td></tr>
<tr><td>JO-3332</td><td>MV Atlantic Star</td><td>AC Compressor</td><td>Corrective</td><td>2026-07-26</td><td>4 days</td><td><span class="badge badge-grn">Yes</span></td><td>Tech Officer</td></tr>
<tr><td>JO-3330</td><td>MV Pacific Dawn</td><td>LO Purifier</td><td>Planned</td><td>2026-07-25</td><td>1 day</td><td><span class="badge badge-grn">Yes</span></td><td>Tech Officer</td></tr>
<tr><td>JO-3327</td><td>MV Nordic Spirit</td><td>SW Cooling Pump</td><td>Corrective</td><td>2026-07-22</td><td>2 days</td><td><span class="badge badge-grn">Yes</span></td><td>Tech Officer</td></tr>
<tr><td>JO-3325</td><td>MV Gulf Pioneer</td><td>Cargo Valve</td><td>Corrective</td><td>2026-07-20</td><td>5 days</td><td><span class="badge badge-red">3 days late</span></td><td>Tech Superintendent</td></tr>
</tbody></table></div>
${historyTable([['2026-07-30','Job Completed','MV Nordic Spirit','JO-3338 Fuel injector overhaul','Tech Officer','Verified'],['2026-07-28','Job Completed','MV Gulf Pioneer','JO-3335 ME crankcase inspection','Tech Officer','Verified'],['2026-07-26','Job Completed','MV Atlantic Star','JO-3332 AC compressor overhaul','Tech Officer','Verified'],['2026-07-25','Job Completed','MV Pacific Dawn','JO-3330 LO purifier service','Tech Officer','Verified'],['2026-07-22','Job Completed','MV Nordic Spirit','JO-3327 SW pump repair','Tech Officer','Verified']])}`,

'Workshop': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v">8</div><div class="kpi-l">Workshop Jobs Active</div></div>
  <div class="kpi"><div class="kpi-v">3</div><div class="kpi-l">External Workshop</div></div>
  <div class="kpi"><div class="kpi-v amber">2</div><div class="kpi-l">Awaiting Parts</div></div>
  <div class="kpi"><div class="kpi-v blue">85%</div><div class="kpi-l">Workshop Utilization</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-industry pe-card-icon" aria-hidden="true"></i> Workshop Schedule & Capacity</div>
<table><thead><tr><th>Job No.</th><th>Vessel</th><th>Component</th><th>Workshop</th><th>Assigned</th><th>Est. Return</th><th>Status</th></tr></thead><tbody>
<tr><td>WS-221</td><td>MV Atlantic Star</td><td>Cargo Pump Shaft</td><td>Ship Workshop</td><td>2026-08-01</td><td>2026-08-06</td><td><span class="badge badge-amb">In Progress</span></td></tr>
<tr><td>WS-220</td><td>MV Pacific Dawn</td><td>Fuel Injector (spare set)</td><td>External — MAN Service</td><td>2026-07-28</td><td>2026-08-10</td><td><span class="badge badge-blue">At Vendor</span></td></tr>
<tr><td>WS-219</td><td>MV Gulf Pioneer</td><td>Purifier Bowl</td><td>Ship Workshop</td><td>2026-07-30</td><td>2026-08-05</td><td><span class="badge badge-amb">Awaiting Parts</span></td></tr>
<tr><td>WS-218</td><td>MV Nordic Spirit</td><td>Turbocharger Rotor</td><td>External — ABB Turbo</td><td>2026-07-25</td><td>2026-08-15</td><td><span class="badge badge-blue">At Vendor</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'ws-review',title:'Workshop Job — Cargo Pump Shaft Machining',item:'WS-221 — MV Atlantic Star Cargo Pump #2 Shaft',finding:'Ship workshop machining pump shaft journal. NDT inspection required before reassembly. 2nd Engineer supervising.',details:[['Vessel','MV Atlantic Star'],['Workshop','Ship Workshop'],['Estimated Return','2026-08-06'],['NDT Required','Magnetic Particle Inspection']]})}
${historyTable([['2026-08-01','Workshop Assigned','MV Atlantic Star','WS-221 Cargo pump shaft machining','Ship Workshop','Active'],['2026-07-30','Workshop Assigned','MV Gulf Pioneer','WS-219 Purifier bowl repair','Ship Workshop','Active'],['2026-07-28','Sent to Vendor','MV Pacific Dawn','WS-220 Fuel injectors to MAN','External Vendor','At Vendor'],['2026-07-25','Sent to Vendor','MV Nordic Spirit','WS-218 T/C rotor to ABB','External Vendor','At Vendor'],['2026-07-22','Workshop Complete','MV Gulf Pioneer','WS-215 Valve seat reconditioning','Ship Workshop','Returned']])}`
},

// ======================== DEFECTS ========================
'defects': {
'Open Defects': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v red">12</div><div class="kpi-l">Open Defects</div></div>
  <div class="kpi"><div class="kpi-v red">3</div><div class="kpi-l">Critical Severity</div></div>
  <div class="kpi"><div class="kpi-v amber">5</div><div class="kpi-l">Major Severity</div></div>
  <div class="kpi"><div class="kpi-v">4</div><div class="kpi-l">Minor Severity</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-triangle-exclamation pe-card-icon" aria-hidden="true"></i> Open Defect Reports</div>
<table><thead><tr><th>Defect ID</th><th>Vessel</th><th>Equipment</th><th>Description</th><th>Severity</th><th>Reported</th><th>Status</th></tr></thead><tbody>
<tr><td>DEF-895</td><td>MV Atlantic Star</td><td>Steering Gear</td><td>Hydraulic oil leak from ram cylinder seal</td><td><span class="badge badge-red">Critical</span></td><td>2026-08-02</td><td><span class="badge badge-amb">Repair Started</span></td></tr>
<tr><td>DEF-894</td><td>MV Pacific Dawn</td><td>ME Unit 3</td><td>Excessive cylinder liner wear indicated</td><td><span class="badge badge-red">Critical</span></td><td>2026-08-01</td><td><span class="badge badge-blue">Under Investigation</span></td></tr>
<tr><td>DEF-892</td><td>MV Gulf Pioneer</td><td>Bilge System</td><td>Bilge high-level alarm sensor malfunction</td><td><span class="badge badge-red">Critical</span></td><td>2026-07-31</td><td><span class="badge badge-blue">Parts Ordered</span></td></tr>
<tr><td>DEF-891</td><td>MV Nordic Spirit</td><td>Cargo Heating</td><td>Steam trap #3 passing — cargo tank 4P</td><td><span class="badge badge-amb">Major</span></td><td>2026-07-30</td><td><span class="badge badge-blue">Scheduled</span></td></tr>
<tr><td>DEF-890</td><td>MV Atlantic Star</td><td>HVAC</td><td>Accommodation AC compressor noise</td><td><span class="badge badge-grn">Minor</span></td><td>2026-07-29</td><td><span class="badge badge-blue">Scheduled</span></td></tr>
<tr><td>DEF-889</td><td>MV Pacific Dawn</td><td>Deck Crane #2</td><td>Slew bearing play detected</td><td><span class="badge badge-amb">Major</span></td><td>2026-07-28</td><td><span class="badge badge-blue">Under Investigation</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'def-critical',title:'Critical Defect Review',item:'DEF-895 — Steering Gear Hydraulic Leak',finding:'Critical safety defect. Vessel at anchor — cannot sail. Emergency repair JO-3345 raised. BV surveyor attendance required for release.',details:[['Vessel','MV Atlantic Star'],['Location','Singapore Anchorage'],['Safety Impact','Vessel cannot maneuver — operational risk'],['Class Implication','Bureau Veritas condition if not rectified']]})}
${historyTable([['2026-08-02','Defect Reported','MV Atlantic Star','DEF-895 Steering gear hydraulic leak','Chief Engineer','Open'],['2026-08-01','Defect Reported','MV Pacific Dawn','DEF-894 ME cylinder wear indication','Chief Engineer','Open'],['2026-07-31','Defect Reported','MV Gulf Pioneer','DEF-892 Bilge alarm malfunction','2nd Engineer','Open'],['2026-07-30','Defect Reported','MV Nordic Spirit','DEF-891 Steam trap passing','2nd Engineer','Open'],['2026-07-29','Defect Closed','MV Atlantic Star','DEF-885 Air compressor valve replaced','Chief Engineer','Closed']])}`,

'In Progress': `
<div class="card"><div class="card-t"><i class="fa-solid fa-wrench pe-card-icon" aria-hidden="true"></i> Defects Under Repair</div>
<table><thead><tr><th>Defect ID</th><th>Vessel</th><th>Equipment</th><th>Description</th><th>Severity</th><th>Job Order</th><th>Progress</th><th>ETA</th></tr></thead><tbody>
<tr><td>DEF-895</td><td>MV Atlantic Star</td><td>Steering Gear</td><td>Hydraulic ram cylinder seal leak</td><td><span class="badge badge-red">Critical</span></td><td>JO-3345</td><td><div class="progress-bar"><div class="progress-fill" style="width:40%"></div></div></td><td>2026-08-05</td></tr>
<tr><td>DEF-894</td><td>MV Pacific Dawn</td><td>ME Unit 3</td><td>Cylinder liner wear investigation</td><td><span class="badge badge-red">Critical</span></td><td>JO-3342</td><td><div class="progress-bar"><div class="progress-fill" style="width:15%"></div></div></td><td>2026-08-10</td></tr>
<tr><td>DEF-888</td><td>MV Gulf Pioneer</td><td>Aux Engine #2</td><td>Exhaust valve seat pitting</td><td><span class="badge badge-amb">Major</span></td><td>JO-3340</td><td><div class="progress-bar"><div class="progress-fill" style="width:70%"></div></div></td><td>2026-08-05</td></tr>
<tr><td>DEF-886</td><td>MV Nordic Spirit</td><td>Cargo Pump #1</td><td>Bearing vibration above limits</td><td><span class="badge badge-amb">Major</span></td><td>JO-3337</td><td><div class="progress-bar"><div class="progress-fill" style="width:55%"></div></div></td><td>2026-08-07</td></tr>
</tbody></table></div>
${reviewPanel({id:'def-progress',title:'In-Progress Defect — Exhaust Valve Pitting',item:'DEF-888 — Aux Engine #2 Exhaust Valve',finding:'Valve seat reconditioning 70% complete. Workshop reports satisfactory grinding. Expected return to service by Aug 05.',details:[['Vessel','MV Gulf Pioneer'],['Job Order','JO-3340'],['Workshop','Ship Workshop'],['Spare Valve','Available onboard']]})}
${historyTable([['2026-08-03','Repair Progress','MV Atlantic Star','DEF-895 steering gear — 40% complete','Chief Engineer','In Progress'],['2026-08-02','Investigation','MV Pacific Dawn','DEF-894 ME liner — measurements taken','Chief Engineer','Ongoing'],['2026-08-01','Repair Progress','MV Gulf Pioneer','DEF-888 exhaust valve — 70% complete','Ship Workshop','In Progress'],['2026-07-31','Repair Progress','MV Nordic Spirit','DEF-886 cargo pump bearing — parts fitted','Chief Engineer','In Progress'],['2026-07-30','Repair Started','MV Gulf Pioneer','DEF-888 exhaust valve reconditioning','Ship Workshop','Active']])}`,

'Closed': `
<div class="card"><div class="card-t"><i class="fa-solid fa-circle-check pe-card-icon" aria-hidden="true"></i> Recently Closed Defects</div>
<table><thead><tr><th>Defect ID</th><th>Vessel</th><th>Equipment</th><th>Description</th><th>Severity</th><th>Opened</th><th>Closed</th><th>Days Open</th></tr></thead><tbody>
<tr><td>DEF-885</td><td>MV Atlantic Star</td><td>Air Compressor #1</td><td>Discharge valve failure</td><td><span class="badge badge-amb">Major</span></td><td>2026-07-20</td><td>2026-07-29</td><td>9</td></tr>
<tr><td>DEF-883</td><td>MV Pacific Dawn</td><td>FW Generator</td><td>Ejector nozzle erosion</td><td><span class="badge badge-grn">Minor</span></td><td>2026-07-18</td><td>2026-07-27</td><td>9</td></tr>
<tr><td>DEF-880</td><td>MV Nordic Spirit</td><td>Incinerator</td><td>Refractory lining damage</td><td><span class="badge badge-amb">Major</span></td><td>2026-07-15</td><td>2026-07-25</td><td>10</td></tr>
<tr><td>DEF-878</td><td>MV Gulf Pioneer</td><td>Ballast Pump #2</td><td>Shaft seal leak</td><td><span class="badge badge-grn">Minor</span></td><td>2026-07-12</td><td>2026-07-22</td><td>10</td></tr>
<tr><td>DEF-876</td><td>MV Atlantic Star</td><td>Oily Water Separator</td><td>15ppm alarm drifting</td><td><span class="badge badge-amb">Major</span></td><td>2026-07-10</td><td>2026-07-20</td><td>10</td></tr>
</tbody></table></div>
${historyTable([['2026-07-29','Defect Closed','MV Atlantic Star','DEF-885 Air compressor valve replaced','Tech Officer','Verified'],['2026-07-27','Defect Closed','MV Pacific Dawn','DEF-883 FW generator ejector replaced','Tech Officer','Verified'],['2026-07-25','Defect Closed','MV Nordic Spirit','DEF-880 Incinerator refractory repaired','Tech Officer','Verified'],['2026-07-22','Defect Closed','MV Gulf Pioneer','DEF-878 Ballast pump seal replaced','Tech Officer','Verified'],['2026-07-20','Defect Closed','MV Atlantic Star','DEF-876 OWS 15ppm alarm calibrated','Tech Officer','Verified']])}`,

'Statistics': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v">56</div><div class="kpi-l">Total Defects YTD</div></div>
  <div class="kpi"><div class="kpi-v">44</div><div class="kpi-l">Closed YTD</div></div>
  <div class="kpi"><div class="kpi-v">12</div><div class="kpi-l">Currently Open</div></div>
  <div class="kpi"><div class="kpi-v">8.5</div><div class="kpi-l">Avg Days to Close</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-chart-column pe-card-icon" aria-hidden="true"></i> Defect Statistics by Vessel</div>
<table><thead><tr><th>Vessel</th><th>Open</th><th>In Progress</th><th>Closed (YTD)</th><th>Avg Resolution (days)</th><th>Critical Open</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>3</td><td>1</td><td>12</td><td>9.2</td><td><span class="badge badge-red">1</span></td></tr>
<tr><td>MV Atlantic Star</td><td>3</td><td>1</td><td>14</td><td>7.8</td><td><span class="badge badge-red">1</span></td></tr>
<tr><td>MV Nordic Spirit</td><td>2</td><td>1</td><td>10</td><td>8.1</td><td><span class="badge badge-gray">0</span></td></tr>
<tr><td>MV Gulf Pioneer</td><td>4</td><td>1</td><td>8</td><td>9.5</td><td><span class="badge badge-red">1</span></td></tr>
</tbody></table></div>
<div class="card"><div class="card-t"><i class="fa-solid fa-chart-line pe-card-icon" aria-hidden="true"></i> Defect Trend by Category</div>
<table><thead><tr><th>Category</th><th>Q1 2026</th><th>Q2 2026</th><th>Q3 (to date)</th><th>Trend</th></tr></thead><tbody>
<tr><td>Main Engine</td><td>4</td><td>6</td><td>3</td><td><span class="badge badge-amb">Stable</span></td></tr>
<tr><td>Aux Machinery</td><td>5</td><td>4</td><td>4</td><td><span class="badge badge-amb">Stable</span></td></tr>
<tr><td>Deck Equipment</td><td>3</td><td>3</td><td>2</td><td><span class="badge badge-grn">Improving</span></td></tr>
<tr><td>Electrical</td><td>2</td><td>3</td><td>1</td><td><span class="badge badge-grn">Improving</span></td></tr>
<tr><td>Safety Systems</td><td>1</td><td>2</td><td>2</td><td><span class="badge badge-red">Worsening</span></td></tr>
</tbody></table></div>
${historyTable([['2026-08-03','Statistics Updated','Fleet-wide','Monthly defect analysis generated','Tech Superintendent','Submitted'],['2026-08-01','Report Generated','Fleet-wide','Q2 defect trend report','Tech Superintendent','Reviewed'],['2026-07-30','Alert Raised','Fleet-wide','Safety systems defect trend worsening','Tech Superintendent','Flagged'],['2026-07-28','Statistics Updated','Fleet-wide','Weekly defect summary','Tech Officer','Filed'],['2026-07-25','Report Generated','Fleet-wide','Defect MTTR analysis','Tech Superintendent','Approved']])}`
},

// ======================== COMPONENTS (VIEW) ========================
'components': {
'Equipment': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Component Library is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-gear pe-card-icon" aria-hidden="true"></i> Equipment Register</div>
<table><thead><tr><th>Equipment ID</th><th>Vessel</th><th>Name</th><th>Maker</th><th>Model</th><th>Serial No.</th><th>Status</th></tr></thead><tbody>
<tr><td>EQ-001</td><td>MV Pacific Dawn</td><td>Main Engine</td><td>MAN B&W</td><td>6S50ME-C8.2</td><td>ME-PD-2016-001</td><td><span class="badge badge-grn">Operational</span></td></tr>
<tr><td>EQ-002</td><td>MV Atlantic Star</td><td>Main Engine</td><td>MAN B&W</td><td>6S50ME-C8.5</td><td>ME-AS-2018-001</td><td><span class="badge badge-grn">Operational</span></td></tr>
<tr><td>EQ-003</td><td>MV Nordic Spirit</td><td>Main Engine</td><td>MAN B&W</td><td>7S60ME-C10</td><td>ME-NS-2015-001</td><td><span class="badge badge-grn">Operational</span></td></tr>
<tr><td>EQ-004</td><td>MV Gulf Pioneer</td><td>Main Engine</td><td>MAN B&W</td><td>7S60ME-C10</td><td>ME-GP-2017-001</td><td><span class="badge badge-grn">Operational</span></td></tr>
<tr><td>EQ-005</td><td>MV Pacific Dawn</td><td>Aux Engine #1</td><td>Yanmar</td><td>6EY26LW</td><td>AE-PD-2016-001</td><td><span class="badge badge-grn">Operational</span></td></tr>
</tbody></table></div>`,

'Components': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Component Library is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-gears pe-card-icon" aria-hidden="true"></i> Component Hierarchy</div>
<table><thead><tr><th>Component</th><th>Parent Equipment</th><th>Part Number</th><th>Criticality</th><th>Spares Available</th></tr></thead><tbody>
<tr><td>Cylinder Liner — Unit 1</td><td>Main Engine</td><td>51105-08H90</td><td><span class="badge badge-red">Critical</span></td><td>2</td></tr>
<tr><td>Fuel Injector Assembly</td><td>Main Engine</td><td>51105-10K20</td><td><span class="badge badge-red">Critical</span></td><td>4 (set)</td></tr>
<tr><td>Turbocharger Rotor</td><td>Main Engine</td><td>ABB-A175-L</td><td><span class="badge badge-red">Critical</span></td><td>0</td></tr>
<tr><td>Cargo Pump Mechanical Seal</td><td>Cargo Pump</td><td>CP-SEAL-2250</td><td><span class="badge badge-amb">Major</span></td><td>3</td></tr>
<tr><td>Steering Gear Ram Seal Kit</td><td>Steering Gear</td><td>SG-RAM-SK-01</td><td><span class="badge badge-red">Critical</span></td><td>1</td></tr>
</tbody></table></div>`,

'Manuals': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Component Library is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-book pe-card-icon" aria-hidden="true"></i> Equipment Manuals</div>
<table><thead><tr><th>Manual</th><th>Equipment</th><th>Maker</th><th>Rev.</th><th>Format</th><th>Last Updated</th></tr></thead><tbody>
<tr><td>Operation & Maintenance Manual</td><td>Main Engine 6S50ME-C8.2</td><td>MAN Energy Solutions</td><td>Rev 5</td><td>PDF</td><td>2025-11-15</td></tr>
<tr><td>Spare Parts Catalogue</td><td>Main Engine 6S50ME-C8.2</td><td>MAN Energy Solutions</td><td>Rev 3</td><td>PDF</td><td>2025-09-20</td></tr>
<tr><td>Service Manual</td><td>Turbocharger A175-L</td><td>ABB Turbocharging</td><td>Rev 2</td><td>PDF</td><td>2025-06-10</td></tr>
<tr><td>Installation Manual</td><td>Cargo Pump CPT-2250</td><td>Framo</td><td>Rev 4</td><td>PDF</td><td>2025-03-22</td></tr>
<tr><td>Overhaul Guide</td><td>Steering Gear SG-400</td><td>Rolls-Royce Marine</td><td>Rev 3</td><td>PDF</td><td>2025-08-15</td></tr>
</tbody></table></div>`,

'Drawings': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Component Library is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-compass-drafting pe-card-icon" aria-hidden="true"></i> Technical Drawings</div>
<table><thead><tr><th>Drawing No.</th><th>Title</th><th>Equipment</th><th>Type</th><th>Rev.</th><th>Date</th></tr></thead><tbody>
<tr><td>DWG-ME-001</td><td>Main Engine General Arrangement</td><td>Main Engine</td><td>GA Drawing</td><td>Rev B</td><td>2016-03-15</td></tr>
<tr><td>DWG-ME-010</td><td>Cylinder Liner Cross-Section</td><td>Main Engine</td><td>Detail Drawing</td><td>Rev A</td><td>2016-03-15</td></tr>
<tr><td>DWG-SG-001</td><td>Steering Gear Arrangement</td><td>Steering Gear</td><td>GA Drawing</td><td>Rev C</td><td>2018-05-20</td></tr>
<tr><td>DWG-CP-001</td><td>Cargo Pump System P&ID</td><td>Cargo System</td><td>P&ID</td><td>Rev D</td><td>2020-01-10</td></tr>
<tr><td>DWG-EL-001</td><td>Main Switchboard SLD</td><td>Electrical</td><td>Single Line</td><td>Rev B</td><td>2017-08-30</td></tr>
</tbody></table></div>`
},

// ======================== REPAIRS ========================
'repairs': {
'Active Repairs': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v">9</div><div class="kpi-l">Active Repair Orders</div></div>
  <div class="kpi"><div class="kpi-v red">2</div><div class="kpi-l">Emergency Repairs</div></div>
  <div class="kpi"><div class="kpi-v amber">4</div><div class="kpi-l">Awaiting Vendor</div></div>
  <div class="kpi"><div class="kpi-v blue">$142K</div><div class="kpi-l">Active Repair Value</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-gears pe-card-icon" aria-hidden="true"></i> Active Repair Orders</div>
<table><thead><tr><th>RO No.</th><th>Vessel</th><th>Equipment</th><th>Description</th><th>Vendor</th><th>Est. Cost</th><th>Status</th></tr></thead><tbody>
<tr><td>RO-1145</td><td>MV Atlantic Star</td><td>Steering Gear</td><td>Ram cylinder seal replacement</td><td>Rolls-Royce Marine</td><td>$18,500</td><td><span class="badge badge-red">Emergency</span></td></tr>
<tr><td>RO-1144</td><td>MV Nordic Spirit</td><td>Turbocharger</td><td>Rotor balancing & bearing renewal</td><td>ABB Turbocharging</td><td>$35,000</td><td><span class="badge badge-blue">At Vendor</span></td></tr>
<tr><td>RO-1143</td><td>MV Pacific Dawn</td><td>Deck Crane #2</td><td>Slew bearing replacement</td><td>Liebherr Maritime</td><td>$52,000</td><td><span class="badge badge-amb">Quotation</span></td></tr>
<tr><td>RO-1142</td><td>MV Gulf Pioneer</td><td>Cargo Valve</td><td>Butterfly valve seat reconditioning</td><td>Ship Workshop</td><td>$3,200</td><td><span class="badge badge-amb">In Progress</span></td></tr>
<tr><td>RO-1141</td><td>MV Atlantic Star</td><td>Cargo Pump #2</td><td>Complete overhaul with shaft repair</td><td>Framo Services</td><td>$28,000</td><td><span class="badge badge-amb">In Progress</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'ro-review',title:'Major Repair Order Review',item:'RO-1143 — Deck Crane #2 Slew Bearing Replacement',finding:'Slew bearing play exceeds SWL limits. Crane operational restriction in place. Liebherr quotation received — USD 52,000 including service engineer.',details:[['Vessel','MV Pacific Dawn'],['Vendor','Liebherr Maritime Cranes'],['Quotation','USD 52,000 (parts + service eng)'],['Lead Time','6 weeks from order confirmation']]})}
${historyTable([['2026-08-03','RO Created','MV Atlantic Star','RO-1145 Steering gear emergency repair','Rolls-Royce Marine','Active'],['2026-08-01','RO Updated','MV Nordic Spirit','RO-1144 T/C rotor at ABB facility','ABB Turbocharging','At Vendor'],['2026-07-30','Quotation Received','MV Pacific Dawn','RO-1143 Deck crane bearing — USD 52K','Tech Superintendent','Pending Approval'],['2026-07-28','RO Created','MV Gulf Pioneer','RO-1142 Cargo valve reconditioning','Ship Workshop','Active'],['2026-07-25','RO Created','MV Atlantic Star','RO-1141 Cargo pump overhaul','Framo Services','Active']])}`,

'Quotations': `
<div class="card"><div class="card-t"><i class="fa-solid fa-dollar-sign pe-card-icon" aria-hidden="true"></i> Vendor Quotation Comparison</div>
<table><thead><tr><th>RO No.</th><th>Equipment</th><th>Vendor 1</th><th>Quote 1</th><th>Vendor 2</th><th>Quote 2</th><th>Vendor 3</th><th>Quote 3</th><th>Recommended</th></tr></thead><tbody>
<tr><td>RO-1143</td><td>Deck Crane Slew Bearing</td><td>Liebherr Maritime</td><td>$52,000</td><td>Huisman</td><td>$48,500</td><td>MacGregor</td><td>$55,200</td><td><span class="badge badge-grn">Huisman</span></td></tr>
<tr><td>RO-1144</td><td>T/C Rotor Balancing</td><td>ABB Turbocharging</td><td>$35,000</td><td>PBS Turbo</td><td>$31,200</td><td>—</td><td>—</td><td><span class="badge badge-amb">ABB (OEM)</span></td></tr>
<tr><td>RO-1146</td><td>Boiler Tube Renewal</td><td>Aalborg Industries</td><td>$22,000</td><td>Saacke Marine</td><td>$19,800</td><td>Kangrim Heavy</td><td>$17,500</td><td><span class="badge badge-grn">Kangrim</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'quote-review',title:'Quotation Analysis — T/C Rotor Repair',item:'RO-1144 — Turbocharger Rotor Balancing & Bearing Renewal',finding:'ABB (OEM) quote $35K vs PBS Turbo $31.2K. Recommend ABB despite higher cost: OEM warranty, class-accepted certification, faster turnaround.',details:[['ABB Quote','USD 35,000 — 3 week turnaround'],['PBS Quote','USD 31,200 — 5 week turnaround'],['Recommendation','ABB — OEM warranty + class cert'],['Class Requirement','DNV requires OEM certification for T/C work']]})}
${historyTable([['2026-08-02','Quote Received','MV Pacific Dawn','RO-1143 MacGregor — USD 55,200','Tech Officer','Filed'],['2026-08-01','Quote Received','MV Pacific Dawn','RO-1143 Huisman — USD 48,500','Tech Officer','Filed'],['2026-07-30','Quote Received','MV Pacific Dawn','RO-1143 Liebherr — USD 52,000','Tech Officer','Filed'],['2026-07-28','Quote Received','MV Nordic Spirit','RO-1144 PBS Turbo — USD 31,200','Tech Officer','Filed'],['2026-07-25','Quote Received','MV Nordic Spirit','RO-1144 ABB — USD 35,000','Tech Officer','Filed']])}`,

'Approval': `
<div class="card"><div class="card-t"><i class="fa-solid fa-clipboard-list pe-card-icon" aria-hidden="true"></i> Repairs Pending Tech Superintendent Approval</div>
<table><thead><tr><th>RO No.</th><th>Vessel</th><th>Description</th><th>Vendor</th><th>Amount</th><th>Submitted</th><th>Status</th></tr></thead><tbody>
<tr><td>RO-1143</td><td>MV Pacific Dawn</td><td>Deck Crane #2 slew bearing replacement</td><td>Huisman (recommended)</td><td>$48,500</td><td>2026-08-02</td><td><span class="badge badge-amb">Pending TS</span></td></tr>
<tr><td>RO-1146</td><td>MV Nordic Spirit</td><td>Aux Boiler tube renewal (4 tubes)</td><td>Kangrim Heavy (recommended)</td><td>$17,500</td><td>2026-08-01</td><td><span class="badge badge-amb">Pending TS</span></td></tr>
<tr><td>RO-1147</td><td>MV Gulf Pioneer</td><td>IG blower motor rewinding</td><td>Siemens Marine</td><td>$8,200</td><td>2026-07-30</td><td><span class="badge badge-blue">Under Review</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'ro-approval',title:'Repair Approval — Boiler Tube Renewal',item:'RO-1146 — Aux Boiler Tube Renewal',finding:'Four tubes identified with wall thinning below minimum. Kangrim Heavy lowest bidder at $17,500. Repair can be done at next port call (Fujairah, Aug 15).',details:[['Vessel','MV Nordic Spirit'],['Location','Next port: Fujairah — 2026-08-15'],['Scope','4 tube replacements + hydrostatic test'],['Budget Impact','Within repair budget allocation']]})}
${historyTable([['2026-08-02','Submitted for Approval','MV Pacific Dawn','RO-1143 Deck crane bearing — USD 48.5K','Tech Superintendent','Pending'],['2026-08-01','Submitted for Approval','MV Nordic Spirit','RO-1146 Boiler tubes — USD 17.5K','Tech Superintendent','Pending'],['2026-07-30','Submitted for Approval','MV Gulf Pioneer','RO-1147 IG blower motor — USD 8.2K','Tech Superintendent','Under Review'],['2026-07-28','Approved','MV Atlantic Star','RO-1141 Cargo pump overhaul — USD 28K','Tech Superintendent','Approved'],['2026-07-25','Approved','MV Nordic Spirit','RO-1144 T/C rotor repair — USD 35K','Tech Superintendent','Approved']])}`,

'Completion Reports': `
<div class="card"><div class="card-t"><i class="fa-solid fa-circle-check pe-card-icon" aria-hidden="true"></i> Completed Repair Documentation</div>
<table><thead><tr><th>RO No.</th><th>Vessel</th><th>Equipment</th><th>Vendor</th><th>Final Cost</th><th>Completed</th><th>Docs</th></tr></thead><tbody>
<tr><td>RO-1138</td><td>MV Atlantic Star</td><td>Air Compressor #1</td><td>Atlas Copco</td><td>$6,800</td><td>2026-07-29</td><td><span class="badge badge-grn">Complete</span></td></tr>
<tr><td>RO-1135</td><td>MV Pacific Dawn</td><td>FW Generator</td><td>Alfa Laval</td><td>$4,200</td><td>2026-07-27</td><td><span class="badge badge-grn">Complete</span></td></tr>
<tr><td>RO-1132</td><td>MV Nordic Spirit</td><td>Incinerator</td><td>TeamTec</td><td>$12,500</td><td>2026-07-25</td><td><span class="badge badge-grn">Complete</span></td></tr>
<tr><td>RO-1130</td><td>MV Gulf Pioneer</td><td>Ballast Pump #2</td><td>Ship Workshop</td><td>$1,800</td><td>2026-07-22</td><td><span class="badge badge-grn">Complete</span></td></tr>
</tbody></table></div>
${historyTable([['2026-07-29','Repair Completed','MV Atlantic Star','RO-1138 Air compressor — USD 6,800','Tech Officer','Documented'],['2026-07-27','Repair Completed','MV Pacific Dawn','RO-1135 FW generator — USD 4,200','Tech Officer','Documented'],['2026-07-25','Repair Completed','MV Nordic Spirit','RO-1132 Incinerator — USD 12,500','Tech Officer','Documented'],['2026-07-22','Repair Completed','MV Gulf Pioneer','RO-1130 Ballast pump — USD 1,800','Tech Officer','Documented'],['2026-07-20','Repair Completed','MV Pacific Dawn','RO-1128 OWS overhaul — USD 9,400','Tech Officer','Documented']])}`
},

// ======================== CLASS & SURVEYS ========================
'class': {
'Survey Schedule': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v">6</div><div class="kpi-l">Surveys Due (90 days)</div></div>
  <div class="kpi"><div class="kpi-v red">1</div><div class="kpi-l">Overdue Survey</div></div>
  <div class="kpi"><div class="kpi-v amber">2</div><div class="kpi-l">Pending Surveyor</div></div>
  <div class="kpi"><div class="kpi-v blue">3</div><div class="kpi-l">Scheduled</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-landmark pe-card-icon" aria-hidden="true"></i> Upcoming Survey Schedule</div>
<table><thead><tr><th>Survey</th><th>Vessel</th><th>Class</th><th>Type</th><th>Window</th><th>Due Date</th><th>Status</th></tr></thead><tbody>
<tr><td>Annual Survey</td><td>MV Atlantic Star</td><td>Bureau Veritas</td><td>Annual</td><td>Jul-Sep 2026</td><td>2026-08-15</td><td><span class="badge badge-amb">Preparation</span></td></tr>
<tr><td>Intermediate Survey</td><td>MV Nordic Spirit</td><td>DNV</td><td>Intermediate</td><td>Aug-Oct 2026</td><td>2026-09-30</td><td><span class="badge badge-blue">Scheduled</span></td></tr>
<tr><td>Bottom Survey (In-Water)</td><td>MV Pacific Dawn</td><td>Lloyd's Register</td><td>Special</td><td>Jul-Aug 2026</td><td>2026-07-31</td><td><span class="badge badge-red">Overdue</span></td></tr>
<tr><td>Tailshaft Survey</td><td>MV Gulf Pioneer</td><td>DNV</td><td>Special</td><td>Sep-Nov 2026</td><td>2026-10-15</td><td><span class="badge badge-blue">Planned</span></td></tr>
<tr><td>IOPP Survey</td><td>MV Pacific Dawn</td><td>Lloyd's Register</td><td>Statutory</td><td>Aug-Sep 2026</td><td>2026-09-15</td><td><span class="badge badge-blue">Scheduled</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'survey-overdue',title:'Overdue Survey — Bottom Survey',item:'MV Pacific Dawn — Bottom Survey (In-Water)',finding:'Bottom survey window expired 2026-07-31. Lloyd\'s Register requires in-water inspection or emergency dry dock. Vessel currently in Singapore — divers available.',details:[['Vessel','MV Pacific Dawn'],['Class Society','Lloyd\'s Register'],['Survey Type','Bottom Survey — In-Water'],['Consequence','Class suspension if not completed within 30 days']]})}
${historyTable([['2026-08-03','Survey Overdue','MV Pacific Dawn','Bottom survey — LR notified','Class Surveyor','Overdue'],['2026-08-01','Survey Prep','MV Atlantic Star','Annual survey checklist prepared','Chief Engineer','In Progress'],['2026-07-30','Survey Completed','MV Gulf Pioneer','Annual survey — DNV passed','Class Surveyor','Completed'],['2026-07-28','Survey Scheduled','MV Nordic Spirit','Intermediate survey — DNV Sep 2026','Class Surveyor','Confirmed'],['2026-07-25','Survey Completed','MV Nordic Spirit','IOPP renewal — DNV passed','Class Surveyor','Completed']])}`,

'Certificates': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v">48</div><div class="kpi-l">Total Certificates</div></div>
  <div class="kpi"><div class="kpi-v red">1</div><div class="kpi-l">Expired</div></div>
  <div class="kpi"><div class="kpi-v amber">4</div><div class="kpi-l">Expiring 90 Days</div></div>
  <div class="kpi"><div class="kpi-v grn">43</div><div class="kpi-l">Valid</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-scroll pe-card-icon" aria-hidden="true"></i> Certificate Status & Expiry Tracking</div>
<table><thead><tr><th>Certificate</th><th>Vessel</th><th>Issued By</th><th>Issue Date</th><th>Expiry Date</th><th>Status</th></tr></thead><tbody>
<tr><td>Class Certificate</td><td>MV Pacific Dawn</td><td>Lloyd's Register</td><td>2022-03-15</td><td>2027-03-14</td><td><span class="badge badge-grn">Valid</span></td></tr>
<tr><td>Safety Equipment Certificate</td><td>MV Atlantic Star</td><td>Bureau Veritas</td><td>2024-08-20</td><td>2026-08-19</td><td><span class="badge badge-amb">Expiring</span></td></tr>
<tr><td>IOPP Certificate</td><td>MV Pacific Dawn</td><td>Lloyd's Register</td><td>2021-09-15</td><td>2026-09-14</td><td><span class="badge badge-amb">Expiring</span></td></tr>
<tr><td>Load Line Certificate</td><td>MV Nordic Spirit</td><td>DNV</td><td>2023-05-10</td><td>2028-05-09</td><td><span class="badge badge-grn">Valid</span></td></tr>
<tr><td>Safety Construction Certificate</td><td>MV Gulf Pioneer</td><td>DNV</td><td>2022-11-20</td><td>2027-11-19</td><td><span class="badge badge-grn">Valid</span></td></tr>
<tr><td>Document of Compliance (DOC)</td><td>MV Atlantic Star</td><td>Marshall Islands</td><td>2024-01-15</td><td>2029-01-14</td><td><span class="badge badge-grn">Valid</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'cert-expiry',title:'Certificate Expiry Alert',item:'Safety Equipment Certificate — MV Atlantic Star',finding:'Certificate expires 2026-08-19 (16 days). Annual survey required for endorsement. Survey preparation in progress.',details:[['Vessel','MV Atlantic Star'],['Certificate','Safety Equipment Certificate'],['Issued By','Bureau Veritas'],['Action Required','Complete annual survey before Aug 15']]})}
${historyTable([['2026-08-03','Cert Alert','MV Atlantic Star','Safety Equipment Cert expiring Aug 19','Class Surveyor','Flagged'],['2026-08-01','Cert Renewed','MV Nordic Spirit','IOPP Certificate renewed — DNV','Flag State','Valid'],['2026-07-30','Cert Alert','MV Pacific Dawn','IOPP cert expiring Sep 14','Tech Superintendent','Scheduled'],['2026-07-28','Cert Verified','MV Gulf Pioneer','Annual survey endorsement completed','Class Surveyor','Valid'],['2026-07-25','Cert Updated','Fleet-wide','Certificate tracker updated','Tech Officer','Filed']])}`,

'Class Conditions': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v red">3</div><div class="kpi-l">Outstanding Conditions</div></div>
  <div class="kpi"><div class="kpi-v amber">1</div><div class="kpi-l">Due Within 30 Days</div></div>
  <div class="kpi"><div class="kpi-v">8</div><div class="kpi-l">Cleared YTD</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-triangle-exclamation pe-card-icon" aria-hidden="true"></i> Outstanding Class Conditions</div>
<table><thead><tr><th>Condition No.</th><th>Vessel</th><th>Class</th><th>Description</th><th>Imposed</th><th>Due Date</th><th>Status</th></tr></thead><tbody>
<tr><td>CC-2026-012</td><td>MV Nordic Spirit</td><td>DNV</td><td>Turbocharger #1 governor to be overhauled</td><td>2026-07-15</td><td>2026-08-15</td><td><span class="badge badge-red">Due Soon</span></td></tr>
<tr><td>CC-2026-011</td><td>MV Pacific Dawn</td><td>Lloyd's Register</td><td>ME Unit 3 cylinder liner measurement required</td><td>2026-07-20</td><td>2026-08-20</td><td><span class="badge badge-amb">Active</span></td></tr>
<tr><td>CC-2026-010</td><td>MV Gulf Pioneer</td><td>DNV</td><td>Fire damper #14 replacement — cargo area</td><td>2026-07-10</td><td>2026-09-10</td><td><span class="badge badge-amb">Active</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'cc-review',title:'Class Condition — T/C Governor',item:'CC-2026-012 — Turbocharger #1 Governor Overhaul',finding:'DNV imposed condition after annual survey finding. Governor calibration overdue (PMS-TG-201). Service engineer from Woodward scheduled for Fujairah call Aug 15.',details:[['Vessel','MV Nordic Spirit'],['Condition Due','2026-08-15 (12 days remaining)'],['Service Provider','Woodward Governor Systems'],['Next Port','Fujairah — 2026-08-15']]})}
${historyTable([['2026-08-03','Condition Update','MV Nordic Spirit','CC-2026-012 — Service eng. scheduled','Service Engineer','Scheduled'],['2026-07-30','Condition Update','MV Pacific Dawn','CC-2026-011 — tooling being sourced','Tech Superintendent','Active'],['2026-07-25','Condition Cleared','MV Atlantic Star','CC-2026-009 — fire detection loop repaired','Class Surveyor','Cleared'],['2026-07-20','Condition Imposed','MV Pacific Dawn','CC-2026-011 — ME liner measurement','Class Surveyor','Active'],['2026-07-15','Condition Imposed','MV Nordic Spirit','CC-2026-012 — T/C governor','Class Surveyor','Active']])}`,

'Flag State': `
<div class="card"><div class="card-t"><i class="fa-solid fa-flag pe-card-icon" aria-hidden="true"></i> Flag State Requirements</div>
<table><thead><tr><th>Vessel</th><th>Flag</th><th>Requirement</th><th>Due Date</th><th>Status</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>Marshall Islands</td><td>Annual safety inspection</td><td>2026-09-15</td><td><span class="badge badge-blue">Scheduled</span></td></tr>
<tr><td>MV Atlantic Star</td><td>Liberia</td><td>Annual ISPS audit</td><td>2026-08-30</td><td><span class="badge badge-amb">Preparation</span></td></tr>
<tr><td>MV Nordic Spirit</td><td>Panama</td><td>Tonnage re-measurement</td><td>2026-10-01</td><td><span class="badge badge-blue">Planned</span></td></tr>
<tr><td>MV Gulf Pioneer</td><td>Marshall Islands</td><td>ISM audit</td><td>2026-11-15</td><td><span class="badge badge-blue">Planned</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'flag-review',title:'Flag State Requirement — ISPS Audit',item:'MV Atlantic Star — Annual ISPS Audit (Liberia)',finding:'ISPS audit due Aug 30. Liberian flag state RO (Bureau Veritas) to attend. Ship Security Plan review and drill documentation being prepared.',details:[['Vessel','MV Atlantic Star'],['Flag State','Liberia'],['RO','Bureau Veritas'],['Preparation','SSP review + drill records compilation']]})}
${historyTable([['2026-08-01','Flag Requirement','MV Atlantic Star','ISPS audit prep started','Chief Engineer','In Progress'],['2026-07-28','Flag Audit Done','MV Gulf Pioneer','Annual safety inspection — passed','Flag State Inspector','Completed'],['2026-07-25','Flag Scheduled','MV Pacific Dawn','Annual safety inspection — Sep 15','Flag State Inspector','Confirmed'],['2026-07-22','Flag Updated','MV Nordic Spirit','Tonnage cert renewal planned','Flag State Inspector','Planned'],['2026-07-20','Flag Audit Done','MV Nordic Spirit','ISPS audit — passed','Flag State Inspector','Completed']])}`
},

// ======================== DRYDOCK (VIEW) ========================
'drydock': {
'Schedule': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Dry Dock Planner is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-building pe-card-icon" aria-hidden="true"></i> Dry Dock Schedule</div>
<table><thead><tr><th>Vessel</th><th>Type</th><th>Yard</th><th>Location</th><th>Start</th><th>End</th><th>Status</th></tr></thead><tbody>
<tr><td>MV Nordic Spirit</td><td>Special Survey DD</td><td>Sembcorp Marine</td><td>Singapore</td><td>2027-02-15</td><td>2027-03-15</td><td><span class="badge badge-blue">Planned</span></td></tr>
<tr><td>MV Pacific Dawn</td><td>Intermediate DD</td><td>Keppel Shipyard</td><td>Singapore</td><td>2027-06-01</td><td>2027-06-25</td><td><span class="badge badge-blue">Planned</span></td></tr>
<tr><td>MV Gulf Pioneer</td><td>Special Survey DD</td><td>TBD</td><td>TBD</td><td>2027-10-01</td><td>2027-10-30</td><td><span class="badge badge-gray">Preliminary</span></td></tr>
</tbody></table></div>`,

'Specification': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Dry Dock Planner is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-clipboard-list pe-card-icon" aria-hidden="true"></i> Dry Dock Specification Overview</div>
<table><thead><tr><th>Vessel</th><th>Spec Items</th><th>Hull Works</th><th>Machinery</th><th>Statutory</th><th>Budget (USD)</th></tr></thead><tbody>
<tr><td>MV Nordic Spirit</td><td>42</td><td>12</td><td>18</td><td>12</td><td>1,850,000</td></tr>
<tr><td>MV Pacific Dawn</td><td>28</td><td>8</td><td>12</td><td>8</td><td>980,000</td></tr>
<tr><td>MV Gulf Pioneer</td><td>Draft</td><td>TBD</td><td>TBD</td><td>TBD</td><td>TBD</td></tr>
</tbody></table></div>`,

'Yard Selection': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Dry Dock Planner is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-industry pe-card-icon" aria-hidden="true"></i> Yard Selection Summary</div>
<table><thead><tr><th>Yard</th><th>Location</th><th>Capacity (DWT)</th><th>Rating</th><th>Last Used</th></tr></thead><tbody>
<tr><td>Sembcorp Marine</td><td>Singapore</td><td>300,000</td><td><span class="badge badge-grn">Preferred</span></td><td>2024-11</td></tr>
<tr><td>Keppel Shipyard</td><td>Singapore</td><td>250,000</td><td><span class="badge badge-grn">Approved</span></td><td>2025-06</td></tr>
<tr><td>ASRY</td><td>Bahrain</td><td>500,000</td><td><span class="badge badge-grn">Approved</span></td><td>2023-09</td></tr>
<tr><td>Drydocks World</td><td>Dubai</td><td>1,000,000</td><td><span class="badge badge-blue">Approved</span></td><td>2024-03</td></tr>
</tbody></table></div>`,

'Progress Tracker': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Dry Dock Planner is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-chart-column pe-card-icon" aria-hidden="true"></i> Dry Dock Progress — Next Scheduled</div>
<p style="color:var(--txt-m);font-size:13px;margin-bottom:14px">Next dry dock: MV Nordic Spirit — Sembcorp Marine, Feb 2027</p>
<table><thead><tr><th>Phase</th><th>Status</th><th>Progress</th><th>Target Date</th></tr></thead><tbody>
<tr><td>Specification Development</td><td><span class="badge badge-amb">In Progress</span></td><td><div class="progress-bar"><div class="progress-fill" style="width:65%"></div></div></td><td>2026-10-01</td></tr>
<tr><td>Yard Tender & Selection</td><td><span class="badge badge-blue">Planned</span></td><td><div class="progress-bar"><div class="progress-fill" style="width:0%"></div></div></td><td>2026-12-01</td></tr>
<tr><td>Pre-Docking Survey</td><td><span class="badge badge-gray">Not Started</span></td><td><div class="progress-bar"><div class="progress-fill" style="width:0%"></div></div></td><td>2027-01-15</td></tr>
<tr><td>Dry Dock Execution</td><td><span class="badge badge-gray">Not Started</span></td><td><div class="progress-bar"><div class="progress-fill" style="width:0%"></div></div></td><td>2027-02-15</td></tr>
</tbody></table></div>`
},

// ======================== PR (Purchase Requisitions) ========================
'pr': {
'My Requisitions': `
<div class="card"><div class="card-t"><i class="fa-solid fa-clipboard-list pe-card-icon" aria-hidden="true"></i> Create New Purchase Requisition</div>
<div class="form-row"><div class="fg"><label>Vessel</label><select><option>— Select Vessel —</option><option>MV Pacific Dawn</option><option>MV Atlantic Star</option><option>MV Nordic Spirit</option><option>MV Gulf Pioneer</option></select></div>
<div class="fg"><label>Category</label><select><option>Engine Spares</option><option>Deck Spares</option><option>Electrical</option><option>Safety Equipment</option><option>Tools</option><option>Consumables</option><option>Lubes</option><option>Chemicals</option></select></div></div>
<div class="form-row"><div class="fg"><label>Priority</label><select><option>Routine</option><option>Urgent</option><option>Emergency</option></select></div>
<div class="fg"><label>Required By Date</label><input type="date" value="2026-08-20"></div></div>
<div class="fg"><label>Item Description</label><textarea placeholder="Part name, part number, maker, model, quantity..."></textarea></div>
<div class="form-row"><div class="fg"><label>Estimated Amount (USD)</label><input type="number" placeholder="e.g. 5000"></div>
<div class="fg"><label>Linked Job Order</label><input type="text" placeholder="e.g. JO-3342"></div></div>
<div class="fg"><label>Justification</label><textarea placeholder="Reason for purchase, operational necessity..."></textarea></div>
<div class="form-actions"><button class="btn-to" onclick="alert('PR submitted to Tech Superintendent')">Submit PR</button><button class="btn-sec">Save Draft</button></div></div>
<div class="card"><div class="card-t"><i class="fa-solid fa-box pe-card-icon" aria-hidden="true"></i> My Submitted Requisitions</div>
<table><thead><tr><th>PR No.</th><th>Vessel</th><th>Description</th><th>Amount</th><th>Submitted</th><th>Status</th></tr></thead><tbody>
<tr><td>PR-4521</td><td>MV Nordic Spirit</td><td>Turbocharger rotor bearings</td><td>$12,400</td><td>2026-08-02</td><td><span class="badge badge-amb">Pending TS</span></td></tr>
<tr><td>PR-4518</td><td>MV Pacific Dawn</td><td>ME cylinder liner gauge kit</td><td>$3,200</td><td>2026-07-30</td><td><span class="badge badge-red">Urgent</span></td></tr>
<tr><td>PR-4515</td><td>MV Atlantic Star</td><td>Cargo pump mechanical seal</td><td>$8,750</td><td>2026-07-28</td><td><span class="badge badge-grn">Approved</span></td></tr>
</tbody></table></div>
${historyTable([['2026-08-02','PR Submitted','MV Nordic Spirit','PR-4521 T/C bearings — USD 12,400','Tech Superintendent','Pending'],['2026-07-30','PR Submitted','MV Pacific Dawn','PR-4518 Gauge kit — URGENT','Tech Superintendent','Pending'],['2026-07-28','PR Submitted','MV Atlantic Star','PR-4515 Cargo pump seal','Tech Superintendent','Approved'],['2026-07-25','PR Submitted','MV Gulf Pioneer','PR-4512 Purifier disc stack','Tech Superintendent','Approved'],['2026-07-22','PR Submitted','MV Nordic Spirit','PR-4510 Hydraulic hoses','Tech Superintendent','Approved']])}`,

'Pending Approval': `
<div class="card"><div class="card-t"><i class="fa-solid fa-hourglass-half pe-card-icon" aria-hidden="true"></i> PRs Awaiting Tech Superintendent Approval</div>
<table><thead><tr><th>PR No.</th><th>Vessel</th><th>Description</th><th>Category</th><th>Amount</th><th>Priority</th><th>Submitted</th><th>Days Pending</th></tr></thead><tbody>
<tr><td>PR-4521</td><td>MV Nordic Spirit</td><td>Turbocharger rotor bearings (set)</td><td>Engine Spares</td><td>$12,400</td><td><span class="badge badge-amb">Routine</span></td><td>2026-08-02</td><td>2</td></tr>
<tr><td>PR-4518</td><td>MV Pacific Dawn</td><td>ME cylinder liner gauge kit</td><td>Tools</td><td>$3,200</td><td><span class="badge badge-red">Urgent</span></td><td>2026-07-30</td><td>5</td></tr>
<tr><td>PR-4520</td><td>MV Gulf Pioneer</td><td>Bilge alarm sensor (Ahlborn type)</td><td>Safety Equipment</td><td>$1,850</td><td><span class="badge badge-red">Urgent</span></td><td>2026-08-01</td><td>3</td></tr>
</tbody></table></div>
${reviewPanel({id:'pr-pending',title:'Urgent PR — Gauge Kit for ME Inspection',item:'PR-4518 — ME Cylinder Liner Gauge Kit',finding:'Pending 5 days. Critical tooling needed for overdue PMS item PMS-ME-301 and class condition CC-2026-011. Escalation to TS recommended.',details:[['Vessel','MV Pacific Dawn'],['Amount','USD 3,200'],['Days Pending','5 (exceeds 3-day SLA)'],['Impact','Blocking PMS-ME-301 + class condition CC-2026-011']]})}
${historyTable([['2026-08-03','PR Follow-up','MV Pacific Dawn','PR-4518 — 5 days pending, SLA exceeded','Tech Superintendent','Escalated'],['2026-08-02','PR Submitted','MV Nordic Spirit','PR-4521 T/C bearings','Tech Superintendent','Pending'],['2026-08-01','PR Submitted','MV Gulf Pioneer','PR-4520 Bilge alarm sensor','Tech Superintendent','Pending'],['2026-07-30','PR Submitted','MV Pacific Dawn','PR-4518 Gauge kit — URGENT','Tech Superintendent','Pending'],['2026-07-28','PR Approved','MV Atlantic Star','PR-4515 Cargo pump seal — fast-tracked','Tech Superintendent','Approved']])}`,

'Approved': `
<div class="card"><div class="card-t"><i class="fa-solid fa-circle-check pe-card-icon" aria-hidden="true"></i> Approved Purchase Requisitions</div>
<table><thead><tr><th>PR No.</th><th>Vessel</th><th>Description</th><th>Amount</th><th>Approved</th><th>PO No.</th><th>Delivery Status</th></tr></thead><tbody>
<tr><td>PR-4515</td><td>MV Atlantic Star</td><td>Cargo pump mechanical seal</td><td>$8,750</td><td>2026-07-29</td><td>PO-8821</td><td><span class="badge badge-blue">In Transit</span></td></tr>
<tr><td>PR-4512</td><td>MV Gulf Pioneer</td><td>Purifier disc stack</td><td>$5,600</td><td>2026-07-26</td><td>PO-8818</td><td><span class="badge badge-blue">In Transit</span></td></tr>
<tr><td>PR-4510</td><td>MV Nordic Spirit</td><td>Hydraulic hoses — steering gear</td><td>$2,100</td><td>2026-07-24</td><td>PO-8815</td><td><span class="badge badge-grn">Delivered</span></td></tr>
<tr><td>PR-4508</td><td>MV Pacific Dawn</td><td>LO purifier disc set</td><td>$3,400</td><td>2026-07-22</td><td>PO-8812</td><td><span class="badge badge-grn">Delivered</span></td></tr>
<tr><td>PR-4505</td><td>MV Atlantic Star</td><td>Air compressor valve set</td><td>$1,200</td><td>2026-07-20</td><td>PO-8809</td><td><span class="badge badge-grn">Delivered</span></td></tr>
</tbody></table></div>
${historyTable([['2026-07-29','PR Approved','MV Atlantic Star','PR-4515 — PO-8821 issued','External Vendor','Processing'],['2026-07-26','PR Approved','MV Gulf Pioneer','PR-4512 — PO-8818 issued','External Vendor','Processing'],['2026-07-24','PR Approved','MV Nordic Spirit','PR-4510 — PO-8815 issued','External Vendor','Delivered'],['2026-07-22','PR Approved','MV Pacific Dawn','PR-4508 — PO-8812 issued','External Vendor','Delivered'],['2026-07-20','PR Approved','MV Atlantic Star','PR-4505 — PO-8809 issued','External Vendor','Delivered']])}`,

'Rejected': `
<div class="card"><div class="card-t"><i class="fa-solid fa-circle-xmark pe-card-icon" aria-hidden="true"></i> Rejected Purchase Requisitions</div>
<table><thead><tr><th>PR No.</th><th>Vessel</th><th>Description</th><th>Amount</th><th>Rejected</th><th>Reason</th></tr></thead><tbody>
<tr><td>PR-4516</td><td>MV Nordic Spirit</td><td>Accommodation furniture replacement</td><td>$15,000</td><td>2026-07-29</td><td>Not technical priority — defer to next budget cycle</td></tr>
<tr><td>PR-4509</td><td>MV Gulf Pioneer</td><td>Workshop lathe upgrade</td><td>$22,000</td><td>2026-07-21</td><td>Budget exceeded — resubmit with alternative options</td></tr>
<tr><td>PR-4503</td><td>MV Pacific Dawn</td><td>Paint stock (full replenishment)</td><td>$8,500</td><td>2026-07-15</td><td>Quantity excessive — reduce to 60% and resubmit</td></tr>
</tbody></table></div>
${historyTable([['2026-07-29','PR Rejected','MV Nordic Spirit','PR-4516 Furniture — not priority','Tech Superintendent','Rejected'],['2026-07-21','PR Rejected','MV Gulf Pioneer','PR-4509 Lathe — budget exceeded','Tech Superintendent','Rejected'],['2026-07-15','PR Rejected','MV Pacific Dawn','PR-4503 Paint — reduce quantity','Tech Superintendent','Rejected'],['2026-07-10','PR Resubmitted','MV Pacific Dawn','PR-4503-R1 Paint reduced qty submitted','Tech Superintendent','Pending'],['2026-07-08','PR Rejected','MV Atlantic Star','PR-4498 Gym equipment — non-essential','Tech Superintendent','Rejected']])}`
},

// ======================== PO (VIEW) ========================
'po': {
'Active POs': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Purchase Orders is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-box pe-card-icon" aria-hidden="true"></i> Active Purchase Orders</div>
<table><thead><tr><th>PO No.</th><th>Vessel</th><th>Vendor</th><th>Description</th><th>Amount</th><th>Issued</th><th>Status</th></tr></thead><tbody>
<tr><td>PO-8821</td><td>MV Atlantic Star</td><td>Framo Services</td><td>Cargo pump mechanical seal</td><td>$8,750</td><td>2026-07-30</td><td><span class="badge badge-blue">In Transit</span></td></tr>
<tr><td>PO-8818</td><td>MV Gulf Pioneer</td><td>Alfa Laval</td><td>Purifier disc stack</td><td>$5,600</td><td>2026-07-27</td><td><span class="badge badge-blue">In Transit</span></td></tr>
<tr><td>PO-8822</td><td>MV Nordic Spirit</td><td>ABB Turbocharging</td><td>T/C rotor repair</td><td>$35,000</td><td>2026-07-28</td><td><span class="badge badge-amb">At Vendor</span></td></tr>
<tr><td>PO-8823</td><td>MV Atlantic Star</td><td>Rolls-Royce Marine</td><td>Steering gear seal kit</td><td>$18,500</td><td>2026-08-03</td><td><span class="badge badge-blue">Processing</span></td></tr>
</tbody></table></div>`,

'Delivery Tracking': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Purchase Orders is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-truck pe-card-icon" aria-hidden="true"></i> Delivery Tracking</div>
<table><thead><tr><th>PO No.</th><th>Vessel</th><th>Item</th><th>Shipped</th><th>ETA Port</th><th>Carrier</th><th>Status</th></tr></thead><tbody>
<tr><td>PO-8821</td><td>MV Atlantic Star</td><td>Cargo pump seal</td><td>2026-08-01</td><td>Singapore — Aug 06</td><td>DHL Express</td><td><span class="badge badge-blue">In Transit</span></td></tr>
<tr><td>PO-8818</td><td>MV Gulf Pioneer</td><td>Purifier disc stack</td><td>2026-07-30</td><td>Fujairah — Aug 08</td><td>Fedex</td><td><span class="badge badge-blue">In Transit</span></td></tr>
<tr><td>PO-8815</td><td>MV Nordic Spirit</td><td>Hydraulic hoses</td><td>2026-07-25</td><td>Delivered Jul 28</td><td>DHL</td><td><span class="badge badge-grn">Delivered</span></td></tr>
</tbody></table></div>`,

'Invoices': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Purchase Orders is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-credit-card pe-card-icon" aria-hidden="true"></i> Invoice Summary</div>
<table><thead><tr><th>Invoice No.</th><th>PO No.</th><th>Vendor</th><th>Amount</th><th>Received</th><th>Status</th></tr></thead><tbody>
<tr><td>INV-22145</td><td>PO-8815</td><td>Parker Hannifin</td><td>$2,100</td><td>2026-07-29</td><td><span class="badge badge-grn">Paid</span></td></tr>
<tr><td>INV-22142</td><td>PO-8812</td><td>Alfa Laval</td><td>$3,400</td><td>2026-07-26</td><td><span class="badge badge-grn">Paid</span></td></tr>
<tr><td>INV-22138</td><td>PO-8809</td><td>Atlas Copco</td><td>$1,200</td><td>2026-07-22</td><td><span class="badge badge-grn">Paid</span></td></tr>
</tbody></table></div>`,

'Vendor Evaluation': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Purchase Orders is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-star pe-card-icon" aria-hidden="true"></i> Vendor Performance Ratings</div>
<table><thead><tr><th>Vendor</th><th>Category</th><th>Quality</th><th>Delivery</th><th>Price</th><th>Overall</th></tr></thead><tbody>
<tr><td>MAN Energy Solutions</td><td>Engine OEM</td><td>5.0</td><td>4.2</td><td>3.5</td><td><span class="badge badge-grn">4.2</span></td></tr>
<tr><td>Alfa Laval</td><td>Separators</td><td>4.8</td><td>4.5</td><td>3.8</td><td><span class="badge badge-grn">4.4</span></td></tr>
<tr><td>ABB Turbocharging</td><td>Turbochargers</td><td>5.0</td><td>3.8</td><td>3.2</td><td><span class="badge badge-grn">4.0</span></td></tr>
<tr><td>Framo Services</td><td>Cargo Pumps</td><td>4.5</td><td>4.0</td><td>3.5</td><td><span class="badge badge-grn">4.0</span></td></tr>
<tr><td>Atlas Copco</td><td>Compressors</td><td>4.2</td><td>4.8</td><td>4.0</td><td><span class="badge badge-grn">4.3</span></td></tr>
</tbody></table></div>`
},

// ======================== SPARES & INVENTORY ========================
'spares': {
'Stock Levels': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v">2,847</div><div class="kpi-l">Total Spare Items</div></div>
  <div class="kpi"><div class="kpi-v red">14</div><div class="kpi-l">Below Minimum Stock</div></div>
  <div class="kpi"><div class="kpi-v amber">23</div><div class="kpi-l">On Order</div></div>
  <div class="kpi"><div class="kpi-v red">5</div><div class="kpi-l">Critical Shortage</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-triangle-exclamation pe-card-icon" aria-hidden="true"></i> Critical Spares — Below Minimum Level</div>
<table><thead><tr><th>Part No.</th><th>Description</th><th>Vessel</th><th>Min Qty</th><th>On Hand</th><th>On Order</th><th>Status</th></tr></thead><tbody>
<tr><td>51105-08H90</td><td>ME Cylinder Liner</td><td>MV Pacific Dawn</td><td>2</td><td>0</td><td>0</td><td><span class="badge badge-red">CRITICAL</span></td></tr>
<tr><td>ABB-A175-BRG</td><td>T/C Main Bearing Set</td><td>MV Nordic Spirit</td><td>1</td><td>0</td><td>1 (PR-4521)</td><td><span class="badge badge-red">CRITICAL</span></td></tr>
<tr><td>SG-RAM-SK-01</td><td>Steering Gear Ram Seal Kit</td><td>MV Atlantic Star</td><td>2</td><td>1</td><td>1 (PO-8823)</td><td><span class="badge badge-amb">LOW</span></td></tr>
<tr><td>IG-BLW-MTR</td><td>IG Blower Motor</td><td>MV Gulf Pioneer</td><td>1</td><td>0</td><td>0</td><td><span class="badge badge-red">CRITICAL</span></td></tr>
<tr><td>FP-IMP-225</td><td>Fire Pump Impeller</td><td>MV Atlantic Star</td><td>1</td><td>0</td><td>1 (PR pending)</td><td><span class="badge badge-red">CRITICAL</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'spares-critical',title:'Critical Spare Shortage — ME Cylinder Liner',item:'Part 51105-08H90 — ME Cylinder Liner (MV Pacific Dawn)',finding:'Zero stock. Class-critical item required for PMS-ME-301 and class condition CC-2026-011. No PR raised yet — immediate action needed.',details:[['Vessel','MV Pacific Dawn'],['Equipment','Main Engine — 6S50ME-C8.2'],['Maker','MAN Energy Solutions'],['Lead Time','8-12 weeks (standard) / 3 weeks (express)']]})}
${historyTable([['2026-08-03','Stock Alert','MV Pacific Dawn','ME cylinder liner — zero stock','Tech Superintendent','Flagged'],['2026-08-02','PR Raised','MV Nordic Spirit','T/C bearings ordered — PR-4521','Tech Superintendent','Pending'],['2026-08-01','Stock Alert','MV Gulf Pioneer','IG blower motor — zero stock','Tech Officer','PR Required'],['2026-07-30','Received','MV Nordic Spirit','Hydraulic hoses — PO-8815 delivered','Chief Engineer','Stocked'],['2026-07-28','Stock Alert','MV Atlantic Star','Fire pump impeller — below minimum','Tech Officer','PR Draft']])}`,

'Requisitions': `
<div class="card"><div class="card-t"><i class="fa-solid fa-clipboard-list pe-card-icon" aria-hidden="true"></i> Spare Part Requisitions</div>
<table><thead><tr><th>Req No.</th><th>Vessel</th><th>Part</th><th>Qty</th><th>Requested By</th><th>Date</th><th>Status</th></tr></thead><tbody>
<tr><td>SPR-3301</td><td>MV Pacific Dawn</td><td>Fuel injector nozzle set</td><td>6</td><td>Chief Engineer</td><td>2026-08-03</td><td><span class="badge badge-blue">New</span></td></tr>
<tr><td>SPR-3300</td><td>MV Atlantic Star</td><td>Steering gear O-ring kit</td><td>2</td><td>Chief Engineer</td><td>2026-08-02</td><td><span class="badge badge-amb">Processing</span></td></tr>
<tr><td>SPR-3299</td><td>MV Nordic Spirit</td><td>Aux engine piston rings</td><td>12</td><td>2nd Engineer</td><td>2026-08-01</td><td><span class="badge badge-amb">Processing</span></td></tr>
<tr><td>SPR-3298</td><td>MV Gulf Pioneer</td><td>Purifier sealing rings</td><td>4</td><td>2nd Engineer</td><td>2026-07-31</td><td><span class="badge badge-grn">Issued</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'spr-review',title:'Spare Part Requisition Review',item:'SPR-3301 — Fuel Injector Nozzle Set',finding:'Chief Engineer requests 6 nozzles for planned overhaul. Current stock: 3 sets. Recommend issuing 3 from stock and ordering 6 for replenishment.',details:[['Vessel','MV Pacific Dawn'],['Part','Fuel Injector Nozzle (51105-10K20-N)'],['Current Stock','3 sets'],['Requested','6 sets']]})}
${historyTable([['2026-08-03','Requisition Received','MV Pacific Dawn','SPR-3301 Fuel injector nozzles x6','Chief Engineer','New'],['2026-08-02','Requisition Received','MV Atlantic Star','SPR-3300 Steering gear O-rings','Chief Engineer','Processing'],['2026-08-01','Requisition Received','MV Nordic Spirit','SPR-3299 AE piston rings','2nd Engineer','Processing'],['2026-07-31','Spares Issued','MV Gulf Pioneer','SPR-3298 Purifier seals issued from stock','2nd Engineer','Issued'],['2026-07-30','Spares Issued','MV Pacific Dawn','SPR-3295 LO purifier disc set','2nd Engineer','Issued']])}`,

'Receipts': `
<div class="card"><div class="card-t"><i class="fa-solid fa-box-archive pe-card-icon" aria-hidden="true"></i> Recent Receipts & Deliveries</div>
<table><thead><tr><th>Receipt No.</th><th>PO No.</th><th>Vessel</th><th>Description</th><th>Qty</th><th>Received</th><th>Condition</th></tr></thead><tbody>
<tr><td>REC-5501</td><td>PO-8815</td><td>MV Nordic Spirit</td><td>Hydraulic hoses — steering gear</td><td>4</td><td>2026-07-28</td><td><span class="badge badge-grn">Good</span></td></tr>
<tr><td>REC-5500</td><td>PO-8812</td><td>MV Pacific Dawn</td><td>LO purifier disc set</td><td>1</td><td>2026-07-26</td><td><span class="badge badge-grn">Good</span></td></tr>
<tr><td>REC-5499</td><td>PO-8809</td><td>MV Atlantic Star</td><td>Air compressor valve set</td><td>2</td><td>2026-07-24</td><td><span class="badge badge-grn">Good</span></td></tr>
<tr><td>REC-5498</td><td>PO-8805</td><td>MV Gulf Pioneer</td><td>Fuel oil filters</td><td>24</td><td>2026-07-22</td><td><span class="badge badge-grn">Good</span></td></tr>
</tbody></table></div>
${historyTable([['2026-07-28','Receipt Logged','MV Nordic Spirit','REC-5501 Hydraulic hoses received','2nd Engineer','Stocked'],['2026-07-26','Receipt Logged','MV Pacific Dawn','REC-5500 LO purifier discs','2nd Engineer','Stocked'],['2026-07-24','Receipt Logged','MV Atlantic Star','REC-5499 Air compressor valves','Chief Engineer','Stocked'],['2026-07-22','Receipt Logged','MV Gulf Pioneer','REC-5498 FO filters','2nd Engineer','Stocked'],['2026-07-20','Receipt Logged','MV Pacific Dawn','REC-5496 Piston rings','Chief Engineer','Stocked']])}`,

'Transfers': `
<div class="card"><div class="card-t"><i class="fa-solid fa-rotate pe-card-icon" aria-hidden="true"></i> Inter-Vessel Spare Transfers</div>
<table><thead><tr><th>Transfer No.</th><th>Part</th><th>From</th><th>To</th><th>Qty</th><th>Date</th><th>Status</th></tr></thead><tbody>
<tr><td>TRF-401</td><td>Steering gear O-ring kit</td><td>MV Gulf Pioneer</td><td>MV Atlantic Star</td><td>1</td><td>2026-08-03</td><td><span class="badge badge-amb">In Transit</span></td></tr>
<tr><td>TRF-400</td><td>Purifier sealing rings</td><td>MV Pacific Dawn</td><td>MV Gulf Pioneer</td><td>2</td><td>2026-07-30</td><td><span class="badge badge-grn">Completed</span></td></tr>
<tr><td>TRF-399</td><td>Fuel injector nozzle</td><td>MV Atlantic Star</td><td>MV Nordic Spirit</td><td>2</td><td>2026-07-25</td><td><span class="badge badge-grn">Completed</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'trf-review',title:'Inter-Vessel Transfer — Steering Gear Parts',item:'TRF-401 — O-ring kit from MV Gulf Pioneer to MV Atlantic Star',finding:'Emergency transfer arranged. Gulf Pioneer has surplus stock. Agent arranging courier Singapore to Singapore anchorage. ETA Aug 04.',details:[['From Vessel','MV Gulf Pioneer (in port)'],['To Vessel','MV Atlantic Star (at anchor)'],['Part','Steering Gear O-Ring Kit — SG-OR-001'],['Agent','GAC Singapore — courier arranged']]})}
${historyTable([['2026-08-03','Transfer Created','Fleet','TRF-401 SG O-ring GP → AS','Ship Agent','In Transit'],['2026-07-30','Transfer Completed','Fleet','TRF-400 Purifier seals PD → GP','Chief Engineer','Received'],['2026-07-25','Transfer Completed','Fleet','TRF-399 FI nozzle AS → NS','2nd Engineer','Received'],['2026-07-20','Transfer Created','Fleet','TRF-398 LO filter PD → GP','Ship Agent','Completed'],['2026-07-15','Transfer Completed','Fleet','TRF-397 Gasket set NS → AS','Chief Engineer','Received']])}`
},

// ======================== OPEX (VIEW) ========================
'opex': {
'Running Costs': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — OPEX Management is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-dollar-sign pe-card-icon" aria-hidden="true"></i> Running Costs — Fleet Overview (USD/Day)</div>
<table><thead><tr><th>Vessel</th><th>Crew</th><th>Stores</th><th>Spares</th><th>Repairs</th><th>Insurance</th><th>Total/Day</th><th>Budget</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>3,200</td><td>450</td><td>380</td><td>520</td><td>680</td><td>5,230</td><td><span class="badge badge-grn">Under</span></td></tr>
<tr><td>MV Atlantic Star</td><td>3,200</td><td>470</td><td>420</td><td>890</td><td>680</td><td>5,660</td><td><span class="badge badge-red">Over</span></td></tr>
<tr><td>MV Nordic Spirit</td><td>3,800</td><td>520</td><td>510</td><td>680</td><td>820</td><td>6,330</td><td><span class="badge badge-amb">At Budget</span></td></tr>
<tr><td>MV Gulf Pioneer</td><td>3,800</td><td>490</td><td>450</td><td>350</td><td>820</td><td>5,910</td><td><span class="badge badge-grn">Under</span></td></tr>
</tbody></table></div>`,

'Repair Costs': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — OPEX Management is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-wrench pe-card-icon" aria-hidden="true"></i> Repair Costs — YTD 2026 (USD)</div>
<table><thead><tr><th>Vessel</th><th>Q1</th><th>Q2</th><th>Q3 (to date)</th><th>YTD Total</th><th>Annual Budget</th><th>Utilization</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>42,000</td><td>58,000</td><td>15,000</td><td>115,000</td><td>180,000</td><td>64%</td></tr>
<tr><td>MV Atlantic Star</td><td>35,000</td><td>72,000</td><td>47,250</td><td>154,250</td><td>180,000</td><td><span class="badge badge-red">86%</span></td></tr>
<tr><td>MV Nordic Spirit</td><td>55,000</td><td>48,000</td><td>35,000</td><td>138,000</td><td>220,000</td><td>63%</td></tr>
<tr><td>MV Gulf Pioneer</td><td>28,000</td><td>32,000</td><td>8,200</td><td>68,200</td><td>220,000</td><td>31%</td></tr>
</tbody></table></div>`,

'Spares Costs': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — OPEX Management is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-boxes-stacked pe-card-icon" aria-hidden="true"></i> Spares Costs — YTD 2026 (USD)</div>
<table><thead><tr><th>Vessel</th><th>Q1</th><th>Q2</th><th>Q3 (to date)</th><th>YTD Total</th><th>Annual Budget</th><th>Utilization</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>32,000</td><td>28,000</td><td>12,400</td><td>72,400</td><td>120,000</td><td>60%</td></tr>
<tr><td>MV Atlantic Star</td><td>28,000</td><td>35,000</td><td>18,750</td><td>81,750</td><td>120,000</td><td>68%</td></tr>
<tr><td>MV Nordic Spirit</td><td>42,000</td><td>38,000</td><td>14,500</td><td>94,500</td><td>150,000</td><td>63%</td></tr>
<tr><td>MV Gulf Pioneer</td><td>22,000</td><td>25,000</td><td>7,450</td><td>54,450</td><td>150,000</td><td>36%</td></tr>
</tbody></table></div>`,

'Lubes': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — OPEX Management is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-oil-can pe-card-icon" aria-hidden="true"></i> Lubricant Costs — YTD 2026 (USD)</div>
<table><thead><tr><th>Vessel</th><th>Cyl Oil</th><th>System Oil</th><th>Hydraulic</th><th>Gear Oil</th><th>YTD Total</th><th>Budget</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>28,000</td><td>12,000</td><td>3,500</td><td>1,200</td><td>44,700</td><td><span class="badge badge-grn">Under</span></td></tr>
<tr><td>MV Atlantic Star</td><td>30,000</td><td>14,000</td><td>4,200</td><td>1,500</td><td>49,700</td><td><span class="badge badge-amb">At Budget</span></td></tr>
<tr><td>MV Nordic Spirit</td><td>45,000</td><td>18,000</td><td>5,100</td><td>2,000</td><td>70,100</td><td><span class="badge badge-grn">Under</span></td></tr>
<tr><td>MV Gulf Pioneer</td><td>42,000</td><td>16,000</td><td>4,800</td><td>1,800</td><td>64,600</td><td><span class="badge badge-grn">Under</span></td></tr>
</tbody></table></div>`
},

// ======================== TECH-DOCS ========================
'tech-docs': {
'ISM Docs': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v">24</div><div class="kpi-l">ISM Documents</div></div>
  <div class="kpi"><div class="kpi-v red">2</div><div class="kpi-l">Overdue Revision</div></div>
  <div class="kpi"><div class="kpi-v amber">3</div><div class="kpi-l">Under Review</div></div>
  <div class="kpi"><div class="kpi-v">19</div><div class="kpi-l">Current / Valid</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-folder pe-card-icon" aria-hidden="true"></i> ISM Code Documents</div>
<table><thead><tr><th>Doc No.</th><th>Title</th><th>Rev.</th><th>Last Reviewed</th><th>Next Review</th><th>Status</th></tr></thead><tbody>
<tr><td>ISM-001</td><td>Safety & Environmental Policy</td><td>Rev 8</td><td>2026-01-15</td><td>2027-01-14</td><td><span class="badge badge-grn">Current</span></td></tr>
<tr><td>ISM-002</td><td>Company Responsibilities & Authority</td><td>Rev 6</td><td>2025-12-10</td><td>2026-12-09</td><td><span class="badge badge-grn">Current</span></td></tr>
<tr><td>ISM-005</td><td>Maintenance of Ship & Equipment</td><td>Rev 7</td><td>2025-06-20</td><td>2026-06-19</td><td><span class="badge badge-red">Overdue</span></td></tr>
<tr><td>ISM-008</td><td>Emergency Preparedness</td><td>Rev 5</td><td>2025-08-30</td><td>2026-08-29</td><td><span class="badge badge-amb">Due Soon</span></td></tr>
<tr><td>ISM-010</td><td>Reports & Analysis of NCRs</td><td>Rev 4</td><td>2025-05-15</td><td>2026-05-14</td><td><span class="badge badge-red">Overdue</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'ism-review',title:'Overdue ISM Document Revision',item:'ISM-005 — Maintenance of Ship & Equipment',finding:'Document revision overdue since Jun 19, 2026. Recent PMS system updates and dry dock procedures need to be incorporated. Draft revision prepared.',details:[['Document','ISM-005 Rev 7 → Rev 8'],['Overdue Since','2026-06-19 (46 days)'],['Changes Required','PMS system updates, dry dock procedures'],['Draft Status','75% complete — final review needed']]})}
${historyTable([['2026-08-03','Doc Flagged','Fleet-wide','ISM-005 revision 46 days overdue','Tech Superintendent','Escalated'],['2026-08-01','Doc Updated','Fleet-wide','ISM-008 Emergency preparedness — draft started','Tech Officer','In Progress'],['2026-07-28','Doc Approved','Fleet-wide','ISM-003 DPA appointment — Rev 5 approved','Tech Superintendent','Published'],['2026-07-25','Doc Submitted','Fleet-wide','ISM-009 Documentation — Rev 6 submitted','Tech Superintendent','Under Review'],['2026-07-20','Doc Revised','Fleet-wide','ISM-001 Safety policy — annual review done','Tech Superintendent','Approved']])}`,

'SMS Manuals': `
<div class="card"><div class="card-t"><i class="fa-solid fa-book-open pe-card-icon" aria-hidden="true"></i> Safety Management System Manuals</div>
<table><thead><tr><th>Manual</th><th>Vessel/Fleet</th><th>Rev.</th><th>Last Updated</th><th>Status</th></tr></thead><tbody>
<tr><td>SMS Manual — Volume 1 (Shore)</td><td>Fleet-wide</td><td>Rev 12</td><td>2026-06-15</td><td><span class="badge badge-grn">Current</span></td></tr>
<tr><td>SMS Manual — Volume 2 (Ship)</td><td>Fleet-wide</td><td>Rev 11</td><td>2026-05-20</td><td><span class="badge badge-grn">Current</span></td></tr>
<tr><td>Emergency Procedures Manual</td><td>Fleet-wide</td><td>Rev 8</td><td>2026-03-10</td><td><span class="badge badge-grn">Current</span></td></tr>
<tr><td>Cargo Operations Manual</td><td>Product Tankers</td><td>Rev 6</td><td>2026-04-22</td><td><span class="badge badge-grn">Current</span></td></tr>
<tr><td>Cargo Operations Manual</td><td>Crude Tankers</td><td>Rev 7</td><td>2026-04-22</td><td><span class="badge badge-grn">Current</span></td></tr>
</tbody></table></div>
${historyTable([['2026-06-15','Manual Updated','Fleet-wide','SMS Vol.1 Shore — Rev 12 published','Tech Superintendent','Published'],['2026-05-20','Manual Updated','Fleet-wide','SMS Vol.2 Ship — Rev 11 published','Tech Superintendent','Published'],['2026-04-22','Manual Updated','Fleet-wide','Cargo Ops manuals — both updated','Tech Superintendent','Published'],['2026-03-10','Manual Updated','Fleet-wide','Emergency Procedures — Rev 8','Tech Superintendent','Published'],['2026-02-15','Manual Reviewed','Fleet-wide','All SMS manuals annual review completed','Tech Superintendent','Completed']])}`,

'Drawings': `
<div class="card"><div class="card-t"><i class="fa-solid fa-compass-drafting pe-card-icon" aria-hidden="true"></i> Technical Drawings Library</div>
<table><thead><tr><th>Drawing No.</th><th>Title</th><th>Vessel</th><th>Category</th><th>Rev.</th><th>Format</th></tr></thead><tbody>
<tr><td>GA-PD-001</td><td>General Arrangement</td><td>MV Pacific Dawn</td><td>GA</td><td>Rev B</td><td>PDF/DWG</td></tr>
<tr><td>ME-PD-010</td><td>Main Engine Cross-Section</td><td>MV Pacific Dawn</td><td>Machinery</td><td>Rev A</td><td>PDF</td></tr>
<tr><td>PID-AS-001</td><td>Cargo System P&ID</td><td>MV Atlantic Star</td><td>P&ID</td><td>Rev D</td><td>PDF/DWG</td></tr>
<tr><td>EL-NS-001</td><td>Main Switchboard SLD</td><td>MV Nordic Spirit</td><td>Electrical</td><td>Rev C</td><td>PDF</td></tr>
<tr><td>ST-GP-001</td><td>Structural Midship Section</td><td>MV Gulf Pioneer</td><td>Structural</td><td>Rev A</td><td>PDF/DWG</td></tr>
</tbody></table></div>
${historyTable([['2026-07-30','Drawing Updated','MV Atlantic Star','PID-AS-001 Cargo P&ID — Rev D issued','Tech Officer','Filed'],['2026-07-25','Drawing Added','MV Nordic Spirit','EL-NS-001 Switchboard SLD added','Tech Officer','Filed'],['2026-07-20','Drawing Updated','MV Pacific Dawn','GA-PD-001 Rev B — accommodation mod','Tech Superintendent','Approved'],['2026-07-15','Drawing Request','MV Gulf Pioneer','Stern tube arrangement drawing requested','External Vendor','Pending'],['2026-07-10','Drawing Filed','Fleet-wide','Dry dock reference drawings archived','Tech Officer','Filed']])}`,

'Circulars': `
<div class="card"><div class="card-t"><i class="fa-solid fa-bullhorn pe-card-icon" aria-hidden="true"></i> Fleet Circulars & Technical Notices</div>
<table><thead><tr><th>Circular No.</th><th>Title</th><th>Issued</th><th>Category</th><th>Action Required</th><th>Status</th></tr></thead><tbody>
<tr><td>TC-2026-018</td><td>Revised ME Cylinder Liner Inspection Procedure</td><td>2026-08-01</td><td>Technical</td><td>Update PMS procedures</td><td><span class="badge badge-red">Action Required</span></td></tr>
<tr><td>TC-2026-017</td><td>CII Reporting Requirements — 2027 Update</td><td>2026-07-28</td><td>Environmental</td><td>Review & acknowledge</td><td><span class="badge badge-amb">Pending</span></td></tr>
<tr><td>TC-2026-016</td><td>Approved Lubricant Suppliers — Q3 Update</td><td>2026-07-20</td><td>Procurement</td><td>Note for ordering</td><td><span class="badge badge-grn">Acknowledged</span></td></tr>
<tr><td>TC-2026-015</td><td>MARPOL Annex VI — Fuel Sulphur Compliance</td><td>2026-07-15</td><td>Regulatory</td><td>Verify compliance</td><td><span class="badge badge-grn">Acknowledged</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'circ-review',title:'Technical Circular — Action Required',item:'TC-2026-018 — Revised ME Cylinder Liner Inspection Procedure',finding:'New MAN Energy Solutions service letter requires updated inspection criteria for 50ME-C series engines. PMS procedures on MV Pacific Dawn and MV Atlantic Star must be updated.',details:[['Circular','TC-2026-018'],['Affected Vessels','MV Pacific Dawn, MV Atlantic Star'],['Action','Update PMS procedure cards'],['Deadline','2026-08-15']]})}
${historyTable([['2026-08-01','Circular Issued','Fleet-wide','TC-2026-018 ME liner procedure update','All Vessels','Action Required'],['2026-07-28','Circular Issued','Fleet-wide','TC-2026-017 CII reporting update','All Vessels','Pending'],['2026-07-20','Circular Issued','Fleet-wide','TC-2026-016 Approved lube suppliers','All Vessels','Acknowledged'],['2026-07-15','Circular Issued','Fleet-wide','TC-2026-015 MARPOL sulphur compliance','All Vessels','Acknowledged'],['2026-07-10','Circular Issued','Fleet-wide','TC-2026-014 Ballast water convention update','All Vessels','Acknowledged']])}`
},

// ======================== ENV-REC (Environmental Records) ========================
'env-rec': {
'ORB': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v">48</div><div class="kpi-l">ORB Entries (YTD)</div></div>
  <div class="kpi"><div class="kpi-v red">1</div><div class="kpi-l">Overdue Entry</div></div>
  <div class="kpi"><div class="kpi-v">12</div><div class="kpi-l">This Month</div></div>
  <div class="kpi"><div class="kpi-v grn">97%</div><div class="kpi-l">Compliance Rate</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-pen-to-square pe-card-icon" aria-hidden="true"></i> New Oil Record Book Entry</div>
<div class="form-row"><div class="fg"><label>Vessel</label><select><option>— Select Vessel —</option><option>MV Pacific Dawn</option><option>MV Atlantic Star</option><option>MV Nordic Spirit</option><option>MV Gulf Pioneer</option></select></div>
<div class="fg"><label>ORB Part</label><select><option>Part I — Machinery Space Operations</option><option>Part II — Cargo/Ballast Operations</option></select></div></div>
<div class="form-row"><div class="fg"><label>Operation Code</label><select><option>A — Ballasting/cleaning of fuel oil tanks</option><option>B — Discharge of dirty ballast</option><option>C — Collection/disposal of oil residues</option><option>D — Non-automatic discharge overboard</option><option>E — Automatic discharge overboard (OWS)</option></select></div>
<div class="fg"><label>Date of Operation</label><input type="date" value="2026-08-04"></div></div>
<div class="fg"><label>Details of Operation</label><textarea placeholder="Describe the operation: quantity, tank numbers, OWS readings..."></textarea></div>
<div class="form-actions"><button class="btn-to" onclick="alert('ORB entry submitted')">Submit ORB Entry</button><button class="btn-sec">Save Draft</button></div></div>
<div class="card"><div class="card-t"><i class="fa-solid fa-clipboard-list pe-card-icon" aria-hidden="true"></i> Recent ORB Entries</div>
<table><thead><tr><th>Date</th><th>Vessel</th><th>Part</th><th>Code</th><th>Operation</th><th>Entered By</th><th>Status</th></tr></thead><tbody>
<tr><td>2026-08-02</td><td>MV Pacific Dawn</td><td>Part I</td><td>C</td><td>Sludge discharge to barge — 4.2 m³</td><td>Chief Engineer</td><td><span class="badge badge-grn">Verified</span></td></tr>
<tr><td>2026-08-01</td><td>MV Atlantic Star</td><td>Part I</td><td>E</td><td>OWS operation — bilge tank to sea via OWS</td><td>2nd Engineer</td><td><span class="badge badge-grn">Verified</span></td></tr>
<tr><td>2026-07-31</td><td>MV Nordic Spirit</td><td>Part II</td><td>B</td><td>Discharge of dirty ballast — tank 4P</td><td>Chief Engineer</td><td><span class="badge badge-grn">Verified</span></td></tr>
<tr><td>2026-07-30</td><td>MV Gulf Pioneer</td><td>Part I</td><td>C</td><td>Sludge tank transfer — settling to sludge</td><td>2nd Engineer</td><td><span class="badge badge-amb">Pending Review</span></td></tr>
</tbody></table></div>
${historyTable([['2026-08-02','ORB Entry','MV Pacific Dawn','Code C — Sludge discharge 4.2m³','Chief Engineer','Verified'],['2026-08-01','ORB Entry','MV Atlantic Star','Code E — OWS bilge discharge','2nd Engineer','Verified'],['2026-07-31','ORB Entry','MV Nordic Spirit','Code B — Dirty ballast discharge','Chief Engineer','Verified'],['2026-07-30','ORB Entry','MV Gulf Pioneer','Code C — Sludge transfer','2nd Engineer','Pending'],['2026-07-28','ORB Entry','MV Pacific Dawn','Code E — OWS operation','2nd Engineer','Verified']])}`,

'GRB': `
<div class="card"><div class="card-t"><i class="fa-solid fa-recycle pe-card-icon" aria-hidden="true"></i> Garbage Record Book — Recent Entries</div>
<table><thead><tr><th>Date</th><th>Vessel</th><th>Category</th><th>Method</th><th>Quantity</th><th>Location</th><th>Status</th></tr></thead><tbody>
<tr><td>2026-08-02</td><td>MV Pacific Dawn</td><td>A — Plastics</td><td>Discharged to shore</td><td>0.8 m³</td><td>Singapore</td><td><span class="badge badge-grn">Recorded</span></td></tr>
<tr><td>2026-08-01</td><td>MV Atlantic Star</td><td>B — Food waste</td><td>Discharged to sea</td><td>0.3 m³</td><td>At sea — Indian Ocean</td><td><span class="badge badge-grn">Recorded</span></td></tr>
<tr><td>2026-07-30</td><td>MV Nordic Spirit</td><td>C — Domestic waste</td><td>Incinerated</td><td>0.5 m³</td><td>At sea — Arabian Sea</td><td><span class="badge badge-grn">Recorded</span></td></tr>
<tr><td>2026-07-28</td><td>MV Gulf Pioneer</td><td>F — Operational waste</td><td>Discharged to shore</td><td>1.2 m³</td><td>Fujairah</td><td><span class="badge badge-grn">Recorded</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'grb-review',title:'GRB Entry Review — Food Waste Discharge',item:'MV Atlantic Star — Food waste discharge at sea',finding:'Discharge recorded >12nm from nearest land, in compliance with MARPOL Annex V. Ground to <25mm before discharge. All requirements met.',details:[['Vessel','MV Atlantic Star'],['Category','B — Food Waste'],['Distance from Land','>12 nautical miles'],['Compliance','MARPOL Annex V — compliant']]})}
${historyTable([['2026-08-02','GRB Entry','MV Pacific Dawn','Cat A Plastics — shore disposal','Chief Engineer','Verified'],['2026-08-01','GRB Entry','MV Atlantic Star','Cat B Food waste — sea discharge','Chief Engineer','Verified'],['2026-07-30','GRB Entry','MV Nordic Spirit','Cat C Domestic — incinerated','2nd Engineer','Verified'],['2026-07-28','GRB Entry','MV Gulf Pioneer','Cat F Operational — shore disposal','2nd Engineer','Verified'],['2026-07-25','GRB Entry','MV Pacific Dawn','Cat E Cargo residues — shore disposal','Chief Engineer','Verified']])}`,

'CII Records': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v">B</div><div class="kpi-l">Fleet Avg CII Rating</div></div>
  <div class="kpi"><div class="kpi-v">A</div><div class="kpi-l">Best Performer</div></div>
  <div class="kpi"><div class="kpi-v amber">C</div><div class="kpi-l">Worst Performer</div></div>
  <div class="kpi"><div class="kpi-v">3.2%</div><div class="kpi-l">YoY Improvement</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-chart-column pe-card-icon" aria-hidden="true"></i> Carbon Intensity Indicator — 2026 YTD</div>
<table><thead><tr><th>Vessel</th><th>Attained CII</th><th>Required CII</th><th>Rating</th><th>2025 Rating</th><th>Trend</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>7.82</td><td>8.45</td><td><span class="badge badge-grn">B</span></td><td>B</td><td><span class="badge badge-grn">Stable</span></td></tr>
<tr><td>MV Atlantic Star</td><td>6.95</td><td>8.45</td><td><span class="badge badge-grn">A</span></td><td>B</td><td><span class="badge badge-grn">Improved</span></td></tr>
<tr><td>MV Nordic Spirit</td><td>5.12</td><td>4.85</td><td><span class="badge badge-amb">C</span></td><td>B</td><td><span class="badge badge-red">Declined</span></td></tr>
<tr><td>MV Gulf Pioneer</td><td>4.45</td><td>4.85</td><td><span class="badge badge-grn">B</span></td><td>B</td><td><span class="badge badge-grn">Stable</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'cii-review',title:'CII Rating Concern — MV Nordic Spirit',item:'MV Nordic Spirit — CII Rating Declined to C',finding:'Attained CII (5.12) exceeds required (4.85). Rating dropped from B to C. Corrective action plan required within 3 months per IMO guidelines.',details:[['Vessel','MV Nordic Spirit'],['2025 Rating','B'],['2026 Rating (YTD)','C'],['Required Action','SEEMP Part III corrective action plan']]})}
${historyTable([['2026-08-01','CII Updated','Fleet-wide','Monthly CII calculation completed','Tech Officer','Submitted'],['2026-07-28','CII Alert','MV Nordic Spirit','Rating declined to C — action plan required','Tech Superintendent','Flagged'],['2026-07-15','CII Updated','Fleet-wide','June CII data submitted','Tech Officer','Filed'],['2026-07-01','CII Report','Fleet-wide','Q2 CII summary submitted to flag','Tech Superintendent','Submitted'],['2026-06-15','CII Updated','Fleet-wide','May CII data submitted','Tech Officer','Filed']])}`,

'SEEMP': `
<div class="card"><div class="card-t"><i class="fa-solid fa-clipboard-list pe-card-icon" aria-hidden="true"></i> Ship Energy Efficiency Management Plans</div>
<table><thead><tr><th>Vessel</th><th>SEEMP Part</th><th>Rev.</th><th>Last Updated</th><th>Approved By</th><th>Status</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>Part I — Energy Efficiency</td><td>Rev 4</td><td>2026-03-15</td><td>Lloyd's Register</td><td><span class="badge badge-grn">Current</span></td></tr>
<tr><td>MV Pacific Dawn</td><td>Part II — Fuel Consumption</td><td>Rev 3</td><td>2026-01-20</td><td>Lloyd's Register</td><td><span class="badge badge-grn">Current</span></td></tr>
<tr><td>MV Nordic Spirit</td><td>Part III — CII Corrective Action</td><td>Rev 1</td><td>2026-08-01</td><td>Pending</td><td><span class="badge badge-red">Draft</span></td></tr>
<tr><td>MV Atlantic Star</td><td>Part I — Energy Efficiency</td><td>Rev 3</td><td>2026-02-10</td><td>Bureau Veritas</td><td><span class="badge badge-grn">Current</span></td></tr>
<tr><td>MV Gulf Pioneer</td><td>Part I — Energy Efficiency</td><td>Rev 4</td><td>2026-04-05</td><td>DNV</td><td><span class="badge badge-grn">Current</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'seemp-review',title:'SEEMP Part III — Corrective Action Plan',item:'MV Nordic Spirit — CII Corrective Action Plan (Draft)',finding:'Draft SEEMP Part III prepared in response to CII C rating. Includes speed optimization, hull cleaning schedule, and engine efficiency measures. Requires TS approval before DNV submission.',details:[['Vessel','MV Nordic Spirit'],['Plan Measures','Speed optimization, hull cleaning, engine tuning'],['Target CII','4.60 (from current 5.12)'],['Submission Deadline','2026-09-30']]})}
${historyTable([['2026-08-01','SEEMP Drafted','MV Nordic Spirit','Part III CII corrective action plan','Tech Officer','Draft'],['2026-07-28','SEEMP Review','Fleet-wide','Annual SEEMP review initiated','Tech Superintendent','In Progress'],['2026-04-05','SEEMP Updated','MV Gulf Pioneer','Part I Rev 4 — DNV approved','Class Surveyor','Approved'],['2026-03-15','SEEMP Updated','MV Pacific Dawn','Part I Rev 4 — LR approved','Class Surveyor','Approved'],['2026-02-10','SEEMP Updated','MV Atlantic Star','Part I Rev 3 — BV approved','Class Surveyor','Approved']])}`,

'MARPOL': `
<div class="card"><div class="card-t"><i class="fa-solid fa-water pe-card-icon" aria-hidden="true"></i> MARPOL Compliance Records</div>
<table><thead><tr><th>Annex</th><th>Requirement</th><th>MV Pacific Dawn</th><th>MV Atlantic Star</th><th>MV Nordic Spirit</th><th>MV Gulf Pioneer</th></tr></thead><tbody>
<tr><td>I — Oil Pollution</td><td>OWS / 15ppm Monitor</td><td><span class="badge badge-grn">Compliant</span></td><td><span class="badge badge-grn">Compliant</span></td><td><span class="badge badge-grn">Compliant</span></td><td><span class="badge badge-grn">Compliant</span></td></tr>
<tr><td>II — Noxious Liquid</td><td>Cargo tank cleaning</td><td><span class="badge badge-grn">Compliant</span></td><td><span class="badge badge-grn">Compliant</span></td><td><span class="badge badge-grn">Compliant</span></td><td><span class="badge badge-grn">Compliant</span></td></tr>
<tr><td>IV — Sewage</td><td>Sewage treatment plant</td><td><span class="badge badge-grn">Compliant</span></td><td><span class="badge badge-grn">Compliant</span></td><td><span class="badge badge-grn">Compliant</span></td><td><span class="badge badge-grn">Compliant</span></td></tr>
<tr><td>V — Garbage</td><td>Garbage management plan</td><td><span class="badge badge-grn">Compliant</span></td><td><span class="badge badge-grn">Compliant</span></td><td><span class="badge badge-grn">Compliant</span></td><td><span class="badge badge-grn">Compliant</span></td></tr>
<tr><td>VI — Air Pollution</td><td>Sulphur cap / EGC</td><td><span class="badge badge-grn">Compliant</span></td><td><span class="badge badge-grn">Compliant</span></td><td><span class="badge badge-amb">Review</span></td><td><span class="badge badge-grn">Compliant</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'marpol-review',title:'MARPOL Annex VI — Air Pollution Review',item:'MV Nordic Spirit — Sulphur Cap Compliance Review',finding:'EGC (scrubber) washwater discharge under scrutiny in Singapore waters. Need to verify compliance with local regulations vs. MARPOL requirements.',details:[['Vessel','MV Nordic Spirit'],['System','Exhaust Gas Cleaning System (Open Loop)'],['Issue','Singapore restricts open-loop scrubber discharge'],['Action','Switch to compliant fuel in Singapore waters']]})}
${historyTable([['2026-08-02','MARPOL Review','MV Nordic Spirit','Annex VI — scrubber compliance check','Tech Officer','Under Review'],['2026-07-30','MARPOL Updated','Fleet-wide','Monthly compliance matrix updated','Tech Officer','Filed'],['2026-07-25','MARPOL Inspection','MV Gulf Pioneer','PSC MARPOL compliance verified','PSC Inspector','Passed'],['2026-07-20','MARPOL Updated','MV Atlantic Star','Annex I — ORB audit completed','Chief Engineer','Compliant'],['2026-07-15','MARPOL Alert','Fleet-wide','Singapore scrubber regulation update','Tech Superintendent','Noted']])}`
},

// ======================== VSL-PART (VIEW) ========================
'vsl-part': {
'General Info': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Vessel Particulars is managed by Tech Superintendent. Tech Officer has read-only access.</div>
${vesselCards()}
<div class="card"><div class="card-t"><i class="fa-solid fa-ship pe-card-icon" aria-hidden="true"></i> Vessel Particulars Summary</div>
<table><thead><tr><th>Particular</th><th>MV Pacific Dawn</th><th>MV Atlantic Star</th><th>MV Nordic Spirit</th><th>MV Gulf Pioneer</th></tr></thead><tbody>
<tr><td>Type</td><td>Product Tanker</td><td>Product Tanker</td><td>Crude Tanker</td><td>Crude Tanker</td></tr>
<tr><td>DWT</td><td>47,000</td><td>50,000</td><td>110,000</td><td>105,000</td></tr>
<tr><td>Class</td><td>Lloyd's Register</td><td>Bureau Veritas</td><td>DNV</td><td>DNV</td></tr>
<tr><td>Flag</td><td>Marshall Islands</td><td>Liberia</td><td>Panama</td><td>Marshall Islands</td></tr>
<tr><td>Built</td><td>2016</td><td>2018</td><td>2015</td><td>2017</td></tr>
<tr><td>LOA (m)</td><td>183.0</td><td>186.5</td><td>249.0</td><td>245.0</td></tr>
<tr><td>Beam (m)</td><td>32.2</td><td>32.2</td><td>44.0</td><td>44.0</td></tr>
</tbody></table></div>`,

'Drawings': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Vessel Particulars is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-compass-drafting pe-card-icon" aria-hidden="true"></i> Vessel Drawings</div>
<table><thead><tr><th>Drawing</th><th>Vessel</th><th>Type</th><th>Rev.</th></tr></thead><tbody>
<tr><td>General Arrangement</td><td>All vessels</td><td>GA</td><td>As built</td></tr>
<tr><td>Capacity Plan</td><td>All vessels</td><td>Cargo</td><td>Rev B</td></tr>
<tr><td>Midship Section</td><td>All vessels</td><td>Structural</td><td>As built</td></tr>
<tr><td>Shell Expansion</td><td>All vessels</td><td>Hull</td><td>As built</td></tr>
</tbody></table></div>`,

'Manuals': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Vessel Particulars is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-book pe-card-icon" aria-hidden="true"></i> Vessel Manuals</div>
<table><thead><tr><th>Manual</th><th>Vessel</th><th>Rev.</th><th>Format</th></tr></thead><tbody>
<tr><td>Stability Booklet</td><td>All vessels</td><td>Approved</td><td>PDF</td></tr>
<tr><td>Trim & Stability Manual</td><td>All vessels</td><td>Approved</td><td>PDF</td></tr>
<tr><td>Loading Manual</td><td>All vessels</td><td>Approved</td><td>PDF</td></tr>
<tr><td>Damage Stability Booklet</td><td>All vessels</td><td>Approved</td><td>PDF</td></tr>
</tbody></table></div>`,

'Class Docs': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Vessel Particulars is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-landmark pe-card-icon" aria-hidden="true"></i> Class Documentation</div>
<table><thead><tr><th>Document</th><th>Vessel</th><th>Class</th><th>Status</th></tr></thead><tbody>
<tr><td>Class Notation Certificate</td><td>MV Pacific Dawn</td><td>Lloyd's Register</td><td><span class="badge badge-grn">Valid</span></td></tr>
<tr><td>Class Notation Certificate</td><td>MV Atlantic Star</td><td>Bureau Veritas</td><td><span class="badge badge-grn">Valid</span></td></tr>
<tr><td>Class Notation Certificate</td><td>MV Nordic Spirit</td><td>DNV</td><td><span class="badge badge-grn">Valid</span></td></tr>
<tr><td>Class Notation Certificate</td><td>MV Gulf Pioneer</td><td>DNV</td><td><span class="badge badge-grn">Valid</span></td></tr>
</tbody></table></div>`,

'Certificates': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Vessel Particulars is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-scroll pe-card-icon" aria-hidden="true"></i> Statutory Certificates</div>
<table><thead><tr><th>Certificate</th><th>MV Pacific Dawn</th><th>MV Atlantic Star</th><th>MV Nordic Spirit</th><th>MV Gulf Pioneer</th></tr></thead><tbody>
<tr><td>Safety Management Certificate</td><td><span class="badge badge-grn">Valid</span></td><td><span class="badge badge-grn">Valid</span></td><td><span class="badge badge-grn">Valid</span></td><td><span class="badge badge-grn">Valid</span></td></tr>
<tr><td>ISPS Certificate</td><td><span class="badge badge-grn">Valid</span></td><td><span class="badge badge-grn">Valid</span></td><td><span class="badge badge-grn">Valid</span></td><td><span class="badge badge-grn">Valid</span></td></tr>
<tr><td>International Tonnage Certificate</td><td><span class="badge badge-grn">Valid</span></td><td><span class="badge badge-grn">Valid</span></td><td><span class="badge badge-grn">Valid</span></td><td><span class="badge badge-grn">Valid</span></td></tr>
<tr><td>CLC Certificate</td><td><span class="badge badge-grn">Valid</span></td><td><span class="badge badge-grn">Valid</span></td><td><span class="badge badge-grn">Valid</span></td><td><span class="badge badge-grn">Valid</span></td></tr>
</tbody></table></div>`
},

// ======================== INSPECTIONS ========================
'inspections': {
'PSC': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v">6</div><div class="kpi-l">PSC Inspections (YTD)</div></div>
  <div class="kpi"><div class="kpi-v red">1</div><div class="kpi-l">Active Deficiency</div></div>
  <div class="kpi"><div class="kpi-v">0</div><div class="kpi-l">Detentions</div></div>
  <div class="kpi"><div class="kpi-v">92%</div><div class="kpi-l">Clear Inspection Rate</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-magnifying-glass pe-card-icon" aria-hidden="true"></i> Port State Control Inspection Records</div>
<table><thead><tr><th>Date</th><th>Vessel</th><th>Port</th><th>Authority</th><th>Deficiencies</th><th>Detainable</th><th>Result</th></tr></thead><tbody>
<tr><td>2026-07-28</td><td>MV Gulf Pioneer</td><td>Singapore</td><td>MPA Singapore</td><td>1</td><td>No</td><td><span class="badge badge-amb">Deficiency</span></td></tr>
<tr><td>2026-07-15</td><td>MV Pacific Dawn</td><td>Fujairah</td><td>UAE FTA</td><td>0</td><td>No</td><td><span class="badge badge-grn">Clear</span></td></tr>
<tr><td>2026-06-28</td><td>MV Atlantic Star</td><td>Rotterdam</td><td>Netherlands ILT</td><td>0</td><td>No</td><td><span class="badge badge-grn">Clear</span></td></tr>
<tr><td>2026-06-10</td><td>MV Nordic Spirit</td><td>Ras Tanura</td><td>Saudi GACA</td><td>0</td><td>No</td><td><span class="badge badge-grn">Clear</span></td></tr>
<tr><td>2026-05-22</td><td>MV Pacific Dawn</td><td>Houston</td><td>USCG</td><td>0</td><td>No</td><td><span class="badge badge-grn">Clear</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'psc-review',title:'PSC Deficiency — Fire Damper',item:'MV Gulf Pioneer — PSC Singapore — Fire Damper #14',finding:'Fire damper in cargo pump room not closing fully. MPA issued 30-day rectification deadline. Spare damper on order. Repair scheduled for next port call.',details:[['Vessel','MV Gulf Pioneer'],['Deficiency Code','07109 — Fire dampers'],['Deadline','2026-08-28'],['Corrective Action','Replace fire damper #14 — spare on order']]})}
${historyTable([['2026-07-28','PSC Inspection','MV Gulf Pioneer','Singapore — 1 deficiency (fire damper)','PSC Inspector','Deficiency'],['2026-07-15','PSC Inspection','MV Pacific Dawn','Fujairah — clear inspection','PSC Inspector','Passed'],['2026-06-28','PSC Inspection','MV Atlantic Star','Rotterdam — clear inspection','PSC Inspector','Passed'],['2026-06-10','PSC Inspection','MV Nordic Spirit','Ras Tanura — clear inspection','PSC Inspector','Passed'],['2026-05-22','PSC Inspection','MV Pacific Dawn','Houston USCG — clear inspection','PSC Inspector','Passed']])}`,

'Flag State': `
<div class="card"><div class="card-t"><i class="fa-solid fa-flag pe-card-icon" aria-hidden="true"></i> Flag State Inspection Records</div>
<table><thead><tr><th>Date</th><th>Vessel</th><th>Flag</th><th>Inspector</th><th>Type</th><th>Findings</th><th>Result</th></tr></thead><tbody>
<tr><td>2026-07-20</td><td>MV Nordic Spirit</td><td>Panama</td><td>PMA Inspector</td><td>Annual</td><td>0</td><td><span class="badge badge-grn">Satisfactory</span></td></tr>
<tr><td>2026-06-15</td><td>MV Gulf Pioneer</td><td>Marshall Islands</td><td>MIRAD Inspector</td><td>Annual</td><td>1 (minor)</td><td><span class="badge badge-grn">Satisfactory</span></td></tr>
<tr><td>2026-05-10</td><td>MV Pacific Dawn</td><td>Marshall Islands</td><td>MIRAD Inspector</td><td>Interim</td><td>0</td><td><span class="badge badge-grn">Satisfactory</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'flag-insp',title:'Flag State Inspection Preparation',item:'MV Atlantic Star — ISPS Audit (Liberia) Due Aug 30',finding:'Preparation checklist 60% complete. SSP review ongoing, drill records being compiled. Master and CSO coordinating.',details:[['Vessel','MV Atlantic Star'],['Flag State','Liberia'],['Audit Type','ISPS Annual Audit'],['Prep Status','60% complete']]})}
${historyTable([['2026-07-20','Flag Inspection','MV Nordic Spirit','Panama annual — satisfactory','Flag State Inspector','Passed'],['2026-06-15','Flag Inspection','MV Gulf Pioneer','Marshall Is. annual — 1 minor finding','Flag State Inspector','Passed'],['2026-05-10','Flag Inspection','MV Pacific Dawn','Marshall Is. interim — satisfactory','Flag State Inspector','Passed'],['2026-04-20','Flag Inspection','MV Atlantic Star','Liberia annual — satisfactory','Flag State Inspector','Passed'],['2026-03-15','Flag Audit','MV Nordic Spirit','Panama ISM audit — satisfactory','Flag State Inspector','Passed']])}`,

'Vetting': `
<div class="card"><div class="card-t"><i class="fa-solid fa-oil-can pe-card-icon" aria-hidden="true"></i> Oil Major Vetting Records</div>
<table><thead><tr><th>Date</th><th>Vessel</th><th>Oil Major</th><th>Inspector</th><th>Observations</th><th>Result</th></tr></thead><tbody>
<tr><td>2026-07-22</td><td>MV Pacific Dawn</td><td>Shell</td><td>SIRE Inspector</td><td>3</td><td><span class="badge badge-grn">Acceptable</span></td></tr>
<tr><td>2026-06-18</td><td>MV Atlantic Star</td><td>BP</td><td>SIRE Inspector</td><td>2</td><td><span class="badge badge-grn">Acceptable</span></td></tr>
<tr><td>2026-05-30</td><td>MV Nordic Spirit</td><td>ExxonMobil</td><td>SIRE Inspector</td><td>5</td><td><span class="badge badge-amb">Conditional</span></td></tr>
<tr><td>2026-05-12</td><td>MV Gulf Pioneer</td><td>TotalEnergies</td><td>SIRE Inspector</td><td>1</td><td><span class="badge badge-grn">Acceptable</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'vet-review',title:'Vetting Observation Follow-up',item:'MV Nordic Spirit — ExxonMobil SIRE (5 observations)',finding:'Five observations including cargo monitoring system calibration, deck line markings, and engine room cleanliness. Corrective actions submitted. Re-inspection expected within 6 months.',details:[['Vessel','MV Nordic Spirit'],['Oil Major','ExxonMobil'],['Observations','5 (3 resolved, 2 pending)'],['Re-inspection','Expected Dec 2026']]})}
${historyTable([['2026-07-22','Vetting','MV Pacific Dawn','Shell SIRE — 3 obs, acceptable','Tech Superintendent','Filed'],['2026-06-18','Vetting','MV Atlantic Star','BP SIRE — 2 obs, acceptable','Tech Superintendent','Filed'],['2026-05-30','Vetting','MV Nordic Spirit','ExxonMobil SIRE — 5 obs, conditional','Tech Superintendent','Action Required'],['2026-05-12','Vetting','MV Gulf Pioneer','TotalEnergies SIRE — 1 obs, acceptable','Tech Superintendent','Filed'],['2026-04-25','Vetting','MV Pacific Dawn','Chevron CDI — 2 obs, acceptable','Tech Superintendent','Filed']])}`,

'Internal': `
<div class="card"><div class="card-t"><i class="fa-solid fa-clipboard-list pe-card-icon" aria-hidden="true"></i> Internal Inspection Records</div>
<table><thead><tr><th>Date</th><th>Vessel</th><th>Inspector</th><th>Type</th><th>Findings</th><th>Status</th></tr></thead><tbody>
<tr><td>2026-07-25</td><td>MV Atlantic Star</td><td>Tech Officer</td><td>Technical Condition</td><td>4</td><td><span class="badge badge-amb">Actions Pending</span></td></tr>
<tr><td>2026-07-10</td><td>MV Pacific Dawn</td><td>Tech Superintendent</td><td>Pre-Vetting</td><td>2</td><td><span class="badge badge-grn">Closed</span></td></tr>
<tr><td>2026-06-20</td><td>MV Nordic Spirit</td><td>Tech Officer</td><td>Technical Condition</td><td>6</td><td><span class="badge badge-amb">3 Pending</span></td></tr>
<tr><td>2026-06-05</td><td>MV Gulf Pioneer</td><td>Tech Officer</td><td>Pre-PSC</td><td>1</td><td><span class="badge badge-grn">Closed</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'int-insp',title:'Internal Inspection Follow-up',item:'MV Atlantic Star — Technical Condition Inspection (Jul 25)',finding:'4 findings: steering gear leak (now emergency repair), accommodation AC noise, engine room bilge cleanliness, cargo pipeline coating. 2 actions pending.',details:[['Vessel','MV Atlantic Star'],['Inspector','Tech Officer'],['Total Findings','4'],['Status','2 resolved, 2 pending']]})}
${historyTable([['2026-07-25','Internal Inspection','MV Atlantic Star','Technical condition — 4 findings','Tech Officer','Actions Pending'],['2026-07-10','Internal Inspection','MV Pacific Dawn','Pre-vetting — 2 findings closed','Tech Superintendent','Closed'],['2026-06-20','Internal Inspection','MV Nordic Spirit','Technical condition — 6 findings','Tech Officer','3 Pending'],['2026-06-05','Internal Inspection','MV Gulf Pioneer','Pre-PSC — 1 finding closed','Tech Officer','Closed'],['2026-05-15','Internal Inspection','MV Pacific Dawn','Technical condition — 3 findings','Tech Officer','Closed']])}`,

'Condition Survey': `
<div class="card"><div class="card-t"> Hull & Machinery Condition Surveys</div>
<table><thead><tr><th>Date</th><th>Vessel</th><th>Survey Type</th><th>Surveyor</th><th>Findings</th><th>Status</th></tr></thead><tbody>
<tr><td>2026-07-18</td><td>MV Pacific Dawn</td><td>Hull Condition (UTM)</td><td>Intertek</td><td>Tanks 2P/2S — minor wastage</td><td><span class="badge badge-amb">Monitor</span></td></tr>
<tr><td>2026-06-22</td><td>MV Nordic Spirit</td><td>Machinery Condition</td><td>DNV Surveyor</td><td>T/C vibration noted</td><td><span class="badge badge-amb">Action Taken</span></td></tr>
<tr><td>2026-05-15</td><td>MV Gulf Pioneer</td><td>Hull Condition (UTM)</td><td>Intertek</td><td>All within limits</td><td><span class="badge badge-grn">Satisfactory</span></td></tr>
<tr><td>2026-04-10</td><td>MV Atlantic Star</td><td>Underwater Hull (Divers)</td><td>Resolve Marine</td><td>Marine growth — cleaning recommended</td><td><span class="badge badge-grn">Completed</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'cond-survey',title:'Condition Survey — Hull Wastage',item:'MV Pacific Dawn — UTM Gauging Results',finding:'Tanks 2P and 2S show minor wastage (0.3-0.5mm below original). Within class limits but requires monitoring at next special survey. No immediate repair needed.',details:[['Vessel','MV Pacific Dawn'],['Survey Company','Intertek'],['Affected Areas','Tanks 2P/2S — bottom plating'],['Recommendation','Monitor — include in next DD specification']]})}
${historyTable([['2026-07-18','Condition Survey','MV Pacific Dawn','UTM gauging — minor wastage noted','Tech Superintendent','Monitor'],['2026-06-22','Condition Survey','MV Nordic Spirit','Machinery condition — T/C vibration','DNV Surveyor','Action Taken'],['2026-05-15','Condition Survey','MV Gulf Pioneer','UTM gauging — satisfactory','Tech Officer','Filed'],['2026-04-10','Condition Survey','MV Atlantic Star','Underwater hull survey — growth noted','Tech Officer','Cleaning Done'],['2026-03-20','Condition Survey','MV Pacific Dawn','Machinery condition survey — satisfactory','Tech Officer','Filed']])}`
},

// ======================== NCR ========================
'ncr': {
'Open NCRs': `
<div class="kpi-row">
  <div class="kpi"><div class="kpi-v red">7</div><div class="kpi-l">Open NCRs</div></div>
  <div class="kpi"><div class="kpi-v red">2</div><div class="kpi-l">Major NCRs</div></div>
  <div class="kpi"><div class="kpi-v amber">3</div><div class="kpi-l">Overdue Closure</div></div>
  <div class="kpi"><div class="kpi-v">18</div><div class="kpi-l">Closed YTD</div></div>
</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-pen-to-square pe-card-icon" aria-hidden="true"></i> Raise New Non-Conformity Report</div>
<div class="form-row"><div class="fg"><label>Vessel</label><select><option>— Select Vessel —</option><option>MV Pacific Dawn</option><option>MV Atlantic Star</option><option>MV Nordic Spirit</option><option>MV Gulf Pioneer</option></select></div>
<div class="fg"><label>NCR Category</label><select><option>ISM Non-Conformity</option><option>Major Non-Conformity</option><option>Observation</option><option>Corrective Action Request</option></select></div></div>
<div class="form-row"><div class="fg"><label>ISM Element</label><select><option>1 — General</option><option>5 — Master's Responsibility</option><option>6 — Resources & Personnel</option><option>7 — Shipboard Operations</option><option>8 — Emergency Preparedness</option><option>9 — Reports & Analysis</option><option>10 — Maintenance</option><option>11 — Documentation</option><option>12 — Verification & Audit</option></select></div>
<div class="fg"><label>Source</label><select><option>Internal Audit</option><option>External Audit</option><option>PSC Inspection</option><option>Vetting Observation</option><option>Incident Investigation</option><option>Self-Report</option></select></div></div>
<div class="fg"><label>Non-Conformity Description</label><textarea placeholder="Describe the non-conformity in detail..."></textarea></div>
<div class="fg"><label>Objective Evidence</label><textarea placeholder="Evidence supporting the finding..."></textarea></div>
<div class="form-actions"><button class="btn-to" onclick="alert('NCR submitted to Tech Superintendent')">Submit NCR</button><button class="btn-sec">Save Draft</button></div></div>
<div class="card"><div class="card-t"><i class="fa-solid fa-ban pe-card-icon" aria-hidden="true"></i> Open Non-Conformity Reports</div>
<table><thead><tr><th>NCR No.</th><th>Vessel</th><th>Category</th><th>ISM Element</th><th>Description</th><th>Raised</th><th>Due</th><th>Status</th></tr></thead><tbody>
<tr><td>NCR-158</td><td>MV Atlantic Star</td><td><span class="badge badge-red">Major</span></td><td>10 — Maintenance</td><td>PMS overdue items exceeding policy threshold</td><td>2026-08-02</td><td>2026-09-02</td><td><span class="badge badge-blue">New</span></td></tr>
<tr><td>NCR-156</td><td>MV Atlantic Star</td><td><span class="badge badge-amb">NCR</span></td><td>10 — Maintenance</td><td>Steering gear maintenance procedure gap</td><td>2026-07-30</td><td>2026-08-30</td><td><span class="badge badge-amb">In Progress</span></td></tr>
<tr><td>NCR-155</td><td>MV Gulf Pioneer</td><td><span class="badge badge-red">Major</span></td><td>8 — Emergency</td><td>Fire damper deficiency from PSC</td><td>2026-07-28</td><td>2026-08-28</td><td><span class="badge badge-amb">In Progress</span></td></tr>
<tr><td>NCR-154</td><td>MV Nordic Spirit</td><td><span class="badge badge-amb">NCR</span></td><td>10 — Maintenance</td><td>T/C governor overhaul overdue — class condition</td><td>2026-07-25</td><td>2026-08-25</td><td><span class="badge badge-amb">In Progress</span></td></tr>
<tr><td>NCR-153</td><td>MV Pacific Dawn</td><td><span class="badge badge-amb">NCR</span></td><td>11 — Documentation</td><td>ISM-005 revision overdue</td><td>2026-07-20</td><td>2026-08-20</td><td><span class="badge badge-amb">In Progress</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'ncr-review',title:'Major NCR — PMS Compliance',item:'NCR-158 — MV Atlantic Star PMS Overdue Threshold',finding:'PMS compliance at 86% — below company policy minimum of 90%. Multiple overdue items including steering gear and cargo pump maintenance. Root cause analysis initiated.',details:[['Vessel','MV Atlantic Star'],['Category','Major Non-Conformity'],['ISM Element','10 — Maintenance of Ship & Equipment'],['Closure Deadline','2026-09-02']]})}
${historyTable([['2026-08-02','NCR Raised','MV Atlantic Star','NCR-158 PMS compliance below threshold','Tech Superintendent','Open'],['2026-07-30','NCR Raised','MV Atlantic Star','NCR-156 Steering gear procedure gap','Tech Superintendent','Open'],['2026-07-28','NCR Raised','MV Gulf Pioneer','NCR-155 Fire damper PSC deficiency','Tech Superintendent','Open'],['2026-07-25','NCR Raised','MV Nordic Spirit','NCR-154 T/C governor overdue','Tech Superintendent','Open'],['2026-07-20','NCR Raised','MV Pacific Dawn','NCR-153 ISM document revision overdue','Tech Superintendent','Open']])}`,

'Closed NCRs': `
<div class="card"><div class="card-t"><i class="fa-solid fa-circle-check pe-card-icon" aria-hidden="true"></i> Closed Non-Conformity Reports</div>
<table><thead><tr><th>NCR No.</th><th>Vessel</th><th>Category</th><th>Description</th><th>Raised</th><th>Closed</th><th>Days Open</th><th>Verified By</th></tr></thead><tbody>
<tr><td>NCR-152</td><td>MV Pacific Dawn</td><td>NCR</td><td>OWS 15ppm monitor calibration overdue</td><td>2026-07-05</td><td>2026-07-20</td><td>15</td><td>Tech Superintendent</td></tr>
<tr><td>NCR-150</td><td>MV Nordic Spirit</td><td>NCR</td><td>Incinerator refractory maintenance gap</td><td>2026-06-20</td><td>2026-07-25</td><td>35</td><td>Tech Superintendent</td></tr>
<tr><td>NCR-148</td><td>MV Atlantic Star</td><td>Observation</td><td>Engine room bilge cleanliness</td><td>2026-06-10</td><td>2026-06-28</td><td>18</td><td>Tech Officer</td></tr>
<tr><td>NCR-146</td><td>MV Gulf Pioneer</td><td>NCR</td><td>Ballast water management record gaps</td><td>2026-05-25</td><td>2026-06-15</td><td>21</td><td>Tech Superintendent</td></tr>
</tbody></table></div>
${historyTable([['2026-07-20','NCR Closed','MV Pacific Dawn','NCR-152 OWS calibration — corrective action verified','Tech Superintendent','Closed'],['2026-07-25','NCR Closed','MV Nordic Spirit','NCR-150 Incinerator — refractory repaired','Tech Superintendent','Closed'],['2026-06-28','NCR Closed','MV Atlantic Star','NCR-148 Bilge cleanliness — observation cleared','Tech Officer','Closed'],['2026-06-15','NCR Closed','MV Gulf Pioneer','NCR-146 BWM records — gaps addressed','Tech Superintendent','Closed'],['2026-06-01','NCR Closed','MV Pacific Dawn','NCR-144 Safety equipment — inspection done','Tech Superintendent','Closed']])}`,

'Root Cause': `
<div class="card"><div class="card-t"> Root Cause Analysis Records</div>
<table><thead><tr><th>NCR No.</th><th>Vessel</th><th>Finding</th><th>Root Cause Method</th><th>Root Cause</th><th>Status</th></tr></thead><tbody>
<tr><td>NCR-158</td><td>MV Atlantic Star</td><td>PMS overdue threshold exceeded</td><td>5-Why Analysis</td><td>Concurrent defects depleted maintenance resources</td><td><span class="badge badge-amb">In Progress</span></td></tr>
<tr><td>NCR-155</td><td>MV Gulf Pioneer</td><td>Fire damper deficiency</td><td>Fishbone Diagram</td><td>Corrosion due to inadequate inspection frequency</td><td><span class="badge badge-amb">Draft</span></td></tr>
<tr><td>NCR-154</td><td>MV Nordic Spirit</td><td>T/C governor overhaul overdue</td><td>5-Why Analysis</td><td>Service engineer scheduling lead time underestimated</td><td><span class="badge badge-grn">Completed</span></td></tr>
<tr><td>NCR-152</td><td>MV Pacific Dawn</td><td>OWS calibration overdue</td><td>5-Why Analysis</td><td>Annual calibration not linked to PMS system</td><td><span class="badge badge-grn">Completed</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'rca-review',title:'Root Cause Analysis — PMS Compliance',item:'NCR-158 — MV Atlantic Star PMS Overdue Threshold',finding:'5-Why analysis indicates concurrent steering gear and cargo pump defects diverted maintenance resources from planned tasks. Systemic issue with resource planning during emergency repairs.',details:[['Root Cause','Insufficient resource buffer for unplanned repairs'],['Contributing Factors','2 concurrent emergency repairs, limited crew'],['Systemic Issue','No contingency planning for PMS during emergencies'],['Proposed Fix','Emergency-adjusted PMS scheduling procedure']]})}
${historyTable([['2026-08-03','RCA Started','MV Atlantic Star','NCR-158 PMS compliance — 5-Why initiated','Tech Officer','In Progress'],['2026-08-01','RCA Drafted','MV Gulf Pioneer','NCR-155 Fire damper — fishbone analysis','Tech Officer','Draft'],['2026-07-28','RCA Completed','MV Nordic Spirit','NCR-154 T/C governor — cause identified','Tech Superintendent','Approved'],['2026-07-22','RCA Completed','MV Pacific Dawn','NCR-152 OWS calibration — cause identified','Tech Superintendent','Approved'],['2026-07-15','RCA Completed','MV Nordic Spirit','NCR-150 Incinerator — cause identified','Tech Superintendent','Approved']])}`,

'Corrective Actions': `
<div class="card"><div class="card-t"> Corrective & Preventive Actions</div>
<table><thead><tr><th>CAPA No.</th><th>NCR Ref</th><th>Vessel</th><th>Action</th><th>Type</th><th>Assigned To</th><th>Due</th><th>Status</th></tr></thead><tbody>
<tr><td>CAPA-301</td><td>NCR-158</td><td>MV Atlantic Star</td><td>Implement emergency PMS scheduling procedure</td><td>Preventive</td><td>Tech Officer</td><td>2026-08-30</td><td><span class="badge badge-blue">Planned</span></td></tr>
<tr><td>CAPA-300</td><td>NCR-155</td><td>MV Gulf Pioneer</td><td>Replace fire damper #14 + increase inspection frequency</td><td>Corrective</td><td>Chief Engineer</td><td>2026-08-20</td><td><span class="badge badge-amb">In Progress</span></td></tr>
<tr><td>CAPA-299</td><td>NCR-154</td><td>MV Nordic Spirit</td><td>Pre-book service engineers 90 days before PMS due date</td><td>Preventive</td><td>Tech Officer</td><td>2026-08-15</td><td><span class="badge badge-amb">In Progress</span></td></tr>
<tr><td>CAPA-298</td><td>NCR-152</td><td>MV Pacific Dawn</td><td>Link all calibration items to PMS system</td><td>Corrective</td><td>Tech Officer</td><td>2026-07-30</td><td><span class="badge badge-grn">Completed</span></td></tr>
</tbody></table></div>
${reviewPanel({id:'capa-review',title:'Corrective Action — Service Engineer Pre-Booking',item:'CAPA-299 — Pre-book Service Engineers 90 Days Ahead',finding:'New procedure being drafted: all PMS items requiring specialist service engineers must have bookings confirmed 90 days before due date. Addresses root cause of NCR-154.',details:[['NCR Reference','NCR-154 — T/C Governor Overdue'],['Action Type','Preventive'],['Procedure Change','PMS booking SOP amendment'],['Implementation','Update PMS system reminders + SOP']]})}
${historyTable([['2026-08-03','CAPA Created','MV Atlantic Star','CAPA-301 Emergency PMS scheduling','Tech Officer','Planned'],['2026-08-01','CAPA Updated','MV Gulf Pioneer','CAPA-300 Fire damper — parts on order','Chief Engineer','In Progress'],['2026-07-30','CAPA Completed','MV Pacific Dawn','CAPA-298 Calibration items linked to PMS','Tech Officer','Verified'],['2026-07-28','CAPA Updated','MV Nordic Spirit','CAPA-299 Service eng. booking procedure — draft','Tech Officer','In Progress'],['2026-07-25','CAPA Verified','MV Nordic Spirit','CAPA-296 Incinerator maintenance SOP updated','Tech Superintendent','Closed']])}`
},

// ======================== AUDITS (VIEW) ========================
'audits': {
'ISM Audits': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Audit Management is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-file-lines pe-card-icon" aria-hidden="true"></i> ISM Audit Schedule</div>
<table><thead><tr><th>Vessel</th><th>Audit Type</th><th>Auditor</th><th>Scheduled</th><th>Status</th></tr></thead><tbody>
<tr><td>MV Atlantic Star</td><td>Intermediate (DOC)</td><td>Bureau Veritas</td><td>2026-10-15</td><td><span class="badge badge-blue">Planned</span></td></tr>
<tr><td>MV Gulf Pioneer</td><td>Annual (SMC)</td><td>DNV</td><td>2026-11-15</td><td><span class="badge badge-blue">Planned</span></td></tr>
<tr><td>MV Pacific Dawn</td><td>Annual (SMC)</td><td>Lloyd's Register</td><td>2027-02-20</td><td><span class="badge badge-gray">Preliminary</span></td></tr>
<tr><td>Company</td><td>Annual (DOC)</td><td>Bureau Veritas</td><td>2027-03-10</td><td><span class="badge badge-gray">Preliminary</span></td></tr>
</tbody></table></div>`,

'Findings': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Audit Management is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-clipboard-list pe-card-icon" aria-hidden="true"></i> Audit Findings Summary</div>
<table><thead><tr><th>Audit</th><th>Vessel</th><th>Date</th><th>Major NC</th><th>NC</th><th>Observations</th><th>Overall</th></tr></thead><tbody>
<tr><td>Annual ISM</td><td>MV Nordic Spirit</td><td>2026-06-15</td><td>0</td><td>1</td><td>3</td><td><span class="badge badge-grn">Satisfactory</span></td></tr>
<tr><td>Annual ISM</td><td>MV Pacific Dawn</td><td>2026-03-20</td><td>0</td><td>0</td><td>2</td><td><span class="badge badge-grn">Satisfactory</span></td></tr>
<tr><td>Annual ISM</td><td>MV Atlantic Star</td><td>2025-10-15</td><td>0</td><td>0</td><td>1</td><td><span class="badge badge-grn">Satisfactory</span></td></tr>
</tbody></table></div>`,

'CAP': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Audit Management is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-pen-to-square pe-card-icon" aria-hidden="true"></i> Corrective Action Plans — From Audits</div>
<table><thead><tr><th>CAP Ref</th><th>Vessel</th><th>Finding</th><th>Action</th><th>Due</th><th>Status</th></tr></thead><tbody>
<tr><td>CAP-2026-08</td><td>MV Nordic Spirit</td><td>Emergency drill records incomplete</td><td>Implement drill recording checklist</td><td>2026-09-15</td><td><span class="badge badge-amb">In Progress</span></td></tr>
<tr><td>CAP-2026-07</td><td>MV Nordic Spirit</td><td>PMS counter accuracy</td><td>Verify running hour counters</td><td>2026-08-15</td><td><span class="badge badge-amb">In Progress</span></td></tr>
<tr><td>CAP-2026-04</td><td>MV Pacific Dawn</td><td>SMS manual distribution</td><td>Verify all controlled copies updated</td><td>2026-06-20</td><td><span class="badge badge-grn">Closed</span></td></tr>
</tbody></table></div>`,

'Close-Out': `
<div class="banner-view"><i class="fa-solid fa-eye pe-card-icon" aria-hidden="true"></i> <strong>VIEW ONLY</strong> — Audit Management is managed by Tech Superintendent. Tech Officer has read-only access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-circle-check pe-card-icon" aria-hidden="true"></i> Audit Close-Out Records</div>
<table><thead><tr><th>CAP Ref</th><th>Vessel</th><th>Finding</th><th>Closed</th><th>Verified By</th><th>Evidence</th></tr></thead><tbody>
<tr><td>CAP-2026-04</td><td>MV Pacific Dawn</td><td>SMS manual distribution</td><td>2026-06-18</td><td>Tech Superintendent</td><td>Distribution log + acknowledgments</td></tr>
<tr><td>CAP-2026-02</td><td>MV Atlantic Star</td><td>Fire drill documentation</td><td>2026-04-10</td><td>Tech Superintendent</td><td>Updated drill records</td></tr>
<tr><td>CAP-2026-15</td><td>MV Gulf Pioneer</td><td>Risk assessment procedure</td><td>2026-02-28</td><td>DPA</td><td>Revised SOP + training records</td></tr>
</tbody></table></div>`
},

// ======================== TECH-REPORTS (LIMITED) ========================
'tech-reports': {
'Fleet Tech Summary': `
<div class="banner-limited"><i class="fa-solid fa-bolt pe-card-icon" aria-hidden="true"></i> <strong>LIMITED ACCESS</strong> — Technical Reports shows summary-level data only. Detailed reports require Tech Superintendent access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-chart-line pe-card-icon" aria-hidden="true"></i> Fleet Technical Summary — August 2026</div>
<table><thead><tr><th>Metric</th><th>MV Pacific Dawn</th><th>MV Atlantic Star</th><th>MV Nordic Spirit</th><th>MV Gulf Pioneer</th><th>Fleet Avg</th></tr></thead><tbody>
<tr><td>PMS Compliance (%)</td><td>92.1</td><td>86.4</td><td>89.8</td><td>95.3</td><td>90.9</td></tr>
<tr><td>Open Defects</td><td>3</td><td>3</td><td>2</td><td>4</td><td>3.0</td></tr>
<tr><td>Active Repairs</td><td>2</td><td>3</td><td>2</td><td>2</td><td>2.3</td></tr>
<tr><td>Open NCRs</td><td>1</td><td>2</td><td>1</td><td>1</td><td>1.3</td></tr>
<tr><td>CII Rating</td><td>B</td><td>A</td><td>C</td><td>B</td><td>B</td></tr>
</tbody></table></div>`,

'PMS Reports': `
<div class="banner-limited"><i class="fa-solid fa-bolt pe-card-icon" aria-hidden="true"></i> <strong>LIMITED ACCESS</strong> — Technical Reports shows summary-level data only. Detailed reports require Tech Superintendent access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-chart-column pe-card-icon" aria-hidden="true"></i> PMS Compliance Summary</div>
<table><thead><tr><th>Vessel</th><th>Total Jobs</th><th>Completed</th><th>Overdue</th><th>Compliance</th><th>Trend</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>76</td><td>70</td><td>2</td><td>92.1%</td><td><span class="badge badge-grn">Stable</span></td></tr>
<tr><td>MV Atlantic Star</td><td>81</td><td>70</td><td>4</td><td>86.4%</td><td><span class="badge badge-red">Declining</span></td></tr>
<tr><td>MV Nordic Spirit</td><td>88</td><td>79</td><td>3</td><td>89.8%</td><td><span class="badge badge-amb">Stable</span></td></tr>
<tr><td>MV Gulf Pioneer</td><td>64</td><td>61</td><td>1</td><td>95.3%</td><td><span class="badge badge-grn">Improving</span></td></tr>
</tbody></table></div>`,

'Defect Analysis': `
<div class="banner-limited"><i class="fa-solid fa-bolt pe-card-icon" aria-hidden="true"></i> <strong>LIMITED ACCESS</strong> — Technical Reports shows summary-level data only. Detailed reports require Tech Superintendent access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-triangle-exclamation pe-card-icon" aria-hidden="true"></i> Defect Analysis Summary — 2026</div>
<table><thead><tr><th>Category</th><th>Q1</th><th>Q2</th><th>Q3 (to date)</th><th>Total</th><th>Trend</th></tr></thead><tbody>
<tr><td>Main Engine</td><td>4</td><td>6</td><td>3</td><td>13</td><td><span class="badge badge-amb">Stable</span></td></tr>
<tr><td>Aux Machinery</td><td>5</td><td>4</td><td>4</td><td>13</td><td><span class="badge badge-amb">Stable</span></td></tr>
<tr><td>Deck Equipment</td><td>3</td><td>3</td><td>2</td><td>8</td><td><span class="badge badge-grn">Improving</span></td></tr>
<tr><td>Electrical</td><td>2</td><td>3</td><td>1</td><td>6</td><td><span class="badge badge-grn">Improving</span></td></tr>
<tr><td>Safety Systems</td><td>1</td><td>2</td><td>2</td><td>5</td><td><span class="badge badge-red">Worsening</span></td></tr>
<tr><td>Hull & Structure</td><td>1</td><td>1</td><td>0</td><td>2</td><td><span class="badge badge-grn">Stable</span></td></tr>
</tbody></table></div>`,

'KPI Dashboard': `
<div class="banner-limited"><i class="fa-solid fa-bolt pe-card-icon" aria-hidden="true"></i> <strong>LIMITED ACCESS</strong> — Technical Reports shows summary-level data only. Detailed reports require Tech Superintendent access.</div>
<div class="card"><div class="card-t"><i class="fa-solid fa-chart-column pe-card-icon" aria-hidden="true"></i> Technical KPI Dashboard — Summary</div>
<table><thead><tr><th>KPI</th><th>Target</th><th>Actual</th><th>Status</th></tr></thead><tbody>
<tr><td>Fleet PMS Compliance</td><td>≥ 95%</td><td>90.9%</td><td><span class="badge badge-red">Below Target</span></td></tr>
<tr><td>Average Defect Resolution (days)</td><td>≤ 7</td><td>8.5</td><td><span class="badge badge-amb">Near Target</span></td></tr>
<tr><td>PSC Detention Rate</td><td>0</td><td>0</td><td><span class="badge badge-grn">On Target</span></td></tr>
<tr><td>Vetting Acceptance Rate</td><td>100%</td><td>75%</td><td><span class="badge badge-red">Below Target</span></td></tr>
<tr><td>NCR Closure Rate (within deadline)</td><td>≥ 90%</td><td>85%</td><td><span class="badge badge-amb">Near Target</span></td></tr>
<tr><td>Class Condition Zero</td><td>0</td><td>3</td><td><span class="badge badge-red">Below Target</span></td></tr>
<tr><td>CII Fleet Average</td><td>B or better</td><td>B</td><td><span class="badge badge-grn">On Target</span></td></tr>
<tr><td>OPEX vs Budget</td><td>≤ 100%</td><td>96%</td><td><span class="badge badge-grn">On Target</span></td></tr>
</tbody></table></div>`
}
  };
  return contentMap;
}
