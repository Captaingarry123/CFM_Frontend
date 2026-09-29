import React from 'react';

export default function KpiLoadingSkeleton({ variant = 'stats' }) {
  if (variant === 'table') {
    return (
      <div className="kpi-skeleton kpi-skeleton--table" aria-busy="true" aria-label="Loading table">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="kpi-skeleton-row" />
        ))}
      </div>
    );
  }

  return (
    <div className="kpi-skeleton kpi-skeleton--stats" aria-busy="true" aria-label="Loading KPIs">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <div key={i} className="kpi-skeleton-card" />
      ))}
    </div>
  );
}
