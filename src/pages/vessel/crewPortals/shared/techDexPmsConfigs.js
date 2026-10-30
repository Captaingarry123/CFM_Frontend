/** Rank-specific copy & sample jobs for the shared TechDex PMS screen. */

export const THIRD_OFFICER_PMS = {
  title: 'TechDex PMS — Safety Module',
  headerIcon: 'fa-solid fa-shield-halved',
  description:
    'Access the Planned Maintenance System for safety equipment jobs assigned to 3rd Officer',
  jobs: [
    {
      jobId: 'PMS-3O-0441',
      equipment: 'Lifeboat No.1',
      task: 'Monthly inspection & test',
      dueDate: '22-Jun-2026',
      status: 'Overdue',
    },
    {
      jobId: 'PMS-3O-0442',
      equipment: 'Fire Pump No.2',
      task: 'Quarterly performance test',
      dueDate: '25-Jun-2026',
      status: 'Due Soon',
    },
    {
      jobId: 'PMS-3O-0443',
      equipment: 'EPIRB',
      task: 'Monthly test & battery check',
      dueDate: '30-Jun-2026',
      status: 'Scheduled',
    },
    {
      jobId: 'PMS-3O-0444',
      equipment: 'BA Set No.5',
      task: 'Annual cylinder hydrostatic test',
      dueDate: '05-Jul-2026',
      status: 'Scheduled',
    },
    {
      jobId: 'PMS-3O-0445',
      equipment: 'CO2 Fixed System',
      task: 'Hydrostatic test (10-yearly)',
      dueDate: '03-Jul-2026',
      status: 'Due Soon',
    },
  ],
};

export const CHIEF_OFFICER_PMS = {
  title: 'TechDex PMS — Deck Module',
  headerIcon: 'fa-solid fa-gears',
  description:
    'Access the Planned Maintenance System for deck equipment jobs assigned to Chief Officer',
  jobs: [
    {
      jobId: 'PMS-CO-0310',
      equipment: 'Mooring Winch No.2',
      task: 'Monthly brake & clutch inspection',
      dueDate: '20-Jun-2026',
      status: 'Overdue',
    },
    {
      jobId: 'PMS-CO-0311',
      equipment: 'Cargo Crane No.1',
      task: 'Quarterly wire rope inspection',
      dueDate: '24-Jun-2026',
      status: 'Due Soon',
    },
    {
      jobId: 'PMS-CO-0312',
      equipment: 'Hatch Cover System',
      task: 'Cleats & packing visual check',
      dueDate: '28-Jun-2026',
      status: 'Scheduled',
    },
    {
      jobId: 'PMS-CO-0313',
      equipment: 'Gangway / Accommodation Ladder',
      task: 'Monthly safety inspection',
      dueDate: '02-Jul-2026',
      status: 'Scheduled',
    },
    {
      jobId: 'PMS-CO-0314',
      equipment: 'Anchor Windlass',
      task: 'Brake lining & chain stopper check',
      dueDate: '05-Jul-2026',
      status: 'Due Soon',
    },
  ],
};

export const SECOND_OFFICER_PMS = {
  title: 'TechDex PMS — Navigation Module',
  headerIcon: 'fa-solid fa-gears',
  description:
    'Access the Planned Maintenance System for navigation equipment jobs assigned to 2nd Officer',
  jobs: [
    {
      jobId: 'PMS-2O-0601',
      equipment: 'ECDIS',
      task: 'Weekly backup & chart update check',
      dueDate: '21-Jun-2026',
      status: 'Overdue',
    },
    {
      jobId: 'PMS-2O-0602',
      equipment: 'Gyro Compass',
      task: 'Monthly error check & log',
      dueDate: '25-Jun-2026',
      status: 'Due Soon',
    },
    {
      jobId: 'PMS-2O-0603',
      equipment: 'Radar S-Band',
      task: 'Performance monitor test',
      dueDate: '30-Jun-2026',
      status: 'Scheduled',
    },
    {
      jobId: 'PMS-2O-0604',
      equipment: 'GPS / GNSS',
      task: 'Antenna & position integrity check',
      dueDate: '04-Jul-2026',
      status: 'Scheduled',
    },
    {
      jobId: 'PMS-2O-0605',
      equipment: 'EPIRB',
      task: 'Battery renewal schedule review',
      dueDate: '08-Jul-2026',
      status: 'Due Soon',
    },
  ],
};

export const CHIEF_ENGINEER_PMS = {
  title: 'TechDex PMS — Engine Overview',
  headerIcon: 'fa-solid fa-gears',
  description:
    'Access the Planned Maintenance System for vessel PMS health and jobs under Chief Engineer oversight',
  jobs: [
    {
      jobId: 'PMS-CE-0101',
      equipment: 'Main Engine',
      task: 'Cylinder oil feed rate review',
      dueDate: '19-Jun-2026',
      status: 'Overdue',
    },
    {
      jobId: 'PMS-CE-0102',
      equipment: 'Aux Engine No.1',
      task: '500-hr lub oil sample',
      dueDate: '23-Jun-2026',
      status: 'Due Soon',
    },
    {
      jobId: 'PMS-CE-0103',
      equipment: 'Purifier No.2',
      task: 'Bowl overhaul planning',
      dueDate: '28-Jun-2026',
      status: 'Scheduled',
    },
    {
      jobId: 'PMS-CE-0104',
      equipment: 'OWS',
      task: '15 ppm alarm calibration',
      dueDate: '02-Jul-2026',
      status: 'Scheduled',
    },
    {
      jobId: 'PMS-CE-0105',
      equipment: 'Emergency Generator',
      task: 'Weekly load test verification',
      dueDate: '06-Jul-2026',
      status: 'Due Soon',
    },
  ],
};

