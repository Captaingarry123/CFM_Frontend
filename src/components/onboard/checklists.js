/** What is looked at in each kind of regular check. A check passes only when every point is ticked. */
const MACHINE = [
  'Guards in place and secure',
  'Emergency stop works',
  'Cables, plugs and switches undamaged',
  'Tool rest / chuck key / clamps correct',
  'Floor clean, no oil',
  'Eye protection available at the machine',
];

const CHECKLISTS = {
  machine: MACHINE,
  'welding-machine': ['Earth clamp and cables undamaged', 'Electrode holder insulated', 'Machine casing earthed', 'Screens / curtains available'],
  'gas-set': [
    'Flashback arrestors on both torch and regulator',
    'Hoses undamaged, correct colour, crimped',
    'Regulators and gauges working',
    'Cylinders secured upright, valves closed after use',
  ],
  lifting: ['Safe working load marked', 'Chain / hook / latch undamaged', 'Last thorough examination within 12 months'],

  extinguisher: ['In place, seals intact', 'Pressure gauge in green', 'Last service date within 12 months', 'Signage visible'],
  scba: ['Cylinder pressure ≥ 270 bar', 'Face mask and straps OK', 'Low-pressure alarm whistle tested', 'Spare cylinders full'],
  lifeboat: ['Engine started and run 3 minutes', 'Davit, falls and hooks inspected', 'Equipment as per inventory', 'Embarkation ladder OK'],
  liferaft: ['HRU expiry valid', 'Lashings / weak link correct', 'Service date within 12 months'],
  eebd: ['Gauge in green', 'Seal intact', 'Expiry valid'],
  'fire-detection': ['Panel without faults', 'Detectors tested (rotating sample)', 'Alarms audible in all spaces'],
  'fire-pump': ['Pump started and pressure at the highest hydrant', 'Suction / sea valve operated'],
  'fixed-co2': ['CO2 room clean, cylinders secured', 'Release alarms tested (no discharge)', 'Weighing / level check within interval'],
};

export const checklistOf = ({ kind }) => CHECKLISTS[kind];

const HOT_WORK_CHECKS = [
  'Fire watch posted with extinguisher',
  'Combustibles removed / covered, adjacent spaces checked',
  'Fire detection in the area — isolated only if authorised',
  'Flashback arrestors fitted on gas sets',
];
const ENTRY_CHECKS = [
  'Space ventilated and tested at top, middle and bottom',
  'Rescue team & equipment at entrance',
  'Communication method agreed',
  'Attendant posted at entrance',
];
const OTHER_CHECKS = ['Isolation / lock-out applied and tested', 'Harness / fall arrest or staging inspected', 'Standby person posted'];

export const issueChecks = (permitType) =>
  ({ 'Hot work': HOT_WORK_CHECKS, 'Enclosed space entry': ENTRY_CHECKS }[permitType] || OTHER_CHECKS);

export const handBackChecks = (permitType) =>
  permitType === 'Hot work'
    ? [
        'Fire watch kept for 30 minutes after the work',
        'Area inspected — no smouldering, hot spots or debris',
        'Gas cylinders closed and hoses removed',
      ]
    : ['Everyone out of the space / area', 'Tools and equipment removed', 'Isolations ready to be removed by the responsible officer'];

export const HYGIENE_CHECKS = [
  'Clean, no pests',
  'Cold rooms at temperature (≤ −18 °C / 0–4 °C)',
  'Food stored off the deck, dated',
  'Hand-wash stations working',
];
