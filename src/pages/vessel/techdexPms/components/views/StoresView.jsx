import React from 'react';
import { SPARES } from '../../data';
import { KpiCard, SectionTitle } from '../shared';

export default function StoresView() {
  const low = SPARES.filter((s) => s.stock < s.min).length;

  return (
    <>
      <SectionTitle
        icon="fa-warehouse"
        title="Stores & Records"
        sub="Spares linked to SFI / CDX UID — drive job readiness & close-out requisitions"
      />
      <div className="kpi-grid">
        <KpiCard tone="blue" title="Catalogued" value={SPARES.length} sub="Linked to register" />
        <KpiCard tone={low ? 'red' : 'green'} title="Below minimum" value={low} sub="Trigger requisition" />
        <KpiCard tone="amber" title="On order" value="2" sub="PO 4471 + FW gen pack" />
        <KpiCard tone="teal" title="Critical coverage" value="94%" sub="Min-stock held" />
      </div>

      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-boxes-stacked" aria-hidden /> Spare parts inventory
          </h3>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Part</th>
                <th>Description</th>
                <th>Equipment (SFI/UID)</th>
                <th>Stock vs min</th>
                <th>Location</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {SPARES.map((s) => {
                const ratio = Math.min(100, (s.stock / Math.max(1, s.min)) * 100);
                const col = s.stock === 0 ? 'var(--rd)' : s.stock < s.min ? 'var(--am)' : 'var(--gn)';
                const st = s.stock === 0 ? ['st-overdue', 'Out'] : s.stock < s.min ? ['st-due', 'Below min'] : ['st-done', 'OK'];
                return (
                  <tr key={s.part}>
                    <td>
                      <span className="uid">{s.part}</span>
                    </td>
                    <td>
                      <div className="equip" style={{ fontSize: 12 }}>
                        {s.desc}
                      </div>
                    </td>
                    <td>
                      <span className="sfi">SFI {s.sfi}</span>
                      <div className="reg" style={{ marginTop: 2 }}>
                        {s.uid}
                      </div>
                    </td>
                    <td>
                      <span className="stockbar">
                        <i style={{ width: `${ratio}%`, background: col }} />
                      </span>
                      <b>{s.stock}</b> / {s.min} {s.unit}
                    </td>
                    <td style={{ fontSize: 11, color: 'var(--text2)' }}>{s.loc}</td>
                    <td>
                      <span className={`status ${st[0]}`}>{st[1]}</span>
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
