/** Which muster list, watch schedule or stock count is in force, and what a new one starts from. */
import { listFormRecords } from '../../services/v2/formsApi';
import { FORM_EXTRAS } from './formDialogs';

const PAGE = 100;
export const localToday = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

/** Night orders end with the night: after the next day they are history, not orders. */
const dayBefore = (date) => new Date(Date.parse(date) - 86400000).toISOString().slice(0, 10);
const isOver = (r, today) => r.template.starterKey === 'night-orders' && r.values.validFrom < dayBefore(today);

/** The newest accepted list of each kind and ship that has started. A list for next week waits its turn. */
export function inForce(records, today) {
  const newest = {};
  records.filter((r) => r.status === 'closed' && r.values.validFrom <= today && !isOver(r, today)).forEach((r) => {
    const kind = `${r.vessel?.id}:${r.template.starterKey}`;
    const rank = (x) => `${x.values.validFrom} ${x.closedAt}`;
    if (!newest[kind] || rank(r) > rank(newest[kind])) newest[kind] = r;
  });
  return Object.values(newest);
}

const closed = async (starterKeys) => (await listFormRecords({ starterKeys, status: 'closed', pageSize: PAGE })).items || [];

export const loadInForce = async (starterKeys) => inForce(await closed(starterKeys), localToday());

/** Everything but the date, so a crew change means editing two rows and not typing twenty. */
export async function answersOfLast(starterKey, vesselId) {
  const last = inForce(await closed(starterKey), '9999-12-31').find((r) => r.vessel?.id === vesselId);
  if (!last) return null;
  const { validFrom, covered, ...answers } = last.values;
  (FORM_EXTRAS[starterKey]?.askAgain || []).forEach((key) => delete answers[key]); // the losses of the last count are not those of this one
  return { reference: last.reference, answers };
}
