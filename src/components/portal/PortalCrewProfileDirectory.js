import React, { useEffect, useMemo, useRef, useState } from 'react';
import { VESSEL_UNASSIGNED_LABEL } from '../../services/crewDirectoryWiring';
/* CSS loaded once via App.js (fixed order) to avoid mini-css-extract conflicts */

function PcdFilterSelect({ value, onChange, options, compact = false, ariaLabel }) {
  const [open, setOpen] = useState(false);
  const shellRef = useRef(null);

  useEffect(() => {
    const handleClick = (event) => {
      if (!shellRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const selectedLabel = options.find((opt) => opt === value) || options[0] || 'Select';

  return (
    <div
      ref={shellRef}
      className={`portal-select-shell field pcd-filter-select${compact ? ' compact' : ''}${open ? ' open' : ''}`}
    >
      <button
        type="button"
        className="portal-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="portal-select-trigger-label">{selectedLabel}</span>
        <span className="portal-select-trigger-icon" aria-hidden="true">▾</span>
      </button>
      <div className="portal-select-menu" role="listbox">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            role="option"
            aria-selected={opt === value}
            className={`portal-select-option${opt === value ? ' selected' : ''}`}
            onClick={() => {
              onChange(opt);
              setOpen(false);
            }}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

const PCD_PAGE_SIZE = 10;
const PCD_PAGE_SIZE_OPTIONS = [10, 20, 50];

function buildPageList(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, current, current - 1, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  let prev = 0;
  sorted.forEach((p) => {
    if (prev && p - prev > 1) out.push('…');
    out.push(p);
    prev = p;
  });
  return out;
}

const RANK_OPTIONS = [
  'All Ranks', 'Master', 'C/O', '2/O', '3/O', 'C/E', '2/E', '3/E', 'ETO',
  'Bosun', 'AB', 'OS', 'Oiler', 'Wiper', 'Cook', 'Steward', 'Messman', 'Fitter', 'Cadet',
];

const STATUS_OPTIONS = ['All Status', 'On Board', 'On Leave', 'In Pool', 'Standby', 'Training'];

const PortalCrewProfileDirectory = ({
  screenId = 'portal-crew-profile',
  title = 'Crew Profile',
  subtitle = 'Browse crew directory and open individual profiles',
  stats = {},
  rows = [],
  vesselOptions = ['All Vessels'],
  clientLabel = '',
  detailScreenId,
  onViewProfile,
  onViewHistory,
  onAddCrew,
  onBulkImport,
  onPrintList,
  showAddCrew = false,
  showBulkImport = true,
  showPrintList = true,
  totalSubtitle = 'Company / tenant crew directory',
  notice,
}) => {
  const {
    total = 0,
    onBoard = 0,
    onLeave = 0,
    inPool = 0,
  } = stats;

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PCD_PAGE_SIZE);
  const [rankFilter, setRankFilter] = useState('All Ranks');
  const [vesselFilter, setVesselFilter] = useState('All Vessels');
  const [statusFilter, setStatusFilter] = useState('All Status');

  const safeRows = Array.isArray(rows) ? rows : [];
  const filteredRows = useMemo(() => safeRows.filter((row) => {
    if (rankFilter !== 'All Ranks' && row.rank !== rankFilter) return false;
    if (vesselFilter !== 'All Vessels' && (!row.hasVesselAssignment || row.vessel !== vesselFilter)) return false;
    if (statusFilter !== 'All Status' && row.status !== statusFilter) return false;
    return true;
  }), [safeRows, rankFilter, vesselFilter, statusFilter]);
  const totalRows = filteredRows.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / pageSize) || 1);
  const safePage = Math.min(Math.max(1, page), totalPages);

  useEffect(() => {
    if (!vesselOptions.includes(vesselFilter)) setVesselFilter('All Vessels');
  }, [vesselOptions, vesselFilter]);

  useEffect(() => {
    setPage(1);
  }, [totalRows, pageSize, rankFilter, vesselFilter, statusFilter]);

  useEffect(() => {
    if (page !== safePage) setPage(safePage);
  }, [page, safePage]);

  const pagination = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    const end = Math.min(start + pageSize, totalRows);
    return {
      rows: filteredRows.slice(start, end),
      showFrom: totalRows === 0 ? 0 : start + 1,
      showTo: end,
      total: totalRows,
      safePage,
      totalPages,
      pageButtons: buildPageList(safePage, totalPages),
    };
  }, [filteredRows, safePage, pageSize, totalRows, totalPages]);

  return (
    <div className="screen active portal-crew-profile-directory" id={screenId}>
      <div className="sh">
        <div>
          <h2>
            <i className="fa-solid fa-users" style={{ color: 'var(--brand)' }} aria-hidden="true" />{' '}
            {title}
          </h2>
          {subtitle ? <div className="sub">{subtitle}</div> : null}
        </div>
      </div>

      {notice ? <div className="info-bar">{notice}</div> : null}

      <div className="fg co-crew-profile-stats">
        <div className="sc">
          <div className="si" style={{ background: 'rgba(26,143,227,.14)', color: '#1a8fe3' }}>
            <i className="fa-solid fa-users" aria-hidden="true" />
          </div>
          <div className="sl">Total Crew</div>
          <div className="sv" style={{ color: '#1a8fe3' }}>{total.toLocaleString()}</div>
          <div className="ss">{totalSubtitle}</div>
        </div>
        <div className="sc">
          <div className="si" style={{ background: 'rgba(46,125,50,.14)', color: 'var(--brand-light)' }}>
            <i className="fa-solid fa-ship" aria-hidden="true" />
          </div>
          <div className="sl">On Board</div>
          <div className="sv" style={{ color: 'var(--brand-light)' }}>{onBoard.toLocaleString()}</div>
          <div className="ss">Currently sailing</div>
        </div>
        <div className="sc">
          <div className="si" style={{ background: 'rgba(244,185,66,.14)', color: 'var(--gold)' }}>
            <i className="fa-solid fa-house" aria-hidden="true" />
          </div>
          <div className="sl">On Leave</div>
          <div className="sv" style={{ color: 'var(--gold)' }}>{onLeave.toLocaleString()}</div>
          <div className="ss">Shore leave</div>
        </div>
        <div className="sc">
          <div className="si" style={{ background: 'rgba(142,68,173,.14)', color: '#a855f7' }}>
            <i className="fa-solid fa-database" aria-hidden="true" />
          </div>
          <div className="sl">In Pool</div>
          <div className="sv" style={{ color: '#a855f7' }}>{inPool.toLocaleString()}</div>
          <div className="ss">Available for deploy</div>
        </div>
      </div>

      <div className="card">
        <div className="ch">
          <h3>Crew Directory</h3>
          <div className="ca">
            {showAddCrew ? (
              <button type="button" className="tbtn pri" onClick={() => onAddCrew?.()}>
                <i className="fa-solid fa-user-plus" aria-hidden="true" /> Add New Crew
              </button>
            ) : null}
            {showBulkImport ? (
              <button type="button" className="tbtn blue" onClick={() => onBulkImport?.()}>
                <i className="fa-solid fa-file-import" aria-hidden="true" /> Bulk Import
              </button>
            ) : null}
            {showPrintList ? (
              <button type="button" className="tbtn" onClick={() => onPrintList?.()}>
                <i className="fa-solid fa-print" aria-hidden="true" /> Print List
              </button>
            ) : null}
          </div>
        </div>

        <div className="form-row co-crew-directory-filters">
          <div className="fg">
            <label className="fl">Search</label>
            <input
              type="text"
              className="fi"
              placeholder="Search by name, ID, CDC, rank, vessel..."
            />
          </div>
          <div className="fg">
            <label className="fl">Rank</label>
            <PcdFilterSelect
              value={rankFilter}
              onChange={setRankFilter}
              options={RANK_OPTIONS}
              ariaLabel="Filter by rank"
            />
          </div>
          <div className="fg">
            <label className="fl">Vessel</label>
            <PcdFilterSelect
              value={vesselFilter}
              onChange={setVesselFilter}
              options={vesselOptions.length > 1 ? vesselOptions : ['All Vessels']}
              ariaLabel="Filter by vessel"
            />
          </div>
          <div className="fg">
            <label className="fl">Status</label>
            <PcdFilterSelect
              value={statusFilter}
              onChange={setStatusFilter}
              options={STATUS_OPTIONS}
              ariaLabel="Filter by status"
            />
          </div>
        </div>

        <div className="tw pcd-table-wrap">
          <table className="pcd-directory-table">
            <colgroup>
              <col className="pcd-col-photo" />
              <col className="pcd-col-id" />
              <col className="pcd-col-name" />
              <col className="pcd-col-rank" />
              <col className="pcd-col-vessel" />
              <col className="pcd-col-nat" />
              <col className="pcd-col-age" />
              <col className="pcd-col-contract" />
              <col className="pcd-col-cert" />
              <col className="pcd-col-perf" />
              <col className="pcd-col-status" />
              <col className="pcd-col-actions" />
            </colgroup>
            <thead>
              <tr>
                <th className="pcd-col-photo">Photo</th>
                <th className="pcd-col-id">ID</th>
                <th className="pcd-col-name">Name</th>
                <th className="pcd-col-rank">Rank</th>
                <th className="pcd-col-vessel">Vessel</th>
                <th className="pcd-col-nat">Nationality</th>
                <th className="pcd-col-age">Age</th>
                <th className="pcd-col-contract">Contract End</th>
                <th className="pcd-col-cert">Cert Status</th>
                <th className="pcd-col-perf">Performance</th>
                <th className="pcd-col-status">Status</th>
                <th className="pcd-col-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pagination.rows.map((row) => (
                <tr key={row.id}>
                  <td className="pcd-col-photo">
                    <div
                      className="staff-ava pcd-avatar"
                      style={{
                        background: row.initBg || 'linear-gradient(135deg,#00695C,#004D40)',
                      }}
                    >
                      {row.initials}
                    </div>
                  </td>
                  <td className="pcd-col-id pcd-cell-clip" title={row.id}>{row.id}</td>
                  <td className="pcd-col-name pcd-cell-clip" title={row.name}>{row.name}</td>
                  <td className="pcd-col-rank pcd-cell-clip" title={row.rank}>{row.rank}</td>
                  <td
                    className={`pcd-col-vessel pcd-cell-clip${
                      row.hasVesselAssignment ? '' : ' pcd-vessel-client'
                    }`}
                    title={
                      row.hasVesselAssignment
                        ? (row.vesselClient ? `${row.vessel} · ${row.vesselClient}` : row.vessel)
                        : `Under ${row.clientLabel || clientLabel || 'client'} — no vessel assigned yet`
                    }
                  >
                    {row.vesselDisplay || row.vessel || clientLabel || VESSEL_UNASSIGNED_LABEL}
                  </td>
                  <td className="pcd-col-nat pcd-cell-clip" title={row.nationality}>{row.nationality}</td>
                  <td className="pcd-col-age">{row.age || '—'}</td>
                  <td className="pcd-col-contract pcd-cell-clip" title={row.contractEnd || '—'}>{row.contractEnd || '—'}</td>
                  <td className="pcd-col-cert">
                    <span className={`b b-${row.certStatusClass || 'green'}`}>
                      {row.certStatus || 'Valid'}
                    </span>
                  </td>
                  <td className="pcd-col-perf pcd-cell-clip" title={row.performance || '—'}>{row.performance || '—'}</td>
                  <td className="pcd-col-status">
                    <span className={`b b-${row.statusClass || 'gray'}`}>{row.status}</span>
                  </td>
                  <td className="pcd-col-actions">
                    <div className="pcd-row-actions">
                      <button
                        type="button"
                        className="tbtn pri pcd-act-btn"
                        title="View Profile"
                        data-nav-screen={detailScreenId}
                        data-crew-id={row.mongoId || row.id}
                        onClick={() => onViewProfile?.(row.mongoId || row.id, row)}
                      >
                        <i className="fa-solid fa-user" aria-hidden="true" /> View
                      </button>
                      <button
                        type="button"
                        className="tbtn blue pcd-act-btn"
                        title="View History"
                        onClick={() => onViewHistory?.(row.mongoId || row.id, row)}
                      >
                        <i className="fa-solid fa-clock-rotate-left" aria-hidden="true" /> History
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {pagination.total > 0 ? (
          <div className="pcd-pagination">
            <span className="pcd-pagination-meta">
              Showing {pagination.showFrom}–{pagination.showTo} of {pagination.total.toLocaleString()}
            </span>
            <div className="pcd-pagination-controls">
              <PcdFilterSelect
                compact
                value={`${pageSize}/page`}
                onChange={(val) => setPageSize(Number(String(val).replace('/page', '')) || PCD_PAGE_SIZE)}
                options={PCD_PAGE_SIZE_OPTIONS.map((n) => `${n}/page`)}
                ariaLabel="Rows per page"
              />
              <div className="pcd-pagination-btns">
                <button
                  type="button"
                  className="tbtn"
                  disabled={pagination.safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  <i className="fa-solid fa-chevron-left" aria-hidden="true" /> Prev
                </button>
                {pagination.pageButtons.map((p, i) => (
                  p === '…' ? (
                    <span key={`pcd-gap-${i}`} className="pcd-pagination-ellipsis">…</span>
                  ) : (
                    <button
                      key={p}
                      type="button"
                      className={`tbtn ${p === pagination.safePage ? 'pri' : ''}`}
                      onClick={() => setPage(p)}
                    >
                      {p}
                    </button>
                  )
                ))}
                <button
                  type="button"
                  className="tbtn"
                  disabled={pagination.safePage >= pagination.totalPages}
                  onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                >
                  Next <i className="fa-solid fa-chevron-right" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default PortalCrewProfileDirectory;
