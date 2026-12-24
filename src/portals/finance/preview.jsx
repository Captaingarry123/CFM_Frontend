/**
 * The nine portals with sample data, at /dev/finance/<position>, for example
 * /dev/finance/finance-director. There are two vessel accountants, because each
 * looks after the vessels of their own fleet groups.
 */
import React from 'react';
import { createSampleApi } from '../../services/finance/sampleApi';
import { roleLabel } from '../../components/risk/roles';
import DepartmentPreview from '../shared/DepartmentPreview';
import { createFinancePortal } from './createFinancePortal';
import definitions from './definitions';
import vesselAccountant from './vessel-accountant/definition';
import WageSheetsToFinance from '../../components/payroll/WageSheetsToFinance';
import { sampleWageRecords } from '../../services/finance/sampleWageRecords';

const BASE_PATH = '/dev/finance';
const apiFor = createSampleApi();

const preview = (definition, { slug = definition.portalId, label = roleLabel(definition.role), personId } = {}) => ({
  slug,
  label,
  Portal: createFinancePortal({
    ...definition,
    basePath: `${BASE_PATH}/${slug}`,
    api: apiFor(definition.role, personId),
    isSample: true,
  }),
});

/** The part of the Crewing portal that sends wage sheets to Finance, on the same sample data. */
const crewingApi = { ...apiFor.crewing, loadWageRecords: sampleWageRecords };
const CrewingWageSheets = () => <WageSheetsToFinance api={crewingApi} />;

const portals = [
  ...definitions.map((definition) => preview(definition)),
  preview(vesselAccountant, { slug: 'vessel-accountant-2', label: 'Vessel Accountant (FG-3, FG-4)', personId: 'nina-kowalski' }),
  { slug: 'crewing-wage-sheets', label: 'Crewing: wage sheets', Portal: CrewingWageSheets },
];

export default function FinancePreview() {
  return <DepartmentPreview basePath={BASE_PATH} portals={portals} />;
}
