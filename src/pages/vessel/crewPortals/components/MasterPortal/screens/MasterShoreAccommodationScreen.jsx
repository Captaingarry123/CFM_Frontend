import React from 'react';
import ShoreAccommodationScreen from '../../../../../../components/accommodation/ShoreAccommodationScreen';

/** F25 — Master view-only (own vessel scope via API). */
export default function MasterShoreAccommodationScreen() {
  return (
    <div className="card" style={{ padding: 16 }}>
      <ShoreAccommodationScreen title="Shore Accommodation" />
    </div>
  );
}
