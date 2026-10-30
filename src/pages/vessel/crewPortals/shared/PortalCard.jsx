import React from 'react';

const PortalCard = ({ icon, title, headerActions, padding = '20px 22px', tableBody, children }) => (
  <div className="card">
    <div className="ch">
      <h3>
        {icon && <i className={icon} />}
        {title}
      </h3>
      {headerActions && <div className="ca">{headerActions}</div>}
    </div>
    <div style={tableBody ? { padding: '0' } : { padding }}>
      {children}
    </div>
  </div>
);

export default PortalCard;
