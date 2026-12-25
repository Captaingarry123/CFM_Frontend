/**
 * Forms for the Compliance side: vendor screening, bank letters, gifts, data
 * protection and regulatory changes. See riskForms.js for how a form is described.
 */
import { dayFromToday, formatDate, formatMoney, isOpen, isPast } from '../rules';
import { PARTY_TYPES, SCREENING_TRIGGERS } from '../../../services/risk/workflowMapping';
import { allOwnerOptions, readOnly, reason, vendorOptions } from './options';

const SCREENING_CHECKS = [
  'Sanctions lists (UN, EU, OFAC, UK)',
  'Politically exposed persons (PEP)',
  'Adverse media',
  'Company registry & beneficial owners',
];

const DOCUMENT_CHECKS = [
  'Document is genuine (issuer / registry checked)',
  'Company name matches the vendor record',
  'Bank change confirmed by call-back to a known contact (bank letters only)',
];

/**
 * With sample data a vendor is chosen from a list. The live list can hold thousands,
 * and agents or charterers are not on it, so there a screening is started from the
 * vendor's own row, or the party is typed in.
 */
const vendorsListed = ({ model }) => model.has('vendors') && !model.isLive;
const isFixedParty = ({ record, preset }) => Boolean(record || preset?.partyRef);
const partyTypedIn = (context) => !vendorsListed(context) && !isFixedParty(context);

const from = readOnly('Declared by', ({ record }) => record.raisedBy?.name);
const declarationText = readOnly(
  'Type / party / value',
  ({ record: { data } }) => `${data.declarationType} · ${data.party} · ${formatMoney(data.value, data.currency)}`
);
const caseDue = ({ record }) => `${formatDate(record.data.dueDate)}${isPast(record.data.dueDate) ? ' — OVERDUE' : ''}`;

