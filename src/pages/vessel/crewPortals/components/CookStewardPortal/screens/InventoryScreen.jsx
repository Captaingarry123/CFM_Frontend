import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { COOK_USER, INVENTORY_COLD_STORE, INVENTORY_DRY_STORE, INVENTORY_FROZEN_STORE, TEMP_LOG_HISTORY } from '../data/cookStewardPortalData';

const InventoryScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const stockTab = (
    <>
      <AlertBox variant="warning" icon="fa-solid fa-boxes-stacked">
        <strong>4 items below minimum stock level.</strong>
        Shanghai provisioning on 21-Jun — prepare order list by 20-Jun 1200.
      </AlertBox>

      <div className="store-section">
        <h4 className="store-section-title">
          <i className="fa-solid fa-warehouse" />
          Dry Store
        </h4>
        <DataTable
          columns={['Item', 'Current Stock', 'Unit', 'Min Level', 'Days Left', 'Status']}
          rows={INVENTORY_DRY_STORE}
          renderCell={(col, row) => {
            if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
            const keyMap = { Item: 'item', 'Current Stock': 'currentStock', Unit: 'unit', 'Min Level': 'minLevel', 'Days Left': 'daysLeft' };
            return row[keyMap[col]];
          }}
        />
      </div>

      <div className="store-section">
        <h4 className="store-section-title">
          <i className="fa-solid fa-snowflake" />
          Cold Store
        </h4>
        <DataTable
          columns={['Item', 'Current', 'Unit', 'Min', 'Days Left', 'Status']}
          rows={INVENTORY_COLD_STORE}
          renderCell={(col, row) => {
            if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
            const keyMap = { Item: 'item', Current: 'current', Unit: 'unit', Min: 'min', 'Days Left': 'daysLeft' };
            return row[keyMap[col]];
          }}
        />
      </div>

      <div className="store-section">
        <h4 className="store-section-title">
          <i className="fa-solid fa-icicles" />
          Frozen Store
        </h4>
        <DataTable
          columns={['Item', 'Current', 'Unit', 'Min', 'Days Left', 'Status']}
          rows={INVENTORY_FROZEN_STORE}
          renderCell={(col, row) => {
            if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
            const keyMap = { Item: 'item', Current: 'current', Unit: 'unit', Min: 'min', 'Days Left': 'daysLeft' };
            return row[keyMap[col]];
          }}
        />
      </div>
    </>
  );

  const tempTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-temperature-half">
        <strong>Storage temperature log.</strong>
        Record twice daily (0600 and 1800). Flag any exceedance immediately.
      </AlertBox>
      <DataTable
        columns={['Date', 'Time', 'Fridge #1', 'Fridge #2', 'Freezer #1', 'Freezer #2', 'Dry Store', 'Logged By']}
        rows={TEMP_LOG_HISTORY}
        renderCell={(col, row) => {
          const keyMap = { Date: 'date', Time: 'time', 'Fridge #1': 'fridge1', 'Fridge #2': 'fridge2', 'Freezer #1': 'freezer1', 'Freezer #2': 'freezer2', 'Dry Store': 'dryStore', 'Logged By': 'loggedBy' };
          return row[keyMap[col]];
        }}
      />

      <div className="form-section form-section--spaced">
        <h4 className="form-section-title">
          <i className="fa-solid fa-thermometer-half" />
          Record Temperature
        </h4>
        <div className="form-grid">
          <div className="form-group"><label>Date</label><input type="date" defaultValue={COOK_USER.reportDate} /></div>
          <div className="form-group">
            <label>Time</label>
            <select defaultValue="1800"><option>0600</option><option>1800</option></select>
          </div>
          <div className="form-group"><label>Fridge #1 (°C)</label><input type="number" step="0.1" placeholder="2-4°C normal" /></div>
          <div className="form-group"><label>Fridge #2 (°C)</label><input type="number" step="0.1" placeholder="2-4°C normal" /></div>
          <div className="form-group"><label>Freezer #1 (°C)</label><input type="number" step="0.1" placeholder="-18°C or below" /></div>
          <div className="form-group"><label>Freezer #2 (°C)</label><input type="number" step="0.1" placeholder="-18°C or below" /></div>
        </div>
        <div className="form-actions">
          <button type="button" className="btn btn-primary"><i className="fa-solid fa-floppy-disk" /> Save Temperature Log</button>
        </div>
      </div>
    </>
  );

  return (
    <PortalCard icon="fa-solid fa-boxes-stacked" title="Provisions Inventory" padding="0">
      <PortalTabPanel tabGroup="iv" tabPrefix="iv" activeTabs={activeTabs} onTab={onTab} tabs={[
        { label: 'Stock Levels', content: stockTab },
        { label: 'Temperature Log', content: tempTab },
      ]} />
    </PortalCard>
  );
};

export default InventoryScreen;
