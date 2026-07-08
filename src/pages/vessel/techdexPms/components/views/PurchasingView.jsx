import React from 'react';
import { REQUISITIONS, PO_ORDERS } from '../../data';
import { KpiCard, SectionTitle } from '../shared';
import { fmtDue, cap } from '../../utils/dateUtils';

export default function PurchasingView() {
  const totalBudget = REQUISITIONS.reduce((s, r) => s + r.amount, 0);
  const committed = REQUISITIONS.filter((r) => r.status === 'ordered' || r.status === 'delivered').reduce(
    (s, r) => s + r.amount,
    0
  );
  const pending = REQUISITIONS.filter((r) => r.status === 'draft' || r.status === 'submitted').reduce(
    (s, r) => s + r.amount,
    0
  );

  return (
    <>
      <SectionTitle icon="fa-cart-shopping" title="Purchasing & Requisitions" sub="Procurement pipeline & PO tracking" />
      <div className="kpi-grid">
        <KpiCard tone="blue" title="Total Requisitions" value={REQUISITIONS.length} sub="All REQs raised" />
        <KpiCard tone="green" title="Committed" value={`$${committed.toLocaleString()}`} sub="Ordered + delivered" />
        <KpiCard tone="amber" title="Pending" value={`$${pending.toLocaleString()}`} sub="Draft + submitted" />
        <KpiCard tone="teal" title="Total Budget" value={`$${totalBudget.toLocaleString()}`} sub="All requisition value" />
      </div>

      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-file-lines" aria-hidden /> Requisition List
          </h3>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>REQ #</th>
                <th>Raised By</th>
                <th>Date</th>
                <th>Items Description</th>
                <th>SFI / Job</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {REQUISITIONS.map((r) => (
                <tr key={r.req}>
                  <td>
                    <span className="uid">{r.req}</span>
                  </td>
                  <td>
                    <span className="rank">{r.raisedBy}</span>
                  </td>
                  <td>{fmtDue(r.date)}</td>
                  <td>{r.items}</td>
                  <td>
                    <span className="sfi">SFI {r.sfi}</span>
                    <br />
                    <span style={{ fontSize: 10, color: 'var(--text2)' }}>{r.job}</span>
                  </td>
                  <td>
                    <b>${r.amount.toLocaleString()}</b>
                  </td>
                  <td>
                    <span className={`status st-${r.status}`}>{cap(r.status)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-truck" aria-hidden /> Purchase Order Tracking
          </h3>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>PO #</th>
                <th>Vendor</th>
                <th>Amount</th>
                <th>ETA</th>
                <th>Status</th>
                <th>Linked REQ</th>
              </tr>
            </thead>
            <tbody>
              {PO_ORDERS.map((po) => {
                const stClass =
                  po.status === 'delivered' ? 'st-done' : po.status === 'in transit' ? 'st-due' : 'st-scheduled';
                return (
                  <tr key={po.po}>
                    <td>
                      <span className="uid">{po.po}</span>
                    </td>
                    <td>
                      <b>{po.vendor}</b>
                    </td>
                    <td>
                      <b>${po.amount.toLocaleString()}</b>
                    </td>
                    <td>{fmtDue(po.eta)}</td>
                    <td>
                      <span className={`status ${stClass}`}>{cap(po.status)}</span>
                    </td>
                    <td>
                      <span className="uid">{po.req}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
