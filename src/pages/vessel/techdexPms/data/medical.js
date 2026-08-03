/** Seed data for Medical & Hospitality (TechDex PMS) */

const AED_CHECKS = [
  'Battery level ≥ 50%',
  'Pads within expiry',
  'Status indicator light green',
  'Case intact, no damage',
  'Electrode connector secure'
];

const GENERAL_CHECKS = [
  'Device powers on correctly',
  'No visible damage / corrosion',
  'Calibration / reading within range',
  'Accessories complete & clean',
  'Stored in designated location'
];

const OXYGEN_CHECKS = [
  'Cylinder pressure within range',
  'Regulator / valve seals intact',
  'No leaks under test',
  'Label / hydrostatic date valid',
  'Secured in rack / bracket'
];

export const MEDICAL_EQUIPMENT = [
  {
    id: 'ME-001',
    name: 'Automatic External Defibrillator (AED)',
    model: 'Philips HeartStart FRx',
    serial: 'AED-2024-1192',
    location: 'Bridge deck',
    nextInsp: '2026-03-01',
    assigned: '2/O',
    status: 'overdue',
    checks: AED_CHECKS
  },
  {
    id: 'ME-002',
    name: 'Oxygen cylinder 40L (medical)',
    model: 'BOC MedO2',
    serial: 'O2-40-0881',
    location: 'Ship hospital',
    nextInsp: '2026-04-15',
    assigned: '2/O',
    status: 'ok',
    checks: OXYGEN_CHECKS
  },
  {
    id: 'ME-003',
    name: 'Nebulizer compressor',
    model: 'Omron NE-C28',
    serial: 'NEB-2023-441',
    location: 'Ship hospital',
    nextInsp: '2026-05-01',
    assigned: '2/O',
    status: 'ok',
    checks: GENERAL_CHECKS
  },
  {
    id: 'ME-004',
    name: 'Blood pressure monitor (digital)',
    model: 'Omron M3',
    serial: 'BPM-2024-210',
    location: 'Ship hospital',
    nextInsp: '2026-06-10',
    assigned: '2/O',
    status: 'ok',
    checks: GENERAL_CHECKS
  },
  {
    id: 'ME-005',
    name: 'Pulse oximeter',
    model: 'Nonin 9590',
    serial: 'SPO-2024-077',
    location: 'Bridge deck',
    nextInsp: '2026-05-20',
    assigned: '2/O',
    status: 'ok',
    checks: GENERAL_CHECKS
  },
  {
    id: 'ME-006',
    name: 'Stretcher / scoop',
    model: 'Ferno Scoop EXL',
    serial: 'STR-2022-019',
    location: 'Ship hospital',
    nextInsp: '2026-07-01',
    assigned: '3/E',
    status: 'ok',
    checks: [
      'Frame / hinges secure',
      'Straps & buckles intact',
      'No sharp edges / corrosion',
      'Wheels / feet functional',
      'Stored ready for emergency use'
    ]
  },
  {
    id: 'ME-007',
    name: 'First aid kit — Bridge',
    model: 'IMO Cat A kit',
    serial: 'FAK-BR-001',
    location: 'Bridge',
    nextInsp: '2026-03-15',
    assigned: '2/O',
    status: 'overdue',
    checks: [
      'Seal / inventory list present',
      'Contents match inventory',
      'No expired items in kit',
      'Kit clean & dry',
      'Location clearly marked'
    ]
  },
  {
    id: 'ME-008',
    name: 'Glucometer',
    model: 'Accu-Chek Instant',
    serial: 'GLU-2024-112',
    location: 'Ship hospital',
    nextInsp: '2026-08-01',
    assigned: '2/O',
    status: 'ok',
    checks: GENERAL_CHECKS
  },
  {
    id: 'ME-009',
    name: 'Thermometer (digital)',
    model: 'Braun ThermoScan',
    serial: 'THM-2024-055',
    location: 'Ship hospital',
    nextInsp: '2026-09-01',
    assigned: '2/O',
    status: 'ok',
    checks: GENERAL_CHECKS
  },
  {
    id: 'ME-010',
    name: 'Oxygen cylinder 40L #2',
    model: 'BOC MedO2',
    serial: 'O2-40-0882',
    location: 'Engine room entrance',
    nextInsp: '2026-04-01',
    assigned: '3/E',
    status: 'ok',
    checks: OXYGEN_CHECKS
  }
];

