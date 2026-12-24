/** The four on-board positions that have a portal of this kind. */
import vesselSafetyOfficer from './vessel-safety-officer/definition';
import shipsMedic from './ships-medic/definition';
import fitter from './fitter/definition';
import welder from './welder/definition';

const definitions = [vesselSafetyOfficer, shipsMedic, fitter, welder];

/** The definition for a rank of the crew login, however it is capitalised, or undefined. */
export const definitionForRank = (rank) => {
  const wanted = String(rank || '').trim().toLowerCase();
  return definitions.find(({ crewRank }) => crewRank.toLowerCase() === wanted);
};

export default definitions;
