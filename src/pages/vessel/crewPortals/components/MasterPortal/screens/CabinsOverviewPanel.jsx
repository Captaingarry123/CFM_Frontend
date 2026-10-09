import React, { useMemo, useState } from 'react';
import ScreenTabs from '../../../../../../components/shared/ScreenTabs';
import PortalStyledSelect from '../../../../../../components/shared/PortalStyledSelect';
import {
  OFFICER_CABINS,
  RATING_CABINS,
  SPECIAL_CABINS,
  DECK_FILTER_OPTIONS,
  STATUS_FILTER_OPTIONS,
} from './cabinsMasterDemoData';

const ASSIGNMENT_TABS = [
  { id: 'officers', label: 'Officers (A & B)' },
  { id: 'ratings', label: 'Ratings (C & D)' },
  { id: 'special', label: 'Special / Spare' },
];

function statusBadge(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'occupied' || s === 'ready') return <span className="b gn">{statusLabel(s)}</span>;
  if (s === 'vacant') return <span className="b yl">Vacant</span>;
  if (s === 'available') return <span className="b yl">Available</span>;
  return <span className="b gy">{status}</span>;
}

function statusLabel(status) {
  if (status === 'occupied') return 'Occupied';
  if (status === 'ready') return 'Ready';
  return status;
}

function filterStandardRows(rows, filters) {
  return rows.filter((row) => {
    if (filters.deck !== 'all' && row.deck !== filters.deck) return false;
    if (filters.status !== 'all' && row.status !== filters.status) return false;
    const q = filters.search.trim().toLowerCase();
    if (!q) return true;
    const hay = [row.cabinNo, row.deck, row.type, row.assignedTo, row.rank, row.joined].join(' ').toLowerCase();
    return hay.includes(q);
  });
}

function filterSpecialRows(rows, filters) {
  return rows.filter((row) => {
    if (filters.deck !== 'all' && row.deck !== filters.deck) return false;
    if (filters.status !== 'all' && row.status !== filters.status) return false;
    const q = filters.search.trim().toLowerCase();
    if (!q) return true;
    const hay = [row.cabinNo, row.deck, row.type, row.purpose, row.status].join(' ').toLowerCase();
    return hay.includes(q);
  });
}

function StandardTable({ rows }) {
  return (
    <div className="cabins-master-table-wrap">
      <table className="cabins-master-table">
        <thead>
          <tr>
            <th>Cabin No.</th>
            <th>Deck</th>
            <th>Type</th>
            <th>Assigned To</th>
            <th>Rank</th>
            <th>Joined</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.cabinNo}>
              <td>{row.cabinNo}</td>
              <td>{row.deck}</td>
              <td>{row.type}</td>
              <td>{row.assignedTo}</td>
              <td>{row.rank}</td>
              <td>{row.joined}</td>
              <td>{statusBadge(row.status)}</td>
            </tr>
          ))}
          {!rows.length && (
            <tr><td colSpan={7}>No cabins match current filters</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function SpecialTable({ rows }) {
  return (
    <div className="cabins-master-table-wrap">
      <table className="cabins-master-table">
        <thead>
          <tr>
            <th>Cabin No.</th>
            <th>Deck</th>
            <th>Type</th>
            <th>Purpose</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.cabinNo}>
              <td>{row.cabinNo}</td>
              <td>{row.deck}</td>
              <td>{row.type}</td>
              <td>{row.purpose}</td>
              <td>{statusBadge(row.status)}</td>
            </tr>
          ))}
          {!rows.length && (
            <tr><td colSpan={5}>No cabins match current filters</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default function CabinsOverviewPanel() {
  const [assignmentTab, setAssignmentTab] = useState('officers');
  const [filters, setFilters] = useState({ search: '', status: 'all', deck: 'all' });

  const officerRows = useMemo(
    () => filterStandardRows(OFFICER_CABINS, filters),
    [filters],
  );
  const ratingRows = useMemo(
    () => filterStandardRows(RATING_CABINS, filters),
    [filters],
  );
  const specialRows = useMemo(
    () => filterSpecialRows(SPECIAL_CABINS, filters),
    [filters],
  );

  const visibleCount = assignmentTab === 'officers'
    ? officerRows.length
    : assignmentTab === 'ratings'
      ? ratingRows.length
      : specialRows.length;

  const clearFilters = () => setFilters({ search: '', status: 'all', deck: 'all' });

  return (
    <div className="cabins-master-screen">
      <h4 style={{ marginBottom: '10px' }}>
        <i className="fa-solid fa-door-open" style={{ color: 'var(--bl)' }} aria-hidden="true" />
        {' '}
        Cabin Assignment — Current
      </h4>
      <div className="info-bar" style={{ background: '#E3F2FD', borderColor: '#90CAF9' }}>
        <i className="fa-solid fa-circle-info" style={{ color: '#1565C0' }} aria-hidden="true" />
        Cabin assignments are managed by the C/O or 2/O. This overview is for Master reference.
      </div>
      <div className="form-row" style={{ marginTop: '12px' }}>
        <div className="fi">
          <label>Last Updated</label>
          <input type="text" value="03 Jun 2026 by C/O S. Raghavan" readOnly style={{ background: '#f5f5f5' }} />
        </div>
        <div className="fi">
          <label>Total Cabins</label>
          <input type="text" value="28 (24 occupied · 4 vacant)" readOnly style={{ background: '#f5f5f5' }} />
        </div>
      </div>

      <div className="cabins-master-subtabs">
        <ScreenTabs
          tabs={ASSIGNMENT_TABS}
          current={assignmentTab}
          onChange={setAssignmentTab}
        />
      </div>

      <div className="cabins-master-panel">
        <div className="cabins-master-toolbar">
          <input
            className="cabins-master-search"
            type="search"
            placeholder="Search cabin, rank, name…"
            value={filters.search}
            onChange={(e) => setFilters((p) => ({ ...p, search: e.target.value }))}
            aria-label="Search cabins"
          />
          <PortalStyledSelect
            className="pss--filter"
            ariaLabel="Status filter"
            value={filters.status}
            onChange={(status) => setFilters((p) => ({ ...p, status }))}
            options={STATUS_FILTER_OPTIONS}
          />
          <PortalStyledSelect
            className="pss--filter pss--vessel-filter"
            ariaLabel="Deck filter"
            value={filters.deck}
            onChange={(deck) => setFilters((p) => ({ ...p, deck }))}
            options={DECK_FILTER_OPTIONS}
          />
          <button type="button" className="tbtn" onClick={clearFilters}>Clear filters</button>
        </div>
        <p className="cabins-master-meta">{visibleCount} cabin{visibleCount === 1 ? '' : 's'} shown</p>
        {assignmentTab === 'officers' && <StandardTable rows={officerRows} />}
        {assignmentTab === 'ratings' && <StandardTable rows={ratingRows} />}
        {assignmentTab === 'special' && <SpecialTable rows={specialRows} />}
      </div>
    </div>
  );
}
