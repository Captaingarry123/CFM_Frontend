import React from 'react';
import { Eye } from 'lucide-react';

const AccessBanner = ({ module: activeModule }) => {
  if (activeModule?.access !== 'VIEW') return null;

  return (
    <div className="view-banner">
      <Eye size={14} strokeWidth={2} className="ms-card-icon" aria-hidden="true" />
      <span>
        VIEW ONLY — {activeModule.name} is managed by the Technical Wing. Marine Superintendent has
        read-only access for awareness.
      </span>
    </div>
  );
};

export default AccessBanner;
