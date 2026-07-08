import React, { useMemo } from 'react';
import { HISTORY } from '../../data';
import { useTechDexPms } from '../../context/TechDexPmsContext';
import { SectionTitle } from '../shared';
import { fmtDue } from '../../utils/dateUtils';

export default function HistoryView() {
  const { filters, setFilters } = useTechDexPms();

  const components = useMemo(() => {
    const map = {};
    HISTORY.forEach((r) => {
      map[r.equip] = map[r.equip] || { equip: r.equip, sfi: r.sfi, uid: r.uid, n: 0 };
      map[r.equip].n += 1;
    });
    return Object.values(map);
  }, []);

  const recs = HISTORY.filter((r) => r.equip === filters.histSel).sort((a, b) => (a.date < b.date ? 1 : -1));
  const current = recs[0];

  return (
    <>
      <SectionTitle icon="fa-clock-rotate-left" title="Component Work History" sub="Audit / PSC view — full traceable history per component UID" />
      <div className="alertbox ab-info">
        <i className="fa-solid fa-clipboard-check" aria-hidden />
        <div>
          Every closed job writes a record here against the component UID — who performed it (name + crew UID), the
          result, parts used and the requisition number.
        </div>
      </div>
      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div style={{ width: 280, flexShrink: 0 }}>
          {components.map((c) => (
            <button
              key={c.equip}
              type="button"
              className="card"
              style={{
                marginBottom: 8,
                cursor: 'pointer',
                width: '100%',
                textAlign: 'left',
                border: 'none',
                outline: filters.histSel === c.equip ? '2px solid var(--brand)' : undefined
              }}
              onClick={() => setFilters((p) => ({ ...p, histSel: c.equip }))}
            >
              <div style={{ padding: '9px 12px' }}>
                <div className="equip" style={{ fontSize: '12.5px' }}>
                  {c.equip}
                </div>
                <div className="reg" style={{ marginTop: 2 }}>
                  SFI {c.sfi} · {c.uid} · {c.n} records
                </div>
              </div>
            </button>
          ))}
        </div>
        <div style={{ flex: 1, minWidth: 300 }}>
          {current ? (
            <>
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear" aria-hidden /> {filters.histSel}
                  </h3>
                </div>
                <div style={{ padding: '11px 16px', display: 'flex', gap: 22, flexWrap: 'wrap', fontSize: 12 }}>
                  <div>
                    <span style={{ color: 'var(--text3)' }}>SFI</span>
                    <br />
                    <span className="sfi">{current.sfi}</span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text3)' }}>UID</span>
                    <br />
                    <span className="uid">{current.uid}</span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text3)' }}>Records</span>
                    <br />
                    <b>{recs.length}</b>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text3)' }}>Last attended</span>
                    <br />
                    <b>{fmtDue(current.date)}</b>
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-timeline" aria-hidden /> Maintenance timeline
                  </h3>
                </div>
                <div style={{ padding: '14px 18px' }}>
                  {recs.map((r) => (
                    <div
                      key={`${r.jobUid}-${r.date}`}
                      style={{
                        borderLeft: `2px solid ${r.def ? 'var(--rd)' : 'var(--brand)'}`,
                        padding: '0 0 14px 14px',
                        marginLeft: 4,
                        position: 'relative'
                      }}
                    >
                      <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--brand)' }}>
                        {fmtDue(r.date)} · {r.type}
                      </div>
                      <div style={{ fontWeight: 600, fontSize: '12.5px', marginTop: 2 }}>{r.task}</div>
                      <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 2 }}>
                        By <b>{r.by}</b> · {r.result}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </>
  );
}
