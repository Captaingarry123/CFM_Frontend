/**
 * Buttons of one vendor, the same on every list and in the vendor's window.
 *
 * WHY one place: a vendor that is being screened already must be finished, not
 * started a second time. The server refuses a second screening of the same vendor.
 */
import React from 'react';
import { Button } from './parts';
import { COMPLIANCE_OFFICER } from './roles';
import { useWorkspace } from './workspaceContext';

/** Opens the running screening, or starts one. Only the Compliance Officer screens. */
export function ScreenVendorButton({ vendor, ...props }) {
  const { department, model, openForm, openRecord } = useWorkspace();
  const running = vendor.openScreening;
  if (running && model.isMine(running)) {
    return <Button icon="fa-user-shield" onClick={() => openForm(department.stepFormOf(running), { record: running })} {...props}>{running.step === 0 ? 'Screen' : 'Act'}</Button>;
  }
  if (running) return <Button icon="fa-user-shield" onClick={() => openRecord(running.id)} {...props}>{running.id}</Button>;
  if (model.me.role !== COMPLIANCE_OFFICER) return null;
  const trigger = model.isLive && !vendor.screening.date ? 'New vendor' : 'Annual re-screening';
  const party = model.isLive ? { partyRef: vendor.id, partyName: vendor.name, partyType: 'Vendor' } : { vendorId: vendor.id };
  return <Button icon="fa-user-shield" onClick={() => openForm('vendor-screening', { preset: { ...party, trigger } })} {...props}>Screen</Button>;
}

export function VendorButtons({ vendor }) {
  const { openItem } = useWorkspace();
  return (
    <>
      <Button small icon="fa-eye" onClick={() => openItem('vendor', { id: vendor.id })}>View</Button>
      <ScreenVendorButton small vendor={vendor} />
    </>
  );
}
