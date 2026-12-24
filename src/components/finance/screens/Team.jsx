/** Who works in Finance: the team screen, and the hierarchy with the connections to other departments. */
import React from 'react';
import { Button, Card, RecordTable, Screen } from '../../risk/parts';
import { badgeColumn, buttonsColumn, textColumn } from '../../risk/recordColumns';
import { roleLabel } from '../../risk/roles';
import { isOverdue, isSamePerson, isWaitingOn } from '../../risk/rules';
import { ConnectionsCard, HierarchyScreen, OrganisationCard } from '../../risk/screens/Reference';
import { useWorkspace } from '../../risk/workspaceContext';
import { FINANCE_LEVELS } from '../roles';

export function FinanceTeamScreen() {
  const { model, openForm } = useWorkspace();
  const waitingOn = (person) => model.records.filter((record) => isWaitingOn(record, person));
  return (
    <Screen title="Finance Team" subtitle="Who is doing what in Finance.">
      <Card title="Team">
        <RecordTable
          title="Finance team"
          rows={model.people}
          columns={[
            { key: 'name', label: 'Name' },
            textColumn('position', 'Position', (person) => person.grade || roleLabel(person.role)),
            textColumn('waiting', 'Waiting on them', (person) => waitingOn(person).length, { align: 'right' }),
            badgeColumn('overdue', 'Past SLA', (person) => {
              const overdue = waitingOn(person).filter(isOverdue).length;
              return { label: String(overdue), tone: overdue ? 'danger' : undefined };
            }),
            buttonsColumn((person) =>
              model.canAssignTasks && !isSamePerson(person, model.me) ? (
                <Button small icon="fa-user-plus" onClick={() => openForm('task', { preset: { assignee: person.id } })}>Assign task</Button>
              ) : null
            ),
          ]}
        />
      </Card>
    </Screen>
  );
}

const CONNECTIONS = [
  {
    id: 'purchasing',
    department: 'Purchasing (Invoice / P2P)',
    flow: 'Approved payment runs → Accounts Payable → Treasury → remittance back to the Invoice / P2P Controller',
    direction: 'Procurement → Finance → Procurement',
  },
  {
    id: 'crewing',
    department: 'Crewing (Senior Crewing Officer)',
    flow: 'Monthly wage sheets (portage bills) → Payroll; returns and status back to Crewing',
    direction: 'Crewing ⇄ Finance',
  },
  {
    id: 'vessels',
    department: 'Vessels (Master)',
    flow: "Requests for cash, signed receipts and the monthly cash account with crew advances → Vessel Accountant; cash through the port agent",
    direction: 'Vessel ⇄ Finance',
  },
  {
    id: 'technical-finance',
    department: 'Technical',
    flow: "Vessel OPEX budget (owned by Technical) → owners' reports and budget packs",
    direction: 'Technical → Finance',
  },
  {
    id: 'risk-compliance',
    department: 'Risk & Compliance',
    flow: 'Bank-detail changes must be verified by the Compliance Officer before payment; indicators K45–K48, risk R19; treatment actions to the Finance Director',
    direction: 'Finance ⇄ R&C',
  },
  {
    id: 'owners',
    department: 'Owners (external)',
    flow: "Cash calls, management fee invoices, owners' reports, budgets",
    direction: 'Finance → Owners',
  },
];

export function FinanceHierarchyScreen() {
  const { model } = useWorkspace();
  const levels = FINANCE_LEVELS.map((roles) =>
    roles.map((code) => {
      const holders = model.people.filter((person) => person.role === code);
      return {
        code,
        title: roleLabel(code),
        reference: [holders[0]?.level, holders.map(({ name }) => name).join(', ') || 'Nobody yet'].filter(Boolean).join(' · '),
      };
    })
  );
  return (
    <HierarchyScreen>
      <OrganisationCard name="Finance" levels={levels} mark={model.me.role} />
      <ConnectionsCard title="Connections" connections={CONNECTIONS} />
    </HierarchyScreen>
  );
}
