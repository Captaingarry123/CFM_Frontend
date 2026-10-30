import React from 'react';
import PortalMyProfileScreen from '../../shared/PortalMyProfileScreen';

const CERTIFICATES = [
  { name: 'CoC — Chief Mate Unlimited', number: 'IND-CM-44521', issued: 'Jan 2022', expiry: 'Jan 2027', status: 'Valid' },
  { name: 'GMDSS — GOC', number: 'GOC-8810', issued: 'Mar 2023', expiry: 'Mar 2028', status: 'Valid' },
  { name: 'Medical Certificate', number: 'MED-2026-112', issued: 'Mar 2026', expiry: 'Mar 2028', status: 'Valid' },
  { name: 'Flag Endorsement (Marshall Is.)', number: 'MI-FE-33421', issued: 'Feb 2026', expiry: 'Feb 2027', status: 'Valid' },
  { name: 'Advanced Fire Fighting', number: 'AFF-5540', issued: 'Aug 2023', expiry: 'Aug 2028', status: 'Valid' },
];

const MyProfileScreen = ({ portalHandlers, sessionInfo = {} }) => (
  <PortalMyProfileScreen
    portalHandlers={portalHandlers}
    sessionInfo={{ name: 'S. Raghavan', rank: 'Chief Officer', vessel: 'MV DexCentral Pioneer', ...sessionInfo }}
    prefix="co"
    wrapScreen={false}
    defaultRank="Chief Officer"
    defaultNationality="Indian"
    employeeId=""
    cdc="IND-89012"
    passport="T7654321"
    seaman="SB-IN-2019-4521"
    imo="9876543"
    flag="Marshall Islands"
    joinedVessel="01 Mar 2026"
    contractEnd="01 Sep 2026"
    monthsOnBoard="2.0"
    certificates={CERTIFICATES}
  />
);

export default MyProfileScreen;
