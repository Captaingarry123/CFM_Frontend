import React from 'react';

const SoTabActions = ({ tab, actions }) => {
  const action = actions[tab];
  if (!action) return null;
  return (
    <div className="ca">
      <button type="button" className="btn btn-sm btn-primary" onClick={action.onClick}>
        <i className={action.icon} />
        {action.label}
      </button>
    </div>
  );
};

export default SoTabActions;
