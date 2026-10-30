import React from 'react';
import PortalMyProfileScreen from '../../shared/PortalMyProfileScreen';

const CERTIFICATES = [
  { name: 'CoC — Officer of the Watch (II/1)', number: 'IE-OOW-33821', issued: 'Jun 2021', expiry: 'Jun 2026', status: 'Valid' },
  { name: 'GMDSS — GOC', number: 'GOC-IE-4412', issued: 'Mar 2023', expiry: 'Mar 2028', status: 'Valid' },
  { name: 'Medical Certificate', number: 'MED-IE-2026', issued: 'Mar 2026', expiry: 'Mar 2028', status: 'Valid' },
];

const MyProfileScreen = ({ portalHandlers, sessionInfo = {} }) => (
  <PortalMyProfileScreen
    portalHandlers={portalHandlers}
    sessionInfo={{ rank: '2nd Officer', ...sessionInfo }}
    prefix="so"
    wrapScreen={false}
    defaultRank="2nd Officer"
    defaultNationality="Irish"
    cdc="IE-2O-33821"
    passport="P9876543"
    seaman="SB-IE-2019-4412"
    certificates={CERTIFICATES}
  />
);

export default MyProfileScreen;
