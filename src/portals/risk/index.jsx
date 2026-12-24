/** Risk & Compliance portals on the new backend. URL: /risk-compliance */
import React from 'react';
import DepartmentGate from '../shared/DepartmentGate';
import { createRiskPortal } from './createRiskPortal';
import riskManager from './risk-manager/definition';
import riskAnalyst from './risk-analyst/definition';
import complianceOfficer from './compliance-officer/definition';

const DEFINITIONS = [riskManager, riskAnalyst, complianceOfficer];

export default function RiskCompliancePortal() {
  return (
    <DepartmentGate
      title="Risk & Compliance"
      basePath="/risk-compliance"
      definitions={DEFINITIONS}
      createPortal={createRiskPortal}
    />
  );
}
