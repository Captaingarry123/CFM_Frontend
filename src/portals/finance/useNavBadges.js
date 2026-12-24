/** Numbers next to the sidebar items: how much is waiting on me behind each screen. */
import { useWorkspace } from '../../components/risk/workspaceContext';

const WORKFLOW_BEHIND = {
  payments: 'WF-PAY',
  'crew-payroll': 'WF-CPAY',
  'cash-calls': 'WF-CASH',
  'owner-invoices': 'WF-OINV',
  'owner-reports': 'WF-OWR',
  'budget-packs': 'WF-FBP',
  'bank-account-changes': 'WF-BKA',
  'fund-transfers': 'WF-TRF',
  'expense-claims': 'WF-EXP',
  'petty-cash': 'WF-PCR',
  'cash-to-master': 'WF-CTM',
  'master-accounts': 'WF-MCA',
  journals: 'WF-JNL',
  'month-end': 'WF-MEC',
  tasks: 'WF-TSK',
  escalations: 'WF-ESC',
};

export function useNavBadges() {
  const { model } = useWorkspace();
  if (!model) return {};
  const waitingIn = (workflow) => model.waitingOnMe.filter((record) => record.workflow === workflow).length;
  return {
    inbox: model.waitingOnMe.length,
    ...Object.fromEntries(Object.entries(WORKFLOW_BEHIND).map(([screen, workflow]) => [screen, waitingIn(workflow)])),
  };
}
