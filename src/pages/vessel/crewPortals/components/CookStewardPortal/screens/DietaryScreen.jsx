import React from 'react';
import { PortalCard, AlertBox, KpiGrid, DataTable, StatusBadge } from '../../shared';
import { DIETARY_PROFILES, DIETARY_SUMMARY_KPIS } from '../data/cookStewardPortalData';

const DietaryScreen = () => (
  <PortalCard icon="fa-solid fa-heart-pulse" title="Crew Dietary Profile">
    <AlertBox variant="info" icon="fa-solid fa-heart-pulse">
      <strong>Crew dietary requirements, allergies, and cultural preferences.</strong>
      Updated at sign-on. Ensure every meal accommodates these requirements.
    </AlertBox>
    <DataTable
      columns={['Crew Member', 'Rank', 'Nationality', 'Diet Type', 'Allergies', 'Religious/Cultural', 'Notes']}
      rows={DIETARY_PROFILES}
      renderCell={(col, row) => {
        if (col === 'Diet Type') {
          if (row.dietLabel) return <StatusBadge variant={row.dietType}>{row.dietLabel}</StatusBadge>;
          return row.dietType;
        }
        if (col === 'Allergies' && row.allergyLabel) return <StatusBadge variant={row.allergies}>{row.allergyLabel}</StatusBadge>;
        const keyMap = { 'Crew Member': 'crewMember', Rank: 'rank', Nationality: 'nationality', Allergies: 'allergies', 'Religious/Cultural': 'religiousCultural', Notes: 'notes' };
        return row[keyMap[col]];
      }}
    />
    <AlertBox variant="danger" icon="fa-solid fa-triangle-exclamation">
      <strong>ALLERGY ALERT:</strong>
      3/O Yamamoto — severe shellfish allergy. Separate utensils must be used. No cross-contamination.
    </AlertBox>
    <KpiGrid items={DIETARY_SUMMARY_KPIS} />
  </PortalCard>
);

export default DietaryScreen;