export const MEDICAL_DRUGS = [
  {
    id: 'DL-001',
    name: 'Paracetamol 500mg',
    batch: 'PCM-2025-A1',
    received: 500,
    issued: 24,
    expiry: '2027-11-01',
    status: 'ok'
  },
  {
    id: 'DL-002',
    name: 'Ibuprofen 400mg',
    batch: 'IBU-2025-C3',
    received: 200,
    issued: 16,
    expiry: '2027-10-01',
    status: 'ok'
  },
  {
    id: 'DL-003',
    name: 'Cinnarizine 25mg (seasickness)',
    batch: 'CIN-2026-B1',
    received: 100,
    issued: 10,
    expiry: '2027-06-15',
    status: 'ok'
  },
  {
    id: 'DL-004',
    name: 'Amoxicillin 500mg capsules',
    batch: 'AMX-2025-D2',
    received: 60,
    issued: 21,
    expiry: '2027-07-01',
    status: 'ok'
  },
  {
    id: 'DL-005',
    name: 'Loperamide 2mg',
    batch: 'LOP-2025-A1',
    received: 40,
    issued: 4,
    expiry: '2028-01-01',
    status: 'ok'
  }
];

export const MEDICAL_CONSUMABLES = [
  {
    id: 'MC-001',
    name: 'Sterile gauze pads 10x10cm',
    category: 'Dressings',
    stock: 120,
    min: 50,
    unit: 'pcs',
    expiry: '2027-08-15',
    status: 'ok'
  },
  {
    id: 'MC-002',
    name: 'Adhesive bandages (assorted)',
    category: 'Dressings',
    stock: 200,
    min: 80,
    unit: 'pcs',
    expiry: '2028-01-01',
    status: 'ok'
  },
  {
    id: 'MC-003',
    name: 'Burns dressing (Burnshield)',
    category: 'Dressings',
    stock: 9,
    min: 5,
    unit: 'pcs',
    expiry: '2027-03-20',
    status: 'ok'
  },
  {
    id: 'MC-004',
    name: 'Disposable syringes 5ml',
    category: 'Injection',
    stock: 40,
    min: 20,
    unit: 'pcs',
    expiry: '2027-12-01',
    status: 'ok'
  },
  {
    id: 'MC-005',
    name: 'IV cannula 18G',
    category: 'Injection',
    stock: 15,
    min: 10,
    unit: 'pcs',
    expiry: '2027-09-01',
    status: 'ok'
  },
  {
    id: 'MC-006',
    name: 'Normal saline 500ml bags',
    category: 'Injection',
    stock: 6,
    min: 4,
    unit: 'bags',
    expiry: '2027-04-15',
    status: 'ok'
  },
  {
    id: 'MC-007',
    name: 'Paracetamol 500mg tablets',
    category: 'Medication',
    stock: 300,
    min: 100,
    unit: 'tabs',
    expiry: '2027-11-01',
    status: 'ok'
  },
  {
    id: 'MC-008',
    name: 'Ibuprofen 400mg tablets',
    category: 'Medication',
    stock: 150,
    min: 60,
    unit: 'tabs',
    expiry: '2027-10-01',
    status: 'ok'
  },
  {
    id: 'MC-009',
    name: 'Seasickness tabs (Cinnarizine)',
    category: 'Medication',
    stock: 80,
    min: 30,
    unit: 'tabs',
    expiry: '2027-06-15',
    status: 'ok'
  },
  {
    id: 'MC-010',
    name: 'Povidone-iodine solution 500ml',
    category: 'Antiseptic',
    stock: 4,
    min: 2,
    unit: 'bottles',
    expiry: '2027-08-01',
    status: 'ok'
  },
  {
    id: 'MC-011',
    name: 'Alcohol swabs',
    category: 'Antiseptic',
    stock: 180,
    min: 50,
    unit: 'pcs',
    expiry: '2028-03-01',
    status: 'ok'
  },
  {
    id: 'MC-012',
    name: 'Nitrile gloves (M) box/100',
    category: 'PPE',
    stock: 4,
    min: 2,
    unit: 'boxes',
    expiry: '2028-01-15',
    status: 'ok'
  },
  {
    id: 'MC-013',
    name: 'Suture kit (silk 3-0)',
    category: 'Suture',
    stock: 8,
    min: 4,
    unit: 'kits',
    expiry: '2027-09-01',
    status: 'ok'
  },
  {
    id: 'MC-014',
    name: 'Eye wash solution 500ml',
    category: 'Eye',
    stock: 3,
    min: 2,
    unit: 'bottles',
    expiry: '2027-07-20',
    status: 'ok'
  }
];

export const CONSUMABLE_CATEGORY_ORDER = [
  'Dressings',
  'Injection',
  'Medication',
  'Antiseptic',
  'PPE',
  'Suture',
  'Eye'
];
