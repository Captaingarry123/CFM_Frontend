/** Welder. Hot work under a permit, and the gas, electrodes and oven that go with it. */
import { WELDER } from '../../../components/onboard/roles';
import { HAZARDS, OVERVIEW, PERSONAL, QHSE } from '../commonNav';

const definition = {
  portalId: 'welder', // permission key
  role: WELDER,
  crewRank: 'Welder', // the rank chosen at the crew login, see constants/crewRanks.js
  nav: [
    OVERVIEW,
    {
      category: 'My Work',
      items: [
        { id: 'jobs', label: 'Job Cards', icon: 'fa-solid fa-wrench' },
        { id: 'permits', label: 'Hot Work Permits', icon: 'fa-solid fa-file-signature' },
        { id: 'cylinders', label: 'Gas Cylinders', icon: 'fa-solid fa-fire-flame-simple' },
        { id: 'consumables', label: 'Consumables & Oven Log', icon: 'fa-solid fa-boxes-stacked' },
      ],
    },
    { category: 'Safety', items: [HAZARDS, QHSE] },
    PERSONAL,
  ],
};

export default definition;
