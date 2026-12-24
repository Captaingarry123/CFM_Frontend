/**
 * The four on-board portals with one shared set of sample data, at
 * /dev/onboard/<position>, for example /dev/onboard/fitter. A permit requested as
 * the Fitter arrives at the Safety Officer.
 */
import React from 'react';
import { createSampleApi } from '../../services/onboard/sampleApi';
import { roleLabel } from '../../components/risk/roles';
import DepartmentPreview from '../shared/DepartmentPreview';
import { createOnboardPortal } from './createOnboardPortal';
import definitions from './definitions';

const BASE_PATH = '/dev/onboard';
const apiFor = createSampleApi();

const portals = definitions.map((definition) => ({
  slug: definition.portalId,
  label: roleLabel(definition.role),
  Portal: createOnboardPortal({
    ...definition,
    basePath: `${BASE_PATH}/${definition.portalId}`,
    api: apiFor(definition.role),
    account: { displayName: roleLabel(definition.role), roleLabel: 'Preview' },
    isSample: true,
  }),
}));

export default function OnboardPreview() {
  return <DepartmentPreview basePath={BASE_PATH} portals={portals} />;
}