export const SECOND_ENGINEER_PMS = {
  title: 'TechDex PMS — Machinery Module',
  headerIcon: 'fa-solid fa-gears',
  description:
    'Access the Planned Maintenance System for machinery jobs assigned to 2nd Engineer',
  jobs: [
    {
      jobId: 'PMS-2E-0151',
      equipment: 'Main Engine',
      task: 'Scavenge space inspection',
      dueDate: '20-Jun-2026',
      status: 'Overdue',
    },
    {
      jobId: 'PMS-2E-0152',
      equipment: 'Turbocharger No.1',
      task: 'Water washing & vibration check',
      dueDate: '24-Jun-2026',
      status: 'Due Soon',
    },
    {
      jobId: 'PMS-2E-0153',
      equipment: 'Jacket Cooling Pump',
      task: 'Mechanical seal inspection',
      dueDate: '29-Jun-2026',
      status: 'Scheduled',
    },
    {
      jobId: 'PMS-2E-0154',
      equipment: 'FO Transfer Pump',
      task: 'Pressure & leak test',
      dueDate: '03-Jul-2026',
      status: 'Scheduled',
    },
    {
      jobId: 'PMS-2E-0155',
      equipment: 'Shaft Generator',
      task: 'Bearing temperature trend review',
      dueDate: '07-Jul-2026',
      status: 'Due Soon',
    },
  ],
};

export const THIRD_ENGINEER_PMS = {
  title: 'TechDex PMS — Auxiliaries Module',
  headerIcon: 'fa-solid fa-gears',
  description:
    'Access the Planned Maintenance System for auxiliary equipment jobs assigned to 3rd Engineer',
  jobs: [
    {
      jobId: 'PMS-3E-0221',
      equipment: 'FO Purifier No.1',
      task: 'Bowl overhaul — disc stack, seals',
      dueDate: '17-Jun-2026',
      status: 'Overdue',
    },
    {
      jobId: 'PMS-3E-0222',
      equipment: 'Air Compressor No.1',
      task: 'Suction/discharge valve inspection',
      dueDate: '18-Jun-2026',
      status: 'Overdue',
    },
    {
      jobId: 'PMS-3E-0223',
      equipment: 'Fresh Water Generator',
      task: 'Plate heat exchanger cleaning',
      dueDate: '22-Jun-2026',
      status: 'Due Soon',
    },
    {
      jobId: 'PMS-3E-0224',
      equipment: 'Generator No.2',
      task: 'Lub oil sample and analysis',
      dueDate: '28-Jun-2026',
      status: 'Scheduled',
    },
    {
      jobId: 'PMS-3E-0225',
      equipment: 'Sewage Treatment Plant',
      task: 'Monthly service — chlorine check',
      dueDate: '05-Jul-2026',
      status: 'Scheduled',
    },
  ],
};

export const ETO_PMS = {
  title: 'TechDex PMS — Electrical Module',
  headerIcon: 'fa-solid fa-gears',
  description:
    'Access the Planned Maintenance System for electrical & automation jobs assigned to ETO',
  jobs: [
    {
      jobId: 'PMS-ETO-0801',
      equipment: 'Main Switchboard',
      task: 'Monthly insulation resistance check',
      dueDate: '21-Jun-2026',
      status: 'Overdue',
    },
    {
      jobId: 'PMS-ETO-0802',
      equipment: 'UPS Battery Bank',
      task: 'Quarterly capacity & voltage test',
      dueDate: '25-Jun-2026',
      status: 'Due Soon',
    },
    {
      jobId: 'PMS-ETO-0803',
      equipment: 'Navigation Lights Panel',
      task: 'Alarm & lamp test',
      dueDate: '30-Jun-2026',
      status: 'Scheduled',
    },
    {
      jobId: 'PMS-ETO-0804',
      equipment: 'Fire Detection Panel',
      task: 'Loop integrity & detector test',
      dueDate: '04-Jul-2026',
      status: 'Scheduled',
    },
    {
      jobId: 'PMS-ETO-0805',
      equipment: 'GMDSS Equipment',
      task: 'Daily / weekly performance test',
      dueDate: '08-Jul-2026',
      status: 'Due Soon',
    },
  ],
};

export const OILER_WIPER_PMS = {
  title: 'TechDex PMS — Engine Room Assist',
  headerIcon: 'fa-solid fa-gears',
  description:
    'Access the Planned Maintenance System for PMS jobs assigned to Oiler / Wiper',
  jobs: [
    {
      jobId: 'PMS-E-1204',
      equipment: 'Stern Tube Bearing',
      task: 'Grease bearing — 10 pumps each side',
      dueDate: '19-Jun-2026',
      status: 'Due Soon',
    },
    {
      jobId: 'PMS-E-1198',
      equipment: 'Main Engine',
      task: 'Clean LO sump strainer',
      dueDate: '22-Jun-2026',
      status: 'Scheduled',
    },
    {
      jobId: 'PMS-E-1195',
      equipment: 'Aux Engine #1',
      task: 'Check/top up coolant expansion tank',
      dueDate: '23-Jun-2026',
      status: 'Scheduled',
    },
    {
      jobId: 'PMS-E-1190',
      equipment: 'Bilge System',
      task: 'Test bilge high-level alarm',
      dueDate: '25-Jun-2026',
      status: 'Scheduled',
    },
    {
      jobId: 'PMS-E-1185',
      equipment: 'Emergency Generator',
      task: 'Run weekly test — record load and runtime',
      dueDate: '26-Jun-2026',
      status: 'Due Soon',
    },
  ],
};
