/**
 * The safety and compliance records that Risk & Compliance follows, and the risk
 * each kind belongs to. Records themselves are owned by the QHSE portals.
 */
export const QHSE_TYPES = {
  'WF-INC': { label: 'Incidents', riskId: 'R11' },
  'WF-NM': { label: 'Near misses', riskId: 'R11' },
  'WF-OBS': { label: 'Safety observations', riskId: 'R11' },
  'WF-RA': { label: 'Risk assessments', riskId: 'R11' },
  'WF-DRILL': { label: 'Drills', riskId: 'R11' },
  'WF-INSP': { label: 'Shore inspections', riskId: 'R12' },
  'WF-CAPA': { label: 'Corrective actions', riskId: 'R12' },
  'WF-NCR': { label: 'Non-conformities', riskId: 'R12' },
  'WF-AUD': { label: 'Audits', riskId: 'R12' },
  'WF-VET': { label: 'Vetting', riskId: 'R14' },
  'WF-PSC': { label: 'Port State Control', riskId: 'R13' },
  'WF-EMR': { label: 'Emissions reporting', riskId: 'R15' },
  'WF-MRB': { label: 'MARPOL record books', riskId: 'R15' },
  'WF-ESC': { label: 'Escalations' },
  'WF-BUD': { label: 'QHSE spend requests' },
};

/** Anything without a risk of its own counts as ISM / ISO compliance. */
export const riskOfQhseRecord = ({ workflow }) => QHSE_TYPES[workflow]?.riskId || 'R12';

export const isQhseOpen = ({ status }) => !/Closed|Rejected|Complete/i.test(status || '');
export const qhseStatus = (record) => ({
  label: record.status || 'Open',
  tone: isQhseOpen(record) ? 'warning' : 'success',
});
