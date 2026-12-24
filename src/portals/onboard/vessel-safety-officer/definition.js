/** Vessel Safety Officer. Issues and closes permits, inspects safety equipment and follows up what the crew reports. */
import { SAFETY_OFFICER } from '../../../components/onboard/roles';
import { HAZARDS, INJURIES, OVERVIEW, PERSONAL, QHSE } from '../commonNav';

const definition = {
  portalId: 'vessel-safety-officer', // permission key
  role: SAFETY_OFFICER,
  crewRank: 'Safety Officer', // the rank chosen at the crew login, see constants/crewRanks.js
  nav: [
    OVERVIEW,
    {
      category: 'Control of Work',
      items: [
        { id: 'permits', label: 'Permit to Work Register', icon: 'fa-solid fa-file-signature' },
        { id: 'gas-detectors', label: 'Gas Detectors', icon: 'fa-solid fa-gauge' },
      ],
    },
    { category: 'Inspections', items: [{ id: 'lsa', label: 'LSA / FFA Inspections', icon: 'fa-solid fa-life-ring' }] },
    { category: 'Safety', items: [HAZARDS, INJURIES, { ...QHSE, label: 'Drills, Toolbox & QHSE' }] },
    PERSONAL,
  ],
};

export default definition;
