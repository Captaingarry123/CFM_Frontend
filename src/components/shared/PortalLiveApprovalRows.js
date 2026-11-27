import React from 'react';
import './PortalApprovalActions.css';
import {
  formatApprovalAmount,
  isBudgetApprovalItem,
} from '../../services/approvalWiring';
import {
  formatDateShort,
  formatStatusLabel,
  statusBadgeClass,
} from '../../services/crewChangeWiring';

function typeBadge(item) {
  const type = item?.type || 'other';
  const label = item?.typeLabel || type;
  const cls =
    type === 'budget' ? 'b-gold'
      : type === 'crew_change' ? 'b-teal'
        : type === 'contract' ? 'b-purple'
          : type === 'travel' ? 'b-blue'
            : type === 'payroll' ? 'b-green'
              : 'b-gray';
  return <span className={`b ${cls}`}>{label}</span>;
}

function priorityBadge(priority = 'normal') {
  const p = String(priority || 'normal').toLowerCase();
  if (p === 'urgent') return <span className="b b-red">Urgent</span>;
  if (p === 'high') return <span className="b b-gold">High</span>;
  return <span className="b b-blue">Normal</span>;
}

/**
 * Shared live approval table rows (CM / HR / MD budget tabs).
 */
export default function PortalLiveApprovalRows({
  items = [],
  colSpan = 9,
  showAmountColumn = false,
  onApprove,
  onReject,
  onRequestChanges,
  onView,
  viewOnly = false,
  canActOnItem,
}) {
  if (!items.length) {
    return (
      <tr>
        <td colSpan={colSpan} style={{ textAlign: 'center', padding: 16 }}>
          No live approval records for this view.
        </td>
      </tr>
    );
  }

  return items.map((item) => {
    const id = item._id || item.id;
    const canAct = !viewOnly && (typeof canActOnItem === 'function'
      ? canActOnItem(item)
      : true);

    return (
      <tr key={id}>
        <td>{item.referenceCode || id}</td>
        <td>{typeBadge(item)}</td>
        <td>{item.title || item.description || '—'}</td>
        {showAmountColumn && (
          <td style={{ fontVariantNumeric: 'tabular-nums' }}>
            {isBudgetApprovalItem(item) || item?.type === 'payroll' ? formatApprovalAmount(item) : '—'}
          </td>
        )}
        <td>{item.requestedByName || '—'}</td>
        <td>{item.vessel?.name || item.payrollView?.vesselName || item.budgetView?.vesselName || '—'}</td>
        <td>{formatDateShort(item.submittedAt || item.createdAt)}</td>
        <td>{priorityBadge(item.priority)}</td>
        <td><span className={statusBadgeClass(item.status)}>{formatStatusLabel(item.status)}</span></td>
        <td>
          <div className="approval-actions">
            {onView && (
              <button
                className="apr-btn apr-btn-view"
                type="button"
                onClick={() => onView(item)}
                title="View details"
              >
                <i className="fa-solid fa-eye" aria-hidden="true" />
                <span>View</span>
              </button>
            )}
            {viewOnly ? (
              <span className="apr-btn apr-btn-await">Completed</span>
            ) : canAct ? (
              <>
                <button
                  className="apr-btn apr-btn-approve"
                  type="button"
                  onClick={() => onApprove(id)}
                >
                  <i className="fa-solid fa-check" aria-hidden="true" />
                  <span>Approve</span>
                </button>
                <button
                  className="apr-btn apr-btn-reject"
                  type="button"
                  onClick={() => onReject(id)}
                >
                  <i className="fa-solid fa-xmark" aria-hidden="true" />
                  <span>Reject</span>
                </button>
                {onRequestChanges ? (
                  <button
                    className="apr-btn apr-btn-view"
                    type="button"
                    onClick={() => onRequestChanges(id)}
                  >
                    <i className="fa-solid fa-rotate-left" aria-hidden="true" />
                    <span>Request Changes</span>
                  </button>
                ) : null}
              </>
            ) : (
              <span className="apr-btn apr-btn-await">Awaiting prior step</span>
            )}
          </div>
        </td>
      </tr>
    );
  });
}
