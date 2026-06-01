import React from 'react';

const LEGEND_ITEMS = [
  { color: '#2ecc71', label: 'Active Contract' },
  { color: '#7CE3A5', label: 'Planned Sign-On' },
  { color: '#e84545', label: 'Expiring / Sign-Off' },
  { color: '#00897B', label: 'Leave Period' },
  { color: '#F4B942', label: 'Contract Ending Soon' },
];

const CoGanttLegendPanel = () => (
  <div className="card">
    <div className="ch">
      <h3>
        <i className="fa-solid fa-map" style={{ color: 'var(--success)' }} aria-hidden /> Visual Crew Planner (Gantt)
      </h3>
    </div>
    <div style={{ marginTop: 8 }}>
      <div style={{ fontWeight: 700, marginBottom: 8 }}>Legend</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, alignItems: 'center' }}>
        {LEGEND_ITEMS.map((item) => (
          <span
            key={item.label}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 12,
              color: 'var(--text2)',
            }}
          >
            <span
              aria-hidden
              style={{
                display: 'inline-block',
                width: 22,
                height: 14,
                borderRadius: 3,
                background: item.color,
              }}
            />
            {item.label}
          </span>
        ))}
      </div>
    </div>
  </div>
);

export default CoGanttLegendPanel;
