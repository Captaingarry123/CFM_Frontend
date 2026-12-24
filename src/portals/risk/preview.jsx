/**
 * The three portals with sample data:
 *   /dev/risk/risk-compliance-manager, /dev/risk/risk-analyst, /dev/risk/compliance-officer
 */
import React from 'react';
import { createSampleApi } from '../../services/risk/sampleApi';
import { roleLabel } from '../../components/risk/roles';
import DepartmentPreview from '../shared/DepartmentPreview';
import { createRiskPortal } from './createRiskPortal';
import riskManager from './risk-manager/definition';
import riskAnalyst from './risk-analyst/definition';
import complianceOfficer from './compliance-officer/definition';

const BASE_PATH = '/dev/risk';
const apiFor = createSampleApi();
const portals = [riskManager, riskAnalyst, complianceOfficer].map((definition) => ({
  slug: definition.portalId,
  label: roleLabel(definition.role),
  Portal: createRiskPortal({
    ...definition,
    basePath: `${BASE_PATH}/${definition.portalId}`,
    api: apiFor(definition.role),
    isSample: true,
  }),
}));

export default function RiskPreview() {
  return <DepartmentPreview basePath={BASE_PATH} portals={portals} />;
}
