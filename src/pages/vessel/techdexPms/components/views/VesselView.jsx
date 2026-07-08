import React from 'react';
import { INSPECTIONS, PERMITS, VESSEL } from '../../data';
import { SectionTitle } from '../shared';

export default function VesselView() {
  const v = VESSEL;
  const fields = [
    ['IMO Number', v.imo],
    ['Flag State', v.flag],
    ['Classification', v.class],
    ['Call Sign', v.callSign],
    ['MMSI', v.mmsi],
    ['Year Built', v.built],
    ['Vessel Type', v.type],
    ['Gross Tonnage', v.gt],
    ['Deadweight', v.dwt],
    ['LOA', v.loa],
    ['Beam', v.beam],
    ['Moulded Depth', v.depth],
    ['Summer Draft', v.draft],
    ['Main Engine', v.mainEngine],
    ['M/E Power', v.mePower],
    ['Service Speed', v.speed]
  ];

  const inspDue = INSPECTIONS.filter((x) => x.status === 'scheduled' || x.status === 'overdue').length;
  const inspDone = INSPECTIONS.filter((x) => x.status === 'completed' || x.status === 'closed').length;
  const ptwActive = PERMITS.filter((x) => x.status === 'active').length;
  const ptwClosed = PERMITS.filter((x) => x.status === 'closed').length;

  return (
    <>
      <SectionTitle icon="fa-ship" title="Vessel Particulars" sub={`${v.name} — IMO ${v.imo}`} />

      <div className="vessel-card">
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
          <i className="fa-solid fa-ship" style={{ color: 'var(--brand)' }} aria-hidden /> {v.name}
        </h3>
        <div className="vessel-grid">
          {fields.map(([label, value]) => (
            <div key={label} className="vessel-item">
              <div className="vl">{label}</div>
              <div className="vv">{value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-building" style={{ color: 'var(--brand)' }} aria-hidden /> Classification Society Details
          </h3>
        </div>
        <div style={{ padding: '14px 18px' }}>
          <div className="alertbox ab-info">
            <i className="fa-solid fa-certificate" aria-hidden />
            <div>
              <b>Class Notation:</b> {v.classNotation}
            </div>
          </div>
          <div style={{ fontWeight: 600 }}>{v.classSurveyor}</div>
          <div style={{ fontSize: 11, color: 'var(--text2)' }}>
            {v.classSurveyorEmail} · {v.classSurveyorPhone}
          </div>
        </div>
      </div>

      <div className="vessel-card" style={{ marginTop: 20 }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
          <i className="fa-solid fa-shield-halved" style={{ color: 'var(--tl)' }} aria-hidden /> QHSE — Inspections &amp; Permits
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div style={{ background: '#E8F5E9', borderRadius: 10, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--gn)', marginBottom: 8 }}>
              <i className="fa-solid fa-clipboard-check" aria-hidden /> Inspections &amp; Audits
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--gn)' }}>{inspDue}</div>
            <div style={{ fontSize: 11, color: '#666' }}>upcoming / overdue</div>
            <div style={{ marginTop: 6, fontSize: 11, color: '#888' }}>{inspDone} completed inspections on record</div>
          </div>
          <div style={{ background: '#FFF3E0', borderRadius: 10, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#E65100', marginBottom: 8 }}>
              <i className="fa-solid fa-file-shield" aria-hidden /> Permit to Work
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, color: '#E65100' }}>{ptwActive}</div>
            <div style={{ fontSize: 11, color: '#666' }}>active permits</div>
            <div style={{ marginTop: 6, fontSize: 11, color: '#888' }}>{ptwClosed} closed permits on record</div>
          </div>
        </div>
      </div>
    </>
  );
}
