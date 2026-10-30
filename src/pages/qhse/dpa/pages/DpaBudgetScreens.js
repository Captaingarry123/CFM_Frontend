import React, { useState } from 'react';
import { BUDGET_TOTAL, generateLedgerCSV, generateAuditPack } from '../shared/dpaData';

export const DpaBudgetScreens = ({
  subScreen = 'budget', // 'budget' | 'allocations' | 'topups' | 'spend' | 'releases' | 'ledger'
  budgetLines = [],
  ledgerEntries = [],
  allocations = [],
  allocationsList,
  topups = [],
  topupsList,
  spendRequests = [],
  spendRequestsList,
  fundReleases = [],
  fundReleasesList,
  onOpenForm,
  onApproveTopup,
  onRejectTopup,
  onApproveSpend,
  onRejectSpend,
  onShowToast,
  renderSharedExpenses
}) => {
  const [budgetTab, setBudgetTab] = useState('overview');

  const resolvedAllocations = allocationsList || allocations || [];
  const resolvedTopups = topupsList || topups || [];
  const resolvedSpendRequests = spendRequestsList || spendRequests || [];
  const resolvedFundReleases = fundReleasesList || fundReleases || [];

  // Calculations
  const released = resolvedFundReleases
    .filter((f) => f.status === 'Released')
    .reduce((sum, f) => sum + (f.amt || f.amount || 0), 0);

  const totalAllocated = budgetLines.reduce((sum, l) => sum + l.allocated, 0);
  const totalCommitted = budgetLines.reduce((sum, l) => sum + l.committed, 0);
  const totalSpent = budgetLines.reduce((sum, l) => sum + l.spent, 0);
  const unallocatedPool = released - totalAllocated;
  const netAvailableLines = totalAllocated - totalCommitted - totalSpent;

  // Handlers for CSV & Audit Pack download
  const handleDownloadLedgerCSV = () => {
    const csvContent = generateLedgerCSV(ledgerEntries);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `DexCentral_QHSE_Ledger_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onShowToast?.('Budget Ledger CSV downloaded successfully', 'ok');
  };

  const handleDownloadAuditPack = () => {
    const packContent = generateAuditPack('all');
    const blob = new Blob([packContent], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `DexCentral_QHSE_Audit_Pack_${new Date().toISOString().slice(0, 10)}.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onShowToast?.('One-Click Audit Pack generated and downloaded', 'ok');
  };

  return (
    <>
      {/* ==================== SCREEN: BUDGET OVERVIEW ==================== */}
      {subScreen === 'budget' && (
        <div className="screen active" id="s-budget">
          <div className="sh">
            <div>
              <h2>QHSE Budget Overview — FY2026</h2>
              <div className="sub">
                Funds released by Finance, allocated by you to the Safety and QHSE Division lines, committed and spent
              </div>
            </div>
            <div className="sh-actions">
              <button className="tbtn" type="button" onClick={handleDownloadLedgerCSV}>
                <i className="fa-solid fa-file-csv"></i> Ledger CSV
              </button>
              <button className="tbtn" type="button" onClick={handleDownloadAuditPack}>
                <i className="fa-solid fa-file-shield"></i> Audit Pack
              </button>
              <button className="tbtn" type="button" onClick={() => onOpenForm('f-frl-req')}>
                <i className="fa-solid fa-building-columns"></i> Request Fund Release
              </button>
              <button className="tbtn gold" type="button" onClick={() => onOpenForm('f-claim')}>
                <i className="fa-solid fa-receipt"></i> Already Paid — Claim
              </button>
              <button className="tbtn pri" type="button" onClick={() => onOpenForm('f-alloc')}>
                <i className="fa-solid fa-hand-holding-dollar"></i> Allocate Funds
              </button>
            </div>
          </div>

          {typeof renderSharedExpenses === 'function' && (
            <div className="tabs" style={{ marginBottom: 14 }}>
              <button
                type="button"
                className={`tb ${budgetTab === 'overview' ? 'active' : ''}`}
                onClick={() => setBudgetTab('overview')}
              >
                <i className="fa-solid fa-landmark"></i> QHSE Budget Overview
              </button>
              <button
                type="button"
                className={`tb ${budgetTab === 'shared' ? 'active' : ''}`}
                onClick={() => setBudgetTab('shared')}
              >
                <i className="fa-solid fa-receipt"></i> Shared Fleet Expenses
              </button>
            </div>
          )}
          {budgetTab === 'shared' && typeof renderSharedExpenses === 'function' ? (
            renderSharedExpenses()
          ) : (
            <>
          <div className="al al-i" style={{ marginBottom: 16 }}>
            <i className="fa-solid fa-route"></i>
            <div>
              <strong>Money Flow:</strong> MD approves annual budget (${BUDGET_TOTAL.toLocaleString()}) → Finance releases tranches to QHSE cost centre → <strong>DPA allocates</strong> to lines held by Safety &amp; QHSE Managers → spend requests charged to line → approval by limit (<strong>committed</strong>) → goods received &amp; <strong>Payment Voucher</strong> → payment authorized → Finance pays (<strong>spent</strong>). Available = Allocated − Committed − Spent.
            </div>
          </div>

          <div className="kpi-row">
            <div className="kpi">
              <div className="kl">Total Approved Budget</div>
              <div className="kv" style={{ color: 'var(--gold)' }}>${BUDGET_TOTAL.toLocaleString()}</div>
              <div className="kd">MD Approved FY2026</div>
            </div>
            <div className="kpi">
              <div className="kl">Released Tranches (Finance)</div>
              <div className="kv" style={{ color: '#1a8fe3' }}>${released.toLocaleString()}</div>
              <div className="kd">{Math.round((released / BUDGET_TOTAL) * 100)}% of annual plan</div>
            </div>
            <div className="kpi">
              <div className="kl">Allocated to Lines</div>
              <div className="kv" style={{ color: 'var(--brand)' }}>${totalAllocated.toLocaleString()}</div>
              <div className="kd">By DPA to managers</div>
            </div>
            <div className="kpi">
              <div className="kl">Unallocated Pool</div>
              <div className="kv" style={{ color: unallocatedPool > 0 ? 'var(--success)' : 'var(--danger)' }}>
                ${unallocatedPool.toLocaleString()}
              </div>
              <div className="kd">Available for top-ups</div>
            </div>
            <div className="kpi">
              <div className="kl">Committed POs</div>
              <div className="kv" style={{ color: 'var(--gold)' }}>${totalCommitted.toLocaleString()}</div>
              <div className="kd">Purchase orders issued</div>
            </div>
            <div className="kpi">
              <div className="kl">Spent (Paid)</div>
              <div className="kv" style={{ color: 'var(--success)' }}>${totalSpent.toLocaleString()}</div>
              <div className="kd">Vouchers settled</div>
            </div>
          </div>

          <div className="card">
            <div className="ch">
              <h3><i className="fa-solid fa-layer-group" style={{ color: 'var(--brand)', marginRight: 6 }}></i> Department Budget Lines Register</h3>
              <div className="ca">
                <span className="b b-green">Total Available on Lines: ${netAvailableLines.toLocaleString()}</span>
              </div>
            </div>
            <div className="tw">
              <table className="ct">
                <thead>
                  <tr>
                    <th>Line ID</th>
                    <th>Budget Line Description</th>
                    <th>Division</th>
                    <th>Line Holder</th>
                    <th style={{ textAlign: 'right' }}>Annual Plan</th>
                    <th style={{ textAlign: 'right' }}>Allocated</th>
                    <th style={{ textAlign: 'right' }}>Committed</th>
                    <th style={{ textAlign: 'right' }}>Spent</th>
                    <th style={{ textAlign: 'right' }}>Available Balance</th>
                    <th style={{ textAlign: 'center' }}>Utilization</th>
                  </tr>
                </thead>
                <tbody>
                  {budgetLines.map((l) => {
                    const avail = l.allocated - l.committed - l.spent;
                    const usedPct = l.allocated > 0 ? Math.round(((l.spent + l.committed) / l.allocated) * 100) : 0;
                    return (
                      <tr key={l.id}>
                        <td style={{ fontWeight: 700, color: 'var(--brand)' }}>{l.id}</td>
                        <td style={{ fontWeight: 600 }}>{l.name}</td>
                        <td><span className="b b-gray">{l.div}</span></td>
                        <td>{l.holder}</td>
                        <td style={{ textAlign: 'right' }}>${l.plan.toLocaleString()}</td>
                        <td style={{ textAlign: 'right', fontWeight: 600 }}>${l.allocated.toLocaleString()}</td>
                        <td style={{ textAlign: 'right', color: 'var(--gold)' }}>${l.committed.toLocaleString()}</td>
                        <td style={{ textAlign: 'right', color: 'var(--success)' }}>${l.spent.toLocaleString()}</td>
                        <td style={{ textAlign: 'right', fontWeight: 700, color: avail < 10000 ? 'var(--gold)' : 'var(--text)' }}>
                          ${avail.toLocaleString()}
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          <span className={`b ${usedPct >= 90 ? 'b-red' : usedPct >= 70 ? 'b-gold' : 'b-green'}`}>
                            {usedPct}%
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
            </>
          )}
        </div>
      )}

      {/* ==================== SCREEN: ALLOCATIONS ==================== */}
      {subScreen === 'allocations' && (
        <div className="screen active" id="s-allocations">
          <div className="sh">
            <div>
              <h2>Budget Allocations</h2>
              <div className="sub">
                Every allocation you made from the pool to a budget line and whether the manager acknowledged it
              </div>
            </div>
            <div className="sh-actions">
              <button className="tbtn pri" type="button" onClick={() => onOpenForm('f-alloc')}>
                <i className="fa-solid fa-hand-holding-dollar"></i> Allocate Funds
              </button>
            </div>
          </div>

          <div className="tw">
            <table className="ct">
              <thead>
                <tr>
                  <th>Allocation ID</th>
                  <th>Date</th>
                  <th>Target Line</th>
                  <th>Holder</th>
                  <th style={{ textAlign: 'right' }}>Amount Allocated</th>
                  <th>Purpose / Justification</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {resolvedAllocations.map((a) => (
                  <tr key={a.id}>
                    <td style={{ fontWeight: 700 }}>{a.id}</td>
                    <td>{a.date}</td>
                    <td>
                      <strong>{a.lineId || a.line}</strong>{a.lineName ? ` — ${a.lineName}` : ''}
                    </td>
                    <td>{a.holder}</td>
                    <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--brand)' }}>
                      ${(a.amt || a.amount || 0).toLocaleString()}
                    </td>
                    <td style={{ fontSize: 11.5 }}>{a.purpose || a.notes || 'Tranche allocation'}</td>
                    <td>
                      <span className={`b ${(a.status === 'Acknowledged' || a.ack === 'Acknowledged') ? 'b-green' : 'b-gold'}`}>
                        {a.status || a.ack || 'Acknowledged'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================== SCREEN: TOP-UPS & TRANSFERS ==================== */}
      {subScreen === 'topups' && (
        <div className="screen active" id="s-topups">
          <div className="sh">
            <div>
              <h2>Top-ups &amp; Transfers</h2>
              <div className="sub">
                Requests from budget holders — approve (funds move immediately) or reject with justification
              </div>
            </div>
          </div>

          <div className="tw">
            <table className="ct">
              <thead>
                <tr>
                  <th>Request ID</th>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Requester</th>
                  <th>Target Line</th>
                  <th style={{ textAlign: 'right' }}>Amount</th>
                  <th>Justification</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {resolvedTopups.map((t) => {
                  const isPending = t.status === 'Pending DPA';
                  return (
                    <tr key={t.id} className={isPending ? 'mine' : ''}>
                      <td style={{ fontWeight: 700 }}>{t.id}</td>
                      <td>{t.date}</td>
                      <td><span className="b b-gray">{t.type}</span></td>
                      <td>{t.requester}</td>
                      <td>
                        <strong>{t.lineId || t.toLine || t.line}</strong>{t.lineName ? ` (${t.lineName})` : ''}
                        {t.fromLineId && <div style={{ fontSize: 10, color: 'var(--text2)' }}>From: {t.fromLineId}</div>}
                      </td>
                      <td style={{ textAlign: 'right', fontWeight: 700 }}>${(t.amt || t.amount || 0).toLocaleString()}</td>
                      <td style={{ fontSize: 11.5 }}>{t.just || t.notes || t.purpose || 'Operational adjustment'}</td>
                      <td>
                        <span className={`b ${t.status === 'Approved' ? 'b-green' : t.status === 'Rejected' ? 'b-red' : 'b-gold'}`}>
                          {t.status}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                        {isPending ? (
                          <>
                            <button
                              type="button"
                              className="tbtn green"
                              style={{ marginRight: 6 }}
                              onClick={() => onApproveTopup(t)}
                            >
                              <i className="fa-solid fa-check"></i> Approve
                            </button>
                            <button
                              type="button"
                              className="tbtn danger"
                              onClick={() => onRejectTopup(t)}
                            >
                              <i className="fa-solid fa-times"></i> Reject
                            </button>
                          </>
                        ) : (
                          <span style={{ fontSize: 11, color: 'var(--text2)' }}>Completed</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================== SCREEN: SPEND APPROVALS ==================== */}
      {subScreen === 'spend' && (
        <div className="screen active" id="s-spend">
          <div className="sh">
            <div>
              <h2>Spend Approvals</h2>
              <div className="sub">
                Requisitions and spend commitments between $15,001 and $50,000 requiring DPA authorization
              </div>
            </div>
          </div>

          <div className="tw">
            <table className="ct">
              <thead>
                <tr>
                  <th>Req / PO ID</th>
                  <th>Date</th>
                  <th>Subject</th>
                  <th>Line ID</th>
                  <th>Vendor</th>
                  <th style={{ textAlign: 'right' }}>Amount</th>
                  <th>Authority Tier</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {resolvedSpendRequests.map((s) => {
                  const isPending = s.status === 'Pending DPA Approval';
                  return (
                    <tr key={s.id} className={isPending ? 'mine' : ''}>
                      <td style={{ fontWeight: 700 }}>{s.id}</td>
                      <td>{s.date}</td>
                      <td style={{ fontWeight: 600 }}>{s.title}</td>
                      <td><strong>{s.lineId}</strong></td>
                      <td>{s.vendor}</td>
                      <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--brand)' }}>
                        ${s.amt.toLocaleString()}
                      </td>
                      <td><span className="b b-brand">{s.approverRole}</span></td>
                      <td>
                        <span className={`b ${s.status.includes('Approved') || s.status.includes('Committed') ? 'b-green' : 'b-gold'}`}>
                          {s.status}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                        {isPending ? (
                          <>
                            <button
                              type="button"
                              className="tbtn green"
                              style={{ marginRight: 6 }}
                              onClick={() => onApproveSpend(s)}
                            >
                              <i className="fa-solid fa-check"></i> Approve
                            </button>
                            <button
                              type="button"
                              className="tbtn danger"
                              onClick={() => onRejectSpend(s)}
                            >
                              <i className="fa-solid fa-times"></i> Reject
                            </button>
                          </>
                        ) : (
                          <span style={{ fontSize: 11, color: 'var(--text2)' }}>Authorized</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================== SCREEN: FUND RELEASES ==================== */}
      {subScreen === 'releases' && (
        <div className="screen active" id="s-releases">
          <div className="sh">
            <div>
              <h2>Budget Approval &amp; Fund Releases</h2>
              <div className="sub">
                Annual budget approved by MD; quarterly operating tranches released by Finance into the QHSE cost centre
              </div>
            </div>
            <div className="sh-actions">
              <button className="tbtn pri" type="button" onClick={() => onOpenForm('f-frl-req')}>
                <i className="fa-solid fa-building-columns"></i> Request Fund Release
              </button>
            </div>
          </div>

          <div className="tw">
            <table className="ct">
              <thead>
                <tr>
                  <th>Release Ref</th>
                  <th>Quarter</th>
                  <th>Request Date</th>
                  <th>Requested By</th>
                  <th style={{ textAlign: 'right' }}>Amount</th>
                  <th>Status</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {resolvedFundReleases.map((f) => (
                  <tr key={f.id}>
                    <td style={{ fontWeight: 700 }}>{f.id}</td>
                    <td><strong>{f.quarter}</strong></td>
                    <td>{f.requestedDate}</td>
                    <td>{f.requestedBy}</td>
                    <td style={{ textAlign: 'right', fontWeight: 700, color: '#1a8fe3' }}>
                      ${(f.amt || f.amount || 0).toLocaleString()}
                    </td>
                    <td>
                      <span className={`b ${f.status === 'Released' ? 'b-green' : 'b-gold'}`}>
                        {f.status}
                      </span>
                    </td>
                    <td style={{ fontSize: 11, color: 'var(--text2)' }}>{f.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================== SCREEN: BUDGET LEDGER ==================== */}
      {subScreen === 'ledger' && (
        <div className="screen active" id="s-ledger">
          <div className="sh">
            <div>
              <h2>Budget Ledger</h2>
              <div className="sub">
                Every movement of money — release, allocation, top-up, transfer, commitment and payment
              </div>
            </div>
            <div className="sh-actions">
              <button className="tbtn" type="button" onClick={handleDownloadLedgerCSV}>
                <i className="fa-solid fa-file-csv"></i> Download CSV
              </button>
              <button className="tbtn pri" type="button" onClick={handleDownloadAuditPack}>
                <i className="fa-solid fa-file-shield"></i> Generate Audit Pack
              </button>
            </div>
          </div>

          <div className="tw">
            <table className="ct">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Budget Line</th>
                  <th style={{ textAlign: 'right' }}>Amount</th>
                  <th>Reference</th>
                  <th>Authorized By</th>
                  <th>Description / Note</th>
                </tr>
              </thead>
              <tbody>
                {ledgerEntries.map((e) => {
                  const typeBadge =
                    e.type === 'RELEASE'
                      ? 'b-blue'
                      : e.type === 'ALLOCATE'
                      ? 'b-green'
                      : e.type === 'COMMIT'
                      ? 'b-gold'
                      : e.type === 'PAY'
                      ? 'b-teal'
                      : 'b-brand';

                  return (
                    <tr key={e.n}>
                      <td style={{ color: 'var(--text2)' }}>{e.n}</td>
                      <td>{e.date}</td>
                      <td><span className={`b ${typeBadge}`}>{e.type}</span></td>
                      <td><strong>{e.line}</strong></td>
                      <td style={{ textAlign: 'right', fontWeight: 700 }}>${e.amt.toLocaleString()}</td>
                      <td style={{ fontWeight: 600 }}>{e.ref}</td>
                      <td>{e.by}</td>
                      <td style={{ fontSize: 11 }}>{e.note}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
};

export default DpaBudgetScreens;
