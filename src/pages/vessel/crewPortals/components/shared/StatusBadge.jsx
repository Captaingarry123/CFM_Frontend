import React from 'react';

const StatusBadge = ({ variant, children }) => (
  <span className={`status status-${variant}`}>{children}</span>
);

export default StatusBadge;
