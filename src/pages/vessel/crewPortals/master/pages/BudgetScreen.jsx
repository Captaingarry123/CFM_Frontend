import React from 'react';

const BudgetScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-wallet" style={{ color: 'var(--gn)' }}></i>
                        Vessel Operating Budget
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-s tbtn-sm">
                          <i className="fa-solid fa-file-export"></i>
                          Export
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['bgt'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('bgt', 0)}>
                        Budget Overview
                      </button>
                      <button type="button" className={`tb${(activeTabs['bgt'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('bgt', 1)}>
                        Expense Tracking
                      </button>
                      <button type="button" className={`tb${(activeTabs['bgt'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('bgt', 2)}>
                        Purchase Orders
                      </button>
                      <button type="button" className={`tb${(activeTabs['bgt'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('bgt', 3)}>
                        Monthly Summary
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['bgt'] ?? 0) === 0 ? ' active' : ''}`} id="bgt-0">
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '20px', fontWeight: '700', color: 'var(--gn)' }}>
                            $385K
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Annual Budget
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '20px', fontWeight: '700', color: 'var(--bl)' }}>
                            $162K
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Spent YTD
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '20px', fontWeight: '700', color: 'var(--gn)' }}>
                            $223K
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Remaining
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '20px', fontWeight: '700', color: 'var(--gn)' }}>
                            42%
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Utilization
                          </div>
                        </div>
                      </div>
                      <h4>
                        Budget by Category
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Category
                          </th>
                          <th>
                            Annual Budget
                          </th>
                          <th>
                            Spent YTD
                          </th>
                          <th>
                            Remaining
                          </th>
                          <th>
                            %
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Stores & Spares
                          </td>
                          <td>
                            $120,000
                          </td>
                          <td>
                            $52,000
                          </td>
                          <td>
                            $68,000
                          </td>
                          <td>
                            43%
                          </td>
                          <td>
                            <span className="b gn">
                              On Track
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Provisions
                          </td>
                          <td>
                            $65,000
                          </td>
                          <td>
                            $28,000
                          </td>
                          <td>
                            $37,000
                          </td>
                          <td>
                            43%
                          </td>
                          <td>
                            <span className="b gn">
                              On Track
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Repairs & Maintenance
                          </td>
                          <td>
                            $80,000
                          </td>
                          <td>
                            $38,000
                          </td>
                          <td>
                            $42,000
                          </td>
                          <td>
                            48%
                          </td>
                          <td>
                            <span className="b gn">
                              On Track
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Lubricants
                          </td>
                          <td>
                            $45,000
                          </td>
                          <td>
                            $18,000
                          </td>
                          <td>
                            $27,000
                          </td>
                          <td>
                            40%
                          </td>
                          <td>
                            <span className="b gn">
                              On Track
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Communication
                          </td>
                          <td>
                            $15,000
                          </td>
                          <td>
                            $6,500
                          </td>
                          <td>
                            $8,500
                          </td>
                          <td>
                            43%
                          </td>
                          <td>
                            <span className="b gn">
                              On Track
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Miscellaneous
                          </td>
                          <td>
                            $60,000
                          </td>
                          <td>
                            $19,500
                          </td>
                          <td>
                            $40,500
                          </td>
                          <td>
                            33%
                          </td>
                          <td>
                            <span className="b gn">
                              On Track
                            </span>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Quick Budget Query
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Category
                          </label>
                          <select>
                            <option>
                              All Categories
                            </option>
                            <option>
                              Stores & Spares
                            </option>
                            <option>
                              Provisions
                            </option>
                            <option>
                              Repairs
                            </option>
                            <option>
                              Lubricants
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Period
                          </label>
                          <select>
                            <option>
                              YTD
                            </option>
                            <option>
                              This Month
                            </option>
                            <option>
                              Last Month
                            </option>
                            <option>
                              This Quarter
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Export
                          </label>
                          <select>
                            <option>
                              View Summary
                            </option>
                            <option>
                              Export PDF
                            </option>
                            <option>
                              Send to Shore
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-s">
                        <i className="fa-solid fa-chart-bar"></i>
                        Generate
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['bgt'] ?? 0) === 1 ? ' active' : ''}`} id="bgt-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Recent Expenses
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Description
                          </th>
                          <th>
                            Category
                          </th>
                          <th>
                            Amount
                          </th>
                          <th>
                            PO
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 2
                          </td>
                          <td>
                            Fresh provisions — Jebel Ali
                          </td>
                          <td>
                            Provisions
                          </td>
                          <td>
                            $2,800
                          </td>
                          <td>
                            PO-2026-089
                          </td>
                          <td>
                            <span className="b gn">
                              Paid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            Deck paint — 20 drums
                          </td>
                          <td>
                            Stores
                          </td>
                          <td>
                            $4,200
                          </td>
                          <td>
                            PO-2026-088
                          </td>
                          <td>
                            <span className="b gn">
                              Paid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 28
                          </td>
                          <td>
                            FO Purifier spare parts
                          </td>
                          <td>
                            Spares
                          </td>
                          <td>
                            $6,500
                          </td>
                          <td>
                            PO-2026-087
                          </td>
                          <td>
                            <span className="b gn">
                              Delivered
                            </span>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Record Expense
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Date
                          </label>
                          <input type="date" defaultValue="2026-06-03" />
                        </div>
                        <div className="fi">
                          <label>
                            Category
                          </label>
                          <select>
                            <option>
                              Stores & Spares
                            </option>
                            <option>
                              Provisions
                            </option>
                            <option>
                              Repairs
                            </option>
                            <option>
                              Lubricants
                            </option>
                            <option>
                              Communication
                            </option>
                            <option>
                              Miscellaneous
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Amount (USD)
                          </label>
                          <input type="number" step="0.01" placeholder="e.g., 2500.00" />
                        </div>
                        <div className="fi">
                          <label>
                            PO Reference
                          </label>
                          <input type="text" placeholder="PO-2026-xxx" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Description
                          </label>
                          <textarea placeholder="Expense description..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Record Expense
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['bgt'] ?? 0) === 2 ? ' active' : ''}`} id="bgt-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Purchase Orders
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            PO #
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Vendor
                          </th>
                          <th>
                            Items
                          </th>
                          <th>
                            Amount
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            PO-090
                          </td>
                          <td>
                            Jun 3
                          </td>
                          <td>
                            TBD
                          </td>
                          <td>
                            ME cylinder liner
                          </td>
                          <td>
                            $12,500
                          </td>
                          <td>
                            <span className="b yl">
                              Pending Approval
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Track
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PO-089
                          </td>
                          <td>
                            Jun 2
                          </td>
                          <td>
                            Gulf Provisions LLC
                          </td>
                          <td>
                            Fresh provisions
                          </td>
                          <td>
                            $2,800
                          </td>
                          <td>
                            <span className="b gn">
                              Delivered
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PO-088
                          </td>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            Jotun Marine
                          </td>
                          <td>
                            Deck paint
                          </td>
                          <td>
                            $4,200
                          </td>
                          <td>
                            <span className="b gn">
                              Delivered
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['bgt'] ?? 0) === 3 ? ' active' : ''}`} id="bgt-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Monthly Budget Summary — May 2026
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Category
                          </th>
                          <th>
                            Budget (Monthly)
                          </th>
                          <th>
                            Actual
                          </th>
                          <th>
                            Variance
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Stores & Spares
                          </td>
                          <td>
                            $10,000
                          </td>
                          <td>
                            $9,200
                          </td>
                          <td style={{ color: 'var(--gn)' }}>
                            -$800
                          </td>
                          <td>
                            <span className="b gn">
                              Under Budget
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Provisions
                          </td>
                          <td>
                            $5,400
                          </td>
                          <td>
                            $5,100
                          </td>
                          <td style={{ color: 'var(--gn)' }}>
                            -$300
                          </td>
                          <td>
                            <span className="b gn">
                              Under Budget
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Repairs
                          </td>
                          <td>
                            $6,700
                          </td>
                          <td>
                            $8,200
                          </td>
                          <td style={{ color: 'var(--rd)' }}>
                            +$1,500
                          </td>
                          <td>
                            <span className="b yl">
                              Over Budget
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Lubricants
                          </td>
                          <td>
                            $3,750
                          </td>
                          <td>
                            $3,500
                          </td>
                          <td style={{ color: 'var(--gn)' }}>
                            -$250
                          </td>
                          <td>
                            <span className="b gn">
                              Under Budget
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Communication
                          </td>
                          <td>
                            $1,250
                          </td>
                          <td>
                            $1,100
                          </td>
                          <td style={{ color: 'var(--gn)' }}>
                            -$150
                          </td>
                          <td>
                            <span className="b gn">
                              Under Budget
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Total
                            </strong>
                          </td>
                          <td>
                            <strong>
                              $32,100
                            </strong>
                          </td>
                          <td>
                            <strong>
                              $31,100
                            </strong>
                          </td>
                          <td style={{ color: 'var(--gn)' }}>
                            <strong>
                              -$1,000
                            </strong>
                          </td>
                          <td>
                            <span className="b gn">
                              <strong>
                                Under Budget
                              </strong>
                            </span>
                          </td>
                        </tr>
                      </tbody></table>
                      <div style={{ marginTop: '14px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-paper-plane"></i>
                          Submit Monthly Summary to Shore
                        </button>
                      </div>
                    </div>
                  </div>
    </>
  );
};

export default BudgetScreen;
