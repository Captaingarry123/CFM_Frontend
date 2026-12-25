import React from 'react';
import { PortalModal, DataTable, StatusBadge } from '../../shared';
import { VIEW_ORDER_ITEMS } from '../shared/data/cookStewardPortalData';

const CookStewardPortalModals = ({ activeModal, onCloseModal }) => {
  return (
  <>
    <PortalModal
      id="m-success"
      activeModal={activeModal}
      onClose={onCloseModal}
      title="Submitted Successfully"
      icon="fa-solid fa-check-circle"
      iconColor="var(--gn)"
    >
      <p style={{ textAlign: 'center', color: 'var(--text2)' }}>
        Your submission has been recorded. You will be notified when it is reviewed.
      </p>
    </PortalModal>

    <PortalModal
      id="m-vieworder"
      activeModal={activeModal}
      onClose={onCloseModal}
      title="Provision Order — PROV-026-018"
      icon="fa-solid fa-cart-shopping"
      iconColor="var(--brand)"
    >
      <div style={{ marginBottom: '12px' }}>
        <strong>Port:</strong> Shanghai &nbsp;&nbsp;
        <strong>Date:</strong> 18-Jun-2026 &nbsp;&nbsp;
        <strong>Status:</strong>{' '}
        <StatusBadge variant="warning">Pending Master Approval</StatusBadge>
      </div>
      <DataTable
        columns={['Category', 'Items', 'Qty', 'Est. Cost']}
        rows={VIEW_ORDER_ITEMS}
        renderCell={(col, row) => {
          const keyMap = { Category: 'category', Items: 'items', Qty: 'qty', 'Est. Cost': 'estCost' };
          return row[keyMap[col]];
        }}
      />
      <div style={{ textAlign: 'right', marginTop: '10px', fontWeight: '600', fontSize: '14px' }}>
        Estimated Total: $2,370
      </div>
    </PortalModal>

  </>
  );
};

export default CookStewardPortalModals;
