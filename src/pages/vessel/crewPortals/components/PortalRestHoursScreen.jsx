import React, { useState } from 'react';
import './PortalRestHours.css';

const DEFAULT_HOUR_PATTERN = [
  'R', 'R', 'R', 'R', 'R', 'R', 'R',
  'W', 'W', 'W', 'W', 'W',
  'R', 'R',
  'W', 'W', 'W',
  'R', 'R',
  'W', 'W',
  'R', 'R', 'R'
];

const CREW_DISPLAY_NAME = 'Capt. V. Mehta';

const INFO_MESSAGE =
  'Fill in your own daily rest/work hours below. As Master, your record is submitted directly to shore office. MLC 2006 requires minimum 10 hours rest in any 24-hour period and 77 hours in any 7-day period.';

const REVIEW_INFO_MESSAGE =
  'Each crew member submits their own rest hours daily from their personal portal. As Master, you review and give final approval before records are submitted to shore office.';

const CURRENT_STATUS = {
  rest: '12.0',
  work: '12.0',
  compliant: true
};

const REST_HOURS_TABS = [
  'My Rest Hours',
  'Daily Overview',
  'Individual Records',
  'Review & Approve',
  'Violations',
  'Monthly Summary'
];

const RECENT_RECORDS = [
  { date: '05 Jun', rest: '12.0', work: '12.0', comments: 'Normal day work + bridge for departure', status: 'Submitted' },
  { date: '04 Jun', rest: '11.5', work: '12.5', comments: 'Arrival Singapore — pilotage 0600-0800', status: 'Submitted' },
  { date: '03 Jun', rest: '12.0', work: '12.0', comments: 'Sea passage — normal routine', status: 'Submitted' },
  { date: '02 Jun', rest: '12.0', work: '12.0', comments: 'Sea passage — safety drill 1000-1100', status: 'Submitted' },
  { date: '01 Jun', rest: '12.5', work: '11.5', comments: 'Sea passage — normal routine', status: 'Submitted' }
];

const DAILY_OVERVIEW_ROWS = [
  { name: 'Capt. V. Mehta', rank: 'Master', rest24: '12.0', rest7: '82', work24: '12.0', work7: '86', status: 'Compliant' },
  { name: 'S. Raghavan', rank: 'C/O', rest24: '10.5', rest7: '78', work24: '13.5', work7: '88', status: 'Compliant' },
  { name: 'K. Tanaka', rank: '2/O', rest24: '11.0', rest7: '80', work24: '13.0', work7: '86', status: 'Compliant' },
  { name: 'P. Rajendra', rank: 'C/E', rest24: '12.0', rest7: '84', work24: '12.0', work7: '82', status: 'Compliant' },
  { name: 'M. Hassan', rank: '2/E', rest24: '10.0', rest7: '77', work24: '14.0', work7: '90', status: 'Compliant' }
];

const PENDING_APPROVAL_ROWS = [
  { crew: 'K. Tanaka', rank: '2/O', date: '06 Jun', rest: '11.0', work: '13.0', submitted: '06 Jun 18:30', status: 'Pending' },
  { crew: 'R. Fernandez', rank: '3/O', date: '06 Jun', rest: '10.5', work: '13.5', submitted: '06 Jun 17:45', status: 'Pending' },
  { crew: 'A. Petrov', rank: '3/E', date: '06 Jun', rest: '11.5', work: '12.5', submitted: '06 Jun 19:00', status: 'Pending' },
  { crew: 'B. Osei', rank: 'Bosun', date: '06 Jun', rest: '10.0', work: '14.0', submitted: '06 Jun 16:20', status: 'Pending' },
  { crew: 'J. Okonkwo', rank: 'Cook', date: '06 Jun', rest: '12.0', work: '12.0', submitted: '06 Jun 20:10', status: 'Pending' },
  { crew: 'A. Lee', rank: 'AB', date: '06 Jun', rest: '11.0', work: '13.0', submitted: '06 Jun 18:55', status: 'Pending' }
];

