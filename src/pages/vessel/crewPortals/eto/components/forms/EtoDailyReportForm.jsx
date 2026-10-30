import React from 'react';
import { ETO_REPORT_DATE_DEFAULT } from '../../shared/data/etoPortalData';

const EtoDailyReportForm = ({ onSubmit, onCancel, sessionInfo }) => (
  <>
    <div className="alert-box alert-purple" style={{ marginBottom: '16px' }}>
      <i className="fa-solid fa-info-circle" />
      <strong> Daily Report:</strong> Submit daily status of all electrical, electronic, IT, and automation systems to Tech Superintendent / Shore Office. Report due by 10:00 LT daily.
    </div>

    <div className="form-grid">
      <div className="form-group">
        <label>Report Date</label>
        <input type="date" defaultValue={ETO_REPORT_DATE_DEFAULT} />
      </div>
      <div className="form-group">
        <label>Vessel / Voyage</label>
        <input type="text" defaultValue={`${sessionInfo?.vessel || 'MV Pacific Star'} — Voy 24-12`} />
      </div>
    </div>

    <h4 style={{ margin: '14px 0 8px', fontSize: '13px', fontWeight: 700 }}>
      <i className="fa-solid fa-bolt" style={{ color: 'var(--brand)', marginRight: '6px' }} />Electrical Status
    </h4>
    <div className="form-grid">
      <div className="form-group">
        <label>Generators Online</label>
        <select>
          <option>3 of 4</option><option>4 of 4</option><option>2 of 4</option><option>1 of 4</option>
        </select>
      </div>
      <div className="form-group">
        <label>Total Load (kW)</label>
        <input type="number" placeholder="e.g., 1850" />
      </div>
      <div className="form-group">
        <label>Power Status</label>
        <select>
          <option>Normal</option><option>Abnormal — see remarks</option><option>Shore Power</option>
        </select>
      </div>
      <div className="form-group">
        <label>Emergency Generator</label>
        <select>
          <option>Standby — Auto Armed</option><option>Running</option><option>Under Maintenance</option>
        </select>
      </div>
    </div>

    <h4 style={{ margin: '14px 0 8px', fontSize: '13px', fontWeight: 700 }}>
      <i className="fa-solid fa-bell" style={{ color: 'var(--rd)', marginRight: '6px' }} />Active Alarms &amp; Deficiencies
    </h4>
    <div className="form-group">
      <label>Critical / Active Alarms</label>
      <textarea rows={3} placeholder="List any active alarms and status... e.g., IR-M011 ER Vent Fan #2 insulation low — under investigation" />
    </div>
    <div className="form-group" style={{ marginTop: '8px' }}>
      <label>Open Deficiencies</label>
      <textarea rows={3} placeholder="List open deficiencies and progress... e.g., DEF-EL-015 ER Vent Fan Motor — motor drying attempt in progress" />
    </div>

    <h4 style={{ margin: '14px 0 8px', fontSize: '13px', fontWeight: 700 }}>
      <i className="fa-solid fa-check" style={{ color: 'var(--gn)', marginRight: '6px' }} />Work Done Today
    </h4>
    <div className="form-group">
      <label>Maintenance / Work Completed</label>
      <textarea rows={3} placeholder="List work completed today..." />
    </div>
    <div className="form-group" style={{ marginTop: '8px' }}>
      <label>Planned Work Tomorrow</label>
      <textarea rows={3} placeholder="List planned work for tomorrow..." />
    </div>

    <h4 style={{ margin: '14px 0 8px', fontSize: '13px', fontWeight: 700 }}>
      <i className="fa-solid fa-network-wired" style={{ color: 'var(--bl)', marginRight: '6px' }} />IT &amp; Communications
    </h4>
    <div className="form-grid">
      <div className="form-group">
        <label>VSAT / Internet</label>
        <select>
          <option>Online — Normal</option><option>Degraded</option><option>Offline</option>
        </select>
      </div>
      <div className="form-group">
        <label>GMDSS Status</label>
        <select>
          <option>All Operational</option><option>Partial — see remarks</option><option>Deficient</option>
        </select>
      </div>
      <div className="form-group">
        <label>Network / Cyber</label>
        <input type="text" defaultValue="Normal" placeholder="e.g., Normal, Issue — see remarks" />
      </div>
    </div>

    <h4 style={{ margin: '14px 0 8px', fontSize: '13px', fontWeight: 700 }}>
      <i className="fa-solid fa-microchip" style={{ color: 'var(--brand)', marginRight: '6px' }} />Automation &amp; Navigation
    </h4>
    <div className="form-grid">
      <div className="form-group">
        <label>PLC / Automation</label>
        <select>
          <option>All Systems Normal</option><option>Issue — see remarks</option>
        </select>
      </div>
      <div className="form-group">
        <label>Navigation Electronics</label>
        <input type="text" defaultValue="All Operational" placeholder="e.g., All Operational, Deficiency — see remarks" />
      </div>
    </div>

    <h4 style={{ margin: '14px 0 8px', fontSize: '13px', fontWeight: 700 }}>
      <i className="fa-solid fa-boxes-stacked" style={{ color: 'var(--am)', marginRight: '6px' }} />Stores &amp; Requisitions
    </h4>
    <div className="form-group">
      <label>Parts Required / Expected</label>
      <textarea rows={3} placeholder="List any parts expected at next port or urgent requirements..." />
    </div>

    <h4 style={{ margin: '14px 0 8px', fontSize: '13px', fontWeight: 700 }}>General Remarks</h4>
    <div className="form-group">
      <label>Additional Remarks</label>
      <textarea rows={3} placeholder="Any other information for shore office..." />
    </div>

    <div className="form-actions">
      <button type="button" className="btn btn-primary" {...(onSubmit ? { onClick: onSubmit } : {})}>
        <i className="fa-solid fa-paper-plane" /> Submit Daily Report to Shore
      </button>
      <button type="button" className="btn btn-outline" {...(onCancel ? { onClick: onCancel } : {})}>
        <i className="fa-solid fa-save" /> Save Draft
      </button>
    </div>
  </>
);

export default EtoDailyReportForm;
