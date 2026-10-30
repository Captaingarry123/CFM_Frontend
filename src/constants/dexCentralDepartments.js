import { CLIENT_LOGIN_PORTALS } from './clientLoginPortals';
import { TECHNICAL_ROLE_LOGINS } from './technicalRoleLogins';

/**
 * Standard department and role definitions sourced directly from existing
 * codebase constants (clientLoginPortals, technicalRoleLogins, productPreviewRoles).
 */

export const DEPARTMENTS = CLIENT_LOGIN_PORTALS.map((portal) => ({
  id: portal.id,
  label: portal.label,
  description: portal.description,
  icon: portal.icon,
}));

export const HR_CREWING_ROLES = [
  { value: 'md-director', label: 'MD / Director', placeholderEmail: 'director@gmail.com' },
  { value: 'fleet-director', label: 'Fleet Director', placeholderEmail: 'fleetdirector@gmail.com' },
  { value: 'hr-director', label: 'HR Director', placeholderEmail: 'hrdirector@gmail.com' },
  { value: 'crewing-manager', label: 'Crewing Manager', placeholderEmail: 'crewingmanager@gmail.com' },
  { value: 'crew-supt', label: 'Crew Supt.', placeholderEmail: 'crewsupt@gmail.com' },
  { value: 'crewing-officer', label: 'Crewing Officer', placeholderEmail: 'crewingofficer@gmail.com' },
  { value: 'crewing-asst', label: 'Crewing Asst', placeholderEmail: 'crewingasst@gmail.com' },
];

export const TECHNICAL_ROLES = TECHNICAL_ROLE_LOGINS.map((role) => ({
  value: role.value,
  label: role.label.replace(/\s+Portal$/i, ''),
  fullLabel: role.label,
  placeholderEmail: role.placeholderEmail,
}));

export const QHSE_ROLES = [
  { value: 'dpa', label: 'DPA', placeholderEmail: 'dpa@gmail.com' },
  { value: 'safety-manager', label: 'Safety Manager', placeholderEmail: 'safetymanager@gmail.com' },
  { value: 'safety-supt', label: 'Safety Superintendent', placeholderEmail: 'safetysupt@gmail.com' },
  { value: 'fleet-safety-officer', label: 'Fleet Safety Officer', placeholderEmail: 'fleetsafety@gmail.com' },
  { value: 'safety-asst', label: 'Safety Assistant', placeholderEmail: 'safetyasst@gmail.com' },
  { value: 'qhse-manager', label: 'QHSE Manager', placeholderEmail: 'qhsemanager@gmail.com' },
  { value: 'vetting-coordinator', label: 'Vetting Coordinator', placeholderEmail: 'vetting@gmail.com' },
  { value: 'psc-coordinator', label: 'PSC Coordinator', placeholderEmail: 'psc@gmail.com' },
  { value: 'env-compliance-officer', label: 'Environment Compliance Officer', placeholderEmail: 'eco@gmail.com' },
];

export const FINANCE_ROLES = [
  { value: 'finance-director', label: 'Finance Director', placeholderEmail: 'finance@gmail.com' },
  { value: 'accounts-payable', label: 'Accounts Payable Manager', placeholderEmail: 'ap@gmail.com' },
  { value: 'da-officer', label: 'DA Officer', placeholderEmail: 'da@gmail.com' },
  { value: 'payroll-manager', label: 'Payroll Manager', placeholderEmail: 'payroll@gmail.com' },
  { value: 'auditor', label: 'Auditor (Read-Only)', placeholderEmail: 'auditor@gmail.com' },
];

export const WAREHOUSE_ROLES = [
  { value: 'warehouse-manager', label: 'Warehouse Manager', placeholderEmail: 'warehouse@gmail.com' },
  { value: 'store-keeper', label: 'Store Keeper', placeholderEmail: 'storekeeper@gmail.com' },
  { value: 'inventory-controller', label: 'Inventory Controller', placeholderEmail: 'inventory@gmail.com' },
  { value: 'dispatch-coordinator', label: 'Dispatch Coordinator', placeholderEmail: 'dispatch@gmail.com' },
];

export const PURCHASING_ROLES = [
  { value: 'purchasing-manager', label: 'Purchasing Manager', placeholderEmail: 'purchasing@gmail.com' },
  { value: 'senior-buyer', label: 'Senior Buyer', placeholderEmail: 'seniorbuyer@gmail.com' },
  { value: 'buyer', label: 'Buyer', placeholderEmail: 'buyer@gmail.com' },
  { value: 'approval-authority', label: 'Approval Authority', placeholderEmail: 'approval@gmail.com' },
  { value: 'vendor-manager', label: 'Vendor Manager', placeholderEmail: 'vendor@gmail.com' },
];

export const DEPARTMENT_ROLES_MAP = {
  'hr-crewing': HR_CREWING_ROLES,
  technical: TECHNICAL_ROLES,
  administration: QHSE_ROLES,
  qhse: QHSE_ROLES,
  finance: FINANCE_ROLES,
  warehouse: WAREHOUSE_ROLES,
  purchasing: PURCHASING_ROLES,
};

export function getDepartmentRoles(departmentId) {
  if (!departmentId) return [];
  const normalized = String(departmentId).trim().toLowerCase();
  return DEPARTMENT_ROLES_MAP[normalized] || [];
}

export function isRoleValidForDepartment(departmentId, roleValue) {
  if (!departmentId || !roleValue) return false;
  const roles = getDepartmentRoles(departmentId);
  return roles.some((r) => r.value === roleValue);
}

export function getRolePlaceholderEmail(departmentId, roleValue) {
  const role = getDepartmentRoles(departmentId).find((item) => item.value === roleValue);
  return role?.placeholderEmail || '';
}
