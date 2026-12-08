/**
 * Picks the contracts screen for a portal during the move to the new backend.
 *
 * WHY: ContractsScreen talks to /api/v2/contracts, which the backend team is
 * still building. Until it is live, portals keep the old screen. Set
 * REACT_APP_CONTRACTS_V2=true in the environment to switch every portal at
 * once; delete this file and the old screen after the switch.
 *
 * Before switching, staff must have a v2 session: ContractsScreen uses apiV2,
 * whose sign-in is separate from the old portals' login.
 */
import React from 'react';
import ContractsScreen from './ContractsScreen';

export const CONTRACTS_V2 = process.env.REACT_APP_CONTRACTS_V2 === 'true';

export default function ContractsSwitch({ role, legacy }) {
  return CONTRACTS_V2 ? <ContractsScreen role={role} /> : legacy;
}
