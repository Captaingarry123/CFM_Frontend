/**
 * History panel: who changed this record, when, why, and what changed.
 *
 * WHY: the accountability rule. Every admin change (access dates, roles, vessel
 * owners, transfers, teams, leave cover) is written by the server into an
 * append-only, hash-chained audit trail. This panel only reads it; nothing in
 * the frontend can edit or delete history.
 *
 * Changed fields are listed as "field: old → new". Passwords never appear: the
 * server strips them before writing.
 */
import React, { useEffect, useState } from 'react';
import { DataTable } from '../../ui';
import { getHistory } from '../../services/v2/clientAdminApi';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';

// Bookkeeping fields the server adds to an entry; they are not changes a person made.
const SKIP = new Set(['updatedAt', 'createdAt', 'id', 'sessionsEnded']);

const show = (v) => {
  if (v === null || v === undefined || v === '') return '—';
  if (typeof v === 'object') return JSON.stringify(v);
  return String(v);
};

/** "role: Crewing Officer → Crew Superintendent; status: active → suspended" */
export function describeChange(before, after) {
  if (!before && after) return 'Created';
  if (before && !after) return 'Removed';
  if (!before || !after) return '—';
  const keys = Object.keys(after).filter((k) => !SKIP.has(k) && show(before[k]) !== show(after[k]));
  if (!keys.length) return 'No field changes';
  return keys.map((k) => `${k}: ${show(before[k])} → ${show(after[k])}`).join('; ');
}

const fmt = (iso) => (iso ? new Date(iso).toLocaleString() : '—');

const COLUMNS = [
  { key: 'occurredAt', label: 'When', render: (r) => fmt(r.occurredAt), exportValue: (r) => fmt(r.occurredAt), width: '150px' },
  { key: 'actorName', label: 'By', render: (r) => r.actorName || 'System' },
  { key: 'action', label: 'Action', render: (r) => String(r.action).replace(/_/g, ' ') },
  { key: 'reason', label: 'Reason', render: (r) => r.reason || '—' },
  { key: 'change', label: 'What changed', render: (r) => describeChange(r.before, r.after), exportValue: (r) => describeChange(r.before, r.after) },
];

export default function HistoryPanel({ entityType, entityId, title }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    getHistory(entityType, entityId)
      .then((res) => !cancelled && setRows([...(res.items || [])].reverse())) // newest first
      .catch((e) => !cancelled && setError(v2ErrorMessage(e, 'Could not load history')))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [entityType, entityId]);

  return (
    <div className="!space-y-2">
      <h4 className="!text-xs font-semibold uppercase tracking-wide text-dx-muted">History</h4>
      {error ? <p className="!text-xs text-dx-danger">{error}</p> : null}
      <DataTable
        columns={COLUMNS}
        rows={rows}
        loading={loading}
        emptyMessage="No changes recorded yet"
        initialPageSize={10}
        report={{ title: `History: ${title || entityType}` }}
      />
    </div>
  );
}