const VIOLATION_ROWS = [
  {
    date: 'Apr 22',
    crew: '2/E Hassan',
    type: 'Rest < 10 hrs in 24 hrs',
    details: '9.5 hrs rest — emergency repair on ME cooling water pump',
    action: 'Compensatory rest given next day. Documented in deviation log.',
    status: 'Closed'
  },
  {
    date: 'Mar 15',
    crew: 'Bosun Osei',
    type: 'Rest < 77 hrs in 7 days',
    details: '74 hrs — heavy deck maintenance before vetting',
    action: 'Extra rest day scheduled. Shore office notified.',
    status: 'Closed'
  }
];

const MONTHLY_SUMMARY_ROWS = [
  { name: 'Capt. V. Mehta', rank: 'Master', avg: '12.5', min: '10.5', weekMin: '82', violations: '0', ot: '8', status: 'Compliant' },
  { name: 'S. Raghavan', rank: 'C/O', avg: '11.2', min: '10.0', weekMin: '78', violations: '0', ot: '18', status: 'Compliant' },
  { name: 'K. Tanaka', rank: '2/O', avg: '11.0', min: '10.0', weekMin: '80', violations: '0', ot: '12', status: 'Compliant' },
  { name: 'P. Rajendra', rank: 'C/E', avg: '12.0', min: '10.0', weekMin: '84', violations: '0', ot: '10', status: 'Compliant' }
];

function RestHoursHourlyTracker({ hours, onToggleHour }) {
  const restCount = hours.filter((value) => value === 'R').length;
  const workCount = hours.filter((value) => value === 'W').length;
  const isCompliant = restCount >= 10;
  const restBarWidth = `${(restCount / 24) * 100}%`;

  return (
    <div className="rh-tracker">
      <div className="rh-tracker-head">
        <div>
          <h4>
            <i className="fa-solid fa-clock" style={{ color: 'var(--vt, var(--brand))' }}></i>
            Mark Each Hour — Rest (R) or Work (W)
          </h4>
          <p>
            Click any hour to toggle between Rest and Work. Updates the 24-hour MLC 2006 / STCW totals in real-time.
          </p>
        </div>
        <div className="rh-summary">
          <span className="rh-pill rest">
            <i className="fa-solid fa-bed"></i>
            Rest: <strong>{restCount}h</strong>
          </span>
          <span className="rh-pill work">
            <i className="fa-solid fa-briefcase"></i>
            Work: <strong>{workCount}h</strong>
          </span>
          <span className={`rh-pill ${isCompliant ? 'status-ok' : 'status-bad'}`}>
            <i className={`fa-solid ${isCompliant ? 'fa-check-circle' : 'fa-triangle-exclamation'}`}></i>
            {isCompliant ? 'Compliant' : 'Non-Compliant'}
          </span>
        </div>
      </div>
      <div className="rh-row">
        {hours.map((value, hour) => (
          <button
            key={hour}
            type="button"
            className={`rh-hr ${value === 'R' ? 'rh-rest' : 'rh-work'}`}
            aria-label={`Hour ${String(hour).padStart(2, '0')}`}
            onClick={() => onToggleHour(hour)}
          >
            <span className="rh-hr-num">{String(hour).padStart(2, '0')}</span>
            <span className="rh-hr-val">{value}</span>
          </button>
        ))}
      </div>
      <div className="rh-bar" aria-hidden="true">
        <div className="rh-bar-rest" style={{ width: restBarWidth }}></div>
      </div>
      <div className="rh-legend">
        <span>
          <span className="sw rest"></span>
          Rest (R)
        </span>
        <span>
          <span className="sw work"></span>
          Work (W)
        </span>
        <span style={{ opacity: 0.7 }}>
          | Adjust for bridge watches, port ops, drills, emergencies as needed.
        </span>
      </div>
    </div>
  );
}

