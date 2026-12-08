/**
 * Maps each nav id to the component that renders it.
 *
 * Screens come from shared feature folders (src/components/<domain> today,
 * src/features/<domain> once those move). A portal folder should contain
 * almost no screen code of its own: if you find yourself writing a big screen
 * here, it probably belongs in a shared folder so other portals can reuse it.
 */
import React from 'react';
import ExampleDashboardScreen from './ExampleDashboardScreen';
import { ContractsScreen } from '../../features/contracts';
import ExampleCrewListScreen from './ExampleCrewListScreen';
import LiveCrewProfileDirectory from '../../components/portal/LiveCrewProfileDirectory';

const screens = {
  dashboard: ExampleDashboardScreen,           // every portal starts with this layout
  'crew-list': ExampleCrewListScreen,           // example of the screen pattern
  'crew-database': LiveCrewProfileDirectory,    // example of reusing an existing shared screen
  // Shared feature screen: pass this portal's role and the screen shows what the role may do.
  // Here the role comes from the v2 sign-in; "crewing-officer" is only the fallback.
  contracts: () => <ContractsScreen role="crewing-officer" />,
};

export default screens;