const complianceForms = {
  /* ---------- vendor screening ---------- */
  'vendor-screening': {
    title: 'Screen Vendor (Sanctions / KYC)',
    icon: 'fa-user-shield',
    workflow: 'WF-SCR',
    keepsReference: true,
    route: 'Clear → update record · match → Risk & Compliance Manager decides',
    lead: 'Check the vendor, its owners and directors. A possible or true match goes to the Risk & Compliance Manager.',
    sections: [
      {
        title: 'Vendor',
        fields: [
          { name: 'vendorId', label: 'Vendor', type: 'select', options: vendorOptions, required: true, when: vendorsListed },
          { name: 'partyType', label: 'Kind of party', type: 'select', options: Object.keys(PARTY_TYPES), required: true, when: partyTypedIn },
          { name: 'partyName', label: 'Company name', type: 'text', required: true, when: partyTypedIn },
          { name: 'country', label: 'Country', type: 'text', when: partyTypedIn },
          {
            ...readOnly('Vendor', ({ record, preset }) => record?.data.vendorName || preset.partyName),
            when: (context) => !vendorsListed(context) && isFixedParty(context),
          },
          {
            name: 'trigger',
            label: 'Reason',
            type: 'select',
            options: ({ model }) => (model.isLive ? SCREENING_TRIGGERS : [...SCREENING_TRIGGERS, 'Adverse news']),
            required: true,
            when: ({ model, record }) => !(model.isLive && record),
          },
        ],
      },
      {
        title: 'Checks',
        fields: [
          { name: 'checks', label: 'Checked', type: 'checks', options: SCREENING_CHECKS, required: true },
          { name: 'listVersion', label: 'Lists / tool version', type: 'text', placeholder: 'e.g. EU package 19, OFAC SDN 22 Dec', required: true },
          { name: 'result', label: 'Result', type: 'select', options: ['Clear', 'Possible match — review', 'True match'], required: true },
          { name: 'matchDetails', label: 'Match details', type: 'textarea' },
          { name: 'evidence', label: 'Screening evidence (report)', type: 'files', required: true },
        ],
      },
    ],
    validate: ({ checks, result, matchDetails, partyRef }, { model }) => {
      if (checks.length < SCREENING_CHECKS.length) return 'All four checks are required';
      if (result === 'Clear' && model.findVendor(partyRef)?.isBlocked) {
        return 'This vendor is blocked. Only the Risk & Compliance Manager can lift that: choose “Possible match — review” and describe what changed';
      }
      return result !== 'Clear' && !matchDetails ? 'Describe the match' : '';
    },
  },

  'screening-decision': {
    title: 'Decide on Screening Match',
    icon: 'fa-gavel',
    sections: [
      {
        title: 'Match',
        fields: [
          readOnly('Vendor', ({ record }) => record.data.vendorName),
          readOnly('Result', ({ record }) => record.data.result),
          readOnly('Details', ({ record }) => record.data.matchDetails),
          {
            ...readOnly('Open POs with this vendor', ({ model, record }) => model.findVendor(record.data.vendorId)?.openOrders),
            when: vendorsListed,
          },
        ],
      },
      {
        title: 'Decision',
        fields: [
          {
            name: 'decision',
            label: 'Decision',
            type: 'select',
            options: ['False positive — continue', 'Suspend vendor (no new RFQs / POs)', 'Blacklist vendor'],
            required: true,
          },
          { name: 'decisionReason', label: 'Reason', type: 'textarea', required: true },
          reason('Reason (return)', 'return'),
        ],
      },
    ],
    actions: [
      { id: 'return', label: 'Return to Compliance' },
      { id: 'submit', label: 'Decide', primary: true },
    ],
  },

  'screening-close': {
    title: 'Update Vendor Record',
    icon: 'fa-user-check',
    initial: () => ({ nextScreening: dayFromToday(365) }),
    sections: [
      {
        title: 'Screening',
        fields: [
          readOnly('Vendor', ({ record }) => record.data.vendorName),
          readOnly('Result', ({ record }) => record.data.result),
          readOnly('Decision', ({ record }) => record.data.decision),
        ],
      },
      {
        title: 'Record',
        fields: [
          { name: 'nextScreening', label: 'Next screening due', type: 'date', required: true },
          { name: 'vendorNotes', label: 'Notes for the Vendor Manager', type: 'textarea', required: true },
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Close', primary: true }],
  },

  /* ---------- bank letters uploaded by vendors ---------- */
  'bank-letter-check': {
    title: 'Verify Vendor Document',
    icon: 'fa-file-shield',
    sections: [
      {
        title: 'Document',
        fields: [
          readOnly('Vendor', ({ record }) => record.data.vendorName),
          readOnly('Type / number', ({ record }) => `${record.data.documentType} · ${record.data.documentNumber}`),
          readOnly('Validity', ({ record }) => `${formatDate(record.data.issuedOn)} to ${formatDate(record.data.validUntil)}`),
          readOnly('Vendor notes', ({ record }) => record.data.vendorNote),
        ],
      },
      {
        title: 'Verification',
        fields: [
          { name: 'checks', label: 'Checks', type: 'checks', options: DOCUMENT_CHECKS, required: true },
          reason('Reason (return / reject)', 'return', 'reject'),
        ],
      },
    ],
    // Bank-detail fraud is the reason this step exists: without the call-back it cannot be approved.
    validate: ({ checks }) =>
      checks.length < DOCUMENT_CHECKS.length ? 'Complete the checks (call-back is mandatory for bank details)' : '',
    actions: [
      { id: 'return', label: 'Return to vendor' },
      { id: 'reject', label: 'Reject' },
      { id: 'approve', label: 'Verify & update', primary: true },
    ],
  },

  /* ---------- gifts, hospitality, conflicts of interest ---------- */
  'gift-declaration': {
    title: 'Declare Gift / Hospitality / Conflict of Interest',
    icon: 'fa-gift',
    workflow: 'WF-GFT',
    route: 'Reviewed first · above the company limit, or for conflicts, a second person approves',
    lead: 'Declare anything of value received or offered from a vendor or partner, and any personal interest in a supplier. Compliance reviews every declaration.',
    initial: () => ({ date: dayFromToday(), openBusiness: 'None' }),
    sections: [
      {
        title: 'Declaration',
        fields: [
          {
            name: 'declarationType',
            label: 'Type',
            type: 'select',
            options: [
              'Gift received',
              'Hospitality received (meal, event, travel)',
              'Gift or hospitality offered to us — declined',
              'Conflict of interest (family, shareholding, side job)',
            ],
            required: true,
          },
          {
            name: 'party',
            label: 'Vendor / partner',
            type: 'select',
            options: ({ model }) => [...model.vendors.map((vendor) => vendor.name), 'Other (describe)'],
            required: true,
            when: vendorsListed,
          },
          { name: 'party', label: 'Vendor / partner', type: 'text', required: true, when: (context) => !vendorsListed(context) },
          { name: 'value', label: 'Estimated value USD', type: 'number', required: true },
          { name: 'date', label: 'Date', type: 'date', required: true },
          { name: 'description', label: 'Description', type: 'textarea', required: true },
          {
            name: 'openBusiness',
            label: 'Open RFQs / POs with this party that you handle',
            type: 'select',
            options: ['None', 'Yes — listed in description'],
            required: true,
          },
        ],
      },
    ],
  },

  'gift-review': {
    title: 'Review Declaration',
    icon: 'fa-scale-balanced',
    sections: [
      {
        title: 'Declaration',
        fields: [
          from,
          declarationText,
          readOnly('Description', ({ record }) => record.data.description),
          readOnly('Open RFQs / POs', ({ record }) => record.data.openBusiness),
        ],
      },
      {
        title: 'Assessment',
        fields: [
          {
            name: 'assessment',
            label: 'Assessment',
            type: 'select',
            options: [
              'Acceptable — within policy',
              'Return or decline the gift',
              'Conflict — remove the employee from related purchases',
            ],
            required: true,
          },
          { name: 'comment', label: 'Comment to the employee', type: 'textarea', required: true },
          reason('Reason (return)', 'return'),
        ],
      },
    ],
    actions: [
      { id: 'return', label: 'Return to employee' },
      { id: 'submit', label: 'Submit', primary: true },
    ],
  },

  'gift-approval': {
    title: 'Approve Declaration',
    icon: 'fa-stamp',
    sections: [
      {
        title: 'Declaration',
        fields: [
          from,
          declarationText,
          readOnly('Compliance assessment', ({ record }) => record.data.assessment),
          readOnly('Comment', ({ record }) => record.data.comment),
        ],
      },
      { title: 'Decision', fields: [reason('Reason (return / reject)', 'return', 'reject')] },
    ],
    actions: [
      { id: 'return', label: 'Return to Compliance' },
      { id: 'reject', label: 'Reject' },
      { id: 'approve', label: 'Approve', primary: true },
    ],
  },

  /* ---------- data protection ---------- */
  'data-protection-case': {
    title: 'Record Data Protection Case',
    icon: 'fa-user-lock',
    workflow: 'WF-DPR',
    route: 'Breach → Risk & Compliance Manager within 72 h · requests → respond within 30 days',
    lead: 'Requests must be answered within 30 days. A breach must be assessed within 72 hours.',
    initial: () => ({ receivedOn: dayFromToday() }),
    sections: [
      {
        title: 'Case',
        fields: [
          {
            name: 'caseType',
            label: 'Type',
            type: 'select',
            options: [
              'Access request (crew / employee)',
              'Correction or deletion request',
              'Personal data breach',
              'Sharing personal data with a third party',
            ],
            required: true,
          },
          { name: 'subject', label: 'Person / group concerned', type: 'text', required: true },
          { name: 'receivedOn', label: 'Received / discovered on', type: 'date', required: true },
          { name: 'description', label: 'What data and which system', type: 'textarea', required: true },
          { name: 'peopleAffected', label: 'People affected (breach)', type: 'number' },
          { name: 'evidence', label: 'Document / email', type: 'files' },
        ],
      },
    ],
  },

  'breach-review': {
    title: 'Review Data Breach',
    icon: 'fa-triangle-exclamation',
    sections: [
      {
        title: 'Breach',
        fields: [
          readOnly('Case', ({ record }) => record.data.subject),
          readOnly('What happened', ({ record }) => record.data.description),
          readOnly('People affected', ({ record }) => record.data.peopleAffected),
          readOnly('Assess by', caseDue),
        ],
      },
      {
        title: 'Assessment',
        fields: [
          {
            name: 'breachRisk',
            label: 'Risk to the people affected',
            type: 'select',
            options: [
              'Unlikely — record only',
              'Risk — notify the data protection authority',
              'High risk — notify authority and the people affected',
            ],
            required: true,
          },
          { name: 'containment', label: 'Containment done', type: 'textarea', required: true },
          reason('Reason (return)', 'return'),
        ],
      },
    ],
    actions: [
      { id: 'return', label: 'Return to Compliance' },
      { id: 'submit', label: 'Submit assessment', primary: true },
    ],
  },

  'data-protection-close': {
    title: 'Respond & Close',
    icon: 'fa-file-circle-check',
    sections: [
      {
        title: 'Case',
        fields: [
          readOnly('Case', ({ record }) => record.data.subject),
          readOnly('Due', caseDue),
          readOnly('Breach assessment', ({ record }) => record.data.breachRisk),
        ],
      },
      {
        title: 'Close',
        fields: [
          { name: 'respondedOn', label: 'Response / notification sent on', type: 'date', required: true },
          { name: 'outcome', label: 'Outcome', type: 'textarea', required: true },
          { name: 'evidence', label: 'Evidence (response letter, authority reference)', type: 'files', required: true },
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Close case', primary: true }],
  },

  /* ---------- regulatory changes ---------- */
  'regulatory-change': {
    title: 'Log Regulatory Change',
    icon: 'fa-scale-balanced',
    lead: 'New or changed rules the company must follow. Compliance tracks them until every affected department confirms it is ready.',
    sections: [
      {
        title: 'Change',
        fields: [
          { name: 'title', label: 'Regulation / rule', type: 'text', required: true },
          {
            name: 'source',
            label: 'Source',
            type: 'select',
            options: [
              'EU / UK / US sanctions',
              'IMO (MARPOL, SOLAS, ISM)',
              'MLC 2006',
              'EU ETS / FuelEU',
              'Data protection',
              'Anti-bribery',
              'Flag state',
              'Charterer / oil major requirement',
            ],
            required: true,
          },
          { name: 'effectiveFrom', label: 'Effective from', type: 'date', required: true },
          {
            name: 'departments',
            label: 'Departments affected',
            type: 'checks',
            options: ['Purchasing', 'Warehouse', 'QHSE', 'Crewing', 'Technical', 'Operations', 'Finance'],
            required: true,
          },
          { name: 'requirement', label: 'What we must do', type: 'textarea', required: true },
          { name: 'leadOwner', label: 'Lead owner', type: 'select', options: allOwnerOptions, required: true },
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Log change', primary: true }],
  },

  'regulatory-update': {
    title: 'Update Regulatory Change',
    icon: 'fa-pen',
    sections: [
      {
        title: 'Update',
        fields: [
          {
            name: 'changeId',
            label: 'Change',
            type: 'select',
            options: ({ model }) =>
              model.regulatoryChanges.filter(isOpen).map((change) => ({ value: change.id, label: `${change.id} — ${change.title}` })),
            required: true,
          },
          { name: 'status', label: 'Status', type: 'select', options: ['Open', 'In progress', 'Ready — closed'], required: true },
          { name: 'update', label: 'Progress / evidence', type: 'textarea', required: true },
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Save', primary: true }],
  },
};

export default complianceForms;