const PortalRestHoursScreen = ({ portalHandlers, tabGroup = 'rh' }) => {
  const [hours, setHours] = useState(DEFAULT_HOUR_PATTERN);
  const activeTab = portalHandlers.activeTabs[tabGroup] ?? 0;

  const toggleHour = (hourIndex) => {
    setHours((current) =>
      current.map((value, index) => (index === hourIndex ? (value === 'R' ? 'W' : 'R') : value))
    );
  };

  return (
    <div
      className={`screen${portalHandlers.activeScreen === 's-resthours' ? ' active' : ''} portal-rest-hours`}
      id="s-resthours"
    >
      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-bed" style={{ color: 'var(--vt, var(--brand))' }}></i>
            Rest Hours Monitoring — MLC 2006 / STCW
          </h3>
          <div className="ca">
            <button type="button" className="tbtn tbtn-s tbtn-sm">
              <i className="fa-solid fa-file-export"></i>
              Export
            </button>
          </div>
        </div>

        <div className="tabs">
          {REST_HOURS_TABS.map((label, index) => (
            <button
              key={label}
              type="button"
              className={`tb${activeTab === index ? ' active' : ''}`}
              data-tabindex={String(index)}
              onClick={() => portalHandlers.onTab(tabGroup, index)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className={`tp${activeTab === 0 ? ' active' : ''}`} id="rh-0">
          <h4 style={{ marginBottom: '10px' }}>
            <i className="fa-solid fa-user-clock" style={{ color: 'var(--vt, var(--brand))' }}></i>
            My Rest Hours — {CREW_DISPLAY_NAME}
          </h4>
          <div className="info-bar" style={{ background: '#E8F5E9', borderColor: '#2E7D32' }}>
            <i className="fa-solid fa-info-circle" style={{ color: '#1B5E20' }}></i>
            {INFO_MESSAGE}
          </div>
          <div className="form-row" style={{ marginTop: '14px' }}>
            <div className="fi">
              <label>
                Date
                <span className="req">*</span>
              </label>
              <input type="date" defaultValue="2026-06-06" />
            </div>
            <div className="fi">
              <label>Work Schedule</label>
              <select defaultValue="day">
                <option value="day">Day Work (varied hours)</option>
                <option>Bridge Watch — as required</option>
                <option>Port Ops — extended duty</option>
                <option>Custom</option>
              </select>
            </div>
            <div className="fi">
              <label>Current Status</label>
              <div
                style={{
                  padding: '8px 12px',
                  background: '#E8F5E9',
                  borderRadius: '6px',
                  fontSize: '12px'
                }}
              >
                <i className="fa-solid fa-check-circle" style={{ color: '#2E7D32' }}></i>
                Rest today: <strong>{CURRENT_STATUS.rest}h</strong> · Work: <strong>{CURRENT_STATUS.work}h</strong> ·{' '}
                <span style={{ color: '#2E7D32', fontWeight: 600 }}>Compliant</span>
              </div>
            </div>
          </div>

          <RestHoursHourlyTracker hours={hours} onToggleHour={toggleHour} />

          <div className="form-row" style={{ marginTop: '12px' }}>
            <div className="fi" style={{ gridColumn: '1/-1' }}>
              <label>Comments / Remarks</label>
              <textarea placeholder="e.g. Bridge watch 0700-0800 for pilot boarding. Port operations extended duty. Emergency drill at 1930..."></textarea>
            </div>
          </div>
          <div className="form-row">
            <div className="fi" style={{ gridColumn: '1/-1' }}>
              <label>Reason for Non-Conformity (if rest &lt; 10h)</label>
              <textarea placeholder="Required if rest hours fall below MLC minimum. Describe reason: manoeuvring, emergency, safety of vessel..."></textarea>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
            <button type="button" className="tbtn tbtn-p">
              <i className="fa-solid fa-paper-plane"></i>
              Submit Today&apos;s Record
            </button>
            <button type="button" className="tbtn tbtn-s">
              <i className="fa-solid fa-save"></i>
              Save as Draft
            </button>
          </div>

          <h4 style={{ marginTop: '16px' }}>My Recent Records</h4>
          <table className="tbl">
            <thead>
              <tr>
                <th>Date</th>
                <th>Rest (24h)</th>
                <th>Work (24h)</th>
                <th>Comments</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {RECENT_RECORDS.map((row) => (
                <tr key={row.date}>
                  <td>{row.date}</td>
                  <td>{row.rest}</td>
                  <td>{row.work}</td>
                  <td>{row.comments}</td>
                  <td>
                    <span className="b gn">{row.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={`tp${activeTab === 1 ? ' active' : ''}`} id="rh-1">
          <div className="info-bar" style={{ background: '#E3F2FD', borderColor: '#1565C0' }}>
            <i className="fa-solid fa-gavel" style={{ color: '#0D47A1' }}></i>
            <strong>MLC 2006 / STCW Requirements:</strong> Min 10 hrs rest in any 24-hr period (split into max 2
            periods, one ≥6 hrs). Min 77 hrs rest in any 7-day period. Max work: 14 hrs in any 24-hr period, 72 hrs in
            any 7-day period.
          </div>
          <h4 style={{ marginBottom: '10px' }}>Today — Jun 3, 2026</h4>
          <table className="tbl">
            <thead>
              <tr>
                <th>Crew</th>
                <th>Rank</th>
                <th>Rest (24h)</th>
                <th>Rest (7d)</th>
                <th>Work (24h)</th>
                <th>Work (7d)</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {DAILY_OVERVIEW_ROWS.map((row) => (
                <tr key={`${row.name}-${row.rank}`}>
                  <td>{row.name}</td>
                  <td>{row.rank}</td>
                  <td>{row.rest24}</td>
                  <td>{row.rest7}</td>
                  <td>{row.work24}</td>
                  <td>{row.work7}</td>
                  <td>
                    <span className="b gn">{row.status}</span>
                  </td>
                  <td>
                    <button type="button" className="tbtn tbtn-s tbtn-sm">
                      Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: '8px', fontSize: '11px', color: 'var(--text2)' }}>
            Showing officers and key ratings. All 24 crew records maintained.
          </div>
        </div>

        <div className={`tp${activeTab === 2 ? ' active' : ''}`} id="rh-2">
          <h4 style={{ marginBottom: '12px' }}>Individual Rest Hour Record</h4>
          <div className="form-row">
            <div className="fi">
              <label>Select Crew</label>
              <select defaultValue="co">
                <option value="co">C/O S. Raghavan</option>
                <option>2/O K. Tanaka</option>
                <option>3/O R. Fernandez</option>
                <option>C/E P. Rajendra</option>
                <option>2/E M. Hassan</option>
                <option>3/E A. Petrov</option>
                <option>Bosun B. Osei</option>
              </select>
            </div>
            <div className="fi">
              <label>Month</label>
              <select defaultValue="june">
                <option value="june">June 2026</option>
                <option>May 2026</option>
                <option>April 2026</option>
              </select>
            </div>
            <div className="fi">
              <label>View</label>
              <select>
                <option>Calendar Grid</option>
                <option>Table View</option>
              </select>
            </div>
          </div>
          <div style={{ marginTop: '12px', padding: '10px 14px', background: '#E3F2FD', borderLeft: '4px solid #1565C0', borderRadius: '4px', fontSize: '12px', color: '#0D47A1' }}>
            <i className="fa-solid fa-info-circle"></i>
            Each crew member fills their own Hours of Rest record from their personal portal. Use the &quot;Review &amp;
            Approve&quot; tab to verify and approve submitted records.
          </div>
        </div>

        <div className={`tp${activeTab === 3 ? ' active' : ''}`} id="rh-3">
          <h4 style={{ marginBottom: '12px' }}>Review &amp; Approve — All Crew Rest Records</h4>
          <div style={{ padding: '10px 14px', background: '#E8F5E9', borderLeft: '4px solid #2E7D32', borderRadius: '4px', marginBottom: '14px', fontSize: '12px', color: '#1B5E20' }}>
            <i className="fa-solid fa-info-circle"></i>
            {REVIEW_INFO_MESSAGE}
          </div>
          <div className="form-row">
            <div className="fi">
              <label>Filter by Department</label>
              <select>
                <option>All Departments</option>
                <option>Deck Department</option>
                <option>Engine Department</option>
                <option>Catering</option>
              </select>
            </div>
            <div className="fi">
              <label>Status</label>
              <select>
                <option>Pending Review</option>
                <option>Approved</option>
                <option>Rejected</option>
                <option>All</option>
              </select>
            </div>
            <div className="fi">
              <label>Date Range</label>
              <input type="date" defaultValue="2026-06-01" />
            </div>
            <div className="fi">
              <label>To</label>
              <input type="date" defaultValue="2026-06-06" />
            </div>
          </div>
          <h4 style={{ marginTop: '14px' }}>Pending Approval ({PENDING_APPROVAL_ROWS.length})</h4>
          <table className="tbl">
            <thead>
              <tr>
                <th>Crew</th>
                <th>Rank</th>
                <th>Date</th>
                <th>Rest (24h)</th>
                <th>Work (24h)</th>
                <th>Submitted</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {PENDING_APPROVAL_ROWS.map((row) => (
                <tr key={`${row.crew}-${row.date}`}>
                  <td>{row.crew}</td>
                  <td>{row.rank}</td>
                  <td>{row.date}</td>
                  <td>{row.rest}</td>
                  <td>{row.work}</td>
                  <td>{row.submitted}</td>
                  <td>
                    <span className="b yl">{row.status}</span>
                  </td>
                  <td>
                    <button type="button" className="tbtn tbtn-p tbtn-sm">
                      Approve
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={`tp${activeTab === 4 ? ' active' : ''}`} id="rh-4">
          <h4 style={{ marginBottom: '10px' }}>Rest Hour Non-Conformances</h4>
          <div className="info-bar" style={{ background: '#E8F5E9', borderColor: '#4CAF50' }}>
            <i className="fa-solid fa-check-circle" style={{ color: '#2E7D32' }}></i>
            <strong>Current Month:</strong> 0 violations recorded. All crew compliant with MLC 2006 / STCW rest hour
            requirements.
          </div>
          <h4 style={{ marginTop: '14px' }}>Historical Violations (Last 6 Months)</h4>
          <table className="tbl">
            <thead>
              <tr>
                <th>Date</th>
                <th>Crew</th>
                <th>Violation Type</th>
                <th>Details</th>
                <th>Corrective Action</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {VIOLATION_ROWS.map((row) => (
                <tr key={`${row.date}-${row.crew}`}>
                  <td>{row.date}</td>
                  <td>{row.crew}</td>
                  <td>{row.type}</td>
                  <td>{row.details}</td>
                  <td>{row.action}</td>
                  <td>
                    <span className="b gn">{row.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
            <button type="button" className="tbtn tbtn-s">
              Export Violation Log
            </button>
            <button type="button" className="tbtn tbtn-s">
              Notify DPA
            </button>
          </div>
        </div>

        <div className={`tp${activeTab === 5 ? ' active' : ''}`} id="rh-5">
          <h4 style={{ marginBottom: '12px' }}>Monthly Rest Hours Summary — June 2026</h4>
          <table className="tbl">
            <thead>
              <tr>
                <th>Crew</th>
                <th>Rank</th>
                <th>Avg Rest/Day</th>
                <th>Min Rest/Day</th>
                <th>7-Day Min</th>
                <th>Violations</th>
                <th>OT Hours</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {MONTHLY_SUMMARY_ROWS.map((row) => (
                <tr key={`${row.name}-${row.rank}`}>
                  <td>{row.name}</td>
                  <td>{row.rank}</td>
                  <td>{row.avg}</td>
                  <td>{row.min}</td>
                  <td>{row.weekMin}</td>
                  <td>{row.violations}</td>
                  <td>{row.ot}</td>
                  <td>
                    <span className="b gn">{row.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PortalRestHoursScreen;
