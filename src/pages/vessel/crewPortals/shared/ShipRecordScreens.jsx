/**
 * The dashboard and the screens of a rank portal that show the ship's real records (see shipRecords.js).
 * Only the open one is drawn, so hidden screens do not ask the server for news.
 * children: what a portal wants above the records.
 */
import React from 'react';
import FormRecordsScreen from '../../../../features/forms/FormRecordsScreen';
import ShipDashboard from '../../../../features/forms/ShipDashboard';
import PortalScreen from './PortalScreen';
import { isDashboard, shipRecords } from './shipRecords';

export default function ShipRecordScreens({ portal, activeScreen, children }) {
  const records = shipRecords(portal, activeScreen);
  const dashboard = isDashboard(activeScreen);
  if (!records && !dashboard) return null;
  return (
    <PortalScreen id={activeScreen} screenId={activeScreen} activeScreen={activeScreen}>
      <div data-saves className="!space-y-4">
        {children}
        {dashboard ? <ShipDashboard /> : <FormRecordsScreen key={activeScreen} {...records} />}
      </div>
    </PortalScreen>
  );
}
