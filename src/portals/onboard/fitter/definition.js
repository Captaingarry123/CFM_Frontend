/** Fitter. Does the engineers' jobs in the workshop and the engine room, under a permit where needed. */
import { FITTER } from '../../../components/onboard/roles';
import { HAZARDS, OVERVIEW, PERSONAL, QHSE } from '../commonNav';

const definition = {
  portalId: 'fitter', // permission key
  role: FITTER,
  crewRank: 'Fitter', // the rank chosen at the crew login, see constants/crewRanks.js
  nav: [
    OVERVIEW,
    {
      category: 'My Work',
      items: [
        { id: 'jobs', label: 'Job Cards', icon: 'fa-solid fa-wrench' },
        { id: 'permits', label: 'Permits to Work', icon: 'fa-solid fa-file-signature' },
        { id: 'workshop', label: 'Workshop Equipment', icon: 'fa-solid fa-toolbox' },
      ],
    },
    { category: 'Safety', items: [HAZARDS, QHSE] },
    PERSONAL,
  ],
};

export default definition;
