/** What the lists of certificates, stores and equipment say, in words. today: YYYY-MM-DD. */
const MS_PER_DAY = 86400000;
/** Time to plan a survey, or to eat and replace what is on board. */
export const SOON_DAYS = 90;

const daysTo = (date, today) => Math.round((Date.parse(date) - Date.parse(today)) / MS_PER_DAY);
const days = (n) => `${n} ${n === 1 ? 'day' : 'days'}`;

export function expiryText(date, today) {
  if (!date) return 'No expiry date';
  const left = daysTo(date, today);
  if (left < 0) return `${date}, expired ${days(-left)} ago`;
  if (left === 0) return `${date}, last day today`;
  return left <= SOON_DAYS ? `${date}, ${days(left)} left` : date;
}

/** The window of the next survey, as on the certificate. A passed one ends the validity. */
export function surveyText({ surveyFrom, surveyUntil }, today) {
  if (!surveyUntil) return '—';
  const left = daysTo(surveyUntil, today);
  if (left < 0) return `Overdue: closed ${surveyUntil}`;
  if (!surveyFrom || surveyFrom <= today) return `Open until ${surveyUntil}`;
  return `${surveyFrom} to ${surveyUntil}`;
}

export const withinSoon = (date, today) => Boolean(date) && daysTo(date, today) <= SOON_DAYS;

/** all, expiry (expired or soon) or survey (open, overdue or opening soon). */
export function certificateMatches(c, show, today) {
  if (show === 'expiry') return withinSoon(c.expiresOn, today);
  if (show === 'survey') return withinSoon(c.surveyFrom || c.surveyUntil, today);
  return true;
}

/** Equipment with a defect, out of order, or with a state the company added itself. */
export const needsAttention = (line) => line.state !== 'In order';

export const isBelowMinimum = (line) => typeof line.minimum === 'number' && line.onBoard < line.minimum;

export function stockText(line, today) {
  const words = [];
  if (isBelowMinimum(line)) words.push('Below minimum');
  if (line.bestBefore) {
    const left = daysTo(line.bestBefore, today);
    if (left < 0) words.push('Date passed');
    else if (left <= SOON_DAYS) words.push(`Use within ${days(left)}`);
  }
  return words.join('. ') || 'In order';
}

export function stockMatches(line, show, today) {
  if (show === 'minimum') return isBelowMinimum(line);
  if (show === 'date') return withinSoon(line.bestBefore, today);
  return true;
}

/** True when any of the texts holds what was typed. */
export const holds = (texts, search) => !search.trim() || texts.some((t) => String(t ?? '').toLowerCase().includes(search.trim().toLowerCase()));
