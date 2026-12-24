/** Choices and starting values shared by several on-board forms. */
import { dayFromToday } from '../../risk/rules';

export const crewOptions = ({ model }) => model.crew.map(({ id, name, rank }) => ({ value: id, label: `${name} — ${rank}` }));

/** For a date-and-time field, which works in the clock of the ship and not in UTC. */
export const todayAt = (time) => `${dayFromToday()}T${time}`;

export const YES_NO = ['No', 'Yes'];
export const FIT = 'Fit for duty';
export const FITNESS = [FIT, 'Light duty', 'Unfit for duty'];

