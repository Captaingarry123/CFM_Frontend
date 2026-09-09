import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { fetchCrewingKpis } from '../../services/crewingPhase1Api';
import { statusBadgeClass } from './kpiUiHelpers';

export default function StrategicKpiTable({ rowsKey = 'strategic', title = 'Strategic KPIs', onKpisLoaded }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const kpis = await fetchCrewingKpis();
      setRows(kpis?.[rowsKey] || []);
      if (onKpisLoaded && kpis?.sidebar) onKpisLoaded(kpis.sidebar);
    } catch (err) {
      console.error('[StrategicKpiTable] load failed', err);
      toast.error('Failed to load live KPIs');
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [rowsKey, onKpisLoaded]);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) {
    return <div className="info-bar">Loading live KPI data…</div>;
  }

  return (
    <div className="card">
      <div className="ch">
        <h3>{title}</h3>
        <div className="ca">
          <button type="button" className="tbtn" onClick={load}>
            <i className="fa-solid fa-arrow-rotate-right" /> Refresh
          </button>
        </div>
      </div>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>KPI</th>
              <th>Target</th>
              <th>Actual</th>
              <th>Variance</th>
              <th>Trend</th>
              <th>Status</th>
              <th>Owner</th>
            </tr>
          </thead>
          <tbody>
            {rows.length ? (
              rows.map((row) => (
                <tr key={row.kpi}>
                  <td><strong>{row.kpi}</strong></td>
                  <td>{row.target}</td>
                  <td>{row.actual}</td>
                  <td>{row.variance}</td>
                  <td>{row.trend}</td>
                  <td>
                    <span className={statusBadgeClass(row.status)}>{row.status?.label || '—'}</span>
                  </td>
                  <td>{row.owner}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>
                  No live KPI data available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
