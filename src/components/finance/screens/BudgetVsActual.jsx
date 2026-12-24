/** Budget vs Actual: the Technical budget of each vessel against what was spent and ordered. */
import React from 'react';
import { Button, Card, Paragraph, RecordTable, Screen } from '../../risk/parts';
import { badgeColumn, buttonsColumn, textColumn } from '../../risk/recordColumns';
import { formatMoney } from '../../risk/rules';
import { DepartmentScreen } from '../../risk/screens/Departments';
import { useWorkspace } from '../../risk/workspaceContext';
import { BUDGET_ANALYST, VESSEL_ACCOUNTANT } from '../roles';
import { usedTone, vesselBudget } from '../rules';

const money = (key, label) => textColumn(key, label, (row) => formatMoney(row[key]), { align: 'right' });

const COLUMNS = [
  { key: 'vessel', label: 'Vessel' },
  { key: 'owner', label: 'Owner' },
  money('allocated', 'Budget FY'),
  money('actual', 'Actual'),
  money('committed', 'Committed'),
  money('available', 'Available'),
  badgeColumn('used', 'Used', ({ used }) => ({ label: `${used}%`, tone: usedTone(used) })),
];

/** What each position prepares from a vessel's budget. */
const NEXT_STEP = {
  [BUDGET_ANALYST]: { form: 'budget-pack', icon: 'fa-chart-pie', label: 'Pack' },
  [VESSEL_ACCOUNTANT]: { form: 'owner-report', icon: 'fa-file-invoice', label: 'Report' },
};

export default function BudgetVsActualScreen() {
  const { model, openForm } = useWorkspace();
  const next = NEXT_STEP[model.me.role];
  const columns = next
    ? [
        ...COLUMNS,
        buttonsColumn(({ vessel }) => (
          <Button small icon={next.icon} onClick={() => openForm(next.form, { preset: { vessel } })}>{next.label}</Button>
        )),
      ]
    : COLUMNS;

  return (
    <DepartmentScreen
      department="budgets"
      title="Budget vs Actual"
      subtitle="Vessel OPEX budgets are owned by Technical; actuals and commitments come from Purchasing. Finance reports them to owners."
    >
      {(lines, screen) => (
        <Screen {...screen}>
          {lines ? (
            <Card title={`Vessels (${model.myFleet.length})`}>
              <RecordTable
                title="Budget vs actual"
                rows={model.myFleet.map(({ vessel, owner }) => ({
                  vessel,
                  owner,
                  ...vesselBudget(lines.filter((line) => line.vessel === vessel)),
                }))}
                rowKey={(row) => row.vessel}
                columns={columns}
                searchable
              />
            </Card>
          ) : (
            <Card title="Not connected yet">
              <Paragraph>The budgets appear here once Technical and Purchasing share them with the new backend.</Paragraph>
            </Card>
          )}
        </Screen>
      )}
    </DepartmentScreen>
  );
}
