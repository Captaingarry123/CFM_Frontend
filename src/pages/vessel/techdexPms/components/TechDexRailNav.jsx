import React from 'react';
import { useTechDexPms } from '../context/TechDexPmsContext';

export default function TechDexRailNav() {
  const { NAV, filters, setView } = useTechDexPms();

  return (
    <div className="rail-nav">
      {NAV.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`rnav${filters.view === item.id ? ' on' : ''}`}
          onClick={() => setView(item.id)}
        >
          <i className={`fa-solid ${item.icon}`} aria-hidden />
          {item.label}
        </button>
      ))}
    </div>
  );
}
