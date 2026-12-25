/**
 * The screens of a rank portal that show the ship's real records (see shipRecords.js).
 * Only the open one is drawn, so hidden screens do not ask the server for news.
 * children: what a portal wants above the records.
 */
import React from 'react';
import FormRecordsScreen from '../../../../features/forms/FormRecordsScreen';
import PortalScreen from './PortalScreen';
import { shipRecords } from './shipRecords';

export default function ShipRecordScreens({ portal, activeScreen, children }) {
  const records = shipRecords(portal, activeScreen);
  if (!records) return null;
  return (
    <PortalScreen id={activeScreen} screenId={activeScreen} activeScreen={activeScreen}>
      <div data-saves className="!space-y-4">
        {children}
        <FormRecordsScreen key={activeScreen} {...records} />
      </div>
    </PortalScreen>
  );
}
