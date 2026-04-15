const GUIDE = {
  HR_Crewing: {
    title: 'CREWING DEPARTMENT',
    rows: [
      {
        role: 'Crew Manager',
        accessLevel: 'Admin',
        dataScope: 'All Fleet',
        moduleAccess: 'Write + Approve on most modules'
      },
      {
        role: 'Crewing Officer',
        accessLevel: 'Standard User',
        dataScope: 'Assigned Vessels',
        moduleAccess: 'Write — Crew Planning, Contracts, Travel'
      },
      {
        role: 'Payroll Officer',
        accessLevel: 'Standard User',
        dataScope: 'Assigned Vessels',
        moduleAccess: 'Write — Payroll & Allotments only'
      },
      {
        role: 'Manning Agent',
        accessLevel: 'Supervisor',
        dataScope: 'Limited',
        moduleAccess: 'Read-Only — Manning & Deployment'
      },
      {
        role: 'HR (Crewing)',
        accessLevel: 'Standard User',
        dataScope: 'Assigned Vessels',
        moduleAccess: 'Read + Write — Medical, Certs, Contracts'
      },
      {
        role: 'Read-Only Viewer',
        accessLevel: 'Read-Only',
        dataScope: 'As Assigned',
        moduleAccess: 'View only — No edit or approve'
      }
    ]
  },
  QHSE: {
    title: 'QHSE DEPARTMENT (Quality, Health, Safety & Environment)',
    rows: [
      {
        role: 'QHSE Manager',
        accessLevel: 'Admin',
        dataScope: 'All Fleet',
        moduleAccess: 'Approve — All QHSE modules'
      },
      {
        role: 'QHSE Officer',
        accessLevel: 'Standard User',
        dataScope: 'Assigned Vessels',
        moduleAccess: 'Write — Incidents, NCR, Risk Assessment'
      },
      {
        role: 'Internal Auditor',
        accessLevel: 'Supervisor',
        dataScope: 'Assigned Vessels',
        moduleAccess: 'Write — Audit modules; Read — Rest'
      },
      {
        role: 'Lead Auditor',
        accessLevel: 'Manager',
        dataScope: 'All Fleet',
        moduleAccess: 'Approve — Audit Findings & Corrective Actions'
      },
      {
        role: 'Safety Inspector',
        accessLevel: 'Standard User',
        dataScope: 'Assigned Vessels',
        moduleAccess: 'Write — Drills, Near-Miss, Hazard Reporting'
      },
      {
        role: 'Environmental Officer',
        accessLevel: 'Standard User',
        dataScope: 'Assigned Vessels',
        moduleAccess: 'Write — MARPOL; Read — Rest'
      },
      {
        role: 'Compliance Officer',
        accessLevel: 'Supervisor',
        dataScope: 'All Fleet',
        moduleAccess: 'Read + Write — ISM/ISPS, PSC, Vetting'
      },
      {
        role: 'Read-Only Viewer',
        accessLevel: 'Read-Only',
        dataScope: 'As Assigned',
        moduleAccess: 'View only — No edit or approve'
      }
    ]
  },
  Warehouse: {
    title: 'WAREHOUSE DEPARTMENT',
    rows: [
      {
        role: 'Warehouse Manager',
        accessLevel: 'Admin',
        dataScope: 'All Locations',
        moduleAccess: 'Approve — All modules'
      },
      {
        role: 'Warehouse Supervisor',
        accessLevel: 'Supervisor',
        dataScope: 'Assigned WH',
        moduleAccess: 'Write + Approve — Requisitions, Goods Receipt'
      },
      {
        role: 'Store Keeper',
        accessLevel: 'Standard User',
        dataScope: 'Assigned WH',
        moduleAccess: 'Write — Inventory, Stores Issue, Barcode Scan'
      },
      {
        role: 'Inventory Controller',
        accessLevel: 'Standard User',
        dataScope: 'Assigned WH',
        moduleAccess: 'Write — Stock Mgmt, Expiry Tracking'
      },
      {
        role: 'Procurement Officer',
        accessLevel: 'Standard User',
        dataScope: 'All Locations',
        moduleAccess: 'Write — Purchase Orders, Vendor Management'
      },
      {
        role: 'Logistics Coordinator',
        accessLevel: 'Standard User',
        dataScope: 'Assigned WH',
        moduleAccess: 'Write — Delivery & Dispatch; Read — Rest'
      },
      {
        role: 'Read-Only Viewer',
        accessLevel: 'Read-Only',
        dataScope: 'As Assigned',
        moduleAccess: 'View only — No edit or approve'
      }
    ]
  },
  Technical: {
    title: 'TECHNICAL DEPARTMENT (Shore-based Staff)',
    rows: [
      {
        role: 'Marine Superintendent',
        accessLevel: 'Super Admin',
        dataScope: 'All Fleet',
        moduleAccess: 'Approve — Everything'
      },
      {
        role: 'Marine Manager',
        accessLevel: 'Admin',
        dataScope: 'All Fleet',
        moduleAccess: 'Write + Approve — PMS, Dry Dock, Budget'
      },
      {
        role: 'Shore Engineer',
        accessLevel: 'Standard User',
        dataScope: 'Assigned Vessels',
        moduleAccess: 'Write — PMS, Defects, Spare Parts'
      },
      {
        role: 'Shore Captain',
        accessLevel: 'Standard User',
        dataScope: 'Assigned Vessels',
        moduleAccess: 'Write — Vessel Performance, Fuel, Incidents'
      },
      {
        role: 'Technical Superintendent',
        accessLevel: 'Supervisor',
        dataScope: 'Assigned Vessels',
        moduleAccess: 'Write — Class Certs, Surveys, MARPOL'
      },
      {
        role: 'Fleet Inspector',
        accessLevel: 'Supervisor',
        dataScope: 'All Fleet',
        moduleAccess: 'Read + Write — Condition Monitoring, Surveys'
      },
      {
        role: 'Read-Only Viewer',
        accessLevel: 'Read-Only',
        dataScope: 'As Assigned',
        moduleAccess: 'View only — No edit or approve'
      }
    ]
  }
};

