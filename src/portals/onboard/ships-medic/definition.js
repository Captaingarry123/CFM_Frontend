/** Ship's Medic. Medical care and the medicine chest; confidential, apart from fitness for duty. */
import { MEDIC } from '../../../components/onboard/roles';
import { HAZARDS, INJURIES, OVERVIEW, PERSONAL, QHSE } from '../commonNav';

const definition = {
  portalId: 'ships-medic', // permission key
  role: MEDIC,
  crewRank: "Ship's Medic", // the rank chosen at the crew login, see constants/crewRanks.js
  nav: [
    OVERVIEW,
    {
      category: 'Medical Care',
      items: [
        { id: 'consultations', label: 'Consultations', icon: 'fa-solid fa-user-doctor' },
        { id: 'radio-advice', label: 'Radio Medical Advice', icon: 'fa-solid fa-tower-broadcast' },
        { id: 'medicine-chest', label: 'Medicine Chest', icon: 'fa-solid fa-kit-medical' },
        { id: 'medical-fitness', label: 'Crew Medical Fitness', icon: 'fa-solid fa-heart-pulse' },
      ],
    },
    {
      category: 'Health & Safety',
      items: [{ id: 'hygiene', label: 'Hygiene Inspections', icon: 'fa-solid fa-broom' }, INJURIES, HAZARDS, QHSE],
    },
    PERSONAL,
  ],
};

export default definition;
