import React from 'react';

const KpiCard = ({ color, title, value, subtitle, icon }) => (
  <div className={`kpi-card ${color}`}>
    <h4>{title}</h4>
    <div className="value">
      {icon ? <i className={icon} style={{ fontSize: '20px' }} /> : value}
    </div>
    <div className="sub">{subtitle}</div>
  </div>
);

const KpiGrid = ({ items }) => (
  <div className="kpi-grid">
    {items.map((item) => (
      <KpiCard key={item.title} {...item} />
    ))}
  </div>
);

export { KpiCard, KpiGrid };
export default KpiGrid;
