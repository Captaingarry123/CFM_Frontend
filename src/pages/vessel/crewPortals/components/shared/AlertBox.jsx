import React from 'react';

const AlertBox = ({ variant = 'info', icon, children }) => (
  <div className={`alert-box alert-${variant}`}>
    {icon && <i className={icon} />}
    <div>{children}</div>
  </div>
);

export default AlertBox;
