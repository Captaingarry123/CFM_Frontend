/** Titles of records started from a form, the same wherever the record is stored. `v` is the submitted form. */
import { beforeBracket, formatMoney, formatMonth } from '../../components/risk/rules';

const shorten = (text, length) => (text.length > length ? `${text.slice(0, length - 1)}…` : text);

/** "December 2026" says it all; "This month" needs the month it was written in. */
function reportPeriod(period) {
  const month = formatMonth(period);
  if (month !== period) return month;
  return `${period} (${new Date().toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })})`;
}

const RECORD_TITLES = {
  'WF-RTA': (v) => `Risk action — ${v.riskId}: ${shorten(v.action, 50)}`,
  'WF-KCH': (v) => `Indicator limit — ${v.indicatorId}`,
  'WF-RRP': (v) => `Risk report — ${reportPeriod(v.period)}`,
  'WF-SCR': (v) => `Screening — ${v.vendorName}`,
  'WF-GFT': (v) => `${beforeBracket(v.declarationType)} — ${v.party} (${formatMoney(v.value, v.currency)})`,
  'WF-DPR': (v) => `${beforeBracket(v.caseType)} — ${v.subject}`,
  'WF-RREC': (v) => `Recommendation — ${shorten(v.about, 60)}`,
  'WF-TSK': (v) => v.task,
  'WF-ESC': (v) => v.subject,
  'WF-VEN': (v) => `New vendor: ${v.vendorName}`,
};

export default RECORD_TITLES;
