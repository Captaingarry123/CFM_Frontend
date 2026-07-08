import React from 'react';
import { VESSEL_CERTS, TODAY } from '../../data';
import { KpiCard, SectionTitle } from '../shared';
import { certStatusClass } from '../../utils/jobUtils';
import { fmtDue } from '../../utils/dateUtils';

export default function CertsView() {
  const expired = VESSEL_CERTS.filter((c) => certStatusClass(c.expiry, TODAY).cls === 'red').length;
  const expiring = VESSEL_CERTS.filter((c) => certStatusClass(c.expiry, TODAY).cls === 'amber').length;
  const valid = VESSEL_CERTS.filter((c) => certStatusClass(c.expiry, TODAY).cls === 'green').length;
  const cats = ['Class', 'Statutory', 'Safety', 'Insurance'];

  return (
    <>
      <SectionTitle icon="fa-scroll" title="Certificates & Documents" sub="MV Nordic Aurora — Vessel certificate register" />
      <div className="kpi-grid">
        <KpiCard tone="green" title="Valid" value={valid} sub="Current certificates" />
        <KpiCard tone={expiring ? 'amber' : 'green'} title="Expiring ≤30d" value={expiring} sub="Requires renewal action" />
        <KpiCard tone={expired ? 'red' : 'green'} title="Expired" value={expired} sub="Immediate action required" />
        <KpiCard tone="blue" title="Total" value={VESSEL_CERTS.length} sub="Registered certificates" />
      </div>

      {cats.map((cat) => {
        const items = VESSEL_CERTS.filter((c) => c.cat === cat);
        if (!items.length) return null;
        const catIcon =
          cat === 'Class' ? 'fa-building' : cat === 'Statutory' ? 'fa-gavel' : cat === 'Safety' ? 'fa-shield-halved' : 'fa-file-invoice-dollar';
        return (
          <div key={cat} className="card">
            <div className="ch">
              <h3>
                <i className={`fa-solid ${catIcon}`} aria-hidden /> {cat} Certificates
              </h3>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>Certificate</th>
                    <th>Issuing Authority</th>
                    <th>Issue Date</th>
                    <th>Expiry Date</th>
                    <th>Survey Window</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((c) => {
                    const st = certStatusClass(c.expiry, TODAY);
                    return (
                      <tr key={c.name}>
                        <td>
                          <b>{c.name}</b>
                        </td>
                        <td>{c.auth}</td>
                        <td>{fmtDue(c.issue)}</td>
                        <td>
                          <span className={`cert-exp-${st.cls}`}>{fmtDue(c.expiry)}</span>
                        </td>
                        <td>
                          <span style={{ fontSize: 11, color: 'var(--text2)' }}>{c.survey}</span>
                        </td>
                        <td>
                          <span className={`status ${st.badge}`}>{st.label}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </>
  );
}