function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[_-]/g, ' ')
    .replace(/\s+/g, ' ');
}

export function getGuideByDepartmentCategory(departmentCategory) {
  if (departmentCategory === 'Administration') return GUIDE.QHSE;
  if (departmentCategory === 'Warehouse') return GUIDE.Warehouse;
  if (departmentCategory === 'Technical') return GUIDE.Technical;
  if (departmentCategory === 'Finance') return GUIDE.HR_Crewing;
  if (departmentCategory === 'Purchasing') return GUIDE.Warehouse;
  return GUIDE.HR_Crewing;
}

export function findGuideRow(guide, designation) {
  const d = normalize(designation);
  if (!d) return null;
  const rows = Array.isArray(guide?.rows) ? guide.rows : [];
  return (
    rows.find((row) => normalize(row.role) === d) ||
    rows.find((row) => normalize(row.role).includes(d) || d.includes(normalize(row.role))) ||
    null
  );
}

export function getQuickRuleOfThumb(designation) {
  const d = normalize(designation);
  if (!d) return 'Viewer → Read-Only — No Write / Approve';
  if (d.includes('manager') || d.includes('superintendent')) return 'Manager / Superintendent → Admin + Approve';
  if (d.includes('officer') || d.includes('engineer')) return 'Officer / Engineer → Standard User + Write';
  if (d.includes('agent') || d.includes('inspector') || d.includes('auditor')) return 'Agent / Inspector → Supervisor + Read';
  if (d.includes('viewer') || d.includes('read only') || d.includes('readonly')) return 'Viewer → Read-Only — No Write / Approve';
  return 'Officer / Engineer → Standard User + Write';
}

export default GUIDE;

