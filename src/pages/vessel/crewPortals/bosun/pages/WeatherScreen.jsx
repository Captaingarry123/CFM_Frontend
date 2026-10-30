import React from 'react';
import { PortalCard, AlertBox, KpiGrid, DataTable, StatusBadge } from '../../shared';
import { BEAUFORT_RESTRICTIONS, WEATHER_FORECAST, WEATHER_KPIS } from '../shared/data/bosunPortalData';

const restrictionColumns = ['BF Scale', 'Wind', 'Sea State', 'Deck Work', 'Working Aloft', 'Staging/OBS'];
const forecastColumns = ['Date/Time', 'Wind', 'Sea', 'Swell', 'Visibility', 'Notes'];

const WeatherScreen = () => (
  <PortalCard icon="fa-solid fa-cloud-sun" title="Weather & Sea State">
    <KpiGrid items={WEATHER_KPIS} />
    <AlertBox variant="success">
      <strong>All Deck Work Permitted:</strong>
      Current conditions BF 4 — all routine and planned maintenance may proceed. Monitor for changes.
    </AlertBox>
    <h4 style={{ margin: '14px 0 8px', fontSize: '13px', fontWeight: '600' }}>Work Restrictions by Beaufort Scale</h4>
    <DataTable
      columns={restrictionColumns}
      rows={BEAUFORT_RESTRICTIONS}
      renderCell={(col, row) => {
        if (col === 'BF Scale') return <StatusBadge variant={row.bfStatus}>{row.bf}</StatusBadge>;
        if (col === 'Deck Work') return <StatusBadge variant={row.deckWork}>{row.deckWorkLabel}</StatusBadge>;
        if (col === 'Working Aloft') return <StatusBadge variant={row.aloft}>{row.aloftLabel}</StatusBadge>;
        if (col === 'Staging/OBS') return <StatusBadge variant={row.staging}>{row.stagingLabel}</StatusBadge>;
        const keyMap = { Wind: 'wind', 'Sea State': 'seaState' };
        return row[keyMap[col]];
      }}
    />
    <h4 style={{ margin: '18px 0 10px', fontSize: '13px', fontWeight: '600' }}>48-Hour Forecast</h4>
    <DataTable
      columns={forecastColumns}
      rows={WEATHER_FORECAST}
      renderCell={(col, row) => {
        const keyMap = {
          'Date/Time': 'dateTime', Wind: 'wind', Sea: 'sea',
          Swell: 'swell', Visibility: 'visibility', Notes: 'notes',
        };
        return row[keyMap[col]];
      }}
    />
  </PortalCard>
);

export default WeatherScreen;
