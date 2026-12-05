/**
 * Example screen — copy the PATTERN, not the screen.
 *
 * Shows the four things every screen does the same way:
 *   1. Data comes from a service function (src/services/...), never api.get here.
 *   2. Loading and error states are handled; errors show a toast, not a blank table.
 *   3. Filters use <Select>; the list uses <DataTable> (compact table + standard pagination).
 *   4. Every list can be printed / downloaded on A4: pass `report` to DataTable.
 *   5. Colours come from tokens (text-dx-*, bg-dx-*); no hex values, no new CSS file.
 */
import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { DataTable, Select } from '../../ui';
import { listSharedCrew, unwrapCrewList } from '../../services/sharedCrewApi';

const STATUS_OPTIONS = [
  { value: 'all', label: 'All statuses' },
  { value: 'onboard', label: 'On board' },
  { value: 'available', label: 'Available' },
  { value: 'on leave', label: 'On leave' },
];

const COLUMNS = [
  { key: 'fullName', label: 'Name', render: (r) => r.fullName || r.name || '—' },
  { key: 'rank', label: 'Rank' },
  { key: 'nationality', label: 'Nationality' },
  { key: 'vesselName', label: 'Vessel', render: (r) => r.vesselName || r.currentVessel || '—' },
  { key: 'status', label: 'Status' },
];

export default function ExampleCrewListScreen({ goTo }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('all');

  useEffect(() => {
    let cancelled = false; // don't set state if the user navigated away mid-request
    listSharedCrew()
      .then((res) => {
        if (!cancelled) setRows(unwrapCrewList(res));
      })
      .catch((err) => {
        if (!cancelled) toast.error(err?.response?.data?.message || 'Could not load crew');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(
    () => (status === 'all' ? rows : rows.filter((r) => String(r.status || '').toLowerCase() === status)),
    [rows, status]
  );

  return (
    <section className="!space-y-3 !p-4 text-dx-text">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="!text-base font-semibold">Crew list</h2>
          <p className="!text-xs text-dx-muted">Example screen from the portal template.</p>
        </div>
        <Select label="Status" value={status} onChange={setStatus} options={STATUS_OPTIONS} />
      </header>

      <DataTable
        columns={COLUMNS}
        rows={filtered}
        loading={loading}
        emptyMessage="No crew match this filter"
        report={{
          title: 'Crew List',
          // Say which filters were applied, so a printed copy explains itself.
          subtitle: `Status: ${STATUS_OPTIONS.find((o) => o.value === status)?.label}`,
        }}
      />
    </section>
  );
}
