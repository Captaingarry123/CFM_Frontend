/** Operational / Technical hub entry credentials */
export const TECHNICAL_HUB_CREDENTIALS = {
  email: 'operation@gmail.com',
  password: 'DexCentral@2026',
};

export const TECHNICAL_HUB_AUTH_KEY = 'DexCentral:technicalHubAuth';

/** Sub-portal options — same sequence as Admin → Technical login cards */
export const TECHNICAL_ROLE_LOGINS = [
  {
    value: 'tech-director',
    label: 'Tech Director Portal',
    placeholderEmail: 'techdirector@gmail.com',
  },
  {
    value: 'ops-manager',
    label: 'Ops Manager Portal',
    placeholderEmail: 'opsmanager@gmail.com',
  },
  {
    value: 'tech-superintendent',
    label: 'Tech Superintendent Portal',
    placeholderEmail: 'techsuperintendent@gmail.com',
  },
  {
    value: 'port-captain',
    label: 'Port Captain Portal',
    placeholderEmail: 'portcaptain@gmail.com',
  },
  {
    value: 'port-engineer',
    label: 'Port Engineer Portal',
    placeholderEmail: 'portengineer@gmail.com',
  },
  {
    value: 'assist-technical-manager',
    label: 'Assist Technical Manager Portal',
    placeholderEmail: 'assisttechnical@gmail.com',
  },
  {
    value: 'marine-superintendent',
    label: 'Marine Superintendent Portal',
    placeholderEmail: 'marinesuperintendent@gmail.com',
  },
];

export const TECHNICAL_LOGIN_CARD_LABELS = TECHNICAL_ROLE_LOGINS.map((role) => role.label);

export const VALID_TECHNICAL_ROLE_VALUES = new Set(TECHNICAL_ROLE_LOGINS.map((r) => r.value));

/** Roles that should be pre-assigned to all client vessels when created from admin cards */
export const ALL_VESSEL_TECHNICAL_ROLE_VALUES = new Set(['marine-superintendent']);

export const isAllVesselTechnicalDesignation = (designation = '') => {
  const key = String(designation || '')
    .toLowerCase()
    .replace(/\s+portal$/i, '')
    .trim();
  return key === 'marine superintendent' || key.includes('marine superintendent');
};
