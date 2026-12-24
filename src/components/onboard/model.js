/**
 * Turns the on-board workspace sent by the server into the shape the screens read.
 * It has the same names as the other departments' models, because the windows and
 * tables they share read them.
 */
import { isWaitingOn } from '../risk/rules';

/** Lists only one position works with. For the others the server does not send them. */
const LISTS = [
  'workshopEquipment', 'cylinders', 'consumables', 'ovenReadings', 'activeHotWork', // engine workshop
  'detectors', 'safetyEquipment', 'drills', 'calibrations', // Safety Officer
  'medicines', 'drugMovements', 'radioAdvice', 'hygieneInspections', // Medic
  'equipmentChecks',
];

/**
 * What the server sends (see onboardApi.js):
 *   me        { id, role, name }
 *   vessel    { name, voyage }
 *   crew      [{ id, name, rank }]; for the Medic also medicalExpiresOn and medicalRenewal
 *   records   only what this person may see; medical records only for the Medic
 *   personal  { certificates, restHours, emergencyDuties, dutiesReadAt, preferences }
 *   and the LISTS of the position
 */
export function buildOnboardModel(workspace) {
  const { me, records, missing = [] } = workspace;
  const recordsById = new Map(records.map((record) => [record.id, record]));
  const isMine = (record) => isWaitingOn(record, me);
  // Work without a date comes last.
  const dueTime = ({ dueAt }) => (dueAt ? new Date(dueAt).getTime() : Infinity);

  return {
    ...Object.fromEntries(LISTS.map((name) => [name, []])),
    ...workspace,
    waitingOnMe: records.filter(isMine).sort((a, b) => (dueTime(a) < dueTime(b) ? -1 : Number(dueTime(a) > dueTime(b)))),
    isMine,
    has: (name) => !missing.includes(name),
    ofWorkflow: (id) => records.filter((record) => record.workflow === id),
    findRecord: (id) => recordsById.get(id),
    nameOfCrew: (id) => workspace.crew.find((person) => person.id === id)?.name || id,
  };
}
