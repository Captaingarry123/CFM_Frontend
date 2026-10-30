import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { PROVISION_REQUESTS } from '../shared/data/cookStewardPortalData';

const ProvisionRequestScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal } = portalHandlers;

  const requestsTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-cart-shopping">
        <strong>Provision requests submitted to Master.</strong>
        Master approves, then order is sent to ship chandler at next port.
      </AlertBox>
      <DataTable
        columns={['Req #', 'Date', 'Port', 'Items', 'Est. Cost', 'Status', 'Action']}
        rows={PROVISION_REQUESTS}
        renderCell={(col, row) => {
          if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
          if (col === 'Action') {
            return (
              <button type="button" className="btn btn-sm btn-outline" onClick={() => onOpenModal('m-vieworder')}>
                <i className="fa-solid fa-eye" /> View
              </button>
            );
          }
          const keyMap = { 'Req #': 'reqNo', Date: 'date', Port: 'port', Items: 'items', 'Est. Cost': 'estCost' };
          return row[keyMap[col]];
        }}
      />
    </>
  );

  const newOrderTab = (
    <div className="provision-order-form">
      <AlertBox variant="info" icon="fa-solid fa-pen">
        <strong>Create provision order for next port.</strong>
        {' '}
        Based on current stock levels and menu plan. Submit to Master for approval.
      </AlertBox>

      <div className="form-section">
        <h4 className="form-section-title">
          <i className="fa-solid fa-ship" />
          Order Details
        </h4>
        <div className="form-grid form-grid--4">
          <div className="form-group">
            <label>Port of Supply</label>
            <select defaultValue="Shanghai — ETA 21-Jun-2026">
              <option>Shanghai — ETA 21-Jun-2026</option>
              <option>Ningbo — ETA 28-Jun-2026</option>
            </select>
          </div>
          <div className="form-group">
            <label>Days to Cover</label>
            <input type="number" min={7} max={30} placeholder="Enter days" />
          </div>
          <div className="form-group">
            <label>Crew Count</label>
            <input type="number" min={1} placeholder="Enter crew count" />
          </div>
          <div className="form-group">
            <label>Budget Limit (USD)</label>
            <input type="number" min={0} placeholder="Enter budget" />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h4 className="form-section-title">
          <i className="fa-solid fa-carrot" />
          Fresh Provisions (Perishable)
        </h4>
        <div className="form-grid">
          <div className="form-group"><label>Fresh Vegetables (kg)</label><input type="number" min={0} placeholder="0" /></div>
          <div className="form-group"><label>Fresh Fruit (kg)</label><input type="number" min={0} placeholder="0" /></div>
          <div className="form-group"><label>Eggs (pcs)</label><input type="number" min={0} placeholder="0" /></div>
          <div className="form-group"><label>Milk — UHT (ltr)</label><input type="number" min={0} placeholder="0" /></div>
          <div className="form-group"><label>Bread / Baked Goods</label><input type="number" min={0} placeholder="0" /></div>
          <div className="form-group"><label>Cheese (kg)</label><input type="number" min={0} placeholder="0" /></div>
        </div>
      </div>

      <div className="form-section">
        <h4 className="form-section-title">
          <i className="fa-solid fa-drumstick-bite" />
          Meat & Protein (Frozen)
        </h4>
        <div className="form-grid">
          <div className="form-group"><label>Chicken (kg)</label><input type="number" min={0} placeholder="0" /></div>
          <div className="form-group"><label>Beef (kg)</label><input type="number" min={0} placeholder="0" /></div>
          <div className="form-group"><label>Pork (kg)</label><input type="number" min={0} placeholder="0" /></div>
          <div className="form-group"><label>Fish / Seafood (kg)</label><input type="number" min={0} placeholder="0" /></div>
          <div className="form-group"><label>Halal Meat (kg)</label><input type="number" min={0} placeholder="0" /></div>
        </div>
      </div>

      <div className="form-section">
        <h4 className="form-section-title">
          <i className="fa-solid fa-wheat-awn" />
          Dry Goods & Staples
        </h4>
        <div className="form-grid">
          <div className="form-group"><label>Rice (kg)</label><input type="number" min={0} placeholder="0" /></div>
          <div className="form-group"><label>Flour (kg)</label><input type="number" min={0} placeholder="0" /></div>
          <div className="form-group"><label>Pasta (kg)</label><input type="number" min={0} placeholder="0" /></div>
          <div className="form-group"><label>Cooking Oil (ltr)</label><input type="number" min={0} placeholder="0" /></div>
          <div className="form-group"><label>Sugar (kg)</label><input type="number" min={0} placeholder="0" /></div>
          <div className="form-group"><label>Canned Goods (tins)</label><input type="number" min={0} placeholder="0" /></div>
        </div>
      </div>

      <div className="form-section">
        <h4 className="form-section-title">
          <i className="fa-solid fa-note-sticky" />
          Additional & Submit
        </h4>
        <div className="form-group">
          <label>Additional Items / Special Requests</label>
          <textarea placeholder="e.g. Spices (cumin, turmeric, paprika), soy sauce, fish sauce, kimchi..." />
        </div>
        <div className="form-group">
          <label>Submit To</label>
          <select defaultValue="Master — Capt. Anderson (for approval)">
            <option>Master — Capt. Anderson (for approval)</option>
          </select>
        </div>
      </div>

      <div className="form-actions provision-order-actions">
        <button type="button" className="btn btn-primary"><i className="fa-solid fa-paper-plane" /> Submit Provision Request</button>
        <button type="button" className="btn btn-outline"><i className="fa-solid fa-save" /> Save Draft</button>
      </div>
    </div>
  );

  return (
    <PortalCard icon="fa-solid fa-cart-shopping" title="Provisions Request" padding="0">
      <PortalTabPanel tabGroup="pr" tabPrefix="pr" activeTabs={activeTabs} onTab={onTab} tabs={[
        { label: 'My Requests', content: requestsTab },
        { label: 'New Order', content: newOrderTab },
      ]} />
    </PortalCard>
  );
};

export default ProvisionRequestScreen;
