import React from 'react';
import PortalMyProfileScreen from '../../shared/PortalMyProfileScreen';

const CERTIFICATES = [
  { name: 'CoC — MEO Class I', number: 'IND-MEO-8834', issued: 'Mar 2018', expiry: 'Mar 2028', status: 'Valid' },
  { name: 'Medical Certificate', number: 'MED-CE-2018', issued: 'Mar 2026', expiry: 'Mar 2028', status: 'Valid' },
  { name: 'Advanced Fire Fighting', number: 'AFF-CE-4410', issued: 'Aug 2023', expiry: 'Aug 2028', status: 'Valid' },
];

const MyProfileScreen = ({ portalHandlers, sessionInfo = {} }) => (
  <PortalMyProfileScreen
    portalHandlers={portalHandlers}
    sessionInfo={{ name: 'Rajesh Kumar', rank: 'Chief Engineer', ...sessionInfo }}
    prefix="ce"
    wrapScreen={false}
    defaultRank="Chief Engineer"
    defaultNationality="Indian"
    cdc="IND-88341"
    passport="P9876543"
    seaman="SB-IN-2018-8834"
    certificates={CERTIFICATES}
  />
);

export default MyProfileScreen;
